(function () {
  if (window.__arglassesAssistantLoaded) return;
  window.__arglassesAssistantLoaded = true;

  const css = [
    '#arg-assistant-launch{position:fixed!important;left:auto!important;right:22px!important;top:auto!important;bottom:22px!important;z-index:2147483000!important;width:58px!important;min-width:58px!important;max-width:58px!important;height:58px!important;min-height:58px!important;max-height:58px!important;flex:0 0 58px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;white-space:nowrap!important;box-sizing:border-box!important;border:0;border-radius:50%!important;background:#075b91;color:#fff;padding:0!important;font:600 13px/1.2 Poppins,system-ui,sans-serif;box-shadow:0 8px 28px rgba(4,42,70,.25);cursor:pointer;visibility:visible!important;opacity:1!important}',
    '#arg-assistant-launch:hover{background:#064773;transform:translateY(-1px)}','#arg-assistant-launch svg{display:block;width:29px;height:29px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}',
    '#arg-assistant-panel{position:fixed;right:22px;bottom:82px;z-index:2147483000;width:min(340px,calc(100vw - 28px));height:min(590px,calc(100svh - 115px));display:none;flex-direction:column;background:#fff;border:1px solid #d8e1e9;border-radius:18px;box-shadow:0 18px 60px rgba(12,38,60,.24);overflow:hidden;font-family:Poppins,system-ui,sans-serif;color:#182636}',
    '#arg-assistant-panel.open{display:flex}',
    '#arg-assistant-panel *{box-sizing:border-box}',
    '.arg-assistant-head{position:relative;display:flex;align-items:center;justify-content:flex-start;min-height:52px;padding:14px 48px 14px 16px;background:#075b91;color:#fff}',
    '.arg-assistant-head strong{font-size:15px}.arg-assistant-head small{display:block;font-size:11px;opacity:.85;margin-top:2px}',
    '#arg-assistant-close{position:absolute!important;top:8px!important;right:10px!important;left:auto!important;bottom:auto!important;display:flex!important;align-items:center!important;justify-content:center!important;width:32px!important;height:32px!important;min-width:32px!important;min-height:32px!important;margin:0!important;padding:0!important;border:0;background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer}',
    '#arg-assistant-messages{flex:1;overflow:auto;padding:15px;background:#f6f9fb;display:flex;flex-direction:column;gap:11px}',
    '.arg-assistant-msg{max-width:92%;padding:10px 12px;border-radius:13px;font-size:13px;line-height:1.5;overflow-wrap:anywhere;white-space:pre-wrap}',
    '.arg-assistant-msg.bot{align-self:flex-start;background:#fff;border:1px solid #e0e7ed}.arg-assistant-msg.user{align-self:flex-end;background:#e3f1fa;color:#123c57}',
    '.arg-assistant-msg a{color:#075b91;text-decoration:underline;font-weight:600}',
    '.arg-assistant-suggestions{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}',
    '.arg-assistant-suggestions button,.arg-assistant-suggestions a{border:1px solid #cbd9e4;background:#fff;color:#075b91;border-radius:999px;padding:6px 9px;font:500 11px Poppins,system-ui,sans-serif;cursor:pointer;text-decoration:none}',
    '.arg-assistant-form{display:flex;align-items:center;gap:7px;padding:8px 11px 2px!important;margin:0!important;border-top:1px solid #e1e7ec;background:#fff}',
    '.arg-assistant-footer{padding:2px 11px 6px!important;margin:0!important;min-height:0!important;background:#fff;flex:0 0 auto}',
    '#arg-assistant-bottom-close{display:block;width:100%;min-height:32px!important;border:1px solid #cbd5df;border-radius:10px;background:#f5f8fa;color:#29465b;padding:6px 12px!important;font:500 12px Poppins,system-ui,sans-serif;cursor:pointer;line-height:1.2}',
    '#arg-assistant-bottom-close:hover{background:#eaf1f5}',
    '#arg-assistant-input{display:block;flex:1 1 auto;width:0;min-width:0;height:46px;border:1px solid #cbd5df;border-radius:11px;padding:12px 13px;font:14px Poppins,system-ui,sans-serif;outline-offset:2px}',
    '#arg-assistant-send{flex:0 0 58px;width:58px;height:40px;min-width:58px;min-height:40px;border:0;border-radius:10px;background:#075b91;color:#fff;padding:0 8px;font:600 12px Poppins,system-ui,sans-serif;cursor:pointer}',
    '.arg-assistant-note{font-size:10px;color:#6b7783;padding:0 13px 10px;background:#fff}',
    '@media(max-width:520px){#arg-assistant-launch{left:auto!important;right:14px!important;top:auto!important;bottom:14px!important;width:54px!important;min-width:54px!important;max-width:54px!important;height:54px!important;min-height:54px!important;max-height:54px!important;flex-basis:54px!important;padding:0!important}#arg-assistant-panel{right:8px;bottom:68px;width:calc(100vw - 16px);height:min(640px,calc(100svh - 88px));border-radius:16px}}',
    'body:has(#products.product-viewport.product-detail-open) #arg-assistant-launch,body:has(#products.product-viewport.product-detail-open) #arg-assistant-panel,body:has(#products.product-viewport.arg-assistant-filtered) #arg-assistant-launch,body:has(#products.product-viewport.arg-assistant-filtered) #arg-assistant-panel{display:none!important;visibility:hidden!important;pointer-events:none!important}',
    '@media(max-width:768px){#arg-assistant-launch,#arg-assistant-panel{display:none!important;visibility:hidden!important;pointer-events:none!important}}',
    '@media(prefers-reduced-motion:no-preference){#arg-assistant-launch{transition:transform .15s,background .15s}}'
  ].join('\n');
  const style = document.createElement('style');
  style.id = 'arg-assistant-styles';
  style.textContent = css + '\n#products .rail .product-card.arg-assistant-filter-hidden{display:none!important;visibility:hidden!important;pointer-events:none!important}#products .rail.arg-assistant-filter-active .product-card:not(.arg-assistant-filter-hidden){flex-shrink:0!important}';
  (document.head || document.documentElement).appendChild(style);

  function loadProducts() {
    if (Array.isArray(window.ARG_PRODUCTS)) return Promise.resolve(window.ARG_PRODUCTS);
    return new Promise(resolve => {
      const script = document.createElement('script');
      script.src = '/products-data.js';
      script.onload = () => resolve(Array.isArray(window.ARG_PRODUCTS) ? window.ARG_PRODUCTS : []);
      script.onerror = () => resolve([]);
      (document.head || document.documentElement).appendChild(script);
    });
  }

  const panel = document.createElement('section');
  panel.id = 'arg-assistant-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Ask AR Glasses assistant');
  panel.setAttribute('aria-modal', 'false');
  panel.innerHTML = '<div class="arg-assistant-head"><strong>Ask AR Glasses</strong><button id="arg-assistant-close" type="button" aria-label="Close chat">×</button></div><div id="arg-assistant-messages" aria-live="polite"></div><form class="arg-assistant-form" id="arg-assistant-form"><input id="arg-assistant-input" maxlength="500" autocomplete="off" placeholder="Type your question…" aria-label="Your question"><button id="arg-assistant-send" type="submit">Send</button></form><div class="arg-assistant-footer"><button id="arg-assistant-bottom-close" type="button">Close chat</button></div>';
  const launch = document.createElement('button');
  launch.id = 'arg-assistant-launch';
  launch.type = 'button';
  launch.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8V4H8"/><path d="M8 4l4 4"/><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M9 13h.01M15 13h.01M9 17h6"/></svg>';
  launch.setAttribute('aria-label', 'Ask AR Glasses');
  launch.setAttribute('title', 'Ask AR Glasses');
  launch.setAttribute('aria-expanded', 'false');
  launch.setAttribute('aria-controls', panel.id);

  function mount() {
    if (!document.body) return;
    if (!document.getElementById(panel.id)) document.body.appendChild(panel);
    if (!document.getElementById(launch.id)) document.body.appendChild(launch);
  }
  mount();
  if (!document.body) document.addEventListener('DOMContentLoaded', mount, { once: true });

  const messages = panel.querySelector('#arg-assistant-messages');
  const input = panel.querySelector('#arg-assistant-input');
  const form = panel.querySelector('form');

  function addMessage(text, who, links) {
    const bubble = document.createElement('div');
    bubble.className = 'arg-assistant-msg ' + who;
    bubble.textContent = text;
    if (links && links.length) {
      const wrap = document.createElement('div');
      wrap.className = 'arg-assistant-suggestions';
      links.forEach(item => {
        const a = document.createElement('a');
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = item.label;
        wrap.appendChild(a);
      });
      bubble.appendChild(wrap);
    }
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  function addSuggestions(items) {
    const wrap = document.createElement('div');
    wrap.className = 'arg-assistant-suggestions';
    items.forEach(label => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => { input.value = label; form.requestSubmit(); });
      wrap.appendChild(button);
    });
    messages.appendChild(wrap);
  }

  function clean(value) { return String(value == null ? '' : value).trim(); }
  function productName(product) { return [product.brand, product.name].filter(Boolean).join(' '); }

  function findProducts(query, products) {
    const q = query.toLowerCase().replace(/[^a-z0-9+ ]/g, ' ').replace(/\s+/g, ' ').trim();
    const words = q.split(' ').filter(word => word.length > 2);
    return products.map(product => {
      const name = productName(product).toLowerCase();
      const id = clean(product.id).toLowerCase().replace(/-/g, ' ');
      let score = 0;
      if (name && q.includes(name)) score += 20;
      if (id && q.includes(id)) score += 15;
      words.forEach(word => { if (name.includes(word) || id.includes(word)) score += 2; });
      return { product, score };
    }).filter(item => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 5).map(item => item.product);
  }

  function fieldAnswer(product, query) {
    const checks = [
      [['price', 'cost', 'how much', '£'], ['priceText', 'price']],
      [['weight', 'heavy', 'light'], ['weight']],
      [['resolution', 'pixels', 'display quality'], ['resolution']],
      [['field of view', 'fov', 'viewing angle'], ['fov']],
      [['refresh', 'hz', 'smooth'], ['refresh']],
      [['tracking', '6dof', '3dof', 'spatial anchor'], ['tracking']],
      [['battery', 'runtime', 'battery life'], ['battery']],
      [['camera', 'photo', 'video capture'], ['camera']],
      [['audio', 'sound', 'speaker'], ['audio']],
      [['compatible', 'compatibility', 'iphone', 'android', 'usb-c', 'mac', 'pc', 'steam deck'], ['compatibility']],
      [['prescription', 'glasses prescription', 'lens'], ['prescription']],
      [['connect', 'power', 'wired', 'wireless'], ['power']]
    ];
    for (const [terms, keys] of checks) {
      if (terms.some(term => query.includes(term))) {
        for (const key of keys) {
          const value = clean(product[key]);
          if (value) return value;
        }
      }
    }
    return clean(product.summary || product.overview) || 'That detail is not listed in our current product database.';
  }

  let activeCarouselFilter = null;
  function applyCarouselFilter(query, products) {
    const q = query.toLowerCase().replace(/[^a-z0-9+£. ]/g, ' ').replace(/\s+/g, ' ').trim();
    if (typeof window.__setGalleryAssistantFilter !== 'function') return null;
    const reset = /\b(clear|remove|reset)\b.*\b(filters?|filtering)\b|\b(show|display)\s+(me\s+)?(all|everything)\b|\ball products\b/.test(q);
    if (reset) {
      window.__setGalleryAssistantFilter(null);
      activeCarouselFilter = null;
      return {text:'All products are showing again. Your carousel filters are cleared.'};
    }
    let selected = [], label = '', mode = 'filter';
    const has = pattern => pattern.test(q);
    if (has(/\b(ar glasses|augmented reality glasses|true ar glasses)\b/)) {
      selected = products.filter(p => p.category === 'spatial'); label = 'AR glasses';
    } else if (has(/\b(display glasses|screen glasses|personal display glasses)\b/)) {
      selected = products.filter(p => p.category === 'display'); label = 'display glasses';
    } else if (has(/\b(ai glasses|smart glasses|camera glasses|everyday ai glasses)\b/)) {
      selected = products.filter(p => p.category === 'ai'); label = 'AI smart glasses';
    } else if (has(/\b(enterprise|industrial|workplace|field work)\b/)) {
      selected = products.filter(p => p.category === 'enterprise'); label = 'enterprise glasses';
    } else if (has(/\b(most advanced|advanced|best technology|cutting edge|top end)\b/)) {
      const score = p => {
        const hay = [p.category,p.display,p.tracking,p.resolution,p.summary].join(' ').toLowerCase();
        return (p.category === 'spatial' ? 5 : 0) +
          (/\b(6dof|6 dof|slam|spatial mapping|hand tracking)\b/.test(hay) ? 4 : 0) +
          (/\b(micro oled|waveguide|birdbath|optical see through)\b/.test(hay) ? 2 : 0) +
          (/\b(eye tracking|hand tracking|inside out)\b/.test(hay) ? 2 : 0) +
          (Number(p.year) >= 2025 ? 1 : 0);
      };
      selected = products.slice().sort((a,b) => score(b)-score(a) || (Number(b.year)||0)-(Number(a.year)||0)).slice(0,5);
      mode = 'ranked'; label = 'the 5 most advanced glasses';
    } else if (has(/\b(newest|latest|most recent|recently released)\b/)) {
      selected = products.slice().sort((a,b) => (Number(b.year)||0)-(Number(a.year)||0)).slice(0,5);
      mode = 'ranked'; label = 'the 5 newest glasses';
    } else {
      const normal = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
      const ignored = ['show','find','only','want','products','product','glasses','glass','company','brand','from','with','please','me','the','for','by'];
      const requested = q.split(' ').filter(word => word.length > 2 && !ignored.includes(word));
      const brandMatches = products.filter(p => {
        const brandParts = normal(p.brand).split(' ');
        return brandParts.some(part => requested.includes(part));
      });
      if (brandMatches.length) {
        selected = brandMatches;
        const requestedBrands = [...new Set(brandMatches.map(p => p.brand))];
        label = requestedBrands.length === 1 ? requestedBrands[0] + ' products' : requested.join(' ') + ' products';
      } else if (requested.length) {
        const searchable = p => normal([
          p.brand,p.name,p.category,p.summary,p.overview,p.display,p.tracking,
          p.resolution,p.camera,p.compatibility,p.audio,p.battery,p.weight,
          p.prescription,p.power,p.fov,p.refresh
        ].join(' '));
        selected = products.filter(p => requested.every(word => searchable(p).includes(word)));
        label = requested.join(' ') + ' products';
      } else if (has(/\b(type|category|kind)\b/)) {
        return {text:'Which type would you like: AR glasses, display glasses, AI smart glasses or enterprise glasses?'};
      } else return null;
    }
    selected = selected.slice(0, 5);
    const selectedIds = selected.map(p => String(p.id));
    window.__setGalleryAssistantFilter(selectedIds);
    activeCarouselFilter = {label,mode,count:selected.length};
    return {text:selected.length
      ? 'Showing only the top ' + selected.length + ' matching ' + label + ' in the carousel. All other products are hidden. Choose another filter or say “show me everything” to clear it.'
      : 'No products matched that filter, so the carousel is showing no product cards. Try another type, company or feature.'};
  }

  function reply(query, products) {
    const q = query.toLowerCase();
    const carouselAction = applyCarouselFilter(query, products);
    if (carouselAction) return {text: carouselAction.text, links: []};
    const matches = findProducts(query, products);
    const wantsCompare = /compare|difference|versus|\bvs\b|which is better/.test(q);
    if (wantsCompare && matches.length >= 2) {
      const a = matches[0], b = matches[1];
      const lines = [
        productName(a) + ': ' + (clean(a.priceText) || 'Price not listed') + '; ' + (clean(a.weight) || 'weight not listed') + '.',
        productName(b) + ': ' + (clean(b.priceText) || 'Price not listed') + '; ' + (clean(b.weight) || 'weight not listed') + '.',
        'Quick comparison: ' + (clean(a.display) || 'Display details unavailable') + ' vs ' + (clean(b.display) || 'display details unavailable') + '.'
      ];
      return { text: lines.join('\n'), links: [a, b].filter(p => p.source).map(p => ({ label: 'Source: ' + productName(p), url: p.source })) };
    }
    if (matches.length) {
      const product = matches[0];
      const answer = fieldAnswer(product, q);
      const text = productName(product) + '\n' + answer + '\n\nI can also help with price, weight, display, tracking, compatibility or compare it with another model.';
      return { text, links: product.source ? [{ label: 'Product source', url: product.source }] : [] };
    }
    if (/\b(best|recommend|which)\b/.test(q) && products.length) {
      const list = products.slice(0, 4).map(productName).join('\n');
      return {
        text: 'There isn’t one best pair for everyone in 2026: display glasses, full AR/spatial glasses and AI camera glasses serve different needs. I can compare models from our catalogue.\n\nPopular catalogue entries:\n' + list + '\n\nFor the latest launches and company updates, see our AR glasses news and roadmap pages.',
        links: [
          { label: 'AR glasses news & latest updates →', url: '/news.html' },
          { label: '2026 company roadmaps →', url: '/news/ar-glasses-top-10-roadmaps' }
        ]
      };
    }
    return {
      text: 'I couldn’t find that exact detail in our product database. I can answer questions using the catalogue, or help you explore the latest launches and industry developments in our AR glasses news.',
      links: [
        { label: 'AR glasses news & latest updates →', url: '/news.html' },
        { label: '2026 company roadmaps →', url: '/news/ar-glasses-top-10-roadmaps' }
      ]
    };
  }

  function open() {
    panel.classList.add('open');
    launch.setAttribute('aria-expanded', 'true');
    input.focus();
    if (!messages.childElementCount) {
      addMessage('Hi! Ask me about AR glasses, product specs or comparisons.', 'bot');
      addSuggestions(['Show me the top 5 AR glasses', 'Show me the top 5 Meta glasses', 'Show me the top 5 most advanced glasses']);
    }
  }
  function close() {
    panel.classList.remove('open');
    launch.setAttribute('aria-expanded', 'false');
    messages.replaceChildren();
    input.value = '';
    const send = panel.querySelector('#arg-assistant-send');
    send.disabled = false;
    send.textContent = 'Send';
    launch.focus();
  }
  // Keep the chat open while users read answers and follow links; close only on explicit action.
  launch.addEventListener('click', () => panel.classList.contains('open') ? close() : open());
  panel.querySelector('#arg-assistant-close').addEventListener('click', close);
  panel.querySelector('#arg-assistant-bottom-close').addEventListener('click', close);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.classList.contains('open')) close();
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) return;
    input.value = '';
    addMessage(query, 'user');
    const send = panel.querySelector('#arg-assistant-send');
    send.disabled = true;
    send.textContent = '…';
    const waiting = addMessage('Checking the product catalogue and relevant AR glasses news…', 'bot');
    try {
      const products = await loadProducts();
      const result = reply(query, products);
      waiting.remove();
      addMessage(result.text, 'bot', result.links);
    } catch (_) {
      waiting.remove();
      addMessage('Sorry, I could not load the product catalogue just now. Please try again.', 'bot');
    } finally {
      send.disabled = false;
      send.textContent = 'Send';
      input.focus();
    }
  });
})();