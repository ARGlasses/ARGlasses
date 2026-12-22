#!/usr/bin/env node
/**
 * Generate crawlable, product-specific HTML entry points while retaining the
 * existing catalogue application and its animated PDP deep-link behaviour.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const SITE = "https://www.arglasses.com";
const indexPath = path.join(ROOT, "index.html");
const dataPath = path.join(ROOT, "products-data.js");
const indexHtml = fs.readFileSync(indexPath, "utf8");
const dataSource = fs.readFileSync(dataPath, "utf8");
const context = { window: {} };
vm.runInNewContext(dataSource, context, { timeout: 1000 });
const products = context.window.ARG_PRODUCTS;

if (!Array.isArray(products) || products.length !== 42) {
  throw new Error("Expected the 42 catalogue products; refusing to generate incomplete product pages.");
}

function decodeEntities(value = "") {
  return String(value)
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function cleanText(value = "") {
  return decodeEntities(value).replace(/\s+/g, " ").trim();
}
function replaceRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error("Could not find " + label + " in index.html");
  return html.replace(pattern, replacement);
}
function findCard(id) {
  const cards = indexHtml.match(/<article\b(?=[^>]*\bdata-product-id="[^"]+")[\s\S]*?<\/article>/g) || [];
  const card = cards.find(item => {
    const match = item.match(/\bdata-product-id="([^"]+)"/);
    return match && match[1] === id;
  });
  if (!card) throw new Error("Missing catalogue card for " + id);
  const attr = (name) => {
    const match = card.match(new RegExp("\\b" + name + '="([^"]*)"'));
    return match ? cleanText(match[1]) : "";
  };
  const image = card.match(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/i);
  const alt = image && image[0].match(/\balt="([^"]*)"/i);
  return {
    name: attr("data-product-name"),
    brand: attr("data-brand"),
    image: image ? decodeEntities(image[1]) : "",
    imageAlt: alt ? cleanText(alt[1]) : ""
  };
}

const seen = new Set();
const outputRoot = path.join(ROOT, "products");
for (const product of products) {
  if (!product.id || seen.has(product.id)) throw new Error("Missing or duplicate product id.");
  seen.add(product.id);
  const card = findCard(product.id);
  const name = card.name || product.name || product.id;
  const brand = card.brand || product.brand || "";
  const fullName = [brand, name].filter(Boolean).join(" ");
  const description = cleanText(product.summary || (fullName + " specifications, compatibility and US pricing."));
  const title = fullName + " AR Glasses: Specs, Price & Details | AR Glasses";
  const canonical = SITE + "/products/" + encodeURIComponent(product.id);
  const image = card.image
    ? (card.image.startsWith("http") ? card.image : new URL(card.image, SITE).href)
    : SITE + "/images/arglasses-reflection.webp";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": fullName,
    "description": description,
    "brand": { "@type": "Brand", "name": brand || "Unknown" },
    "category": product.category || "AR glasses",
    "image": image,
    "url": canonical
  };
  if (typeof product.price === "number" && Number.isFinite(product.price) && product.price > 0) {
    schema.offers = {
      "@type": "Offer",
      "price": product.price.toFixed(2),
      "priceCurrency": "USD",
      "url": product.priceSource || canonical
    };
  }

  let html = indexHtml;
  html = replaceRequired(html, /<title>[\s\S]*?<\/title>/i, "<title>" + escapeHtml(title) + "</title>", "title");
  html = replaceRequired(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="description" content="' + escapeHtml(description.slice(0, 300)) + '">', "meta description");
  html = replaceRequired(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    '<link rel="canonical" href="' + escapeHtml(canonical) + '">', "canonical");
  html = replaceRequired(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    '<meta property="og:title" content="' + escapeHtml(title) + '">', "Open Graph title");
  html = replaceRequired(html, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    '<meta property="og:description" content="' + escapeHtml(description.slice(0, 300)) + '">', "Open Graph description");
  html = replaceRequired(html, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    '<meta property="og:url" content="' + escapeHtml(canonical) + '">', "Open Graph URL");
  html = replaceRequired(html, /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    '<meta property="og:image" content="' + escapeHtml(image) + '">', "Open Graph image");
  html = replaceRequired(html, /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="twitter:title" content="' + escapeHtml(title) + '">', "Twitter title");
  html = replaceRequired(html, /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="twitter:description" content="' + escapeHtml(description.slice(0, 300)) + '">', "Twitter description");
  html = replaceRequired(html, /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="twitter:image" content="' + escapeHtml(image) + '">', "Twitter image");

  // The base element keeps the homepage app's relative assets rooted correctly
  // when the same app is served from /products/<id>/.
  html = html.replace(/<head>/i, '<head>\n  <base href="/">');
  const jsonLd = JSON.stringify(schema).replace(/</g, "\\u003c");
  html = html.replace(/<\/head>/i, '  <script type="application/ld+json">' + jsonLd + '</script>\n</head>');

  const noScript = [
    '<noscript><article class="arg-product-noscript">',
    '<h1>' + escapeHtml(fullName) + '</h1>',
    '<p>' + escapeHtml(description) + '</p>',
    '<p>Category: ' + escapeHtml(product.category || "AR glasses") + '</p>',
    product.priceText ? '<p>' + escapeHtml(cleanText(product.priceText)) + '</p>' : '',
    '<p><a href="' + escapeHtml(product.source || product.priceSource || canonical) + '">Manufacturer or product source</a></p>',
    '<p><a href="/">Return to the AR Glasses comparison catalogue</a></p>',
    '</article></noscript>'
  ].join("");
  html = html.replace(/<\/body>/i, noScript + "\n</body>");

  const destination = path.join(outputRoot, product.id, "index.html");
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, html, "utf8");
}

if (seen.size !== 42) throw new Error("Generated product count mismatch.");
console.log("Generated " + seen.size + " product-specific HTML pages.");
