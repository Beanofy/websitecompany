/* Xtra Pack: site interactions (vanilla JS, no dependencies) */
(function () {
  'use strict';

  var SALES_EMAIL = 'sales@xtrapacktrading.com';
  var INITIAL_COUNT = 6;
  var STEP = 12;

  var products = window.XP_PRODUCTS || [];

  // Image paths in products.js are relative to the site root. Pages in a
  // subfolder (such as /v2/) load products.js with a "../" prefix: reuse it.
  var dataScript = document.querySelector('script[src*="assets/js/products.js"]');
  var ROOT = dataScript ? dataScript.getAttribute('src').replace(/assets\/js\/products\.js.*$/, '') : '';
  if (ROOT) products.forEach(function (p) { if (!/^(\/|https?:)/.test(p.image)) p.image = ROOT + p.image; });
  var categories = window.XP_CATEGORIES || [];
  var categoryById = {};
  categories.forEach(function (c) { categoryById[c.id] = c; });

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Header: sticky state and mobile menu ---------- */
  var header = $('.site-header');
  var nav = $('#site-nav');
  var toggle = $('.menu-toggle');
  var mobileQuery = window.matchMedia('(max-width: 860px)');

  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Menu';
    nav.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !header.contains(e.target)) setMenu(false);
  });
  mobileQuery.addEventListener('change', function () { setMenu(false); });

  /* Current section highlight */
  var navLinks = $$('.nav-list a');
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id === 'industries' ? 'about' : entry.target.id;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'products', 'about', 'industries', 'contact'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Catalogue ---------- */
  var grid = $('.product-grid');
  var searchInput = $('#product-search');
  var clearBtn = $('.search-clear');
  var filterBtns = $$('.filter');
  var statusEl = $('#result-status');
  var moreBtn = $('.show-more');
  var emptyState = $('.empty-state');
  var resetBtn = $('.reset-filters');

  var state = { category: 'all', term: '', limit: INITIAL_COUNT };

  function normalise(s) {
    return String(s).toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/&/g, ' and ')
      .replace(/aluminum/g, 'aluminium')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  // Featured products first (in their set order), then the rest in catalogue order.
  var ordered = products.slice().sort(function (a, b) {
    var fa = a.featured || Infinity, fb = b.featured || Infinity;
    if (fa !== fb) return fa - fb;
    return products.indexOf(a) - products.indexOf(b);
  });
  ordered.forEach(function (p) {
    var cat = categoryById[p.category] || {};
    p._haystack = ' ' + normalise([p.name, cat.title, cat.label, p.description, p.details, p.keywords].join(' ')) + ' ';
  });

  function matches(p, tokens) {
    if (state.category !== 'all' && p.category !== state.category) return false;
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      // match whole words or word starts; allow simple plurals ("cups" ~ "cup")
      var stem = t.length > 3 && t.slice(-1) === 's' ? t.slice(0, -1) : t;
      if (p._haystack.indexOf(' ' + stem) === -1) return false;
    }
    return true;
  }

  var ARROW = '<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function createCard(p) {
    var li = document.createElement('li');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'product-card';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.dataset.id = p.id;

    var media = document.createElement('span');
    media.className = 'product-media';
    var img = document.createElement('img');
    img.src = p.image;
    if (p.width > 400) {
      img.srcset = p.image.replace(/\.webp$/, '-400.webp') + ' 400w, ' + p.image + ' ' + p.width + 'w';
      img.sizes = '(max-width: 760px) 45vw, (max-width: 1100px) 30vw, 420px';
    }
    img.alt = '';
    img.width = p.width;
    img.height = p.height;
    img.loading = 'lazy';
    img.decoding = 'async';
    media.appendChild(img);

    var info = document.createElement('span');
    info.className = 'product-info';
    var text = document.createElement('span');
    var cat = document.createElement('span');
    cat.className = 'product-category';
    var catInfo = categoryById[p.category] || {};
    var longLabel = document.createElement('span');
    longLabel.className = 'long';
    longLabel.textContent = catInfo.title || '';
    var shortLabel = document.createElement('span');
    shortLabel.className = 'short';
    shortLabel.textContent = catInfo.label || '';
    cat.appendChild(longLabel);
    cat.appendChild(shortLabel);
    var name = document.createElement('span');
    name.className = 'product-name';
    name.textContent = p.name;
    text.appendChild(cat);
    text.appendChild(name);
    var more = document.createElement('span');
    more.className = 'product-more';
    more.setAttribute('aria-hidden', 'true');
    more.innerHTML = '<span>Details</span>' + ARROW;
    info.appendChild(text);
    info.appendChild(more);

    btn.appendChild(media);
    btn.appendChild(info);
    btn.addEventListener('click', function () { openProduct(p, btn); });
    li.appendChild(btn);
    return li;
  }

  var lastRendered = 0;
  function render(opts) {
    opts = opts || {};
    var tokens = normalise(state.term).split(' ').filter(Boolean);
    var results = ordered.filter(function (p) { return matches(p, tokens); });
    var shown = results.slice(0, state.limit);
    var appendFrom = opts.append ? lastRendered : 0;

    if (!opts.append) grid.replaceChildren();
    var frag = document.createDocumentFragment();
    shown.slice(appendFrom).forEach(function (p) {
      var li = createCard(p);
      if (opts.append) li.classList.add('is-new');
      frag.appendChild(li);
    });
    grid.appendChild(frag);
    lastRendered = shown.length;

    var total = results.length;
    if (total === 0) {
      statusEl.textContent = 'No products found';
    } else if (total === shown.length) {
      statusEl.textContent = total === 1 ? 'Showing 1 product' : 'Showing all ' + total + ' products';
    } else {
      statusEl.textContent = 'Showing ' + shown.length + ' of ' + total + ' products';
    }
    emptyState.hidden = total !== 0;
    moreBtn.hidden = total <= shown.length;
    if (!moreBtn.hidden) {
      var next = Math.min(STEP, total - shown.length);
      moreBtn.textContent = 'Show More Products (' + next + ')';
    }
    clearBtn.hidden = !state.term;
    filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.category === state.category)); });
    return shown;
  }

  function setCategory(id) {
    state.category = id;
    state.limit = INITIAL_COUNT;
    render();
  }

  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      setCategory(b.dataset.category);
      if (b.scrollIntoView && b.parentNode.scrollWidth > b.parentNode.clientWidth) {
        b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      }
    });
  });

  var searchTimer;
  searchInput.addEventListener('input', function () {
    state.term = searchInput.value;
    state.limit = INITIAL_COUNT;
    clearBtn.hidden = !state.term;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(render, 60);
  });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && searchInput.value) { e.preventDefault(); clearSearch(); }
  });
  function clearSearch() {
    searchInput.value = '';
    state.term = '';
    state.limit = INITIAL_COUNT;
    render();
    searchInput.focus();
  }
  clearBtn.addEventListener('click', clearSearch);

  resetBtn.addEventListener('click', function () {
    searchInput.value = '';
    state.term = '';
    state.category = 'all';
    state.limit = INITIAL_COUNT;
    render();
    searchInput.focus();
  });

  moreBtn.addEventListener('click', function () {
    var previous = lastRendered;
    state.limit += STEP;
    render({ append: true });
    var firstNew = grid.children[previous] && grid.children[previous].querySelector('button');
    if (firstNew) firstNew.focus({ preventScroll: true });
    if (moreBtn.hidden && firstNew) firstNew.scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });

  // Footer category links
  $$('[data-category-link]').forEach(function (a) {
    a.addEventListener('click', function () {
      searchInput.value = '';
      state.term = '';
      setCategory(a.dataset.categoryLink);
    });
  });

  /* ---------- Product dialog ---------- */
  var dialog = $('#product-dialog');
  var dImg = $('.dialog-media img', dialog);
  var dCat = $('.dialog-category', dialog);
  var dTitle = $('.dialog-title', dialog);
  var dDesc = $('.dialog-description', dialog);
  var dSpecs = $('.dialog-specs', dialog);
  var dIllus = $('.dialog-illustrative', dialog);
  var dAvail = $('.dialog-availability', dialog);
  var dEnquire = $('.dialog-enquire', dialog);
  var dClose = $('.dialog-close', dialog);
  var opener = null;

  function enquiryMailto(productName) {
    var subject = 'Product enquiry: ' + productName;
    var body = 'Hello Xtra Pack,\n\nI am interested in your ' + productName +
      '. Please provide information regarding available sizes, pack quantities and pricing.\n\n' +
      'Name:\nCompany:\nPhone:\n';
    return 'mailto:' + SALES_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function openProduct(p, trigger) {
    opener = trigger || null;
    var cat = categoryById[p.category] || {};
    dImg.src = p.image;
    dImg.width = p.width;
    dImg.height = p.height;
    dImg.alt = p.name + (p.illustrative ? ' (illustrative image)' : '');
    dCat.textContent = cat.title || '';
    dTitle.textContent = p.name;
    dDesc.textContent = p.description;
    dSpecs.textContent = p.details + '.';
    dIllus.hidden = !p.illustrative;
    dAvail.hidden = !p.confirmAvailability;
    dEnquire.href = enquiryMailto(p.name);
    dEnquire.setAttribute('aria-label', 'Email an enquiry about ' + p.name);

    dialog.classList.remove('is-closing');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    document.body.classList.add('is-locked');
    dClose.focus();
    var body = $('.dialog-body', dialog), panel = $('.dialog-panel', dialog);
    if (body) body.scrollTop = 0;
    if (panel) panel.scrollTop = 0;
  }

  function closeDialog() {
    if (!dialog.open || dialog.classList.contains('is-closing')) return;
    var finish = function () {
      dialog.classList.remove('is-closing');
      if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
    };
    if (reduceMotion.matches) { finish(); return; }
    dialog.classList.add('is-closing');
    var done = false;
    var once = function () { if (done) return; done = true; finish(); };
    dialog.addEventListener('animationend', once, { once: true });
    setTimeout(once, 260);
  }

  dialog.addEventListener('close', function () {
    document.body.classList.remove('is-locked');
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  });
  dialog.addEventListener('cancel', function (e) { e.preventDefault(); closeDialog(); });
  dClose.addEventListener('click', closeDialog);
  dialog.addEventListener('click', function (e) {
    if (e.target !== dialog) return;
    var r = dialog.getBoundingClientRect();
    var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) closeDialog();
  });

  /* ---------- Enquiry form (opens the visitor's email app) ---------- */
  var form = $('#enquiry-form');
  var productSelect = $('#f-product');
  var formError = $('.form-error', form);
  var formStatus = $('.form-status', form);

  categories.forEach(function (c) {
    var group = document.createElement('optgroup');
    group.label = c.title;
    products.filter(function (p) { return p.category === c.id; }).forEach(function (p) {
      var o = document.createElement('option');
      o.value = p.name;
      o.textContent = p.name;
      group.appendChild(o);
    });
    productSelect.appendChild(group);
  });
  var other = document.createElement('option');
  other.value = 'Multiple products / other';
  other.textContent = 'Multiple products / other';
  productSelect.appendChild(other);

  function clean(v) { return String(v || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fields = {
      name: form.elements.name, company: form.elements.company, email: form.elements.email,
      phone: form.elements.phone, product: form.elements.product, message: form.elements.message
    };
    var invalid = [];
    [fields.name, fields.email, fields.message].forEach(function (f) {
      var ok = f.checkValidity() && clean(f.value) !== '';
      f.setAttribute('aria-invalid', String(!ok));
      if (!ok) invalid.push(f);
    });
    if (fields.phone.value && !/^[+()\d\s-]{6,30}$/.test(fields.phone.value.trim())) {
      fields.phone.setAttribute('aria-invalid', 'true'); invalid.push(fields.phone);
    } else { fields.phone.removeAttribute('aria-invalid'); }

    if (invalid.length) {
      var labels = invalid.map(function (f) { return form.querySelector('label[for="' + f.id + '"]').childNodes[0].textContent.trim().toLowerCase(); });
      formError.textContent = 'Please check: ' + labels.join(', ') + '.';
      formError.hidden = false;
      formStatus.hidden = true;
      invalid[0].focus();
      return;
    }
    formError.hidden = true;

    var product = clean(fields.product.value);
    var subject = 'Website enquiry' + (product ? ': ' + product : '') + (clean(fields.company.value) ? ' (' + clean(fields.company.value) + ')' : '');
    var lines = [
      'Hello Xtra Pack,', '',
      clean(fields.message.value), '',
      '---',
      'Name: ' + clean(fields.name.value),
      'Company: ' + (clean(fields.company.value) || '-'),
      'Email: ' + clean(fields.email.value),
      'Phone: ' + (clean(fields.phone.value) || '-'),
      'Product of interest: ' + (product || '-')
    ];
    var href = 'mailto:' + SALES_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    var usedGmail = openEmail(href);

    formStatus.innerHTML = '';
    formStatus.append(usedGmail
      ? 'Gmail has opened in a new tab with your enquiry. Press send there to deliver it. Prefer another email app? '
      : 'Your email app should now open with your enquiry. Press send there to deliver it. If nothing opened, ');
    var a = document.createElement('a');
    a.href = href;
    a.dataset.nativeMail = '';
    a.textContent = usedGmail ? 'Open it in your default email app' : 'email us at ' + SALES_EMAIL;
    formStatus.append(a, '.');
    formStatus.hidden = false;
  });
  $$('input, textarea', form).forEach(function (f) {
    f.addEventListener('input', function () { if (f.getAttribute('aria-invalid') === 'true' && f.checkValidity()) f.removeAttribute('aria-invalid'); });
  });

  /* ---------- Email links: Gmail on desktop, the device's mail app on phones ---------- */
  // Desktop browsers often have no mail app set up, so mailto: links do nothing.
  // There, every email link opens a Gmail compose window in a new tab with the
  // recipient, subject and message already filled in. On phones and tablets the
  // normal mailto: link opens the installed mail app (usually the Gmail app).
  var isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  if (isTouchDevice) $('button[type="submit"]', form).textContent = 'Send email';

  function gmailComposeUrl(mailtoHref) {
    var parts = mailtoHref.replace(/^mailto:/i, '').split('?');
    var params = new URLSearchParams(parts[1] || '');
    var url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(decodeURIComponent(parts[0]));
    if (params.get('subject')) url += '&su=' + encodeURIComponent(params.get('subject'));
    if (params.get('body')) url += '&body=' + encodeURIComponent(params.get('body'));
    return url;
  }

  // Returns true when Gmail was opened, false when the mailto: link was used.
  function openEmail(mailtoHref) {
    if (!isTouchDevice) {
      // No 'noopener' feature here: with it window.open always returns null,
      // which would hide whether a popup blocker stopped the tab.
      var win = window.open(gmailComposeUrl(mailtoHref), '_blank');
      if (win) { try { win.opener = null; } catch (err) { /* ignore */ } return true; }
    }
    window.location.href = mailtoHref;
    return false;
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="mailto:"]');
    if (!link || isTouchDevice || 'nativeMail' in link.dataset) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openEmail(link.href);
  });

  /* ---------- Footer year ---------- */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  render();
})();
