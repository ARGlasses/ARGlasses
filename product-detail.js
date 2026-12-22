/* Cinematic product detail view. Reads the existing card and ARG_PRODUCTS data. */
(() => {
  "use strict";

  const start = () => {
    const gallery = document.querySelector(".product-viewport");
    const rail = gallery && gallery.querySelector(".rail");
    if (!gallery || !rail) return;

    const products = Array.isArray(window.ARG_PRODUCTS) ? window.ARG_PRODUCTS : [];
    const productsById = new Map(products.map(product => [product.id, product]));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const faviconLink = document.querySelector('link[rel~="icon"]');
    const originalFaviconHref = faviconLink && faviconLink.getAttribute("href");
    function setProductFaviconSpinning(active) {
      if (!faviconLink || !originalFaviconHref) return;
      faviconLink.setAttribute("href", active && !reducedMotion.matches
        ? "/images/favicon-spin.svg"
        : originalFaviconHref);
    }
    const isMobile = () => window.matchMedia("(max-width: 700px)").matches;
    const motionTime = () => reducedMotion.matches ? 40 : 980;
    const known = value => {
      if (value == null) return false;
      const text = String(value).trim();
      return Boolean(text) && !/^(—|–|-|n\/a|na|unknown|not stated(?: in source checked)?|not disclosed(?: in source checked)?|not published(?: in the official specification reviewed)?|not confirmed)$/i.test(text);
    };
    const categoryLabels = {
      display: "Display glasses",
      ai: "AI smart glasses",
      spatial: "Spatial / true AR",
      enterprise: "Enterprise AR"
    };
    const sections = [
      { title: "Overview", fields: [["Price / availability", "priceText"], ["US price source", "priceSource"], ["Price checked", "priceCheckedAt"]] },
      { title: "Display & optics", fields: [["Display technology", "display"], ["Resolution", "resolution"], ["Field of view", "fov"], ["Refresh rate", "refresh"], ["Brightness", "brightness"]] },
      { title: "Tracking & sensors", fields: [["Tracking", "tracking"]] },
      { title: "Cameras & audio", fields: [["Camera", "camera"], ["Audio", "audio"]] },
      { title: "Connectivity & compatibility", fields: [["Compatibility", "compatibility"]] },
      { title: "Battery & power", fields: [["Power / battery", "power"]] },
      { title: "Physical design & comfort", fields: [["Weight", "weight"], ["Prescription support", "prescription"]] }
    ];

    const layer = document.createElement("div");
    layer.className = "product-detail-layer";
    layer.id = "product-detail-layer";
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-modal", "true");
    layer.setAttribute("aria-hidden", "true");
    layer.setAttribute("aria-label", "Product details");
    layer.innerHTML = [
      '<div class="product-detail-backdrop"></div>',
      '<div class="product-detail-visual" aria-hidden="true"></div>',
      '<div class="product-detail-thumbnails" aria-label="More product photos"></div>',
      '<button class="product-detail-close" type="button" aria-label="Close product details">×</button>',
      '<div class="product-detail-content" tabindex="-1">',
      '  <p class="product-detail-eyebrow">AR GLASSES / PRODUCT DETAIL</p>',
      '  <h1 class="product-detail-heading"></h1>',
      '  <p class="product-detail-brand"></p>',
      '  <p class="product-detail-summary"></p>',
      '  <div class="product-detail-specs"></div>',
      '</div>'
    ].join("");
    document.body.appendChild(layer);

    const closeButton = layer.querySelector(".product-detail-close");
    const content = layer.querySelector(".product-detail-content");
    const heading = layer.querySelector(".product-detail-heading");
    const brand = layer.querySelector(".product-detail-brand");
    const summary = layer.querySelector(".product-detail-summary");
    const specs = layer.querySelector(".product-detail-specs");
    const visual = layer.querySelector(".product-detail-visual");
    let selectedCard = null;
    let activeUrlProduct = null;
    let selectedImage = null;
    let morphImage = null;
    let zoomLens = null;
    let closing = false;
    let closeTimer = 0;
    let revealAnimations = [];
    let restoreRevealControls = null;
    let restoreRevealTransitions = null;
    let controlsRevealTimer = 0;
    let imageSettleTimer = 0;
    let returnPreviewTimer = 0;
    let originImageRect = null;
    let previousBodyOverflow = "";
    let suppressCardHoverUntilInput = false;

    function releaseSuppressedCardHover() {
      if (!suppressCardHoverUntilInput) return;
      suppressCardHoverUntilInput = false;
      gallery.classList.remove("suppress-card-hover");
    }
    document.addEventListener("pointermove", releaseSuppressedCardHover, { passive: true });
    document.addEventListener("keydown", releaseSuppressedCardHover, true);

    function addSpecSection(section, product) {
      const rows = section.fields.filter(([, key]) => known(product[key]));
      if (!rows.length) return;
      const sectionElement = document.createElement("section");
      sectionElement.className = "product-detail-spec-section";
      const title = document.createElement("h2");
      title.className = "product-detail-section-title";
      title.textContent = section.title;
      sectionElement.appendChild(title);
      rows.forEach(([label, key]) => {
        const row = document.createElement("div");
        row.className = "product-detail-spec-row";
        const name = document.createElement("span");
        name.className = "product-detail-spec-label";
        name.textContent = label;
        const value = document.createElement("span");
        value.className = "product-detail-spec-value";
        if (key === "priceSource") {
          const link = document.createElement("a");
          link.href = String(product[key]).trim();
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "Open US manufacturer / store page";
          value.appendChild(link);
        } else {
          value.textContent = String(product[key]).trim();
        }
        row.append(name, value);
        sectionElement.appendChild(row);
      });
      specs.appendChild(sectionElement);
    }

    // Additional product-only images researched from manufacturer stores and product listings.
    // The carousel image remains the PDP's default and is never overwritten.
    const extraProductImages = {
      "xreal-one-pro": ["https://us.shop.xreal.com/cdn/shop/files/Gina-AMZ-00-_-06.jpg?v=1797837901&width=1200", "https://us.shop.xreal.com/cdn/shop/files/R-6V-N-Gina-04.png?v=1769153422&width=1200", "https://us.shop.xreal.com/cdn/shop/files/R-6V-N-Gina-01.png?v=1769153422&width=1200", "https://us.shop.xreal.com/cdn/shop/files/R-6V-N-Gina-03.png?v=1769153422&width=1200", "https://us.shop.xreal.com/cdn/shop/files/R-6V-N-Gina-05.png?v=1769153422&width=1200"],
      "xreal-1-pro-plus": ["https://cdn.shopify.com/s/files/1/0832/4671/1067/files/6bbc8dab2a5135ee002f9abe639bf58f.jpg?v=1792049592", "https://cdn.shopify.com/s/files/1/0832/4671/1067/files/20261012-100844.jpg?v=1792049592", "https://cdn.shopify.com/s/files/1/0832/4671/1067/files/49c4a9f2d22c00f14c82fb4293fb62cc.jpg?v=1792049612"],
      "rayneo-x3-pro": ["https://prcdn.freetls.fastly.net/release_image/90434/14/90434-14-e82f89bd9bb8ecd954f84e33e20da1fe-750x946.jpg?auto=webp&fit=bounds&format=jpeg&height=1260&width=2400", "https://jp.rayneo.com/cdn/shop/files/51475.png?v=1768876138"],
      "meta-rayban-display": ["https://d29szjachogqwa.cloudfront.net/videos/user-uploaded/meta_display_group_black.jpg", "https://cdn.mgig.fr/2026/01/mg-91343b6d-w2504-w828-w1300.jpg"],
      "snap-specs-2026": ["https://resizer.mail.ru/p/ac909786-5938-557e-afb7-20d735dcb17b/AQAKasuNfW99QGVlRdND-U-Tm2xB6eaMOVYYEUjs3dk4_iCTo8UgwntLUVixrY8eH5-q8qQJLa5YQxZdoIHrtl2i1O8.jpg", "https://media.wareable.com/images/featured-big/2026/06/snap-specs-2026.jpg"],
      "even-g2": ["https://www.amon-mehrsehen.de/assets/img/even-realities/even-realities-styles.webp", "https://www.eurooptica.com/cdn/shop/files/even-g2-a-gray-02.jpg?v=1771847661&width=1600", "https://s.yimg.com/lo/mysterio/api/4c352b99d45aecd02aca63f9e7cd11d0cd5741d921cbf5fe14acb18da7fbd1e7/lightyear_networkapi/resizefill_w960%3Bquality_80%3Bformat_webp/https%3A/media.zenfs.com/en/gadget_review_articles_822/f58de19a774b2ee006e73cd8dd75affe.jpg"],
      "halliday-g2": ["https://cdn.shopify.com/s/files/1/0885/7557/4317/files/og.jpg?v=1784615431", "https://down-tw.img.susercontent.com/file/tw-11134207-820lf-mmlbxthxvbba0d"],
      "xreal-project-aura": ["https://cdn.mos.cms.futurecdn.net/ZMnVe2ZdCf8TYieDQSfoKZ-1280-80.jpg", "https://www.ces.tech/media/bwipdjhs/v2_2026_xrealprojectaura-confidential-project-aura-xreal-tt-1.jpg?format=webp&height=843&quality=80&width=1500"],
      "rayneo-air-4-pro": ["https://eu.rayneo.com/cdn/shop/files/air-4-pro.png?v=1782963757&width=2000", "https://www.powerplanetonline.com/cdnassets/products/105353/rayneo-air-4-pro-ar-glasses-vista-6_ad_l.webp"],
      "rayneo-gt-max": ["https://www.rayneo.com/cdn/shop/files/Frame_214721141954.png?v=1787908592&width=1280", "https://www.rayneo.com/cdn/shop/files/Frame_2147242414.png?v=1787910289&width=1280", "https://www.rayneo.com/cdn/shop/files/Frame_2147241954_4_370ecf4b-1f06-42fa-8476-be0b2c9452ba.png?v=1787817846&width=1280", "https://www.rayneo.com/cdn/shop/files/Frame_2147241954_2_4d044a04-5f46-4449-a7f4-bf85eb9aa6e3.png?v=1787193291&width=1280", "https://www.rayneo.com/cdn/shop/files/Frame_2147241954_3_10bb1467-54af-4132-8863-5a1f3022cc58.png?v=1787193290&width=1280"],
      "rokid-max-2": ["https://global.rokid.com/cdn/shop/files/002_83168caf-e375-4705-bad4-7cbeedc9a275_1440x.jpg?v=1750232620", "https://gadgets.com.ua/files/products/615nAJRDTAL.1000x.webp"],
      "xreal-1s": ["https://jp.shop.xreal.com/cdn/shop/files/20251125-194157.jpg?v=1769655186&width=990", "https://unboundxr.nl/media/catalog/product/cache/00b36ac9b7793203443e8a5a49fd8f5f/1/0/1000.webp"],
      "xreal-one": ["https://jp.shop.xreal.com/cdn/shop/files/00_be6c9df7-b1c4-4490-82fd-d10d37e8bbe9.jpg?v=1755171464&width=1066", "https://jp.shop.xreal.com/cdn/shop/files/R-6V-N-GF-02.png?v=1733476121"],
      "oakley-meta-vanguard": ["https://cdn.shoplightspeed.com/shops/634319/files/73306607/1024x1024x2/oakley-meta-vanguard-ai-glasses.jpg", "https://lojabrmetaverso.com.br/cdn/shop/files/Oculos_Oakley_Meta_Vanguard_Black_Prizm_24K_1_1600x.png?v=1762982937"],
      "solos-airgo-v2": ["https://solosglasses.com/cdn/shop/files/1_3_99a0c5ed-6100-499d-be54-d0a5910e5784.png?v=1776418484&width=1214", "https://solosglasses.com/cdn/shop/files/1_3_7.png?v=1776418484&width=1214", "https://solosglasses.com/cdn/shop/files/1_4_2.png?v=1782706780&width=1214"],
      "meta-glasses": ["https://cdn.sanity.io/images/r9400t60/production/f91ef4c0f9863cd40cf53bd1701532ba43b746d9-1936x1046.webp?auto=format&fit=max&q=75&w=3840", "https://www.notebookcheck.com/fileadmin/Notebooks/News/_nc5/Meta-Glasses-in-capri-and-Nova-styles.jpg"],
      "rokid-glasses": ["https://ksp.co.il/shop/items/512/465044.jpg", "https://thumb.pccomponentes.com/w-530-530/articles/1102/11024605/6637-rokid-gafas-inteligentes-realidad-aumentada-pantalla-optica-dual-camara-integrada-interaccion-manos-libres-impulsada-por-ia-5fdd8a9f-f5f4-4b74-b0a0-06d82b60f068.jpg"],
      "rayneo-io": ["https://www.rayneo.com/cdn/shop/files/iO_e2fc2f59-9c58-4ee0-a9e7-e4fa37159020.png?v=1792571647&width=1200", "https://www.rayneo.com/cdn/shop/files/iO_35d556fc-4a3b-459f-838b-dd37aad44fc3.png?v=1788345969&width=1200", "https://www.rayneo.com/cdn/shop/files/iO_71f69756-8c51-4d7e-b075-dfa2b8ad5ffb.png?v=1788345969&width=1200"],
      "realwear-navigator-520": ["https://shop.realwear.com/cdn/shop/files/127128_0.png?v=1779278187&width=1600", "https://shop.realwear.com/cdn/shop/files/127128_1.png?v=1779270389&width=1600", "https://shop.realwear.com/cdn/shop/files/127128_2.png?v=1779270389&width=1600", "https://shop.realwear.com/cdn/shop/files/127128_3.png?v=1779270389&width=1600", "https://shop.realwear.com/cdn/shop/files/127128_4.png?v=1779270389&width=1600"],
      "magic-leap-2": ["https://immersive-display.com/5115-home_default/magic-leap-2.jpg", "https://vr-expert.com/wp-content/uploads/2022/10/Magic-Leap-2-VR-Expert-Front.png.webp", "https://images.squarespace-cdn.com/content/v1/51d0810fe4b09d5758470dbc/f19f8c0f-f8d5-4252-a112-3136501fd6de/ML_Generic_Hero_Jessica_035_v006.jpg?format=1500w"],
      "viture-luma-ultra": ["https://cdn.shopify.com/s/files/1/0762/8760/7065/files/P6S_16.jpg?v=1762503453", "https://www.viture.com/_next/image?q=90&url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0762%2F8760%2F7065%2Ffiles%2FP6C_01_0bfbcccb-1195-4569-bb18-be9ef72fcf7c.jpg%3Fv%3D1761020832&w=3840"],
      "rog-xreal-r1": ["https://prcdn.freetls.fastly.net/release_image/70978/276/70978-276-ea5b84ddd303144d25424baa903335fe-1920x1280.jpg?auto=webp&bg-color=fff&fit=bounds&format=jpeg&height=1350&quality=85%2C65&width=1950", "https://mma.prnewswire.com/media/2854635/XREAL__ROG_XREAL_R1_AR_Gaming_Glasses.jpg?p=twitter"],
      "rokid-ai-style": ["https://gizmodo.com/app/uploads/2025/12/Rokid-Ai-Glasses-Style-1-960x648.jpg", "https://global.rokid.com/cdn/shop/files/001_4.jpg?v=1768896250&width=533", "https://bigmag.ua/image/cache/catalog/image/Product/Smart%20glasses/Rokid%20AI%20Glasses%20Style/1-2000x2000.jpg"],
      "rayban-meta-gen2": ["https://www.abbotoptical.com/cdn/shop/files/0RW4006__601_71__P21__shad__qt_1280x640.png?v=1743624799"],
      "rayban-meta-gen3": ["https://images2.ray-ban.com/prod-onecp-record-files/pieyewear/376018dd-5ec1-4bee-9875-b475007820b9/0RW4011__601S1M__P21__shad__al31.png?bgc=%23f2f2f2&impolicy=RB_Product_clone&width=720", "https://cdn.prod.website-files.com/6a6047da360d49e73ae73b1d/6ab47d7dbeb68199ac8ddbb9_6ab47cd9f376968df63f1166_company-ray-ban-meta-gen3-wayfarer.webp"],
      "google-samsung-intelligent-eyewear": ["https://img.republicworld.com/all_images/2026/05/google-1779268857346-1280x720.webp", "https://pbs.twimg.com/media/HItnZRua0AADhmk.jpg"],
      "vuzix-z100": ["https://cdn.document360.io/145d3e98-f261-4647-862d-3fcef675637b/Images/Documentation/Z100.jpg", "https://www.notebookcheck.org/fileadmin/Notebooks/News/_nc4/2024-01-11-Vuzix-Z100-b.jpg"],
      "vuzix-m400": ["https://mma.prnewswire.com/media/1392828/Vuzix_Corporation_M400.jpg?p=twitter", "https://static.wixstatic.com/media/0ba219_c5dff4ec88c14b1a93aaf37f1678c21d~mv2.png/v1/fill/w_504%2Ch_504%2Cal_c%2Cusm_0.66_1.00_0.01/0ba219_c5dff4ec88c14b1a93aaf37f1678c21d~mv2.png"],
      "vuzix-blade-2": ["https://www.altis.com.tr/wp-content/uploads/2022/12/blade2-10.webp", "https://www.vuzix.com/cdn/shop/products/Blade-ALpng-HighLQuarter_b3378373-9c93-48fe-89f5-9aa835c54d03.png?v=1687370745"],
      "epson-moverio-bt-45cs": ["https://iprsoftwaremedia.com/108/files/20237/64dd05a33d63320691b59e2f_Moverio_BT-45CS_Product_07/Moverio_BT-45CS_Product_07_c877130c-c540-49cf-a5ac-e64fe5a8a71c-prv.jpg", "https://mediaserver.goepson.com/adaptivemedia/rendition?assetDescr=BT-45CS_HB04_1&clid=SAPDAM&id=e35918ab78a96c144e21ea620049580758f7aebe&prclid=banner&prid=1200Wx1200H&vid=e35918ab78a96c144e21ea620049580758f7aebe"],
      "realwear-navigator-z1": ["https://www.sourcesecurity.com/img/news/920/realwear-introduces-next-gen-intrinsically-safe-wearable-for-frontline-workers-to-harness-safety-ai-thermal-vision-and-5g-innovation-920x533.jpg", "https://www.rugged-experts.com/media/catalog/product/cache/42ee5419a3dc6b72dddffd92afdedd6a/r/e/realwear_navigator_z1_7_1.png"],
      "apple-vision-pro": ["https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/apple-vision-pro-m5.png", "https://rebro-store.ru/upload/iblock/244/4s5q68otkls1uol5a7dad07nzz640jeb.jpg"],
      "viture-beast": ["https://dl.lnwfile.com/it8jb7.webp", "https://cdn.shopify.com/s/files/1/0762/8760/7065/files/R6_19_aa54ec49-46ec-4a92-a115-9fd3381f5e5e.jpg?v=1754188686"],
      "viture-luma-cyber": ["https://cdn.shopify.com/s/files/1/0024/9803/5810/files/890768-Product-0-I-639093139208111694.jpg?v=1773717185", "https://bigmag.ua/image/cache/catalog/image/Product/Smart%20glasses/VITURE%20x%20Cyberpunk%202077%20Luma%20Cyber%20XR%20Glasses/1-2000x2000.jpg"],
      "viture-luma": ["https://shop.viture.com/cdn/shop/files/P6C_10.jpg?v=1754122996"],
      "viture-pro-xr": ["https://cdn.shopify.com/s/files/1/0762/8760/7065/files/N6P_15.jpg?v=1737536566", "https://cdn.shopify.com/s/files/1/0762/8760/7065/files/N6P_17.jpg?v=1737536566"],
      "even-g1": ["https://ifdalivestorage.blob.core.windows.net/user-uploads/1141323/680098/aa8ee79a-4283-43a2-b5ed-88e4191681f7/er_web_desktop_-_model_1000.png", "https://aitooltesting.com/_astro/even-realities-g1.DQ-t1LY5_ZsSq1J.webp"],
      "vive-eagle": ["https://myhtcstore.vive.com/media/catalog/product/cache/c0ccb1ce4a3eb7021046f367f29b30ff/e/a/eae_l6_black_clearlens_2.png"],
      "rayneo-x2": ["https://www.rayneo.com/cdn/shop/products/Untitleddesign_6.jpg?v=1774235512&width=800", "https://www.rayneo.com/cdn/shop/products/Untitleddesign_7.jpg?v=1754463491&width=800"],
      "viture-luma-pro": ["https://static4.megadron.pl/hpeciai/3c8b0540f1a82f0fc54c6eb238433448/pol_pl_Okulary-VITURE-XR-Luma-Pro-32569_4.webp", "https://unboundxr.fr/media/catalog/product/cache/00b36ac9b7793203443e8a5a49fd8f5f/v/i/viture_tumbp6_01.jpg"],
      "viture-pro-2": ["https://www.viture.com/_next/image?q=90&url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0762%2F8760%2F7065%2Ffiles%2FCl_N6P_BK_01.jpg%3Fv%3D1732280187&w=3840", "https://cdn.shopify.com/s/files/1/0760/5262/7713/files/viture-pro-2-usb-c-connector.webp?v=1789542790"],
      "vuzix-shield": ["https://assets-eu-01.kc-usercontent.com/8ff24b0e-57a3-0157-62d1-fa4ac9734eb5/96925aec-84e8-473b-befd-3964e46ac431/test-vuzix-shield-bifocal-smart-glasses.jpg?auto=format&lossless=true&q=90&w=828"],
    };

    function renderDetails(card) {
      // Each product opens from the top, even when the previous product's
      // specification panel was left part-way down.
      content.scrollTop = 0;
      content.scrollLeft = 0;
      const id = card.dataset.productId;
      const product = productsById.get(id) || {};
      const cardTitle = card.querySelector(".story-title");
      const cardKicker = card.querySelector(".story-kicker");
      const cardTeaser = card.querySelector(".story-teaser");
      const titleText = product.name || card.dataset.productName || (cardTitle && cardTitle.textContent.trim()) || "Product";
      const brandText = product.brand || card.dataset.brand || (cardKicker && cardKicker.childNodes[0] && cardKicker.childNodes[0].textContent.trim()) || "";
      // Put the manufacturer in the main heading unless the model name
      // already contains every meaningful part of the manufacturer name.
      const manufacturerTokens = String(brandText || "").toLocaleLowerCase().match(/[a-z0-9]+/g) || [];
      const modelTokens = String(titleText || "").toLocaleLowerCase().match(/[a-z0-9]+/g) || [];
      const modelTokenSet = new Set(modelTokens);
      const manufacturerAlreadyInName = manufacturerTokens.length > 0 &&
        manufacturerTokens.every(token => modelTokenSet.has(token));
      heading.textContent = brandText && !manufacturerAlreadyInName
        ? brandText + " " + titleText
        : titleText;
      const categoryText = categoryLabels[product.category || card.dataset.category] || "";
      brand.textContent = categoryText;
      const summaryText = product.summary || (cardTeaser && cardTeaser.textContent.trim()) || "";
      // Include the manufacturer in the expanded description itself, not only
      // in the separate brand line. Avoid repeating it when the summary already names it.
      const manufacturerInSummary = brandText && summaryText.toLocaleLowerCase().includes(brandText.toLocaleLowerCase());
      summary.textContent = brandText && !manufacturerInSummary
        ? "Manufacturer: " + brandText + ". " + summaryText
        : summaryText;
      specs.replaceChildren();
      sections.forEach(section => addSpecSection(section, product));
      const meta = document.createElement("p");
      meta.className = "product-detail-year";
      meta.textContent = known(product.year) ? "Introduced " + String(product.year) : "";
      if (meta.textContent) specs.prepend(meta);
      content.scrollTop = 0;
      content.scrollLeft = 0;
    }

    function renderImageChoices(card) {
      const tray = layer.querySelector(".product-detail-thumbnails");
      tray.replaceChildren();
      const urls = extraProductImages[card.dataset.productId] || [];
      if (!urls.length) {
        tray.hidden = true;
        return;
      }
      tray.hidden = false;
      const original = card.querySelector("img.bg");
      const choices = [{ src: original.currentSrc || original.src, alt: original.alt || heading.textContent + " main product photo", main: true }, ...urls.map((src, i) => ({ src, alt: heading.textContent + " additional product photo " + (i + 1), main: false }))];
      // Hover is a temporary preview; only click changes the committed selection.
      let selectedSrc = choices[0].src;
      const showImage = src => {
        if (morphImage) morphImage.src = src;
        if (zoomLens) zoomLens.style.backgroundImage = 'url("' + src + '")';
      };
      choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "product-detail-thumbnail";
        button.setAttribute("aria-label", choice.main ? "Show original main product photo" : "Show additional product photo " + index);
        button.setAttribute("aria-pressed", index === 0 ? "true" : "false");
        const thumb = document.createElement("img");
        thumb.src = choice.src;
        thumb.alt = choice.alt;
        thumb.loading = "lazy";
        // Remove failed thumbnails instead of leaving broken image tiles in the detail gallery.
        thumb.addEventListener("error", () => {
          button.remove();
          if (!tray.querySelector(".product-detail-thumbnail")) tray.hidden = true;
        }, { once: true });
        button.appendChild(thumb);
        button.addEventListener("pointerenter", event => {
          if (event.pointerType === "mouse" || event.pointerType === "pen") showImage(choice.src);
        });
        button.addEventListener("pointerleave", event => {
          if (event.pointerType === "mouse" || event.pointerType === "pen") showImage(selectedSrc);
        });
        button.addEventListener("click", () => {
          selectedSrc = choice.src;
          showImage(selectedSrc);
          tray.querySelectorAll("button").forEach(item => item.setAttribute("aria-pressed", "false"));
          button.setAttribute("aria-pressed", "true");
        });
        tray.appendChild(button);
      });
    }

    function imageRect(image) {
      const rect = image.getBoundingClientRect();
      return {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
      };
    }

    function setImageRect(image, rect) {
      image.style.left = rect.left + "px";
      image.style.top = rect.top + "px";
      image.style.width = rect.width + "px";
      image.style.height = rect.height + "px";
    }

    function hideImageZoom() {
      if (zoomLens) zoomLens.classList.remove("is-visible");
    }

    function updateImageZoom(event) {
      // The magnifier is deliberately desktop-only; touch and coarse pointers
      // keep the existing image/detail interaction unchanged.
      if (!zoomLens || !morphImage ||
          !window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)").matches ||
          event.pointerType === "touch") return;

      const rect = morphImage.getBoundingClientRect();
      const sourceWidth = morphImage.naturalWidth || (selectedImage && selectedImage.naturalWidth);
      const sourceHeight = morphImage.naturalHeight || (selectedImage && selectedImage.naturalHeight);
      if (!sourceWidth || !sourceHeight) return;

      // Match the image's actual object-fit: contain drawing area, not the
      // potentially taller rectangular element surrounding it.
      const fitScale = Math.min(rect.width / sourceWidth, rect.height / sourceHeight);
      const drawnWidth = sourceWidth * fitScale;
      const drawnHeight = sourceHeight * fitScale;
      const drawnLeft = rect.left + (rect.width - drawnWidth) / 2;
      const drawnTop = rect.top + (rect.height - drawnHeight) / 2;
      const pointerX = event.clientX;
      const pointerY = event.clientY;

      if (pointerX < drawnLeft || pointerX > drawnLeft + drawnWidth ||
          pointerY < drawnTop || pointerY > drawnTop + drawnHeight) {
        hideImageZoom();
        return;
      }

      const lensSize = 220;
      const zoom = 2;
      const panelWidth = window.innerWidth * .46;
      const maxLeft = Math.max(12, panelWidth - lensSize - 12);
      const maxTop = Math.max(84, window.innerHeight - lensSize - 12);
      const lensLeft = Math.min(maxLeft, Math.max(12, pointerX - lensSize / 2));
      const lensTop = Math.min(maxTop, Math.max(84, pointerY - lensSize / 2));

      zoomLens.style.left = lensLeft + "px";
      zoomLens.style.top = lensTop + "px";
      zoomLens.style.backgroundImage = 'url("' + (morphImage.currentSrc || morphImage.src) + '")';
      zoomLens.style.backgroundSize = (drawnWidth * zoom) + "px " + (drawnHeight * zoom) + "px";
      zoomLens.style.backgroundPosition =
        (lensSize / 2 - (pointerX - drawnLeft) * zoom) + "px " +
        (lensSize / 2 - (pointerY - drawnTop) * zoom) + "px";
      zoomLens.classList.add("is-visible");
    }

    function targetImageRect() {
      if (window.matchMedia("(max-width: 700px)").matches) {
        return {
          left: window.innerWidth * .08,
          top: window.innerHeight * .045,
          width: window.innerWidth * .84,
          height: window.innerHeight * .31
        };
      }
      // Reserve a slim left rail for the vertical thumbnail gallery.
      const left = window.innerWidth >= 1100 ? window.innerWidth * .105 : window.innerWidth * .15;
      const top = window.innerHeight * .14;
      const width = window.innerWidth >= 1100 ? window.innerWidth * .31 : window.innerWidth * .26;
      return { left, top: window.innerHeight * .16, width, height: window.innerHeight * .64 };
    }

    function cancelGalleryReveal() {
      if (controlsRevealTimer) window.clearTimeout(controlsRevealTimer);
      if (returnPreviewTimer) window.clearTimeout(returnPreviewTimer);
      returnPreviewTimer = 0;
      gallery.classList.remove("product-detail-return-preview");
      controlsRevealTimer = 0;
      revealAnimations.forEach(animation => {
        try { animation.cancel(); } catch (_) {}
      });
      revealAnimations = [];
      if (restoreRevealControls) {
        restoreRevealControls();
        restoreRevealControls = null;
      }
      if (restoreRevealTransitions) {
        restoreRevealTransitions();
        restoreRevealTransitions = null;
      }
      gallery.classList.remove("product-detail-revealing", "product-detail-revealing-rest", "product-detail-revealing-controls");
      gallery.querySelectorAll(".product-detail-return-preview-card").forEach(card => card.classList.remove("product-detail-return-preview-card"));
      gallery.querySelectorAll(".product-detail-return-target").forEach(card => {
        card.classList.remove("product-detail-return-target", "product-detail-return-target-visible");
      });
      gallery.querySelectorAll(".rail > .story").forEach(card => {
        card.style.removeProperty("--pdp-reveal-delay");
      });
    }

    function openDetails(card, fromHistory = false) {
      if (closing || layer.classList.contains("is-active")) return;
      cancelGalleryReveal();
      const image = card.querySelector("img.bg");
      if (!image) return;
      selectedCard = card;
      selectedImage = image;
      setProductFaviconSpinning(true);
      activeUrlProduct = card.dataset.productId || "";
      if (!fromHistory && activeUrlProduct) {
        const url = new URL(window.location.href);
        url.pathname = "/products/" + encodeURIComponent(activeUrlProduct);
        url.search = "";
        url.hash = "";
        window.history.pushState({ ...(window.history.state || {}), argProductDetail: activeUrlProduct }, "", url);
      }
      renderDetails(card);
      renderImageChoices(card);
      layer.classList.remove("is-image-settled");
      if (imageSettleTimer) window.clearTimeout(imageSettleTimer);
      imageSettleTimer = 0;

      morphImage = document.createElement("img");
      morphImage.className = "product-detail-morph-image";
      morphImage.alt = image.alt || heading.textContent + " product image";
      morphImage.src = image.currentSrc || image.src;
      const startRect = imageRect(image);
      originImageRect = startRect;
      setImageRect(morphImage, startRect);
      layer.appendChild(morphImage);
      // Keep the detail hero on this exact product if any remote image fails.
      // Retry only this product's declared fallback/gallery assets; never substitute another model.
      const imageCandidates = [image.dataset.fallbackSrc, ...(extraProductImages[card.dataset.productId] || [])].filter(Boolean);
      const attemptedImageUrls = new Set([morphImage.src]);
      morphImage.addEventListener("error", () => {
        const next = imageCandidates.find(src => {
          const normalized = new URL(src, document.baseURI).href;
          if (attemptedImageUrls.has(normalized)) return false;
          attemptedImageUrls.add(normalized);
          return true;
        });
        if (next) {
          morphImage.src = next;
        } else {
          morphImage.style.opacity = "0";
        }
      });

      if (zoomLens) zoomLens.remove();
      zoomLens = document.createElement("div");
      zoomLens.className = "product-detail-zoom-lens";
      zoomLens.setAttribute("aria-hidden", "true");
      layer.appendChild(zoomLens);
      morphImage.addEventListener("pointerenter", updateImageZoom);
      morphImage.addEventListener("pointermove", updateImageZoom);
      morphImage.addEventListener("pointerleave", hideImageZoom);

      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      layer.setAttribute("aria-hidden", "false");
      layer.classList.add("is-active");
      content.scrollTop = 0;
      content.scrollLeft = 0;

      requestAnimationFrame(() => {
        gallery.classList.add("product-detail-open");
        requestAnimationFrame(() => {
          // Reassert the top position after the new product's layout has
          // been painted, avoiding restoration of the previous product's scroll.
          content.scrollTop = 0;
          content.scrollLeft = 0;
          if (morphImage) setImageRect(morphImage, targetImageRect());
          // Reveal the information column only after the image has completed its travel.
          imageSettleTimer = window.setTimeout(() => {
            layer.classList.add("is-image-settled");
            imageSettleTimer = 0;
          }, reducedMotion.matches ? 60 : 980);
          window.setTimeout(() => closeButton.focus({ preventScroll: true }), motionTime() * .55);
        });
      });
    }

    function finishClose() {
      const thumbnailTray = layer.querySelector(".product-detail-thumbnails");
      thumbnailTray.hidden = true;
      thumbnailTray.replaceChildren();
      layer.classList.remove("is-active", "is-closing");
      layer.setAttribute("aria-hidden", "true");
      setProductFaviconSpinning(false);
      if (morphImage) morphImage.remove();
      morphImage = null;
      if (zoomLens) zoomLens.remove();
      zoomLens = null;
      gallery.classList.add("suppress-card-hover");
      suppressCardHoverUntilInput = true;

      const returnTarget = selectedCard && selectedCard.isConnected ? selectedCard : null;
      if (window.__argHomeSearchOpenedDetail) {
        window.__argHomeSearchOpenedDetail = false;
        if (typeof window.__resetGalleryHomePosition === "function") window.__resetGalleryHomePosition();
      }
      const cards = Array.from(rail.querySelectorAll(":scope > .story"));
      const targetIndex = returnTarget ? cards.indexOf(returnTarget) : -1;

      // Save the gutter controls' existing inline styles, then hold them
      // invisible while the card animations run. No gallery-wide state class
      // is toggled at the end, so the carousel never snaps back to base styles.
      const gutterControls = Array.from(gallery.querySelectorAll(
        ":scope > .arrow, :scope > .dots, :scope > #comparison-preview, :scope > .manufacturer-filter"
      )).map(element => ({
        element,
        opacity: [element.style.getPropertyValue("opacity"), element.style.getPropertyPriority("opacity")],
        visibility: [element.style.getPropertyValue("visibility"), element.style.getPropertyPriority("visibility")],
        pointerEvents: [element.style.getPropertyValue("pointer-events"), element.style.getPropertyPriority("pointer-events")],
        transition: [element.style.getPropertyValue("transition"), element.style.getPropertyPriority("transition")]
      }));
      const restore = (element, property, saved) => {
        if (saved[0]) element.style.setProperty(property, saved[0], saved[1]);
        else element.style.removeProperty(property);
      };
      restoreRevealControls = () => gutterControls.forEach(item => {
        restore(item.element, "opacity", item.opacity);
        restore(item.element, "visibility", item.visibility);
        restore(item.element, "pointer-events", item.pointerEvents);
        restore(item.element, "transition", item.transition);
      });
      gutterControls.forEach(({element}) => {
        element.style.setProperty("opacity", "0", "important");
        element.style.setProperty("visibility", "hidden", "important");
        element.style.setProperty("pointer-events", "none", "important");
        element.style.setProperty("transition", "none", "important");
      });

      // Suppress the PDP's CSS opacity transitions on the rail/cards before
      // removing its open state. Otherwise CSS transitions compete with the
      // per-card animations and fade the whole carousel as one layer.
      const transitionElements = [rail, ...cards].map(element => ({
        element,
        transition: [element.style.getPropertyValue("transition"), element.style.getPropertyPriority("transition")]
      }));
      restoreRevealTransitions = () => transitionElements.forEach(({element, transition}) => {
        if (transition[0]) element.style.setProperty("transition", transition[0], transition[1]);
        else element.style.removeProperty("transition");
      });
      transitionElements.forEach(({element}) => element.style.setProperty("transition", "none", "important"));

      // Create the complete card animation set before revealing the carousel.
      // Web Animations owns each opacity transition, avoiding CSS class cleanup
      // that previously caused a second visible style/layout jump.
      const reduced = reducedMotion.matches;
      const cardAnimations = cards.map((card, index) => ({ card, index })).filter(({card}) => card !== returnTarget).map(({card, index}) => {
        const isTarget = card === returnTarget;
        const distance = returnTarget ? Math.abs(index - targetIndex) : 0;
        const delay = reduced || isTarget ? 0 : Math.min(distance * 115, 1100);
        return card.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          {
            duration: reduced ? 1 : (isTarget ? 360 : 480),
            delay,
            easing: "ease",
            fill: "both"
          }
        );
      });
      revealAnimations = cardAnimations;

      // Show the gutter controls as soon as the final staggered card group
      // begins fading in, rather than waiting for that group's fade to finish.
      const finalCardDelay = reduced || targetIndex < 0
        ? 0
        : Math.min(Math.max(targetIndex, cards.length - 1 - targetIndex) * 115, 1100);
      controlsRevealTimer = window.setTimeout(() => {
        controlsRevealTimer = 0;
        if (restoreRevealControls) {
          restoreRevealControls();
          restoreRevealControls = null;
        }
      }, Math.max(0, finalCardDelay - (reduced ? 0 : 400)));

      // Removing the PDP state and starting animations happen in the same
      // task, so the browser never paints the unanimated catalogue in between.
      gallery.classList.remove("product-detail-open", "product-detail-return-preview");
      if (returnTarget) returnTarget.classList.remove("product-detail-return-preview-card");
      document.body.style.overflow = previousBodyOverflow;
      closing = false;
      if (selectedImage && selectedImage.isConnected) selectedImage.focus({ preventScroll: true });
      selectedCard = null;
      selectedImage = null;
      originImageRect = null;

      Promise.all(cardAnimations.map(animation => animation.finished.catch(() => undefined))).then(() => {
        if (revealAnimations !== cardAnimations) return;
        // End each animation at its natural base opacity (1) before controls
        // start. Cancelling a finished fill effect causes no visual change.
        cardAnimations.forEach(animation => {
          try { animation.cancel(); } catch (_) {}
        });
        revealAnimations = [];
        if (restoreRevealTransitions) {
          restoreRevealTransitions();
          restoreRevealTransitions = null;
        }

      });
    }

    function closeDetails(fromHistory = false) {
      if (!layer.classList.contains("is-active") || closing) return;
      if (!fromHistory && activeUrlProduct) {
        if (window.history.state && window.history.state.argProductDetail === activeUrlProduct) {
          window.history.back();
          return;
        }
        const url = new URL(window.location.href);
        url.pathname = "/";
        url.search = "";
        url.hash = "";
        window.history.replaceState(window.history.state, "", url);
      }
      activeUrlProduct = null;
      closing = true;
      if (imageSettleTimer) window.clearTimeout(imageSettleTimer);
      imageSettleTimer = 0;
      layer.classList.remove("is-image-settled");
      hideImageZoom();
      // Return the transition image to the card's original photo before it
      // animates back, so it matches the carousel image at the end of closing.
      if (morphImage && selectedImage) {
        const originalSrc = selectedImage.currentSrc || selectedImage.src;
        morphImage.src = originalSrc;
        morphImage.alt = selectedImage.alt || morphImage.alt;
      }
      // Hide and clear thumbnails as soon as close is requested; they must
      // never remain visible when the catalogue is revealed underneath.
      const thumbnailTray = layer.querySelector(".product-detail-thumbnails");
      thumbnailTray.hidden = true;
      thumbnailTray.replaceChildren();
      if (closeTimer) window.clearTimeout(closeTimer);
      layer.classList.add("is-closing");

      // Restore the page's original viewport width first. The source card can
      // move slightly when the scrollbar returns, so measure its live rectangle
      // after layout settles rather than reusing the (possibly hovered/scaled)
      // rectangle captured when the image was first clicked.
      document.body.style.overflow = previousBodyOverflow;
      // Disable the hovered-card image scale before measuring the return target.
      // Otherwise the underlying card can snap back to its hover transform
      // when the transition image is removed at the end of the animation.
      gallery.classList.add("suppress-card-hover");
      suppressCardHoverUntilInput = true;
      // Keep product-detail-open in place until finishClose(), so no cards
      // flash into view behind the returning transition image.

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (morphImage && selectedImage && selectedImage.isConnected) {
            originImageRect = imageRect(selectedImage);
            setImageRect(morphImage, originImageRect);
          }
        });
      });

      // Reveal the source card immediately beneath the returning morph image.
      // The image covers it while travelling, then fades to expose the card
      // already in place. Neighbour cards keep their later staggered reveal.
      if (selectedCard && selectedCard.isConnected) {
        gallery.classList.add("product-detail-return-preview");
        selectedCard.classList.add("product-detail-return-preview-card");
      }
      // Finish exactly when the return morph's 320ms lead-in + 920ms travel
      // completes. The previous extra 120ms hold made the overlay visibly
      // pop away after it had already landed on the source card.
      closeTimer = window.setTimeout(finishClose, reducedMotion.matches ? 60 : 1240);
    }

    rail.addEventListener("click", event => {
      // Desktop-only expanded detail interaction; mobile retains its original gallery behavior.
      if (isMobile() || event.defaultPrevented) return;
      const interactive = event.target.closest("a, button, input, select, textarea, [role='button']");
      if (interactive && !interactive.matches(".story img.bg")) return;
      const card = event.target.closest(".story");
      if (!card || !rail.contains(card)) return;
      openDetails(card);
    });

    function syncImageAccessibility() {
      rail.querySelectorAll(".story img.bg").forEach(image => {
        const card = image.closest(".story");
        if (isMobile()) {
          image.removeAttribute("tabindex");
          image.removeAttribute("role");
          image.removeAttribute("aria-haspopup");
          image.removeAttribute("aria-label");
          return;
        }
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-haspopup", "dialog");
        const name = card && (card.dataset.productName || card.querySelector(".story-title")?.textContent.trim());
        image.setAttribute("aria-label", "View details for " + (name || "product"));
      });
    }
    syncImageAccessibility();

    // Keep the magnifier and its instruction attached to the pointer on catalogue photos.
    const cardCursorHint = document.createElement("div");
    cardCursorHint.className = "product-card-cursor-hint";
    const cardCursorLabel = document.createElement("span");
    cardCursorLabel.className = "product-card-cursor-label";
    cardCursorLabel.textContent = "Click to view product details";
    cardCursorHint.appendChild(cardCursorLabel);
    cardCursorHint.setAttribute("aria-hidden", "true");
    document.body.appendChild(cardCursorHint);
    let cardCursorLabelTimer = 0;
    let hoveredCursorImage = null;
    function moveCardCursorHint(event) {
      cardCursorHint.style.left = event.clientX + "px";
      cardCursorHint.style.top = event.clientY + "px";
      cardCursorHint.classList.add("is-visible");
    }
    function hideCardCursorHint() {
      window.clearTimeout(cardCursorLabelTimer);
      cardCursorLabelTimer = 0;
      hoveredCursorImage = null;
      cardCursorHint.classList.remove("is-visible", "is-label-visible");
    }
    rail.addEventListener("pointerover", event => {
      if (isMobile() || !window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)").matches) return;
      const image = event.target.closest && event.target.closest(".story img.bg");
      if (!image || layer.classList.contains("is-active")) return;
      if (image === hoveredCursorImage) return;
      window.clearTimeout(cardCursorLabelTimer);
      hoveredCursorImage = image;
      cardCursorHint.classList.remove("is-label-visible");
      moveCardCursorHint(event);
      cardCursorLabelTimer = window.setTimeout(() => {
        if (hoveredCursorImage === image && cardCursorHint.classList.contains("is-visible") && !layer.classList.contains("is-active")) {
          cardCursorHint.classList.add("is-label-visible");
        }
      }, 250);
    });
    rail.addEventListener("pointermove", event => {
      if (!cardCursorHint.classList.contains("is-visible")) return;
      const image = event.target.closest && event.target.closest(".story img.bg");
      if (!image || layer.classList.contains("is-active")) {
        hideCardCursorHint();
        return;
      }
      if (image !== hoveredCursorImage) {
        window.clearTimeout(cardCursorLabelTimer);
        hoveredCursorImage = image;
        cardCursorHint.classList.remove("is-label-visible");
        cardCursorLabelTimer = window.setTimeout(() => {
          if (hoveredCursorImage === image && cardCursorHint.classList.contains("is-visible") && !layer.classList.contains("is-active")) {
            cardCursorHint.classList.add("is-label-visible");
          }
        }, 250);
      }
      moveCardCursorHint(event);
    });
    rail.addEventListener("pointerout", event => {
      const fromImage = event.target.closest && event.target.closest(".story img.bg");
      const toImage = event.relatedTarget && event.relatedTarget.closest && event.relatedTarget.closest(".story img.bg");
      if (fromImage && fromImage !== toImage) hideCardCursorHint();
    });

    // Delegate keyboard handling so rebuilt carousel cards remain interactive.
    rail.addEventListener("keydown", event => {
      const image = event.target.closest && event.target.closest(".story img.bg");
      if (isMobile() || !image || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      openDetails(image.closest(".story"));
    });

    closeButton.addEventListener("click", () => closeDetails());

    window.addEventListener("popstate", () => {
      const currentUrl = new URL(window.location.href);
      const productPathMatch = currentUrl.pathname.match(/^\/products\/([^/]+)\/?$/);
      const productId = productPathMatch ? decodeURIComponent(productPathMatch[1]) : currentUrl.searchParams.get("product");
      if (layer.classList.contains("is-active")) {
        if (productId && selectedCard && selectedCard.dataset.productId === productId) return;
        closeDetails(true);
      }
      if (productId) {
        const card = Array.from(rail.querySelectorAll(":scope > .story")).find(item => item.dataset.productId === productId);
        if (card) openDetails(card, true);
      }
    });

    // A shared product URL opens the existing detail transition after the catalogue is ready.
    const initialUrl = new URL(window.location.href);
    const initialProductPath = initialUrl.pathname.match(/^\/products\/([^/]+)\/?$/);
    const initialProductId = initialProductPath ? decodeURIComponent(initialProductPath[1]) : initialUrl.searchParams.get("product");
    if (initialProductId) {
      const initialCard = Array.from(rail.querySelectorAll(":scope > .story")).find(item => item.dataset.productId === initialProductId);
      if (initialCard) requestAnimationFrame(() => openDetails(initialCard, true));
    }
    layer.addEventListener("click", event => {
      if (event.target === layer || event.target === visual || event.target === content || event.target.classList.contains("product-detail-backdrop")) closeDetails();
    });
    document.addEventListener("keydown", event => {
      if (!layer.classList.contains("is-active")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeDetails();
      }
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      hideImageZoom();
      cardCursorHint.classList.remove("is-visible");
      syncImageAccessibility();
      if (morphImage && layer.classList.contains("is-active")) setImageRect(morphImage, targetImageRect());
    });
    window.addEventListener("pagehide", () => {
      setProductFaviconSpinning(false);
      if (closeTimer) window.clearTimeout(closeTimer);
      if (returnPreviewTimer) window.clearTimeout(returnPreviewTimer);
      if (imageSettleTimer) window.clearTimeout(imageSettleTimer);
      document.body.style.overflow = "";
    });
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
