(() => {
  /* ============================================================
     Kish-Mish Modern App Frontend
     Compatible 100% with existing config.js, data.js, api.js, and Supabase!
     ============================================================ */
  const HERO_SLIDES = [
    { image: 'assets/img/tea-oriental.jpg', alt: 'Чайхана Kish-Mish — восточный чай' },
    { image: 'assets/img/eastern-plov.jpg', alt: 'Плов Ташкентский Kish-Mish' },
    { image: 'assets/img/combo-platter.jpg', alt: 'Шашлык ассорти Kish-Mish' },
  ];

  function getCategoryImage(catName) {
    const n = String(catName || '').toLowerCase();
    if (n.includes('завтрак') || n.includes('таңғы')) return 'assets/img/breakfast-eggs.jpg';
    if (n.includes('салат')) return 'assets/img/salad-fresh.jpg';
    if (n.includes('перв') || n.includes('бірінші')) return 'assets/img/soup-borsch.jpg';
    if (n.includes('лагман') || n.includes('цомян')) return 'assets/img/soup-lagman.jpg';
    if (n.includes('паста')) return 'assets/img/euro-pasta.jpg';
    if (n.includes('китай') || n.includes('жаровн')) return 'assets/img/eastern-kuyrdak.jpg';
    if (n.includes('детск') || n.includes('гарнир')) return 'assets/img/kids-cutlets.jpg';
    if (n.includes('fast')) return 'assets/img/fastfood-combo.jpg';
    if (n.includes('шашлык') || n.includes('кәуәп')) return 'assets/img/shashlik-lamb.jpg';
    if (n.includes('соус')) return 'assets/img/sauces-dip.jpg';
    if (n.includes('ролл') || n.includes('суши')) return 'assets/img/sushi-rolls.jpg';
    if (n.includes('рыб') || n.includes('балық')) return 'assets/img/fish-salmon-grill.jpg';
    if (n.includes('комбо') || n.includes('сет') || n.includes('банкет')) return 'assets/img/combo-platter.jpg';
    if (n.includes('пицц')) return 'assets/img/pizza-artisan.jpg';
    if (n.includes('выпечк') || n.includes('нан')) return 'assets/img/bakery-bread.jpg';
    if (n.includes('десерт') || n.includes('торт')) return 'assets/img/dessert-cake.jpg';
    if (n.includes('кофе')) return 'assets/img/coffee-latte.jpg';
    if (n.includes('коктейл') || n.includes('смузи')) return 'assets/img/drink-milkshake.jpg';
    if (n.includes('фреш')) return 'assets/img/drink-fresh.jpg';
    if (n.includes('холодные напитки')) return 'assets/img/drink-cola.jpg';
    if (n.includes('ice tea') || n.includes('холодный чай') || n.includes('лимонад')) return 'assets/img/drinks-lemonade.jpg';
    if (n.includes('чай')) return 'assets/img/tea-oriental.jpg';
    return 'assets/img/eastern-plov.jpg';
  }

  function getDishImage(item, catName) {
    if (item && item.image) return item.image;
    const name = String(item?.name || '').toLowerCase();
    const cat = String(catName || item?._catName || '').toLowerCase();

    // 1. Завтраки
    if (cat.includes('завтрак') || cat.includes('таңғы')) {
      if (name.includes('каша')) return 'assets/img/breakfast-porridge.jpg';
      if (name.includes('сэндвич')) return 'assets/img/breakfast-sandwich.jpg';
      return 'assets/img/breakfast-eggs.jpg';
    }

    // 2. Салаты
    if (cat.includes('салат')) return 'assets/img/salad-fresh.jpg';

    // 3. Первые блюда / Супы
    if (cat.includes('перв') || cat.includes('бірінші')) {
      if (name.includes('том ям')) return 'assets/img/soup-tomyum.jpg';
      if (name.includes('лагман') || name.includes('кукси')) return 'assets/img/soup-lagman.jpg';
      if (name.includes('пельмен')) return 'assets/img/eastern-manty.jpg';
      if (name.includes('уха')) return 'assets/img/fish-salmon-grill.jpg';
      return 'assets/img/soup-borsch.jpg';
    }

    // 4. Паста, Лагманы, Цомяны, Пицца, Роллы, Рыба, Соусы
    if (cat.includes('паста')) return 'assets/img/euro-pasta.jpg';
    if (cat.includes('лагман') || cat.includes('цомян')) return 'assets/img/soup-lagman.jpg';
    if (cat.includes('пицц')) return 'assets/img/pizza-artisan.jpg';
    if (cat.includes('ролл') || cat.includes('суши')) return 'assets/img/sushi-rolls.jpg';
    if (cat.includes('рыб') || cat.includes('балық')) return 'assets/img/fish-salmon-grill.jpg';
    if (cat.includes('соус')) return 'assets/img/sauces-dip.jpg';

    // 5. Выпечка
    if (cat.includes('выпечк') || cat.includes('нан')) return 'assets/img/bakery-bread.jpg';

    // 6. Fast-Food
    if (cat.includes('fast')) {
      if (name.includes('донер') || name.includes('хот-дог')) return 'assets/img/fastfood-doner.jpg';
      if (name.includes('крылышк')) return 'assets/img/fastfood-wings.jpg';
      return 'assets/img/fastfood-combo.jpg';
    }

    // 7. Детское меню и Гарниры
    if (cat.includes('детск') || cat.includes('гарнир')) {
      if (name.includes('фри') || name.includes('дольк')) return 'assets/img/garnish-fries.jpg';
      if (name.includes('наггетс')) return 'assets/img/fastfood-wings.jpg';
      if (name.includes('рис')) return 'assets/img/eastern-plov.jpg';
      return 'assets/img/kids-cutlets.jpg';
    }

    // 8. Шашлыки
    if (cat.includes('шашлык') || cat.includes('кәуәп')) {
      if (name.includes('курин') || name.includes('утин')) return 'assets/img/shashlik-chicken.jpg';
      return 'assets/img/shashlik-lamb.jpg';
    }

    // 9. Китай Жаровня
    if (cat.includes('китай') || cat.includes('жаровн')) {
      if (name.includes('фри')) return 'assets/img/garnish-fries.jpg';
      if (name.includes('куриц')) return 'assets/img/shashlik-chicken.jpg';
      return 'assets/img/eastern-kuyrdak.jpg';
    }

    // 10. Десерты / Торты
    if (cat.includes('десерт') || cat.includes('торт')) {
      if (name.includes('чизкейк')) return 'assets/img/dessert-cheesecake.jpg';
      if (name.includes('морожен')) return 'assets/img/dessert-icecream.jpg';
      if (name.includes('сладост') || name.includes('сет к чаю')) return 'assets/img/dessert-sweets.jpg';
      return 'assets/img/dessert-cake.jpg';
    }

    // 11. Напитки / Бар
    if (cat.includes('кофе')) return 'assets/img/coffee-latte.jpg';
    if (cat.includes('коктейл') || cat.includes('смузи')) return 'assets/img/drink-milkshake.jpg';
    if (cat.includes('фреш')) return 'assets/img/drink-fresh.jpg';
    if (cat.includes('холодные напитки')) return 'assets/img/drink-cola.jpg';
    if (cat.includes('ice tea') || cat.includes('холодный чай') || cat.includes('лимонад')) return 'assets/img/drinks-lemonade.jpg';
    if (cat.includes('чай')) return 'assets/img/tea-oriental.jpg';

    // 12. Вторые блюда, Комбо и Банкетное меню (точный подбор по названию)
    if (name.includes('плов')) return 'assets/img/eastern-plov.jpg';
    if (name.includes('манты') || name.includes('пельмен') || name.includes('долма') || name.includes('самса') || name.includes('чебурек')) return 'assets/img/eastern-manty.jpg';
    if (name.includes('қуырдақ') || name.includes('куырдак') || name.includes('бефстроганов') || name.includes('дапанджи') || name.includes('дапанру') || name.includes('говядина под')) return 'assets/img/eastern-kuyrdak.jpg';
    if (name.includes('стейк') || name.includes('кефте') || name.includes('мясной микс') || name.includes('бризоль')) return 'assets/img/steak-grill.jpg';
    if (name.includes('рамен') || name.includes('удон')) return 'assets/img/soup-lagman.jpg';
    if (name.includes('фиш') || name.includes('семг') || name.includes('морск') || name.includes('королевск')) return 'assets/img/fish-salmon-grill.jpg';
    if (name.includes('комбо #1') || name.includes('комбо #2')) return 'assets/img/fastfood-combo.jpg';
    if (name.includes('комбо #3') || name.includes('комбо #4')) return 'assets/img/fastfood-doner.jpg';
    if (name.includes('сет мега') || name.includes('сет трио')) return 'assets/img/fastfood-wings.jpg';
    if (name.includes('пицца')) return 'assets/img/pizza-artisan.jpg';
    if (name.includes('куриц') || name.includes('куриное')) return 'assets/img/shashlik-chicken.jpg';
    if (name.includes('фруктов')) return 'assets/img/dessert-sweets.jpg';
    if (name.includes('бешбармак') || name.includes('қойдың') || name.includes('сырне') || name.includes('сет') || name.includes('ассорти')) return 'assets/img/combo-platter.jpg';

    return getCategoryImage(cat);
  }

  function catSlug(idx) {
    return `km-cat-${idx}`;
  }

  function fmtPrice(num) {
    return `${Number(num || 0).toLocaleString('ru-RU').replace(/,/g, ' ')} ₸`;
  }

  function escapeHtml(s) {
    return String(s ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  const state = {
    view: 'home',
    mode: 'delivery',
    heroIdx: 0,
    searchQuery: '',
    activeCatIdx: 0,
    categories: [],
    allItemsById: new Map(),
    trendingItems: [],
    selectedVolumes: {}, // { [catIdx]: volumeString }
    cart: {}, // { [itemId]: qty }
    sheetPayload: null,
    wasPromoUnlocked: false,
  };

  /* ==================== PERSISTED STATE (compatible with kishMishState!) ==================== */
  function loadStoredState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.state);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.theme) applyTheme(saved.theme, false);
      if (saved.point && saved.point !== BRANCH) {
        state.cart = {};
      } else if (saved.cart && typeof saved.cart === 'object') {
        state.cart = saved.cart;
      }
      if (saved.orderType === 'delivery' || saved.orderType === 'pickup') {
        state.mode = saved.orderType;
      }
      const addrInput = document.getElementById('address-input');
      if (addrInput && saved.address) addrInput.value = saved.address;
    } catch {
      // ignore corrupted localStorage
    }
  }

  function saveStoredState() {
    try {
      const addrInput = document.getElementById('address-input');
      localStorage.setItem(
        STORAGE_KEYS.state,
        JSON.stringify({
          theme: document.documentElement.getAttribute('data-theme') || 'light',
          cart: state.cart,
          orderType: state.mode,
          point: BRANCH,
          address: addrInput ? addrInput.value : '',
        })
      );
    } catch {
      // ignore storage errors
    }
  }

  /* ==================== THEME ==================== */
  const themeToggleBtn = document.getElementById('theme-toggle');

  function applyTheme(theme, persist = true) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    if (themeToggleBtn) themeToggleBtn.textContent = t === 'light' ? '🌙' : '☀️';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', t === 'dark' ? '#101915' : '#F5F8F6');
    if (persist) saveStoredState();
  }

  themeToggleBtn?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next, true);
  });

  /* ==================== HERO CAROUSEL ==================== */
  const heroTrack = document.querySelector('[data-hero-track]');
  const heroDots = document.querySelector('[data-hero-dots]');
  let heroTimer;

  function renderHero() {
    heroTrack.replaceChildren(
      ...HERO_SLIDES.map((s, idx) => {
        const div = document.createElement('div');
        div.className = `hero-slide${idx === state.heroIdx ? ' is-active' : ''}`;
        const img = document.createElement('img');
        img.src = s.image;
        img.alt = s.alt;
        div.append(img);
        return div;
      })
    );
    heroDots.replaceChildren(
      ...HERO_SLIDES.map((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `hero-dot${idx === state.heroIdx ? ' is-active' : ''}`;
        dot.addEventListener('click', () => {
          setHeroSlide(idx);
          restartHeroTimer();
        });
        return dot;
      })
    );
  }

  function setHeroSlide(idx) {
    state.heroIdx = idx % HERO_SLIDES.length;
    heroTrack.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('is-active', i === state.heroIdx));
    heroDots.querySelectorAll('.hero-dot').forEach((d, i) => d.classList.toggle('is-active', i === state.heroIdx));
  }

  function restartHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => setHeroSlide(state.heroIdx + 1), 5000);
  }

  /* ==================== CART CALCULATIONS ==================== */
  function getCartStats() {
    const lines = [];
    let totalFoodItems = 0;
    let totalFoodPrice = 0;

    for (const [idStr, qty] of Object.entries(state.cart)) {
      if (!qty || qty <= 0) continue;
      const item = state.allItemsById.get(String(idStr));
      if (!item || item.frozen || isNaN(parseInt(item.price, 10))) continue;
      const price = parseInt(item.price, 10);
      const sum = price * qty;
      totalFoodItems += qty;
      totalFoodPrice += sum;
      lines.push({ item, qty, sum });
    }

    const containersCost = totalFoodItems * CONTAINER_PRICE;
    const threshold = DELIVERY_COST.discountThreshold;
    const isDiscounted = totalFoodPrice >= threshold;
    const remaining = Math.max(0, threshold - totalFoodPrice);
    const deliveryFee = isDiscounted ? DELIVERY_COST.discounted : DELIVERY_COST.standard;
    const saved = isDiscounted ? DELIVERY_COST.standard - DELIVERY_COST.discounted : 0;

    return {
      lines,
      totalFoodItems,
      totalFoodPrice,
      containersCost,
      threshold,
      isDiscounted,
      remaining,
      deliveryFee,
      saved,
    };
  }

  const promoToastEl = document.querySelector('[data-promo-toast]');
  let promoToastTimer;
  function showPromoToast(msg) {
    if (!promoToastEl) return;
    promoToastEl.textContent = msg;
    promoToastEl.hidden = false;
    clearTimeout(promoToastTimer);
    promoToastTimer = setTimeout(() => { promoToastEl.hidden = true; }, 3800);
  }

  function updateCart(id, delta) {
    const key = String(id);
    const item = state.allItemsById.get(key);
    if (delta > 0 && (!item || item.frozen)) return;

    const next = (state.cart[key] || 0) + delta;
    if (next <= 0) delete state.cart[key];
    else state.cart[key] = next;

    saveStoredState();
    syncAllCartUI();

    const nowUnlocked = getCartStats().isDiscounted;
    if (!state.wasPromoUnlocked && nowUnlocked) {
      showPromoToast('🎉 Поздравляем! Вы сэкономили 300 ₸ на доставке!');
    }
    state.wasPromoUnlocked = nowUnlocked;
  }

  /* ==================== MENU DATA INDEXING ==================== */
  function indexMenu(rawCategories) {
    state.categories = Array.isArray(rawCategories) ? rawCategories : [];
    state.allItemsById.clear();
    state.trendingItems = [];

    state.categories.forEach((cat, idx) => {
      if (cat.hasVariants && Array.isArray(cat.volumes) && cat.volumes.length && !state.selectedVolumes[idx]) {
        state.selectedVolumes[idx] = cat.volumes[0];
      }
      const catImg = getCategoryImage(cat.category);
      const items = Array.isArray(cat.items) ? cat.items : [];
      items.forEach(item => {
        const dishImg = getDishImage(item, cat.category);
        const enriched = { ...item, _catName: cat.category, _catImg: dishImg || catImg };
        state.allItemsById.set(String(item.id), enriched);
        if (!item.frozen) {
          const isTrend = TRENDING_KEYWORDS.some(kw => String(item.name || '').toLowerCase().includes(kw));
          if (isTrend && !state.trendingItems.some(t => t.id === item.id)) {
            state.trendingItems.push(enriched);
          }
        }
      });
    });

    state.wasPromoUnlocked = getCartStats().isDiscounted;
  }

  /* ==================== RENDER CARDS & CATEGORY TILES ==================== */
  function renderCardControl(slot, itemId, isFrozen, onOpenSheetForVariants = null) {
    slot.replaceChildren();
    if (isFrozen) return;

    const qty = state.cart[String(itemId)] || 0;
    if (qty > 0 && !onOpenSheetForVariants) {
      const stepper = document.createElement('div');
      stepper.className = 'pill-stepper';
      const dec = document.createElement('button');
      dec.type = 'button';
      dec.textContent = '−';
      dec.addEventListener('click', e => { e.stopPropagation(); updateCart(itemId, -1); });
      const count = document.createElement('span');
      count.textContent = String(qty);
      const inc = document.createElement('button');
      inc.type = 'button';
      inc.textContent = '+';
      inc.addEventListener('click', e => { e.stopPropagation(); updateCart(itemId, 1); });
      stepper.append(dec, count, inc);
      slot.append(stepper);
      return;
    }

    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'add-circle';
    add.textContent = '+';
    add.addEventListener('click', e => {
      e.stopPropagation();
      if (onOpenSheetForVariants) onOpenSheetForVariants();
      else updateCart(itemId, 1);
    });
    slot.append(add);
  }

  function createDishCard(item, displayName = null, isTrending = false) {
    const isFrozen = Boolean(item.frozen);
    const card = document.createElement('article');
    card.className = `dish-card${isFrozen ? ' is-frozen' : ''}`;
    const title = displayName || item.name;
    const imgSrc = getDishImage(item, item._catName);
    const desc = item.description ? `<p class="dish-desc">${escapeHtml(item.description)}</p>` : '';
    const badge = isTrending && !isFrozen
      ? '<span class="dish-badge">🔥 Хит</span>'
      : (item.volume && !isFrozen ? `<span class="dish-badge">${escapeHtml(item.volume)}</span>` : '');

    card.innerHTML = `
      <div class="dish-media">
        <img src="${imgSrc}" alt="${escapeHtml(title)}" loading="lazy">
        ${badge}
        ${isFrozen ? '<div class="dish-frozen-overlay"><span class="dish-frozen-pill">Временно недоступно</span></div>' : ''}
        <div class="card-action" data-item-ctrl="${item.id}"></div>
      </div>
      <h4 class="dish-title">${escapeHtml(title)}</h4>
      ${desc}
      <span class="dish-price">${isFrozen ? '—' : fmtPrice(item.price)}</span>
    `;

    renderCardControl(card.querySelector('[data-item-ctrl]'), item.id, isFrozen);
    card.addEventListener('click', () => openSimpleDishSheet({ ...item, _catImg: imgSrc }, title));
    return card;
  }

  function renderSizePickerControl(ctrlSlot, product, catName, catImg) {
    ctrlSlot.replaceChildren();
    if (product.frozen) return;
    const sizes = Array.isArray(product.sizes) ? product.sizes : [];
    const totalQty = sizes.reduce((sum, s) => sum + (state.cart[String(s.id)] || 0), 0);

    if (totalQty > 0) {
      const badge = document.createElement('button');
      badge.type = 'button';
      badge.className = 'pill-stepper';
      badge.style.padding = '0 10px';
      badge.innerHTML = `<span>${totalQty} шт. +</span>`;
      badge.addEventListener('click', e => {
        e.stopPropagation();
        openSizePickerSheet(product, catName, catImg);
      });
      ctrlSlot.append(badge);
    } else {
      renderCardControl(ctrlSlot, null, false, () => openSizePickerSheet(product, catName, catImg));
    }
  }

  function createSizePickerCard(product, catName, catImg) {
    const isFrozen = Boolean(product.frozen);
    const sizes = Array.isArray(product.sizes) ? product.sizes : [];
    const minPrice = sizes.length ? Math.min(...sizes.map(s => Number(s.price) || 0)) : 0;
    const imgSrc = catImg || getCategoryImage(catName);

    const card = document.createElement('article');
    card.className = `dish-card${isFrozen ? ' is-frozen' : ''}`;
    const sizesLabel = sizes.map(s => s.volume).join(' · ');

    card.innerHTML = `
      <div class="dish-media">
        <img src="${imgSrc}" alt="${escapeHtml(product.name)}" loading="lazy">
        ${!isFrozen ? `<span class="dish-badge">${escapeHtml(sizesLabel || 'Объёмы')}</span>` : ''}
        ${isFrozen ? '<div class="dish-frozen-overlay"><span class="dish-frozen-pill">Временно недоступно</span></div>' : ''}
        <div class="card-action" data-product-ctrl></div>
      </div>
      <h4 class="dish-title">${escapeHtml(product.name)}</h4>
      <span class="dish-price">${isFrozen ? '—' : `от ${fmtPrice(minPrice)}`}</span>
    `;

    const ctrlSlot = card.querySelector('[data-product-ctrl]');
    ctrlSlot._syncSizeCtrl = () => renderSizePickerControl(ctrlSlot, product, catName, imgSrc);
    ctrlSlot._syncSizeCtrl();

    card.addEventListener('click', () => openSizePickerSheet(product, catName, imgSrc));
    return card;
  }

  function createCategoryTile(cat, idx) {
    const count = cat.hasSizePicker
      ? (cat.products?.length || 0)
      : (cat.items?.length || 0);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-tile';
    btn.innerHTML = `
      <div class="cat-tile__media">
        <img src="${getCategoryImage(cat.category)}" alt="${escapeHtml(cat.category)}" loading="lazy">
        <span class="cat-tile__count">${count}</span>
      </div>
      <span class="cat-tile__name">${escapeHtml(cat.category)}</span>
    `;
    btn.addEventListener('click', () => jumpToCategory(idx));
    return btn;
  }

  /* ==================== HOME, CATALOG & MENU RENDERING ==================== */
  const homeTrendingEl = document.querySelector('[data-home-trending]');
  const homeCatsEl = document.querySelector('[data-home-cats]');
  const homeCatCountEl = document.querySelector('[data-home-cat-count]');
  const catalogCatsEl = document.querySelector('[data-catalog-cats]');
  const menuSectionsEl = document.querySelector('[data-menu-sections]');
  const menuCatPillsEl = document.querySelector('[data-menu-cat-pills]');
  const menuCatBarEl = document.querySelector('[data-menu-cat-bar]');

  function jumpToCategory(idx) {
    switchView('menu');
    requestAnimationFrame(() => {
      const sec = document.getElementById(catSlug(idx));
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveCatPill(idx);
    });
  }

  function renderHome() {
    if (homeCatCountEl) homeCatCountEl.textContent = `${state.categories.length} разделов`;
    homeCatsEl.replaceChildren(...state.categories.map((c, idx) => createCategoryTile(c, idx)));

    const trendList = state.trendingItems.length
      ? state.trendingItems
      : Array.from(state.allItemsById.values()).filter(i => !i.frozen).slice(0, 8);
    homeTrendingEl.replaceChildren(...trendList.map(i => createDishCard(i, null, true)));
  }

  function buildCategorySection(cat, idx) {
    const sec = document.createElement('section');
    sec.className = 'menu-section';
    sec.id = catSlug(idx);
    sec.dataset.catIdx = String(idx);

    const catImg = getCategoryImage(cat.category);
    const totalCount = cat.hasSizePicker ? (cat.products?.length || 0) : (cat.items?.length || 0);
    const head = document.createElement('div');
    head.className = 'menu-section__head';
    head.innerHTML = `<h3>${escapeHtml(cat.category)}</h3><span class="menu-section__count">${totalCount} поз.</span>`;
    sec.append(head);

    if (cat.hasVariants && Array.isArray(cat.volumes) && cat.volumes.length) {
      const selectedVol = state.selectedVolumes[idx] || cat.volumes[0];
      const tabs = document.createElement('div');
      tabs.className = 'variant-tabs';
      cat.volumes.forEach(vol => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `variant-tab${vol === selectedVol ? ' is-active' : ''}`;
        b.textContent = vol;
        b.addEventListener('click', () => {
          state.selectedVolumes[idx] = vol;
          const fresh = buildCategorySection(cat, idx);
          sec.replaceWith(fresh);
        });
        tabs.append(b);
      });
      sec.append(tabs);

      const grid = document.createElement('div');
      grid.className = 'dish-grid';
      const volItems = (cat.items || []).filter(i => i.volume === selectedVol);
      const groups = [...new Set(volItems.map(i => i.group).filter(Boolean))];
      if (groups.length) {
        groups.forEach(g => {
          const gh = document.createElement('div');
          gh.className = 'group-subhead';
          gh.textContent = g;
          grid.append(gh);
          volItems.filter(i => i.group === g).forEach(item => {
            grid.append(createDishCard({ ...item, _catName: cat.category, _catImg: catImg }, item.flavor || item.name));
          });
        });
      } else {
        volItems.forEach(item => {
          grid.append(createDishCard({ ...item, _catName: cat.category, _catImg: catImg }, item.flavor || item.name));
        });
      }
      sec.append(grid);
    } else if (cat.hasSizePicker && Array.isArray(cat.products)) {
      const grid = document.createElement('div');
      grid.className = 'dish-grid';
      cat.products.forEach(prod => grid.append(createSizePickerCard(prod, cat.category, catImg)));
      sec.append(grid);
    } else {
      const grid = document.createElement('div');
      grid.className = 'dish-grid';
      (cat.items || []).forEach(item => {
        grid.append(createDishCard({ ...item, _catName: cat.category, _catImg: catImg }));
      });
      sec.append(grid);
    }

    return sec;
  }

  function renderMenu() {
    if (!state.categories.length) {
      menuSectionsEl.innerHTML = '<p class="loading-hint">Не удалось загрузить меню. Обновите страницу.</p>';
      return;
    }
    menuSectionsEl.replaceChildren(...state.categories.map((cat, idx) => buildCategorySection(cat, idx)));

    menuCatPillsEl.replaceChildren(
      ...state.categories.map((cat, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `cat-pill${idx === state.activeCatIdx ? ' is-active' : ''}`;
        pill.dataset.catPillIdx = String(idx);
        pill.textContent = cat.category;
        pill.addEventListener('click', () => {
          document.getElementById(catSlug(idx))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveCatPill(idx);
        });
        return pill;
      })
    );
  }

  function setActiveCatPill(idx) {
    state.activeCatIdx = idx;
    menuCatPillsEl.querySelectorAll('.cat-pill').forEach(p => {
      const active = Number(p.dataset.catPillIdx) === idx;
      p.classList.toggle('is-active', active);
      if (active) p.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  }

  let spyRaf = 0;
  window.addEventListener('scroll', () => {
    if (state.view !== 'menu' || spyRaf) return;
    spyRaf = requestAnimationFrame(() => {
      spyRaf = 0;
      const secs = document.querySelectorAll('[data-cat-idx]');
      let cur = 0;
      for (const s of secs) {
        if (s.getBoundingClientRect().top <= 130) cur = Number(s.dataset.catIdx);
      }
      if (cur !== state.activeCatIdx) setActiveCatPill(cur);
    });
  }, { passive: true });

  /* ==================== CATALOG & SEARCH ==================== */
  const searchInput = document.getElementById('catalog-search');
  const clearSearchBtn = document.querySelector('[data-clear-search]');
  const searchResultsWrap = document.querySelector('[data-search-results-wrap]');
  const searchResultsEl = document.querySelector('[data-search-results]');
  const searchCountEl = document.querySelector('[data-search-count]');
  const searchEmptyEl = document.querySelector('[data-search-empty]');

  function renderCatalog() {
    const q = state.searchQuery.trim().toLowerCase();
    clearSearchBtn.hidden = !q;

    const cats = state.categories
      .map((cat, idx) => ({ cat, idx }))
      .filter(({ cat }) => !q || cat.category.toLowerCase().includes(q));

    catalogCatsEl.replaceChildren(...cats.map(({ cat, idx }) => createCategoryTile(cat, idx)));

    if (!q) {
      searchResultsWrap.hidden = true;
      searchEmptyEl.hidden = true;
      return;
    }

    const matched = Array.from(state.allItemsById.values()).filter(item =>
      `${item.name} ${item.description || ''} ${item._catName || ''}`.toLowerCase().includes(q)
    );

    if (matched.length) {
      searchResultsWrap.hidden = false;
      searchEmptyEl.hidden = true;
      searchCountEl.textContent = `Найдено блюд: ${matched.length}`;
      searchResultsEl.replaceChildren(...matched.slice(0, 60).map(item => createDishCard(item)));
    } else {
      searchResultsWrap.hidden = true;
      searchEmptyEl.hidden = cats.length > 0;
    }
  }

  searchInput?.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    renderCatalog();
  });
  clearSearchBtn?.addEventListener('click', () => {
    state.searchQuery = '';
    searchInput.value = '';
    renderCatalog();
    searchInput.focus();
  });

  /* ==================== DISH BOTTOM-SHEET ==================== */
  const dishSheet = document.getElementById('dish-sheet');
  const sheetImg = dishSheet.querySelector('[data-sheet-img]');
  const sheetCat = dishSheet.querySelector('[data-sheet-cat]');
  const sheetTitle = dishSheet.querySelector('[data-sheet-title]');
  const sheetDesc = dishSheet.querySelector('[data-sheet-desc]');
  const sheetVariantsWrap = dishSheet.querySelector('[data-sheet-variants-wrap]');
  const sheetVariantsEl = dishSheet.querySelector('[data-sheet-variants]');
  const sheetPrice = dishSheet.querySelector('[data-sheet-price]');
  const sheetCtaSlot = dishSheet.querySelector('[data-sheet-cta-slot]');
  const sheetCartCount = dishSheet.querySelector('[data-sheet-cart-count]');

  function openSimpleDishSheet(item, title) {
    state.sheetPayload = { type: 'simple', item, title: title || item.name };
    sheetImg.src = item._catImg || getCategoryImage(item._catName);
    sheetImg.alt = title || item.name;
    sheetCat.textContent = item._catName || 'Kish-Mish';
    sheetTitle.textContent = title || item.name;
    sheetDesc.textContent = item.description || 'Свежее блюдо от кухни чайханы Kish-Mish.';
    sheetVariantsWrap.hidden = true;
    renderSheetFooter();
    dishSheet.showModal();
  }

  function openSizePickerSheet(product, catName, catImg) {
    state.sheetPayload = {
      type: 'sizes',
      product,
      selectedIdx: 0,
    };
    sheetImg.src = catImg || getCategoryImage(catName);
    sheetImg.alt = product.name;
    sheetCat.textContent = catName;
    sheetTitle.textContent = product.name;
    sheetDesc.textContent = 'Выберите удобный объём напитка.';
    renderSizeSheetPills();
    renderSheetFooter();
    dishSheet.showModal();
  }

  function renderSizeSheetPills() {
    const p = state.sheetPayload;
    if (!p || p.type !== 'sizes') return;
    const sizes = p.product.sizes || [];
    sheetVariantsWrap.hidden = !sizes.length;
    sheetVariantsEl.replaceChildren(
      ...sizes.map((s, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `variant-pill${idx === p.selectedIdx ? ' is-active' : ''}`;
        b.textContent = `${s.volume} · ${fmtPrice(s.price)}`;
        b.addEventListener('click', () => {
          p.selectedIdx = idx;
          renderSizeSheetPills();
          renderSheetFooter();
        });
        return b;
      })
    );
  }

  function renderSheetFooter() {
    const p = state.sheetPayload;
    if (!p) return;

    let itemId = null;
    let price = 0;
    let isFrozen = false;

    if (p.type === 'simple') {
      itemId = p.item.id;
      price = p.item.price;
      isFrozen = Boolean(p.item.frozen);
    } else {
      isFrozen = Boolean(p.product.frozen);
      const sz = (p.product.sizes || [])[p.selectedIdx];
      itemId = sz?.id;
      price = sz?.price || 0;
    }

    sheetPrice.textContent = isFrozen ? '—' : fmtPrice(price);
    sheetCtaSlot.replaceChildren();

    if (isFrozen || !itemId) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sheet-add-btn sheet-add-btn--disabled';
      b.disabled = true;
      b.textContent = 'Временно недоступно';
      sheetCtaSlot.append(b);
      return;
    }

    const qty = state.cart[String(itemId)] || 0;
    if (qty > 0) {
      const st = document.createElement('div');
      st.className = 'sheet-stepper';
      const dec = document.createElement('button');
      dec.type = 'button';
      dec.textContent = '−';
      dec.addEventListener('click', () => updateCart(itemId, -1));
      const num = document.createElement('span');
      num.textContent = String(qty);
      const inc = document.createElement('button');
      inc.type = 'button';
      inc.textContent = '+';
      inc.addEventListener('click', () => updateCart(itemId, 1));
      st.append(dec, num, inc);
      sheetCtaSlot.append(st);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sheet-add-btn';
      btn.textContent = '+ В корзину';
      btn.addEventListener('click', () => updateCart(itemId, 1));
      sheetCtaSlot.append(btn);
    }
  }

  dishSheet.querySelector('[data-close-sheet]').addEventListener('click', () => dishSheet.close());
  dishSheet.addEventListener('click', e => { if (e.target === dishSheet) dishSheet.close(); });
  dishSheet.querySelector('[data-sheet-goto-cart]').addEventListener('click', () => {
    dishSheet.close();
    switchView('cart');
  });

  /* ==================== CART & CHECKOUT ==================== */
  const cartEmptyEl = document.querySelector('[data-cart-empty]');
  const cartFilledEl = document.querySelector('[data-cart-filled]');
  const cartListEl = document.querySelector('[data-cart-list]');
  const clearCartBtn = document.querySelector('[data-clear-cart]');
  const navCartCountEl = document.querySelector('[data-nav-cart-count]');
  const navCartTotalEl = document.querySelector('[data-nav-cart-total]');
  const navCartTabBtn = document.querySelector('.tab-btn--cart');

  function renderFeeHtml(stats, isDelivery) {
    if (!isDelivery) return '<span class="fee-new">Бесплатно (0 ₸)</span>';
    if (stats.isDiscounted) {
      return `<span class="fee-old">${fmtPrice(DELIVERY_COST.standard)}</span><span class="fee-new">${fmtPrice(stats.deliveryFee)}</span><span class="fee-badge">−${fmtPrice(stats.saved)}</span>`;
    }
    return fmtPrice(stats.deliveryFee);
  }

  function updatePromoCards(stats) {
    const pct = Math.min(100, Math.round((stats.totalFoodPrice / stats.threshold) * 100));
    document.querySelectorAll('[data-promo-card]').forEach(card => {
      card.classList.toggle('is-unlocked', stats.isDiscounted);
      card.querySelector('[data-promo-icon]').textContent = stats.isDiscounted ? '🎉' : '🚚';
      card.querySelector('[data-promo-title]').textContent = stats.isDiscounted
        ? 'Поздравляем! Вы сэкономили 300 ₸ на доставке!'
        : `Добавьте ещё на ${fmtPrice(stats.remaining)} — доставка будет 500 ₸ вместо 800 ₸`;
      card.querySelector('[data-promo-sub]').textContent = stats.isDiscounted
        ? 'Для вашего заказа действует акционная доставка — всего 500 ₸.'
        : 'Выгоднее добрать напиток, соус или закуску и сэкономить 300 ₸!';
      card.querySelector('[data-promo-fill]').style.width = `${pct}%`;
      const st = card.querySelector('[data-promo-status]');
      if (st) st.textContent = stats.isDiscounted ? '−300 ₸ ✓' : `${fmtPrice(stats.totalFoodPrice)} / ${fmtPrice(stats.threshold)}`;
    });
  }

  function syncCheckoutTotals() {
    const stats = getCartStats();
    const isDelivery = state.mode === 'delivery';
    const delivery = isDelivery ? stats.deliveryFee : 0;
    const grand = stats.totalFoodPrice + stats.containersCost + delivery;

    document.querySelector('[data-checkout-items-count]').textContent = String(stats.totalFoodItems);
    document.querySelector('[data-checkout-food-total]').textContent = fmtPrice(stats.totalFoodPrice);
    document.querySelector('[data-checkout-containers]').textContent = fmtPrice(stats.containersCost);
    document.querySelector('[data-checkout-delivery-fee]').innerHTML = renderFeeHtml(stats, isDelivery);
    document.querySelector('[data-checkout-grand-total]').textContent = fmtPrice(grand);
    document.querySelector('[data-checkout-btn-total]').textContent = fmtPrice(grand);
  }

  function syncAllCartUI() {
    const stats = getCartStats();
    const isEmpty = stats.totalFoodItems === 0;
    const cartGrand = stats.totalFoodPrice + stats.containersCost + stats.deliveryFee;

    navCartCountEl.textContent = String(stats.totalFoodItems);
    navCartCountEl.hidden = isEmpty;
    navCartTotalEl.textContent = isEmpty ? 'Заказ' : fmtPrice(stats.totalFoodPrice);
    navCartTabBtn.classList.toggle('has-items', !isEmpty);

    sheetCartCount.textContent = String(stats.totalFoodItems);
    sheetCartCount.hidden = isEmpty;
    if (dishSheet.open) renderSheetFooter();

    // Sync inline item steppers
    document.querySelectorAll('[data-item-ctrl]').forEach(slot => {
      const id = slot.dataset.itemCtrl;
      const item = state.allItemsById.get(id);
      if (item) renderCardControl(slot, item.id, Boolean(item.frozen));
    });

    // Sync size-picker card badges live
    document.querySelectorAll('[data-product-ctrl]').forEach(slot => {
      if (typeof slot._syncSizeCtrl === 'function') slot._syncSizeCtrl();
    });

    cartEmptyEl.hidden = !isEmpty;
    cartFilledEl.hidden = isEmpty;
    clearCartBtn.hidden = isEmpty;

    document.querySelector('[data-cart-items-count]').textContent = String(stats.totalFoodItems);
    document.querySelector('[data-cart-food-total]').textContent = fmtPrice(stats.totalFoodPrice);
    document.querySelector('[data-cart-containers]').textContent = fmtPrice(stats.containersCost);
    document.querySelector('[data-cart-delivery-fee]').innerHTML = renderFeeHtml(stats, true);
    document.querySelector('[data-cart-grand-total]').textContent = fmtPrice(cartGrand);
    document.querySelector('[data-cart-cta-total]').textContent = fmtPrice(stats.totalFoodPrice);

    updatePromoCards(stats);
    syncCheckoutTotals();

    if (isEmpty) return;

    cartListEl.replaceChildren(
      ...stats.lines.map(({ item, qty, sum }) => {
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
          <div>
            <h4 class="cart-item__title">${escapeHtml(item.name)}</h4>
            <span class="cart-item__price">${fmtPrice(sum)}</span>
          </div>
          <div class="pill-stepper">
            <button type="button" data-dec>−</button>
            <span>${qty}</span>
            <button type="button" data-inc>+</button>
          </div>
        `;
        row.querySelector('[data-dec]').addEventListener('click', () => updateCart(item.id, -1));
        row.querySelector('[data-inc]').addEventListener('click', () => updateCart(item.id, 1));
        return row;
      })
    );
  }

  clearCartBtn?.addEventListener('click', () => {
    state.cart = {};
    state.wasPromoUnlocked = false;
    saveStoredState();
    syncAllCartUI();
  });

  document.querySelector('[data-open-checkout]')?.addEventListener('click', () => {
    if (getCartStats().totalFoodItems === 0) return;
    switchView('checkout');
  });

  /* ==================== CHECKOUT & SUPABASE + WHATSAPP ORDER ==================== */
  const segBtns = document.querySelectorAll('.seg-btn');
  const modeBlocks = document.querySelectorAll('[data-mode-block]');
  const checkoutForm = document.getElementById('checkout-form');
  const addressInput = document.getElementById('address-input');
  const formErrorEl = document.querySelector('[data-form-error]');
  const checkoutSubmitBtn = document.querySelector('[data-checkout-submit]');
  const checkoutSubmitLabel = document.querySelector('[data-checkout-submit-label]');
  const orderSheet = document.getElementById('order-sheet');
  const orderPreviewEl = document.querySelector('[data-order-preview]');
  const waSendLink = document.querySelector('[data-wa-send-link]');
  const copyOrderBtn = document.querySelector('[data-copy-order]');

  function setMode(mode) {
    state.mode = mode;
    segBtns.forEach(b => b.classList.toggle('is-active', b.dataset.mode === mode));
    modeBlocks.forEach(blk => { blk.hidden = blk.dataset.modeBlock !== mode; });
    checkoutSubmitLabel.textContent = mode === 'delivery' ? 'Заказать доставку в WhatsApp' : 'Заказать самовывоз в WhatsApp';
    if (formErrorEl) formErrorEl.hidden = true;
    saveStoredState();
    syncCheckoutTotals();
  }

  segBtns.forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  addressInput?.addEventListener('input', saveStoredState);

  checkoutForm?.addEventListener('submit', async e => {
    e.preventDefault();
    const stats = getCartStats();
    if (!stats.totalFoodItems) return;

    const address = (addressInput?.value || '').trim();
    const comment = String(new FormData(checkoutForm).get('comment') || '').trim();

    if (state.mode === 'delivery' && !address) {
      formErrorEl.textContent = 'Пожалуйста, укажите адрес доставки.';
      formErrorEl.hidden = false;
      addressInput?.focus();
      return;
    }

    formErrorEl.hidden = true;
    const deliveryCost = state.mode === 'delivery' ? stats.deliveryFee : 0;
    const finalTotal = stats.totalFoodPrice + stats.containersCost + deliveryCost;

    const lines = ['Привет! Хочу сделать заказ в *Kish-Mish*:'];
    stats.lines.forEach(({ item, qty, sum }) => {
      lines.push(`• ${item.name} (${qty} шт.) — ${sum} тг`);
    });
    lines.push(`• Пластиковый контейнер (${stats.totalFoodItems} шт.) — ${stats.containersCost} тг`, '');

    if (state.mode === 'delivery') {
      lines.push(`Тип заказа: Доставка (Точка: ${BRANCH})`);
      lines.push(`Адрес: ${address}`);
      lines.push(`Стоимость доставки: ${deliveryCost} тг${stats.isDiscounted ? ' (акция −300 тг)' : ''}`);
    } else {
      lines.push(`Тип заказа: Самовывоз (Точка: ${BRANCH})`);
    }
    if (comment) lines.push(`Комментарий: ${comment}`);
    lines.push('', `💵 Итого к оплате: ${finalTotal} тг`);

    const text = lines.join('\n');
    const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;

    checkoutSubmitBtn.disabled = true;
    try {
      await api.placeOrder({
        items: stats.lines.map(({ item, qty, sum }) => ({
          id: item.id, name: item.name, price: item.price, qty, sum,
        })),
        totalFoodPrice: stats.totalFoodPrice,
        containersCost: stats.containersCost,
        deliveryCost,
        finalTotal,
        orderType: state.mode,
        point: BRANCH,
        address: state.mode === 'delivery' ? address : null,
        createdAt: new Date().toISOString(),
      });
    } catch {
      // still allow WhatsApp order even if Supabase write fails
    } finally {
      checkoutSubmitBtn.disabled = false;
    }

    orderPreviewEl.textContent = text;
    waSendLink.href = waUrl;
    orderSheet.showModal();
  });

  orderSheet.querySelector('[data-close-order]').addEventListener('click', () => orderSheet.close());
  orderSheet.addEventListener('click', e => { if (e.target === orderSheet) orderSheet.close(); });
  copyOrderBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(orderPreviewEl.textContent);
      const prev = copyOrderBtn.textContent;
      copyOrderBtn.textContent = 'Скопировано ✓';
      setTimeout(() => { copyOrderBtn.textContent = prev; }, 2000);
    } catch {
      // ignore
    }
  });

  /* ==================== NAVIGATION & ABOUT & PHOTO MENU ==================== */
  const views = document.querySelectorAll('.view');
  const tabBtns = document.querySelectorAll('.bottom-nav .tab-btn');

  function switchView(viewName) {
    state.view = viewName;
    views.forEach(v => v.classList.toggle('is-active', v.dataset.view === viewName));
    const navMatch = viewName === 'checkout' ? 'cart' : viewName;
    tabBtns.forEach(b => b.classList.toggle('is-active', b.dataset.switchView === navMatch));
    menuCatBarEl.hidden = viewName !== 'menu';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.querySelectorAll('[data-switch-view]').forEach(el => {
    el.addEventListener('click', () => switchView(el.dataset.switchView));
  });

  document.querySelectorAll('[data-goto-search]').forEach(el => {
    el.addEventListener('click', () => {
      switchView('catalog');
      setTimeout(() => searchInput?.focus(), 60);
    });
  });

  document.querySelectorAll('[data-open-photo-menu]').forEach(el => {
    el.addEventListener('click', () => window.open(PHOTO_MENU_LINK, '_blank', 'noopener,noreferrer'));
  });

  const aboutSheet = document.getElementById('about-sheet');
  document.querySelector('[data-open-about]')?.addEventListener('click', () => aboutSheet.showModal());
  aboutSheet.querySelector('[data-close-about]').addEventListener('click', () => aboutSheet.close());
  aboutSheet.addEventListener('click', e => { if (e.target === aboutSheet) aboutSheet.close(); });

  /* ==================== BOOT ==================== */
  async function boot() {
    renderHero();
    restartHeroTimer();
    loadStoredState();
    setMode(state.mode);

    // Instant paint from local data.js first if available, then hydrate live Supabase menu!
    if (typeof menuData !== 'undefined' && Array.isArray(menuData) && menuData.length) {
      indexMenu(menuData);
      renderHome();
      renderCatalog();
      renderMenu();
      syncAllCartUI();
    }

    try {
      const liveMenu = await api.getMenu();
      if (Array.isArray(liveMenu) && liveMenu.length) {
        indexMenu(liveMenu);
        renderHome();
        renderCatalog();
        renderMenu();
        syncAllCartUI();
      }
    } catch (err) {
      console.error('Supabase menu load error (using local fallback):', err);
    }
  }

  boot();
})();
