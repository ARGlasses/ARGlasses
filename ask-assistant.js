(function () {
  if (window.__arglassesAssistantLoaded) return;
  window.__arglassesAssistantLoaded = true;

  const css = [
    '#arg-assistant-launch{position:fixed!important;left:auto!important;right:22px!important;top:auto!important;bottom:22px!important;z-index:2147483000!important;width:58px!important;min-width:58px!important;max-width:58px!important;height:58px!important;min-height:58px!important;max-height:58px!important;flex:0 0 58px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;white-space:nowrap!important;box-sizing:border-box!important;border:0;border-radius:50%!important;background:#075b91;color:#fff;padding:0!important;font:600 13px/1.2 Poppins,system-ui,sans-serif;box-shadow:0 8px 28px rgba(4,42,70,.25);cursor:pointer;visibility:visible!important;opacity:1!important}',
    '#arg-assistant-launch:hover{background:#064773;transform:translateY(-1px)}',
    '#arg-contact-wrap{position:fixed!important;left:22px!important;right:auto!important;top:auto!important;bottom:22px!important;z-index:2147483000!important;display:block!important}#arg-contact-wrap.arg-contact-enter{bottom:42px!important;transform:translateX(calc(-100% - 30px));opacity:0;visibility:hidden;transition:transform .7s ease,opacity .7s ease,visibility 0s linear .7s}#arg-contact-wrap.arg-contact-enter.arg-contact-visible{transform:translateX(0);opacity:1;visibility:visible;transition:transform .7s ease,opacity .7s ease,visibility 0s}#arg-contact-link{position:relative!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;min-width:126px!important;height:58px!important;margin:0!important;padding:0 20px!important;border:0!important;border-radius:999px!important;background:#075b91!important;color:#fff!important;font:600 13px/1.2 Poppins,system-ui,sans-serif!important;text-decoration:none!important;white-space:nowrap!important;box-shadow:0 8px 28px rgba(4,42,70,.25)!important;cursor:pointer!important}#arg-contact-link:hover{background:#064773!important;transform:translateY(-1px)}#arg-contact-link:focus-visible{outline:3px solid rgba(7,91,145,.35);outline-offset:3px}#arg-contact-dismiss{position:absolute!important;top:-7px!important;right:-7px!important;display:flex!important;align-items:center!important;justify-content:center!important;width:21px!important;height:21px!important;min-width:21px!important;min-height:21px!important;margin:0!important;padding:0!important;border:1px solid #fff!important;border-radius:50%!important;background:#263746!important;color:#fff!important;font-size:0!important;box-shadow:0 2px 7px rgba(0,0,0,.25)!important;cursor:pointer!important}#arg-contact-dismiss:before,#arg-contact-dismiss:after{content:"";position:absolute;width:10px;height:1.5px;background:#fff;border-radius:0;transform:rotate(45deg)}#arg-contact-dismiss:after{transform:rotate(-45deg)}#arg-contact-dismiss:hover{background:#064773!important}','#arg-assistant-launch svg{display:block;width:29px;height:29px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}',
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
    '@media(max-width:900px){#arg-assistant-launch,#arg-contact-link,#arg-assistant-panel{display:none!important;visibility:hidden!important;pointer-events:none!important}}',
    '@media(max-width:520px){#arg-assistant-launch{left:auto!important;right:14px!important;top:auto!important;bottom:14px!important;width:54px!important;min-width:54px!important;max-width:54px!important;height:54px!important;min-height:54px!important;max-height:54px!important;flex-basis:54px!important;padding:0!important}#arg-contact-wrap{left:14px!important;bottom:14px!important}#arg-contact-wrap.arg-contact-enter{bottom:14px!important}#arg-contact-link{height:54px!important;min-width:116px!important;padding:0 16px!important;font-size:12px!important}#arg-assistant-panel{right:8px;bottom:68px;width:calc(100vw - 16px);height:min(640px,calc(100svh - 88px));border-radius:16px}}',
    'body:has(#products.product-viewport.product-detail-open) #arg-assistant-launch,body:has(#products.product-viewport.product-detail-open) #arg-assistant-panel{display:none!important;visibility:hidden!important;pointer-events:none!important}',
    '@media(prefers-reduced-motion:no-preference){#arg-assistant-launch{transition:transform .15s,background .15s}}'
  ].join('\n');
  const style = document.createElement('style');
  style.id = 'arg-assistant-styles';
  style.textContent = css + '\n#products .rail .product-card.arg-assistant-filter-hidden{display:none!important;visibility:hidden!important;pointer-events:none!important}#products .rail.arg-assistant-filter-active .product-card:not(.arg-assistant-filter-hidden){flex-shrink:0!important}';
  (document.head || document.documentElement).appendChild(style);

  function loadFaqs() {
    if (Array.isArray(window.ARG_FAQ)) return Promise.resolve(window.ARG_FAQ);
    return new Promise(resolve => {
      const script=document.createElement('script'); script.src='/faq-knowledge.js';
      script.onload=()=>resolve(Array.isArray(window.ARG_FAQ)?window.ARG_FAQ:[]);
      script.onerror=()=>resolve([]);
      (document.head||document.documentElement).appendChild(script);
    });
  }
  function faqAnswer(query, faqs) {
    const q=norm(query), words=q.split(' ').filter(w=>w.length>2&&!['what','which','how','can','could','would','should','tell','about','please','the','and','for','with','are','is','does','do','2026'].includes(w));
    let best=null, scoreMax=0;
    for(const f of faqs) {
      const candidate=norm(f.q+' '+f.topic); let score=0;
      words.forEach(w=>{if(candidate.includes(w))score+=2;if(norm(f.topic).includes(w))score+=1;});
      if(q.includes(norm(f.topic)))score+=5;
      if(score>scoreMax){scoreMax=score;best=f;}
    }
    return scoreMax>=4?best:null;
  }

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
    if (!document.getElementById('arg-contact-wrap')) {
      const wrap = document.createElement('div');
      wrap.id = 'arg-contact-wrap';
      const pagePath = window.location.pathname.toLowerCase();
      const isHomePage = pagePath === '/' || pagePath.endsWith('/index.html');
      if (isHomePage) wrap.classList.add('arg-contact-enter');
      const contact = document.createElement('a');
      contact.id = 'arg-contact-link';
      contact.href = '/contact.html';
      contact.textContent = 'Contact Us';
      contact.setAttribute('aria-label', 'Contact AR Glasses');
      const dismiss = document.createElement('button');
      dismiss.id = 'arg-contact-dismiss';
      dismiss.type = 'button';
      dismiss.textContent = '';
      dismiss.setAttribute('aria-label', 'Hide Contact Us button');
      dismiss.setAttribute('title', 'Hide Contact Us button');
      dismiss.addEventListener('click', function () {
        wrap.remove();
      });
      wrap.appendChild(contact);
      wrap.appendChild(dismiss);
      document.body.appendChild(wrap);
      if (isHomePage) {
        // Start the six-second delay as soon as the element has had a chance to paint.
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            window.setTimeout(() => wrap.classList.add('arg-contact-visible'), 10000);
          });
        });
      } else {
        wrap.classList.add('arg-contact-visible');
      }
    }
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
      [['price', 'cost', 'how much', '], ['priceText', 'price']],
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
    const q = query.toLowerCase().replace(/[^a-z0-9+\$. ]/g, ' ').replace(/\s+/g, ' ').trim();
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

  // Intent routing uses normalized synonyms and overlapping topic vocabularies so
  // natural phrasings (including typos and short follow-ups) land on useful content.
  const INTENTS = {
    recommend: /\b(best|recommend|recommendation|which|what should|buy|purchase|worth|top|ideal|good|great|compare|comparison|versus|vs|difference|choice|choose|suitable|right for)\b/,
    display: /\b(display|screen|monitor|movie|cinema|gaming|game|virtual screen|spatial|immersive)\b/,
    ai: /\b(ai|camera|photo|video|assistant|voice|translation|translate|smart|hands free|handsfree|ray ban|rayban)\b/,
    enterprise: /\b(enterprise|industrial|work|business|field|training|safety)\b/,
    lightweight: /\b(light|lightweight|weight|comfortable|comfort|all day|everyday|daily)\b/,
    budget: /\b(cheap|budget|affordable|price|cost|under|\\$|expensive|value)\b/,
    latest: /\b(latest|newest|new|2026|upcoming|launch|released|release|roadmap|future|news|update)\b/,
    guide: /\b(guide|explain|how|technology|optics|waveguide|microled|micro oled|fov|field of view|tracking|prescription|lens|compatibility|phone|android|iphone|battery)\b/
  };
  const INTERNAL = [
    {label:'AR glasses news & latest launches →',url:'/news.html'},
    {label:'2026 company roadmaps →',url:'/news/ar-glasses-top-10-roadmaps'},
    {label:'Buyer guide & how to choose →',url:'/guide'},
    {label:'Display glasses comparison guide →',url:'/news/xreal-rokid-rayneo-display-glasses-guide'},
    {label:'AR display technology explained →',url:'/news/ar-glasses-display-technology-waveguides-microled'},
    {label:'AR glasses industry directory →',url:'/news/ar-glasses-companies'}
  ];
  function norm(value) {
    return String(value || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
      .replace(/\b(ray\s*ban)\b/g,'rayban').replace(/\b(x real)\b/g,'xreal')
      .replace(/[^a-z0-9\$+ ]/g,' ').replace(/\s+/g,' ').trim();
  }
  function topicScore(product, query) {
    const q=norm(query), hay=norm([product.brand,product.name,product.category,product.summary,product.overview,
      product.display,product.tracking,product.resolution,product.camera,product.compatibility,product.audio,
      product.battery,product.weight,product.prescription,product.power,product.fov,product.refresh].join(' '));
    let score=0;
    const tokens=q.split(' ').filter(w=>w.length>2&&!['what','which','best','show','find','tell','about','glasses','glass','please','would','could','should','have','does','with','from','this','that','2026','recommend','compare'].includes(w));
    tokens.forEach(w=>{if(hay.includes(w))score+=hay.includes(norm(product.brand))&&norm(product.brand).includes(w)?5:2;});
    const categoryTerms={
      spatial:['ar','spatial','immersive','6dof','true ar','see through','waveguide'],
      display:['display','screen','monitor','cinema','gaming','movie','virtual screen'],
      ai:['ai','camera','photo','video','voice','assistant','rayban','ray ban','everyday'],
      enterprise:['enterprise','industrial','work','business','training']
    };
    Object.entries(categoryTerms).forEach(([cat,terms])=>{if(terms.some(t=>q.includes(t))&&product.category===cat)score+=6;});
    if(/\b(light|lightweight|comfortable|comfort|everyday|daily)\b/.test(q)&&/\b(49 g|lightweight|light)\b/.test(hay))score+=2;
    if(/\b(cheap|budget|affordable|price|cost)\b/.test(q)&&product.priceText)score+=2;
    if(/\b(latest|newest|new|2026)\b/.test(q))score+=Math.max(0,Number(product.year)||0)/1000;
    return score;
  }
  function rankedProducts(query, products) {
    return products.map(p=>({p,score:topicScore(p,query)})).sort((a,b)=>b.score-a.score||(Number(b.p.year)||0)-(Number(a.p.year)||0)).filter(x=>x.score>0).slice(0,5).map(x=>x.p);
  }
  function reply(query, products) {
    const q=norm(query);
    const isQuestion = /\\?|\b(what|which|who|where|when|why|how|can|does|do|is|are|should|would|could)\b/.test(q);
    const explicitFilter = /\b(show|display|filter|only|find|put|list|browse|carousel|products)\b/.test(q);
    const isRecommend = INTENTS.recommend.test(q);
    const isLatest = INTENTS.latest.test(q);
    const isGuide = INTENTS.guide.test(q);
    const matches = findProducts(q, products);
    const matchedFaq = faqAnswer(query, Array.isArray(window.ARG_FAQ) ? window.ARG_FAQ : []);
    const wantsCompare = /\b(compare|comparison|difference|versus|vs|which is better)\b/.test(q);

    // Product-specific questions get catalogue facts first.
    if(matches.length && !isRecommend && !isLatest && !isGuide) {
      if(wantsCompare && matches.length>=2) {
        const [a,b]=matches;
        return {text:'Compare '+productName(a)+' with '+productName(b)+'. Check display, comfort, tracking and compatibility before choosing.',
          links:[{label:'Compare products →',url:'/#products'},{label:'Buyer guide →',url:'/guide'}]};
      }
      const product=matches[0];
      return {text:productName(product)+': '+fieldAnswer(product,q),
        links:[{label:'View product catalogue →',url:'/#products'},{label:'Buyer guide →',url:'/guide'}]};
    }

    if (matchedFaq && !isRecommend && !matches.length) return {text:matchedFaq.answer,links:[{label:'Browse products →',url:'/#products'},{label:'Buyer guide →',url:'/guide'}]};

    // Broad recommendations map to a ranked product set rather than an empty text search.
    if(isRecommend || explicitFilter || /\b(glasses|eyewear|smart specs|ar specs)\b/.test(q)) {
      const ranked=rankedProducts(query,products);
      const chosen=ranked.length?ranked:products.slice(0,5);
      if(explicitFilter && typeof window.__setGalleryAssistantFilter==='function') {
        try { window.__setGalleryAssistantFilter(chosen.map(p=>String(p.id))); } catch(_) {}
      }
      const names=chosen.slice(0,5).map((p,i)=>(i+1)+'. '+productName(p)).join('\\n');
      const headline=isLatest?'Latest catalogue matches:':'Best choice depends on whether you want a virtual screen, spatial AR or camera/AI features.';
      return {text:headline+'\\n'+(names||'I can help compare the main glasses types.')+(explicitFilter?'\\nFiltered the catalogue for you.':''),
        links:[{label:'View matching products →',url:'/#products'},{label:'Buyer guide →',url:'/guide'}]};
    }

    // Topic-specific internal links; links are always first-party URLs.
    let links=INTERNAL.slice(0,2), message='I’m not sure which detail you mean. Try a model name or browse these guides.';
    if(/\b(meta|rayban|ray ban)\b/.test(q)) links=[{label:'Meta smart-glasses roadmap →',url:'/news/meta-ray-ban-smart-glasses-roadmap'},...INTERNAL.slice(0,2)];
    else if(/\b(xreal|rokid|rayneo|display|screen|monitor|cinema|gaming)\b/.test(q)) links=[INTERNAL[3],INTERNAL[4],INTERNAL[0]];
    else if(/\b(technology|waveguide|microled|micro oled|optics|display)\b/.test(q)) links=[INTERNAL[4],INTERNAL[3],INTERNAL[0]];
    else if(/\b(company|companies|brand|manufacturer|industry)\b/.test(q)) links=[INTERNAL[5],INTERNAL[1],INTERNAL[0]];
    else if(/\b(2026|latest|new|launch|future|roadmap|news|update)\b/.test(q)) links=[INTERNAL[0],INTERNAL[1],INTERNAL[5]];
    else if(/\b(buy|price|budget|cheap|affordable|best|recommend|choose)\b/.test(q)) links=[{label:'Buyer guide & how to choose →',url:'/guide'}, {label:'Browse AR glasses catalogue →',url:'/#products'},INTERNAL[0]];
    const nearest=rankedProducts(query,products).slice(0,3);
    if(nearest.length) message+=' Suggested: '+nearest.map(productName).join(', ')+'.';
    return {text:message,links};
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
    send.textContent = 'Working…';
    let waiting = addMessage('Checking…', 'bot');
    let answered = false;
    const safeAnswer = (text, links) => {
      if (answered) return;
      answered = true;
      try { if (waiting && waiting.parentNode) waiting.remove(); } catch (_) {}
      waiting = null;
      addMessage(text || 'I found useful next steps for your question. Choose a product or one of our AR-glasses guides below.', 'bot',
        links && links.length ? links : [
          {label:'Browse AR glasses products →',url:'/#products'},
          {label:'AR glasses buyer guide →',url:'/guide'},
          {label:'AR glasses news & roadmaps →',url:'/news.html'}
        ]);
    };
    // Never leave the user with an endless spinner or an empty assistant bubble.
    const watchdog = window.setTimeout(() => safeAnswer(
      'Catalogue is taking longer to load. Try these links:',
      [{label:'Browse AR glasses products →',url:'/#products'},{label:'Buyer guide →',url:'/guide'},{label:'Latest news & roadmaps →',url:'/news.html'}]
    ), 9000);
    try {
      const data = await Promise.race([
        Promise.all([loadProducts(),loadFaqs()]),
        new Promise((_,reject)=>window.setTimeout(()=>reject(new Error('catalogue timeout')),8000))
      ]);
      const products = Array.isArray(data[0]) ? data[0] : [];
      window.ARG_FAQ = Array.isArray(data[1]) ? data[1] : [];
      const result = reply(query, products);
      safeAnswer(result && result.text, result && result.links);
    } catch (_) {
      safeAnswer('I couldn’t load the catalogue. Try these links:', [
        {label:'Browse AR glasses products →',url:'/#products'},
        {label:'Buyer guide & how to choose →',url:'/guide'},
        {label:'Latest AR glasses news →',url:'/news.html'},
        {label:'2026 company roadmaps →',url:'/news/ar-glasses-top-10-roadmaps'}
      ]);
    } finally {
      window.clearTimeout(watchdog);
      send.disabled = false;
      send.textContent = 'Send';
      input.focus();
    }
  });;
})();], ['priceText', 'price']],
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
    const q = query.toLowerCase().replace(/[^a-z0-9+\$. ]/g, ' ').replace(/\s+/g, ' ').trim();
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

  // Intent routing uses normalized synonyms and overlapping topic vocabularies so
  // natural phrasings (including typos and short follow-ups) land on useful content.
  const INTENTS = {
    recommend: /\b(best|recommend|recommendation|which|what should|buy|purchase|worth|top|ideal|good|great|compare|comparison|versus|vs|difference|choice|choose|suitable|right for)\b/,
    display: /\b(display|screen|monitor|movie|cinema|gaming|game|virtual screen|spatial|immersive)\b/,
    ai: /\b(ai|camera|photo|video|assistant|voice|translation|translate|smart|hands free|handsfree|ray ban|rayban)\b/,
    enterprise: /\b(enterprise|industrial|work|business|field|training|safety)\b/,
    lightweight: /\b(light|lightweight|weight|comfortable|comfort|all day|everyday|daily)\b/,
    budget: /\b(cheap|budget|affordable|price|cost|under|\\$|expensive|value)\b/,
    latest: /\b(latest|newest|new|2026|upcoming|launch|released|release|roadmap|future|news|update)\b/,
    guide: /\b(guide|explain|how|technology|optics|waveguide|microled|micro oled|fov|field of view|tracking|prescription|lens|compatibility|phone|android|iphone|battery)\b/
  };
  const INTERNAL = [
    {label:'AR glasses news & latest launches →',url:'/news.html'},
    {label:'2026 company roadmaps →',url:'/news/ar-glasses-top-10-roadmaps'},
    {label:'Buyer guide & how to choose →',url:'/guide'},
    {label:'Display glasses comparison guide →',url:'/news/xreal-rokid-rayneo-display-glasses-guide'},
    {label:'AR display technology explained →',url:'/news/ar-glasses-display-technology-waveguides-microled'},
    {label:'AR glasses industry directory →',url:'/news/ar-glasses-companies'}
  ];
  function norm(value) {
    return String(value || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
      .replace(/\b(ray\s*ban)\b/g,'rayban').replace(/\b(x real)\b/g,'xreal')
      .replace(/[^a-z0-9\$+ ]/g,' ').replace(/\s+/g,' ').trim();
  }
  function topicScore(product, query) {
    const q=norm(query), hay=norm([product.brand,product.name,product.category,product.summary,product.overview,
      product.display,product.tracking,product.resolution,product.camera,product.compatibility,product.audio,
      product.battery,product.weight,product.prescription,product.power,product.fov,product.refresh].join(' '));
    let score=0;
    const tokens=q.split(' ').filter(w=>w.length>2&&!['what','which','best','show','find','tell','about','glasses','glass','please','would','could','should','have','does','with','from','this','that','2026','recommend','compare'].includes(w));
    tokens.forEach(w=>{if(hay.includes(w))score+=hay.includes(norm(product.brand))&&norm(product.brand).includes(w)?5:2;});
    const categoryTerms={
      spatial:['ar','spatial','immersive','6dof','true ar','see through','waveguide'],
      display:['display','screen','monitor','cinema','gaming','movie','virtual screen'],
      ai:['ai','camera','photo','video','voice','assistant','rayban','ray ban','everyday'],
      enterprise:['enterprise','industrial','work','business','training']
    };
    Object.entries(categoryTerms).forEach(([cat,terms])=>{if(terms.some(t=>q.includes(t))&&product.category===cat)score+=6;});
    if(/\b(light|lightweight|comfortable|comfort|everyday|daily)\b/.test(q)&&/\b(49 g|lightweight|light)\b/.test(hay))score+=2;
    if(/\b(cheap|budget|affordable|price|cost)\b/.test(q)&&product.priceText)score+=2;
    if(/\b(latest|newest|new|2026)\b/.test(q))score+=Math.max(0,Number(product.year)||0)/1000;
    return score;
  }
  function rankedProducts(query, products) {
    return products.map(p=>({p,score:topicScore(p,query)})).sort((a,b)=>b.score-a.score||(Number(b.p.year)||0)-(Number(a.p.year)||0)).filter(x=>x.score>0).slice(0,5).map(x=>x.p);
  }
  function reply(query, products) {
    const q=norm(query);
    const isQuestion = /\\?|\b(what|which|who|where|when|why|how|can|does|do|is|are|should|would|could)\b/.test(q);
    const explicitFilter = /\b(show|display|filter|only|find|put|list|browse|carousel|products)\b/.test(q);
    const isRecommend = INTENTS.recommend.test(q);
    const isLatest = INTENTS.latest.test(q);
    const isGuide = INTENTS.guide.test(q);
    const matches = findProducts(q, products);
    const matchedFaq = faqAnswer(query, Array.isArray(window.ARG_FAQ) ? window.ARG_FAQ : []);
    const wantsCompare = /\b(compare|comparison|difference|versus|vs|which is better)\b/.test(q);

    // Product-specific questions get catalogue facts first.
    if(matches.length && !isRecommend && !isLatest && !isGuide) {
      if(wantsCompare && matches.length>=2) {
        const [a,b]=matches;
        return {text:'Compare '+productName(a)+' with '+productName(b)+'. Check display, comfort, tracking and compatibility before choosing.',
          links:[{label:'Compare products →',url:'/#products'},{label:'Buyer guide →',url:'/guide'}]};
      }
      const product=matches[0];
      return {text:productName(product)+': '+fieldAnswer(product,q),
        links:[{label:'View product catalogue →',url:'/#products'},{label:'Buyer guide →',url:'/guide'}]};
    }

    if (matchedFaq && !isRecommend && !matches.length) return {text:matchedFaq.answer,links:[{label:'Browse products →',url:'/#products'},{label:'Buyer guide →',url:'/guide'}]};

    // Broad recommendations map to a ranked product set rather than an empty text search.
    if(isRecommend || explicitFilter || /\b(glasses|eyewear|smart specs|ar specs)\b/.test(q)) {
      const ranked=rankedProducts(query,products);
      const chosen=ranked.length?ranked:products.slice(0,5);
      if(explicitFilter && typeof window.__setGalleryAssistantFilter==='function') {
        try { window.__setGalleryAssistantFilter(chosen.map(p=>String(p.id))); } catch(_) {}
      }
      const names=chosen.slice(0,5).map((p,i)=>(i+1)+'. '+productName(p)).join('\\n');
      const headline=isLatest?'Latest catalogue matches:':'Best choice depends on whether you want a virtual screen, spatial AR or camera/AI features.';
      return {text:headline+'\\n'+(names||'I can help compare the main glasses types.')+(explicitFilter?'\\nFiltered the catalogue for you.':''),
        links:[{label:'View matching products →',url:'/#products'},{label:'Buyer guide →',url:'/guide'}]};
    }

    // Topic-specific internal links; links are always first-party URLs.
    let links=INTERNAL.slice(0,2), message='I’m not sure which detail you mean. Try a model name or browse these guides.';
    if(/\b(meta|rayban|ray ban)\b/.test(q)) links=[{label:'Meta smart-glasses roadmap →',url:'/news/meta-ray-ban-smart-glasses-roadmap'},...INTERNAL.slice(0,2)];
    else if(/\b(xreal|rokid|rayneo|display|screen|monitor|cinema|gaming)\b/.test(q)) links=[INTERNAL[3],INTERNAL[4],INTERNAL[0]];
    else if(/\b(technology|waveguide|microled|micro oled|optics|display)\b/.test(q)) links=[INTERNAL[4],INTERNAL[3],INTERNAL[0]];
    else if(/\b(company|companies|brand|manufacturer|industry)\b/.test(q)) links=[INTERNAL[5],INTERNAL[1],INTERNAL[0]];
    else if(/\b(2026|latest|new|launch|future|roadmap|news|update)\b/.test(q)) links=[INTERNAL[0],INTERNAL[1],INTERNAL[5]];
    else if(/\b(buy|price|budget|cheap|affordable|best|recommend|choose)\b/.test(q)) links=[{label:'Buyer guide & how to choose →',url:'/guide'}, {label:'Browse AR glasses catalogue →',url:'/#products'},INTERNAL[0]];
    const nearest=rankedProducts(query,products).slice(0,3);
    if(nearest.length) message+=' Suggested: '+nearest.map(productName).join(', ')+'.';
    return {text:message,links};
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
    send.textContent = 'Working…';
    let waiting = addMessage('Checking…', 'bot');
    let answered = false;
    const safeAnswer = (text, links) => {
      if (answered) return;
      answered = true;
      try { if (waiting && waiting.parentNode) waiting.remove(); } catch (_) {}
      waiting = null;
      addMessage(text || 'I found useful next steps for your question. Choose a product or one of our AR-glasses guides below.', 'bot',
        links && links.length ? links : [
          {label:'Browse AR glasses products →',url:'/#products'},
          {label:'AR glasses buyer guide →',url:'/guide'},
          {label:'AR glasses news & roadmaps →',url:'/news.html'}
        ]);
    };
    // Never leave the user with an endless spinner or an empty assistant bubble.
    const watchdog = window.setTimeout(() => safeAnswer(
      'Catalogue is taking longer to load. Try these links:',
      [{label:'Browse AR glasses products →',url:'/#products'},{label:'Buyer guide →',url:'/guide'},{label:'Latest news & roadmaps →',url:'/news.html'}]
    ), 9000);
    try {
      const data = await Promise.race([
        Promise.all([loadProducts(),loadFaqs()]),
        new Promise((_,reject)=>window.setTimeout(()=>reject(new Error('catalogue timeout')),8000))
      ]);
      const products = Array.isArray(data[0]) ? data[0] : [];
      window.ARG_FAQ = Array.isArray(data[1]) ? data[1] : [];
      const result = reply(query, products);
      safeAnswer(result && result.text, result && result.links);
    } catch (_) {
      safeAnswer('I couldn’t load the catalogue. Try these links:', [
        {label:'Browse AR glasses products →',url:'/#products'},
        {label:'Buyer guide & how to choose →',url:'/guide'},
        {label:'Latest AR glasses news →',url:'/news.html'},
        {label:'2026 company roadmaps →',url:'/news/ar-glasses-top-10-roadmaps'}
      ]);
    } finally {
      window.clearTimeout(watchdog);
      send.disabled = false;
      send.textContent = 'Send';
      input.focus();
    }
  });;
})();