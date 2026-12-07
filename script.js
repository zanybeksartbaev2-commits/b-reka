document.addEventListener('DOMContentLoaded', () => {
  const SITE_DATA = {
    products: [
      {
        id: 'milk-classic',
        category: 'milk',
        categoryLabel: 'Молоко',
        name: 'Молоко пастеризованное [Указать жирность %]',
        shortDesc: 'Натуральное цельное коровье молоко ежедневного сбора.',
        image: 'images/prod-milk.png',
        composition: '[Указать точный состав с упаковки производителя]',
        nutrition: '[Указать белки, жиры, углеводы и ккал на 100 г]',
        shelfLife: '[Указать срок годности и температуру хранения]'
      },
      {
        id: 'kefir-classic',
        category: 'kefir',
        categoryLabel: 'Кефир',
        name: 'Кефир натуральный [Указать жирность %]',
        shortDesc: 'Классический кисломолочный напиток на живых кефирных грибках.',
        image: 'images/prod-kefir.png',
        composition: '[Указать точный состав с упаковки производителя]',
        nutrition: '[Указать белки, жиры, углеводы и ккал на 100 г]',
        shelfLife: '[Указать срок годности]'
      },
      {
        id: 'yogurt-natural',
        category: 'yogurt',
        categoryLabel: 'Йогурт',
        name: 'Йогурт питьевой / густой [Указать вкус]',
        shortDesc: 'Нежный йогурт с натуральными ягодами и фруктами.',
        image: 'images/prod-yogurt.png',
        composition: '[Указать точный состав с упаковки производителя]',
        nutrition: '[Указать пищевую ценность на 100 г]',
        shelfLife: '[Указать срок годности]'
      },
      {
        id: 'smetana-classic',
        category: 'smetana',
        categoryLabel: 'Сметана',
        name: 'Сметана густая [Указать жирность %]',
        shortDesc: 'Густая сливочная сметана из свежих сливок.',
        image: 'images/prod-smetana.png',
        composition: '[Указать точный состав с упаковки производителя]',
        nutrition: '[Указать пищевую ценность на 100 г]',
        shelfLife: '[Указать срок годности]'
      },
      {
        id: 'tvorog-classic',
        category: 'tvorog',
        categoryLabel: 'Творог',
        name: 'Творог рассыпчатый [Указать жирность %]',
        shortDesc: 'Богатый белком и кальцием натуральный творог.',
        image: 'images/prod-tvorog.png',
        composition: '[Указать точный состав с упаковки производителя]',
        nutrition: '[Указать пищевую ценность на 100 г]',
        shelfLife: '[Указать срок годности]'
      },
      {
        id: 'butter-classic',
        category: 'butter',
        categoryLabel: 'Сливочное масло',
        name: 'Масло сливочное крестьянское [Указать %]',
        shortDesc: 'Натуральное сливочное масло из пастеризованных сливок.',
        image: 'images/prod-butter.png',
        composition: '[Указать точный состав с упаковки производителя]',
        nutrition: '[Указать пищевую ценность на 100 г]',
        shelfLife: '[Указать срок годности]'
      },
      {
        id: 'chalap-national',
        category: 'other',
        categoryLabel: 'Национальные напитки / Другое',
        name: 'Национальный кисломолочный продукт [Указать название]',
        shortDesc: 'Традиционный освежающий напиток по фирменной рецептуре.',
        image: 'images/prod-kefir.png',
        composition: '[Указать точный состав с упаковки производителя]',
        nutrition: '[Указать пищевую ценность на 100 г]',
        shelfLife: '[Указать срок годности]'
      }
    ],

    productionStages: [
      {
        title: '1. Ферма',
        desc: 'Сбор свежего молока начинается на фермерских хозяйствах с соблюдением санитарных норм и бережного ухода за животными.',
        image: 'images/about-farm.jpg'
      },
      {
        title: '2. Сбор молока',
        desc: 'Специализированные изотермические молоковозы доставляют охлаждённое сырьё на завод с сохранением температуры +4°C.',
        image: 'images/factory-step.jpg'
      },
      {
        title: '3. Проверка качества сырья',
        desc: 'Входной лабораторный анализ каждой партии по физико-химическим и микробиологическим показателям перед приёмкой.',
        image: 'images/factory-step.jpg'
      },
      {
        title: '4. Производственные процессы',
        desc: 'Бережная пастеризация, сепарирование и сквашивание в закрытых автоматизированных линиях из нержавеющей стали.',
        image: 'images/factory-step.jpg'
      },
      {
        title: '5. Контроль качества',
        desc: 'Промежуточный контроль на каждом участке линии перед подачей готовой массы на узел розлива.',
        image: 'images/factory-step.jpg'
      },
      {
        title: '6. Фасовка',
        desc: 'Герметичная упаковка в стерильных условиях, нанесение даты производства и маркировки партии.',
        image: 'images/factory-step.jpg'
      },
      {
        title: '7. Готовая продукция',
        desc: 'Охлаждение на складе готовой продукции и ежедневная отправка свежей продукции в магазины Кыргызстана.',
        image: 'images/prod-milk.png'
      }
    ],

    recipes: [
      {
        id: 'rec-1',
        category: 'breakfast',
        catLabel: 'Завтраки / Блюда с творогом',
        title: 'Нежные творожные сырники к завтраку',
        time: '25 мин',
        image: 'images/recipe-1.jpg',
        desc: 'Воздушные сырники из рассыпчатого творога «Белая Река» с подачей со свежей сметаной.',
        ingredients: ['Творог «Белая Река» — 400 г', 'Сметана «Белая Река» — 100 г', 'Яйцо куриное — 1 шт.', 'Мука — 3 ст. л.', 'Сахар и ваниль — по вкусу'],
        steps: ['Разомните творог вилкой до однородности.', 'Добавьте яйцо, сахар и муку, перемешайте.', 'Сформируйте аккуратные сырники и обжарьте на сливочном масле до золотистой корочки.', 'Подавайте тёплыми со сметаной «Белая Река».']
      },
      {
        id: 'rec-2',
        category: 'desserts',
        catLabel: 'Десерты / С йогуртом',
        title: 'Ягодный парфе-десерт с натуральным йогуртом',
        time: '15 мин',
        image: 'images/recipe-2.jpg',
        desc: 'Лёгкий слоёный десерт без выпечки со свежими ягодами, гранолой и густым йогуртом.',
        ingredients: ['Йогурт «Белая Река» — 250 г', 'Свежие ягоды (малина, клубника) — 150 г', 'Овсяная гранола — 80 г', 'Мёд — 1 ч. л.'],
        steps: ['Выложите на дно стакана слой хрустящей гранолы.', 'Добавьте слой охлаждённого йогурта «Белая Река».', 'Чередуйте со свежими ягодами и украсьте мятой.']
      },
      {
        id: 'rec-3',
        category: 'bakery',
        catLabel: 'Выпечка / Со сметаной',
        title: 'Домашние пышные оладьи на кефире',
        time: '30 мин',
        image: 'images/recipe-3.jpg',
        desc: 'Классические румяные оладьи на тёплом кефире «Белая Река».',
        ingredients: ['Кефир «Белая Река» — 300 мл', 'Мука пшеничная — 240 г', 'Яйцо — 1 шт.', 'Сахар — 2 ст. л.', 'Сода — 0.5 ч. л.', 'Щепотка соли'],
        steps: ['Слегка подогрейте кефир до комнатной температуры.', 'Смешайте яйцо с сахаром и солью, влейте кефир.', 'Постепенно вмешайте муку и соду, оставьте тесто на 10 минут.', 'Выпекайте на разогретой сковороде до пышности.']
      }
    ],

    news: [
      {
        id: 'news-1',
        category: 'company',
        catLabel: 'Новости компании',
        date: '[Указать дату публикации]',
        title: 'Обновление фирменного цифрового пространства «Белая Река»',
        image: 'images/news-1.jpg',
        summary: 'Мы запустили новый интерактивный портал бренда с каталогом продукции, рецептами и сервисами для партнёров.',
        fullText: 'Здесь размещается полный текст официального пресс-релиза компании «Белая Река». Вы можете редактировать массив SITE_DATA.news в файле script.js или подключить систему управления контентом (CMS).'
      },
      {
        id: 'news-2',
        category: 'production',
        catLabel: 'Производство',
        date: '[Указать дату публикации]',
        title: 'Стандарты свежести и контроль сырья на каждом этапе',
        image: 'images/news-2.jpg',
        summary: 'Рассказываем о том, как работает система лабораторного контроля молока от фермы до упаковки.',
        fullText: 'Подробный материал о производственных процессах и проверке качества сырья. Все фактические показатели добавляются пресс-службой компании.'
      },
      {
        id: 'news-3',
        category: 'promo',
        catLabel: 'Акции и мероприятия',
        date: '[Указать дату публикации]',
        title: 'Сотрудничество с торговыми сетями и фермерскими хозяйствами',
        image: 'images/news-3.jpg',
        summary: 'Открыт приём заявок на дистрибуцию и поставки в регионы Кыргызстана.',
        fullText: 'Информация об условиях сотрудничества для региональных партнёров и торговых точек.'
      }
    ],

    translations: {
      ru: {
        nav_home: 'Главная', nav_about: 'О компании', nav_products: 'Продукция', nav_production: 'Производство',
        nav_quality: 'Качество', nav_partnership: 'Сотрудничество', nav_news: 'Новости', nav_contacts: 'Контакты',
        btn_partner: 'Стать партнёром', hero_badge: 'Природная чистота Кыргызстана',
        hero_title: 'БЕЛАЯ РЕКА — СВЕЖЕСТЬ, КОТОРУЮ ЧУВСТВУЕШЬ',
        hero_subtitle: 'Натуральность, качество и забота в каждом продукте.',
        hero_btn_world: 'Открыть мир Белой Реки', hero_btn_products: 'Смотреть продукцию',
        prod_eyebrow: 'Ассортимент', prod_title: 'Наша продукция'
      },
      kg: {
        nav_home: 'Башкы бет', nav_about: 'Компания жөнүндө', nav_products: 'Продукция', nav_production: 'Өндүрүш',
        nav_quality: 'Сапат', nav_partnership: 'Кызматташуу', nav_news: 'Жаңылыктар', nav_contacts: 'Байланыш',
        btn_partner: 'Өнөктөш болуу', hero_badge: 'Кыргызстандын табигый тазалыгы',
        hero_title: 'БЕЛАЯ РЕКА — СЕН СЕЗГЕН ТАЗАЛЫК',
        hero_subtitle: 'Ар бир продуктуда табигыйлык, сапат жана камкордук.',
        hero_btn_world: 'Белая Река дүйнөсүн ачуу', hero_btn_products: 'Продукцияны көрүү',
        prod_eyebrow: 'Ассортимент', prod_title: 'Биздин продукция'
      },
      en: {
        nav_home: 'Home', nav_about: 'About Us', nav_products: 'Products', nav_production: 'Production',
        nav_quality: 'Quality', nav_partnership: 'Partnership', nav_news: 'News', nav_contacts: 'Contacts',
        btn_partner: 'Become a Partner', hero_badge: 'Natural Purity of Kyrgyzstan',
        hero_title: 'BELAYA REKA — FRESHNESS YOU CAN FEEL',
        hero_subtitle: 'Naturalness, quality, and care in every single product.',
        hero_btn_world: 'Discover Belaya Reka', hero_btn_products: 'Explore Products',
        prod_eyebrow: 'Assortment', prod_title: 'Our Products'
      }
    }
  };

  const state = {
    favorites: JSON.parse(localStorage.getItem('br_favorites') || '[]'),
    compare: JSON.parse(localStorage.getItem('br_compare') || '[]'),
    fridge: JSON.parse(localStorage.getItem('br_fridge') || '[]'),
    lang: 'ru'
  };

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3400);
  }

  function getFallbackSvg(label) {
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='240'%3E%3Crect fill='%23e0f2fe' rx='18' width='320' height='240'/%3E%3Cpath fill='%230056D2' d='M160 45C160 45 125 90 125 115a35 35 0 0 0 70 0C195 90 160 45 160 45z'/%3E%3Ctext x='50%25' y='182' dominant-baseline='middle' text-anchor='middle' fill='%230b1f3a' font-family='sans-serif' font-size='13' font-weight='bold'%3E${encodeURIComponent(label)}%3C/text%3E%3C/svg%3E`;
  }

  const header = document.getElementById('header');
  const heroImg = document.getElementById('heroParallaxImg');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
    if (heroImg && window.scrollY < window.innerHeight) {
      heroImg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.22}px)`;
    }
  });

  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');
  burgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    burgerBtn.setAttribute('aria-expanded', isOpen);
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });

  const milkCursor = document.getElementById('milkCursor');
  document.addEventListener('mousemove', (e) => {
    if (milkCursor) {
      milkCursor.style.left = `${e.clientX}px`;
      milkCursor.style.top = `${e.clientY}px`;
    }
  });

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    document.body.classList.toggle('evening-mode');
    const isEvening = document.body.classList.contains('evening-mode');
    showToast(isEvening ? '🌙 Включено вечернее освещение' : '☀️ Включено дневное освещение');
  });

  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.getElementById('scrollTopBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const lang = btn.dataset.lang;
      state.lang = lang;
      const dict = SITE_DATA.translations[lang];
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });
      showToast(`Язык интерфейса: ${lang.toUpperCase()}`);
    });
  });

  const productsGrid = document.getElementById('productsGrid');
  let activeCategory = 'all';
  let searchQuery = '';

  function updateCounters() {
    document.getElementById('favCount').textContent = state.favorites.length;
    document.getElementById('compareCount').textContent = state.compare.length;
    localStorage.setItem('br_favorites', JSON.stringify(state.favorites));
    localStorage.setItem('br_compare', JSON.stringify(state.compare));
  }

  function renderProducts() {
    const filtered = SITE_DATA.products.filter(p => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(searchQuery) || p.shortDesc.toLowerCase().includes(searchQuery);
      return matchCat && matchSearch;
    });

    if (!filtered.length) {
      productsGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:40px;">По вашему запросу товары не найдены.</p>`;
      return;
    }

    productsGrid.innerHTML = filtered.map(prod => {
      const isFav = state.favorites.includes(prod.id);
      const isComp = state.compare.includes(prod.id);
      return `
        <article class="product-card glass-card">
          <div class="product-top-actions">
            <span class="product-cat-tag">${prod.categoryLabel}</span>
            <div class="card-icon-group">
              <button class="mini-action-btn ${isFav ? 'active' : ''}" data-fav="${prod.id}" title="В избранное">♥</button>
              <button class="mini-action-btn ${isComp ? 'active' : ''}" data-comp="${prod.id}" title="Сравнить">⇄</button>
              <button class="mini-action-btn" data-share="${prod.name}" title="Поделиться">↗</button>
            </div>
          </div>

          <div class="product-visual">
            <img src="${prod.image}" alt="${prod.name}" loading="lazy" onerror="this.src='${getFallbackSvg(prod.image)}'" />
            <button class="btn-360-badge" data-view360="${prod.id}">360° Обзор</button>
          </div>

          <h3 class="product-title">${prod.name}</h3>
          <p class="product-desc">${prod.shortDesc}</p>

          <div class="product-card-buttons">
            <button class="btn btn-sm btn-outline" data-detail="${prod.id}">Состав и детали</button>
            <button class="btn btn-sm btn-primary" data-add-fridge="${prod.id}">+ В холодильник</button>
          </div>
        </article>
      `;
    }).join('');
  }

  productsGrid.addEventListener('click', (e) => {
    const favId = e.target.closest('[data-fav]')?.dataset.fav;
    const compId = e.target.closest('[data-comp]')?.dataset.comp;
    const shareTitle = e.target.closest('[data-share]')?.dataset.share;
    const detailId = e.target.closest('[data-detail]')?.dataset.detail;
    const view360Id = e.target.closest('[data-view360]')?.dataset.view360;
    const fridgeId = e.target.closest('[data-add-fridge]')?.dataset.addFridge;

    if (favId) {
      state.favorites = state.favorites.includes(favId)
        ? state.favorites.filter(id => id !== favId)
        : [...state.favorites, favId];
      updateCounters();
      renderProducts();
      showToast('Обновлён список избранного');
    }

    if (compId) {
      if (!state.compare.includes(compId) && state.compare.length >= 3) {
        showToast('Для сравнения можно выбрать максимум 3 продукта');
        return;
      }
      state.compare = state.compare.includes(compId)
        ? state.compare.filter(id => id !== compId)
        : [...state.compare, compId];
      updateCounters();
      renderProducts();
      showToast('Обновлён список сравнения');
    }

    if (shareTitle) {
      navigator.clipboard?.writeText(window.location.href);
      showToast(`Ссылка на «${shareTitle}» скопирована в буфер обмена`);
    }

    if (detailId) openProductDetailModal(detailId);
    if (view360Id) open360Modal(view360Id);
    if (fridgeId) addToFridge(fridgeId);
  });

  document.getElementById('categoryTabs').addEventListener('click', (e) => {
    if (!e.target.classList.contains('tab-btn')) return;
    document.querySelectorAll('#categoryTabs .tab-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    activeCategory = e.target.dataset.category;
    renderProducts();
  });

  document.getElementById('productSearchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderProducts();
  });

  function renderFridge() {
    const shelves = document.getElementById('fridgeShelves');
    const quickAdd = document.getElementById('fridgeQuickAdd');
    document.getElementById('fridgeItemCount').textContent = `${state.fridge.length} шт.`;
    localStorage.setItem('br_fridge', JSON.stringify(state.fridge));

    quickAdd.innerHTML = SITE_DATA.products.slice(0, 6).map(p => `
      <button class="pill-add-btn" data-quick-fridge="${p.id}">+ ${p.categoryLabel}</button>
    `).join('');

    if (!state.fridge.length) {
      shelves.innerHTML = `<div class="fridge-empty-state">Нажмите «+ В холодильник» на любом продукте или выберите кнопку слева</div>`;
      return;
    }

    shelves.innerHTML = state.fridge.map((itemId, idx) => {
      const prod = SITE_DATA.products.find(p => p.id === itemId);
      if (!prod) return '';
      return `
        <div class="fridge-item-chip">
          <button data-remove-fridge="${idx}" title="Убрать">✕</button>
          <img src="${prod.image}" alt="${prod.name}" style="height:54px;margin:0 auto 6px;object-fit:contain;" onerror="this.src='${getFallbackSvg(prod.categoryLabel)}'" />
          <div style="font-size:0.75rem;font-weight:700;">${prod.categoryLabel}</div>
        </div>
      `;
    }).join('');
  }

  function addToFridge(prodId) {
    state.fridge.push(prodId);
    renderFridge();
    showToast('❄️ Продукт добавлен в волшебный холодильник!');
  }

  document.getElementById('fridgeQuickAdd').addEventListener('click', (e) => {
    const id = e.target.dataset.quickFridge;
    if (id) addToFridge(id);
  });

  document.getElementById('fridgeShelves').addEventListener('click', (e) => {
    const idx = e.target.dataset.removeFridge;
    if (idx !== undefined) {
      state.fridge.splice(Number(idx), 1);
      renderFridge();
    }
  });

  document.getElementById('clearFridgeBtn').addEventListener('click', () => {
    state.fridge = [];
    renderFridge();
    showToast('Полки холодильника очищены');
  });

  document.getElementById('orderSetBtn').addEventListener('click', () => {
    if (!state.fridge.length) {
      showToast('Сначала добавьте продукты в холодильник');
      return;
    }
    const names = state.fridge.map(id => SITE_DATA.products.find(p => p.id === id)?.name).join(', ');
    document.getElementById('pMessage').value = `Запрос на набор из холодильника: ${names}`;
    document.getElementById('partnership').scrollIntoView({ behavior: 'smooth' });
    showToast('Набор перенесён в форму заявки!');
  });

  const stepsContainer = document.getElementById('productionSteps');
  stepsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.stage-step');
    if (!btn) return;
    const stepIdx = Number(btn.dataset.step);
    document.querySelectorAll('.stage-step').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');

    const stage = SITE_DATA.productionStages[stepIdx];
    document.getElementById('stageCounter').textContent = `Этап ${stepIdx + 1} из 7`;
    document.getElementById('stageTitle').textContent = stage.title;
    document.getElementById('stageDesc').textContent = stage.desc;
    document.getElementById('stageImage').src = stage.image;
    document.getElementById('milkPipeFill').style.width = `${((stepIdx + 1) / 7) * 100}%`;
  });

  document.querySelectorAll('.kg-region').forEach(region => {
    region.addEventListener('click', () => {
      document.querySelectorAll('.kg-region').forEach(r => r.classList.remove('active'));
      region.classList.add('active');
      document.getElementById('selectedRegionName').textContent = region.dataset.region;
      document.getElementById('selectedRegionDesc').textContent = region.dataset.info;
    });
  });

  document.querySelectorAll('[data-partner-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.partnerType;
      document.getElementById('partnerFormTitle').textContent = type;
      document.getElementById('partnerRequestType').value = type;
      document.getElementById('partnership').scrollIntoView({ behavior: 'smooth' });
      showToast(`Выбрано направление: ${type}`);
    });
  });

  const recipesGrid = document.getElementById('recipesGrid');
  let activeRecipeCat = 'all';
  let recipeSearch = '';

  function renderRecipes() {
    const list = SITE_DATA.recipes.filter(r => {
      const matchCat = activeRecipeCat === 'all' || r.category === activeRecipeCat;
      const matchText = r.title.toLowerCase().includes(recipeSearch) || r.desc.toLowerCase().includes(recipeSearch);
      return matchCat && matchText;
    });

    recipesGrid.innerHTML = list.map(r => `
      <article class="recipe-card glass-card">
        <img src="${r.image}" alt="${r.title}" loading="lazy" onerror="this.src='${getFallbackSvg(r.image)}'" />
        <div class="card-body">
          <div class="meta-line">⏱ ${r.time} • ${r.catLabel}</div>
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
          <div class="btn-group">
            <button class="btn btn-sm btn-primary" data-open-recipe="${r.id}">Открыть рецепт</button>
            <button class="btn btn-sm btn-outline" data-share="${r.title}">Поделиться</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  document.getElementById('recipeTabs').addEventListener('click', (e) => {
    if (!e.target.classList.contains('tab-btn')) return;
    document.querySelectorAll('#recipeTabs .tab-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    activeRecipeCat = e.target.dataset.rcat;
    renderRecipes();
  });

  document.getElementById('recipeSearchInput').addEventListener('input', (e) => {
    recipeSearch = e.target.value.trim().toLowerCase();
    renderRecipes();
  });

  recipesGrid.addEventListener('click', (e) => {
    const recId = e.target.closest('[data-open-recipe]')?.dataset.openRecipe;
    const share = e.target.closest('[data-share]')?.dataset.share;
    if (share) {
      navigator.clipboard?.writeText(window.location.href);
      showToast(`Рецепт «${share}» скопирован для отправки`);
    }
    if (recId) {
      const r = SITE_DATA.recipes.find(item => item.id === recId);
      openModal(`
        <h2>${r.title}</h2>
        <p style="color:#16a34a;font-weight:700;margin:8px 0;">⏱ Время приготовления: ${r.time}</p>
        <h4 style="margin-top:16px;">Ингредиенты:</h4>
        <ul style="margin:8px 0 16px 20px;">${r.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
        <h4>Пошаговый процесс:</h4>
        <ol style="margin:8px 0 0 20px;">${r.steps.map(s => `<li style="margin-bottom:6px;">${s}</li>`).join('')}</ol>
      `);
    }
  });

  const newsGrid = document.getElementById('newsGrid');
  let activeNewsCat = 'all';

  function renderNews() {
    const list = SITE_DATA.news.filter(n => activeNewsCat === 'all' || n.category === activeNewsCat);
    newsGrid.innerHTML = list.map(n => `
      <article class="news-card glass-card">
        <img src="${n.image}" alt="${n.title}" loading="lazy" onerror="this.src='${getFallbackSvg(n.image)}'" />
        <div class="card-body">
          <div class="meta-line">${n.date} • ${n.catLabel}</div>
          <h3>${n.title}</h3>
          <p>${n.summary}</p>
          <button class="btn btn-sm btn-outline" data-open-news="${n.id}">Читать полностью</button>
        </div>
      </article>
    `).join('');
  }

  document.getElementById('newsTabs').addEventListener('click', (e) => {
    if (!e.target.classList.contains('tab-btn')) return;
    document.querySelectorAll('#newsTabs .tab-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    activeNewsCat = e.target.dataset.ncat;
    renderNews();
  });

  newsGrid.addEventListener('click', (e) => {
    const id = e.target.closest('[data-open-news]')?.dataset.openNews;
    if (!id) return;
    const item = SITE_DATA.news.find(n => n.id === id);
    openModal(`
      <span class="eyebrow">${item.catLabel}</span>
      <h2>${item.title}</h2>
      <p style="font-size:0.85rem;color:#64748b;margin:8px 0 16px;">${item.date}</p>
      <p style="line-height:1.7;">${item.fullText}</p>
    `);
  });

  const modalBackdrop = document.getElementById('universalModal');
  const modalBody = document.getElementById('modalBody');

  function openModal(htmlContent) {
    modalBody.innerHTML = htmlContent;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    modalBody.innerHTML = '';
  }

  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  function openProductDetailModal(prodId) {
    const p = SITE_DATA.products.find(item => item.id === prodId);
    openModal(`
      <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:24px;align-items:center;">
        <div style="background:#f0f9ff;padding:20px;border-radius:18px;text-align:center;">
          <img src="${p.image}" alt="${p.name}" style="max-height:220px;margin:0 auto;" onerror="this.src='${getFallbackSvg(p.image)}'" />
        </div>
        <div>
          <span class="eyebrow">${p.categoryLabel}</span>
          <h3>${p.name}</h3>
          <p style="margin:10px 0;">${p.shortDesc}</p>
          <p><strong>Состав:</strong> ${p.composition}</p>
          <p><strong>Пищевая ценность:</strong> ${p.nutrition}</p>
          <p><strong>Условия хранения:</strong> ${p.shelfLife}</p>
        </div>
      </div>
    `);
  }

  function open360Modal(prodId) {
    const p = SITE_DATA.products.find(item => item.id === prodId);
    openModal(`
      <div style="text-align:center;">
        <h3>Интерактивный обзор упаковки 360°</h3>
        <p style="font-size:0.9rem;color:#64748b;margin-bottom:16px;">Потяните ползунок, чтобы повернуть упаковку</p>
        <div style="perspective:900px;padding:30px;background:radial-gradient(circle,#e0f2fe,#ffffff);border-radius:20px;">
          <img id="spin360Img" src="${p.image}" alt="${p.name}" style="max-height:230px;margin:0 auto;transition:transform 0.1s;" onerror="this.src='${getFallbackSvg(p.image)}'" />
        </div>
        <input type="range" id="spin360Slider" min="-180" max="180" value="0" style="width:80%;margin-top:18px;" />
      </div>
    `);
    const slider = document.getElementById('spin360Slider');
    const img = document.getElementById('spin360Img');
    slider.addEventListener('input', () => {
      img.style.transform = `rotateY(${slider.value}deg) scale(1.05)`;
    });
  }

  document.querySelectorAll('[data-modal="videoModal"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const videoSrc = btn.dataset.video;
      const title = btn.dataset.title;
      openModal(`
        <h3>${title}</h3>
        <p style="font-size:0.84rem;color:#64748b;margin:6px 0 14px;">
          Положите видеофайл по пути <code>${videoSrc}</code>. Звук выключен по умолчанию — включите его на панели плеера.
        </p>
        <video controls muted playsinline style="width:100%;border-radius:16px;background:#000;max-height:420px;">
          <source src="${videoSrc}" type="video/mp4" />
          Ваш браузер не поддерживает воспроизведение видео.
        </video>
      `);
    });
  });

  document.querySelectorAll('[data-modal]').forEach(btn => {
    const type = btn.dataset.modal;
    if (type === 'videoModal') return;
    btn.addEventListener('click', () => {
      if (type === 'certsModal') {
        openModal(`
          <h3>Сертификаты и стандарты качества</h3>
          <p class="form-notice">Неподтверждённые данные не публикуются. Загрузите официальные сканы сертификатов компании.</p>
          <ul style="margin-left:20px;line-height:2;">
            <li>[Загрузить настоящий сертификат соответствия]</li>
            <li>[Загрузить протокол лабораторных испытаний]</li>
          </ul>
        `);
      } else if (type === 'cabinetModal') {
        openModal(`
          <h3>Кабинет партнёра «Белая Река» (Демо-интерфейс)</h3>
          <p class="form-notice">⚠️ Для полноценной авторизации и синхронизации остатков требуется подключение Backend API и базы данных.</p>
          <div class="styled-form">
            <div class="form-group"><label>Логин / ИНН организации</label><input type="text" placeholder="Введите ИНН" /></div>
            <div class="form-group"><label>Пароль</label><input type="password" placeholder="••••••••" /></div>
            <button class="btn btn-primary" onclick="alert('Требуется интеграция с сервером авторизации')">Войти в кабинет</button>
          </div>
        `);
      } else if (type === 'careerModal') {
        openModal(`
          <h3>Вакансии и отправка резюме</h3>
          <p>Актуальные вакансии публикуются отделом кадров компании «Белая Река».</p>
          <p style="margin:12px 0;"><strong>Список вакансий:</strong> [Добавить актуальные вакансии компании]</p>
          <div class="form-notice">Отправка резюме требует подключения почтового/серверного обработчика.</div>
        `);
      } else if (type === 'callbackModal') {
        openModal(`
          <h3>Заказать обратный звонок</h3>
          <p class="form-notice">⚠️ Требуется подключение CRM / телефонии для автоматического звонка.</p>
          <form class="styled-form" onsubmit="event.preventDefault();alert('Заявка зафиксирована в интерфейсе. Подключите сервер для отправки.');">
            <div class="form-group"><label>Ваше имя</label><input type="text" required /></div>
            <div class="form-group"><label>Номер телефона</label><input type="tel" required placeholder="+996 (___) __-__-__" /></div>
            <button type="submit" class="btn btn-primary">Жду звонка</button>
          </form>
        `);
      } else if (type === 'infoModal') {
        openModal(`
          <h3>О бренде «Белая Река»</h3>
          <p style="margin-top:12px;">[Здесь размещается расширенная историческая справка, данные о производственных мощностях и миссии после предоставления официальных материалов компанией].</p>
        `);
      }
    });
  });

  document.getElementById('openFavoritesBtn').addEventListener('click', () => {
    const items = SITE_DATA.products.filter(p => state.favorites.includes(p.id));
    openModal(`
      <h3>Избранные продукты (${items.length})</h3>
      ${items.length ? items.map(i => `<p style="margin:10px 0;">• <strong>${i.name}</strong></p>`).join('') : '<p style="margin-top:12px;">Список избранного пока пуст. Нажмите ♥ на карточке товара.</p>'}
    `);
  });

  document.getElementById('openCompareBtn').addEventListener('click', () => {
    const items = SITE_DATA.products.filter(p => state.compare.includes(p.id));
    openModal(`
      <h3>Сравнение продукции (${items.length}/3)</h3>
      ${items.length ? `
        <table style="width:100%;border-collapse:collapse;margin-top:14px;">
          <tr><th style="text-align:left;padding:8px;border-bottom:1px solid #cbd5e1;">Продукт</th><th style="text-align:left;padding:8px;border-bottom:1px solid #cbd5e1;">Категория</th><th style="text-align:left;padding:8px;border-bottom:1px solid #cbd5e1;">Состав</th></tr>
          ${items.map(i => `<tr><td style="padding:8px;">${i.name}</td><td style="padding:8px;">${i.categoryLabel}</td><td style="padding:8px;">${i.composition}</td></tr>`).join('')}
        </table>
      ` : '<p style="margin-top:12px;">Выберите до 3 товаров нажатием на кнопку ⇄ в каталоге.</p>'}
    `);
  });

  document.getElementById('openSearchBtn').addEventListener('click', () => {
    openModal(`
      <h3>Быстрый поиск по сайту</h3>
      <input type="search" id="globalSearchInput" placeholder="Введите название продукта, рецепта или раздела..." style="width:100%;padding:12px 16px;border-radius:12px;border:1px solid #94a3b8;margin-top:12px;" />
      <div id="globalSearchResults" style="margin-top:14px;"></div>
    `);
    const inp = document.getElementById('globalSearchInput');
    const res = document.getElementById('globalSearchResults');
    inp.focus();
    inp.addEventListener('input', () => {
      const q = inp.value.trim().toLowerCase();
      if (!q) { res.innerHTML = ''; return; }
      const foundProds = SITE_DATA.products.filter(p => p.name.toLowerCase().includes(q));
      const foundRecs = SITE_DATA.recipes.filter(r => r.title.toLowerCase().includes(q));
      res.innerHTML = [
        ...foundProds.map(p => `<p style="padding:6px 0;">🥛 Продукт: <strong>${p.name}</strong></p>`),
        ...foundRecs.map(r => `<p style="padding:6px 0;">🍽️ Рецепт: <strong>${r.title}</strong></p>`)
      ].join('') || '<p>Ничего не найдено.</p>';
    });
  });

  ['partnerForm', 'contactForm', 'newsletterForm'].forEach(formId => {
    document.getElementById(formId)?.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Данные проверены. Для реальной отправки подключите серверный API.');
      e.target.reset();
    });
  });

  document.querySelectorAll('[data-placeholder-action]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`Требуется настройка: ${el.dataset.placeholderAction}`);
    });
  });

  ['downloadCatalogBtn', 'downloadCertBtn', 'dlCatalogDoc', 'dlPresDoc'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => {
      showToast('Подключите ссылку на реальный PDF-файл компании для скачивания.');
    });
  });

  document.querySelectorAll('.acc-header').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('open');
    });
  });

  const mascotMessages = [
    'Свежее молоко из предгорий Кыргызстана уже в каталоге!',
    'Попробуйте собрать набор в «Волшебном холодильнике» ❄️',
    'Нажмите на большую 3D-каплю в разделе «Качество»!'
  ];
  let mascotIdx = 0;
  document.getElementById('mascotBtn').addEventListener('click', () => {
    const bubble = document.getElementById('mascotBubble');
    bubble.style.display = 'block';
    mascotIdx = (mascotIdx + 1) % mascotMessages.length;
    bubble.firstChild.textContent = mascotMessages[mascotIdx] + ' ';
  });
  document.getElementById('closeMascotBubble').addEventListener('click', () => {
    document.getElementById('mascotBubble').style.display = 'none';
  });

  const splashCanvas = document.getElementById('heroSplashCanvas');
  if (splashCanvas) {
    const sCtx = splashCanvas.getContext('2d');
    const resizeSplash = () => {
      splashCanvas.width = window.innerWidth;
      splashCanvas.height = window.innerHeight;
    };
    resizeSplash();
    window.addEventListener('resize', resizeSplash);

    const drops = Array.from({ length: 24 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 3 + Math.random() * 8,
      vy: 0.4 + Math.random() * 0.9
    }));

    function animateSplash() {
      sCtx.clearRect(0, 0, splashCanvas.width, splashCanvas.height);
      sCtx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      drops.forEach(d => {
        d.y -= d.vy;
        if (d.y < -20) d.y = splashCanvas.height + 20;
        sCtx.beginPath();
        sCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        sCtx.fill();
      });
      requestAnimationFrame(animateSplash);
    }
    animateSplash();
  }

  const farmCanvas = document.getElementById('farmCanvas');
  if (farmCanvas) {
    const fCtx = farmCanvas.getContext('2d');
    let cloudOffset = 0;
    let sunMode = true;
    let cowJump = 0;

    document.getElementById('farmFeedBtn').addEventListener('click', () => {
      cowJump = 18;
      showToast('🌿 Коровки рады свежей горной траве!');
    });
    document.getElementById('farmCloudBtn').addEventListener('click', () => {
      sunMode = !sunMode;
    });
    farmCanvas.addEventListener('click', () => { cowJump = 16; });

    function drawFarm() {
      const w = farmCanvas.width;
      const h = farmCanvas.height;
      fCtx.fillStyle = sunMode ? '#bae6fd' : '#1e3a8a';
      fCtx.fillRect(0, 0, w, h);

      fCtx.fillStyle = sunMode ? '#fde047' : '#f8fafc';
      fCtx.beginPath();
      fCtx.arc(510, 65, 28, 0, Math.PI * 2);
      fCtx.fill();

      fCtx.fillStyle = sunMode ? '#60a5fa' : '#334155';
      fCtx.beginPath();
      fCtx.moveTo(0, 230);
      fCtx.lineTo(150, 95);
      fCtx.lineTo(310, 230);
      fCtx.lineTo(460, 85);
      fCtx.lineTo(600, 230);
      fCtx.fill();

      cloudOffset = (cloudOffset + 0.35) % (w + 120);
      fCtx.fillStyle = 'rgba(255,255,255,0.85)';
      fCtx.beginPath();
      fCtx.arc(cloudOffset - 60, 75, 22, 0, Math.PI * 2);
      fCtx.arc(cloudOffset - 35, 70, 26, 0, Math.PI * 2);
      fCtx.arc(cloudOffset - 10, 76, 20, 0, Math.PI * 2);
      fCtx.fill();

      fCtx.fillStyle = sunMode ? '#22c55e' : '#15803d';
      fCtx.beginPath();
      fCtx.ellipse(300, 340, 380, 140, 0, 0, Math.PI * 2);
      fCtx.fill();

      if (cowJump > 0) cowJump -= 0.8;
      const cy = 245 - cowJump;
      fCtx.fillStyle = '#ffffff';
      fCtx.beginPath();
      fCtx.roundRect(230, cy, 110, 62, 22);
      fCtx.fill();

      fCtx.fillStyle = '#0b1f3a';
      fCtx.beginPath();
      fCtx.arc(265, cy + 25, 14, 0, Math.PI * 2);
      fCtx.arc(305, cy + 38, 11, 0, Math.PI * 2);
      fCtx.fill();

      fCtx.fillStyle = '#ffffff';
      fCtx.beginPath();
      fCtx.roundRect(322, cy - 16, 42, 38, 14);
      fCtx.fill();

      fCtx.fillStyle = '#fbcfe8';
      fCtx.beginPath();
      fCtx.roundRect(334, cy + 6, 28, 16, 8);
      fCtx.fill();

      requestAnimationFrame(drawFarm);
    }
    drawFarm();
  }

  const dropCanvas = document.getElementById('milkDrop3DCanvas');
  if (dropCanvas) {
    const dCtx = dropCanvas.getContext('2d');
    let phase = 0;

    function draw3DMilkDrop() {
      const w = dropCanvas.width;
      const h = dropCanvas.height;
      dCtx.clearRect(0, 0, w, h);
      phase += 0.03;

      const scrollFactor = Math.sin(window.scrollY * 0.005) * 14;
      const cx = w / 2;
      const cy = h / 2 + 25;

      dCtx.fillStyle = 'rgba(0, 86, 210, 0.14)';
      dCtx.beginPath();
      dCtx.ellipse(cx, h - 32, 85 + scrollFactor * 0.4, 16, 0, 0, Math.PI * 2);
      dCtx.fill();

      const grad = dCtx.createRadialGradient(cx - 35, cy - 30, 15, cx, cy, 155);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.55, '#f0f9ff');
      grad.addColorStop(0.88, '#bae6fd');
      grad.addColorStop(1, '#38bdf8');

      dCtx.fillStyle = grad;
      dCtx.beginPath();
      dCtx.moveTo(cx, 42 + Math.sin(phase) * 6);
      dCtx.bezierCurveTo(cx + 95 + scrollFactor, 155, cx + 135, 290, cx, 365);
      dCtx.bezierCurveTo(cx - 135, 290, cx - 95 - scrollFactor, 155, cx, 42 + Math.sin(phase) * 6);
      dCtx.fill();

      dCtx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      dCtx.beginPath();
      dCtx.ellipse(cx - 42, cy - 10, 14, 44, -0.35, 0, Math.PI * 2);
      dCtx.fill();

      requestAnimationFrame(draw3DMilkDrop);
    }
    draw3DMilkDrop();
  }

  updateCounters();
  renderProducts();
  renderFridge();
  renderRecipes();
  renderNews();
});