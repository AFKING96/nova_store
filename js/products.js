/* ==========================================================================
   NOVA STORE — Product Catalog, Filtering, Search, Sorting & Details
   ========================================================================== */

window.NOVA_PRODUCTS = [
  {
    id: 1,
    category: 'headphones',
    price: 299,
    rating: 4.9,
    tag: 'bestseller',
    featured: true,
    image: 'assets/images/aura-headphones.jpg',
    name_en: 'NOVA Aura Pro',
    name_ar: 'نوفا أورا برو',
    cat_en: 'Headphones',
    cat_ar: 'سماعات الرأس',
    desc_en: 'Wireless adaptive noise-cancelling headphones with spatial audio, brushed aluminum earcups, and 40-hour battery life.',
    desc_ar: 'سماعات رأس لاسلكية بعزل ضوضاء متكيف وصوت مكاني وإطار من الألومنيوم المصقول وبطارية تدوم 40 ساعة.',
    specs: [
      { k_en: 'Connectivity', k_ar: 'الاتصال', v_en: 'Bluetooth 5.4 / USB-C', v_ar: 'بلوتوث 5.4 / USB-C' },
      { k_en: 'Battery Life', k_ar: 'عمر البطارية', v_en: '40 Hours (ANC On)', v_ar: '40 ساعة (مع العزل)' },
      { k_en: 'Drivers', k_ar: 'المشغلات', v_en: '40mm Custom Beryllium', v_ar: '40 مم بيريليوم مخصص' },
      { k_en: 'Weight', k_ar: 'الوزن', v_en: '254g', v_ar: '254 جم' }
    ]
  },
  {
    id: 2,
    category: 'smartwatches',
    price: 349,
    rating: 4.8,
    tag: 'new',
    featured: true,
    image: 'assets/images/pulse-watch.jpg',
    name_en: 'NOVA Pulse Watch Ultra',
    name_ar: 'نوفا بالس ووتش ألترا',
    cat_en: 'Smart Watches',
    cat_ar: 'الساعات الذكية',
    desc_en: 'Grade-5 titanium smartwatch with sapphire glass AMOLED display, dual-band GPS, and multi-day endurance.',
    desc_ar: 'ساعة ذكية من التيتانيوم بزجاج ياقوتي وشاشة AMOLED ونظام GPS مزدوج النطاق وبطارية متعددة الأيام.',
    specs: [
      { k_en: 'Case Material', k_ar: 'هيكل الساعة', v_en: 'Brushed Titanium 46mm', v_ar: 'تيتانيوم مصقول 46 مم' },
      { k_en: 'Display', k_ar: 'الشاشة', v_en: 'LTPO AMOLED 2000 nits', v_ar: 'AMOLED بسطوع 2000 نت' },
      { k_en: 'Water Resistance', k_ar: 'مقاومة الماء', v_en: '100m / 10 ATM', v_ar: '100 متر / 10 ATM' },
      { k_en: 'Battery', k_ar: 'البطارية', v_en: 'Up to 7 Days', v_ar: 'حتى 7 أيام' }
    ]
  },
  {
    id: 3,
    category: 'keyboards',
    price: 179,
    rating: 4.9,
    tag: 'bestseller',
    featured: true,
    image: 'assets/images/keys-75-keyboard.jpg',
    name_en: 'NOVA Keys 75 Mechanical',
    name_ar: 'نوفا كيز 75 ميكانيكية',
    cat_en: 'Keyboards',
    cat_ar: 'لوحات المفاتيح',
    desc_en: 'Compact 75% gasket-mounted wireless mechanical keyboard with CNC aluminum body and hot-swappable tactile switches.',
    desc_ar: 'لوحة مفاتيح ميكانيكية لاسلكية مدمجة بنسبة 75% بهيكل ألومنيوم CNC ومفاتيح قابلة للتبديل السريع.',
    specs: [
      { k_en: 'Layout', k_ar: 'التصميم', v_en: '75% Compact (82 Keys)', v_ar: 'مدمج 75% (82 مفتاحاً)' },
      { k_en: 'Switches', k_ar: 'المفاتيح', v_en: 'Hot-Swap Tactile', v_ar: 'لمسية قابلة للتبديل' },
      { k_en: 'Connection', k_ar: 'الاتصال', v_en: '2.4GHz / BT 5.3 / Wired', v_ar: '2.4GHz / بلوتوث / سلكي' },
      { k_en: 'Battery', k_ar: 'البطارية', v_en: '4000 mAh Rechargeable', v_ar: '4000 مللي أمبير' }
    ]
  },
  {
    id: 4,
    category: 'mice',
    price: 119,
    rating: 4.8,
    tag: 'popular',
    featured: true,
    image: 'assets/images/glide-mouse.jpg',
    name_en: 'NOVA Glide Pro Mouse',
    name_ar: 'نوفا غلايد برو',
    cat_en: 'Computer Mice',
    cat_ar: 'فأرات الحاسوب',
    desc_en: 'Ultralight sculpted matte graphite wireless mouse with 26K DPI precision optical sensor and silent magnetic scroll.',
    desc_ar: 'فأرة لاسلكية خفيفة الوزن بمستشعر بصري دقيق 26000 DPI وعجلة تمرير مغناطيسية هادئة.',
    specs: [
      { k_en: 'Sensor', k_ar: 'المستشعر', v_en: '26,000 DPI Optical', v_ar: 'بصري 26,000 DPI' },
      { k_en: 'Weight', k_ar: 'الوزن', v_en: '58g Ultralight', v_ar: '58 جم خفيفة جداً' },
      { k_en: 'Battery Life', k_ar: 'عمر البطارية', v_en: '80 Hours', v_ar: '80 ساعة' },
      { k_en: 'Charging', k_ar: 'الشحن', v_en: 'USB-C Fast Charge', v_ar: 'شحن سريع USB-C' }
    ]
  },
  {
    id: 5,
    category: 'speakers',
    price: 229,
    rating: 4.7,
    tag: 'new',
    featured: false,
    image: 'assets/images/soundcore-speaker.jpg',
    name_en: 'NOVA SoundCore 360',
    name_ar: 'نوفا ساوند كور 360',
    cat_en: 'Speakers',
    cat_ar: 'مكبرات الصوت',
    desc_en: 'Omnidirectional acoustic fabric Bluetooth speaker with deep balanced bass, anodized aluminum top, and subtle LED ring.',
    desc_ar: 'مكبر صوت بلوتوث محيطي 360 درجة بجهير متوازن وغطاء علوي من الألومنيوم المؤكسد وحلقة إضاءة أنيقة.',
    specs: [
      { k_en: 'Output Power', k_ar: 'القدرة الصوتية', v_en: '45W 360° Stereo', v_ar: '45 واط ستيريو 360°' },
      { k_en: 'Protection', k_ar: 'الحماية', v_en: 'IP67 Dust & Water', v_ar: 'IP67 ضد الماء والغبار' },
      { k_en: 'Playback', k_ar: 'مدة التشغيل', v_en: '18 Hours', v_ar: '18 ساعة' },
      { k_en: 'Pairing', k_ar: 'الاقتران', v_en: 'Stereo Link (2x Units)', v_ar: 'ربط ستيريو لمكبرين' }
    ]
  },
  {
    id: 6,
    category: 'accessories',
    price: 139,
    rating: 4.9,
    tag: 'popular',
    featured: false,
    image: 'assets/images/magcharge-station.jpg',
    name_en: 'NOVA MagCharge Station',
    name_ar: 'محطة شحن نوفا ماج تشارج',
    cat_en: 'Phone Accessories',
    cat_ar: 'إكسسوارات الهاتف',
    desc_en: 'Minimalist 3-in-1 magnetic wireless charger crafted in anodized slate aluminum for phone, watch, and earbuds.',
    desc_ar: 'شاحن لاسلكي مغناطيسي 3 في 1 من الألومنيوم المؤكسد لشحن الهاتف والساعة والسماعات في وقت واحد.',
    specs: [
      { k_en: 'Fast Charge', k_ar: 'الشحن السريع', v_en: 'Qi2 15W Magnetic', v_ar: 'Qi2 بقوة 15 واط' },
      { k_en: 'Devices', k_ar: 'الأجهزة المدعومة', v_en: 'Phone + Watch + Buds', v_ar: 'هاتف + ساعة + سماعات' },
      { k_en: 'Material', k_ar: 'الخامة', v_en: 'CNC Aluminum & Silicone', v_ar: 'ألومنيوم CNC وسيليكون' },
      { k_en: 'Adapter', k_ar: 'المحول', v_en: '40W USB-C Included', v_ar: 'محول 40 واط مرفق' }
    ]
  },
  {
    id: 7,
    category: 'headphones',
    price: 199,
    rating: 4.8,
    tag: 'new',
    featured: false,
    image: 'assets/images/airbuds-studio.jpg',
    name_en: 'NOVA AirBuds Studio',
    name_ar: 'نوفا إيربدز ستوديو',
    cat_en: 'Headphones',
    cat_ar: 'سماعات الرأس',
    desc_en: 'True wireless Hi-Res earbuds featuring dual-driver acoustics, adaptive transparency mode, and compact matte case.',
    desc_ar: 'سماعات أذن لاسلكية عالية الدقة بمحركين صوتيين ووضع شفافية متكيف وعلبة شحن أنيقة غير لامعة.',
    specs: [
      { k_en: 'Audio Codec', k_ar: 'ترميز الصوت', v_en: 'LDAC / AAC Hi-Res', v_ar: 'LDAC / AAC عالي الدقة' },
      { k_en: 'Playtime', k_ar: 'وقت التشغيل', v_en: '8h / 32h with Case', v_ar: '8 ساعات / 32 مع العلبة' },
      { k_en: 'Waterproof', k_ar: 'مقاومة الماء', v_en: 'IPX5 Sweat Resistant', v_ar: 'IPX5 مقاومة للتعرق' },
      { k_en: 'Charging', k_ar: 'الشحن', v_en: 'Wireless & USB-C', v_ar: 'لاسلكي وUSB-C' }
    ]
  },
  {
    id: 8,
    category: 'smartwatches',
    price: 219,
    rating: 4.7,
    tag: 'popular',
    featured: false,
    image: 'assets/images/chrono-watch.jpg',
    name_en: 'NOVA Chrono Fit SE',
    name_ar: 'نوفا كرونو فيت SE',
    cat_en: 'Smart Watches',
    cat_ar: 'الساعات الذكية',
    desc_en: 'Slim round AMOLED smartwatch with silver aluminum bezel, sleep & heart tracking, and featherlight comfort.',
    desc_ar: 'ساعة ذكية دائرية رفيعة بإطار ألومنيوم فضي وتتبع دقيق للنوم والنبض وراحة فائقة طوال اليوم.',
    specs: [
      { k_en: 'Case Size', k_ar: 'المقاس', v_en: '42mm Aluminum', v_ar: '42 مم ألومنيوم' },
      { k_en: 'Sensors', k_ar: 'المستشعرات', v_en: 'HR, SpO2, Sleep', v_ar: 'نبض، أكسجين، نوم' },
      { k_en: 'Battery Life', k_ar: 'عمر البطارية', v_en: 'Up to 10 Days', v_ar: 'حتى 10 أيام' },
      { k_en: 'Strap', k_ar: 'السوار', v_en: '20mm Quick Release', v_ar: '20 مم سريع الفك' }
    ]
  },
  {
    id: 9,
    category: 'keyboards',
    price: 129,
    rating: 4.6,
    tag: '',
    featured: false,
    image: 'assets/images/slimboard-keyboard.jpg',
    name_en: 'NOVA SlimBoard Wireless',
    name_ar: 'نوفا سليم بورد اللاسلكية',
    cat_en: 'Keyboards',
    cat_ar: 'لوحات المفاتيح',
    desc_en: 'Ultra-thin aluminum low-profile wireless keyboard engineered for silent typing and seamless 3-device switching.',
    desc_ar: 'لوحة مفاتيح لاسلكية فائقة النحافة من الألومنيوم لكتابة هادئة وتبديل سلس بين 3 أجهزة.',
    specs: [
      { k_en: 'Profile', k_ar: 'السمك', v_en: '11.5mm Ultra-Slim', v_ar: '11.5 مم فائق النحافة' },
      { k_en: 'Multi-Host', k_ar: 'الأجهزة', v_en: 'Switch 3 Devices', v_ar: 'تبديل بين 3 أجهزة' },
      { k_en: 'Battery', k_ar: 'البطارية', v_en: 'Up to 4 Months', v_ar: 'حتى 4 أشهر' },
      { k_en: 'OS Support', k_ar: 'التوافق', v_en: 'macOS, Windows, iPadOS', v_ar: 'macOS وWindows وiPadOS' }
    ]
  },
  {
    id: 10,
    category: 'mice',
    price: 99,
    rating: 4.8,
    tag: '',
    featured: false,
    image: 'assets/images/ergotrack-mouse.jpg',
    name_en: 'NOVA ErgoTrack Mouse',
    name_ar: 'نوفا إرجو تراك',
    cat_en: 'Computer Mice',
    cat_ar: 'فأرات الحاسوب',
    desc_en: 'Ergonomically contoured matte slate productivity mouse featuring a thumb rest and machined metal scroll wheel.',
    desc_ar: 'فأرة إنتاجية بتصميم مريح لليد مع مسند للإبهام وعجلة تمرير معدنية دقيقة.',
    specs: [
      { k_en: 'Ergonomics', k_ar: 'التصميم', v_en: 'Right-Hand Sculpted', v_ar: 'منحوت مريح لليد اليمنى' },
      { k_en: 'Buttons', k_ar: 'الأزرار', v_en: '6 Programmable Silent', v_ar: '6 أزرار صامتة قابلة للبرمجة' },
      { k_en: 'Battery', k_ar: 'البطارية', v_en: '70 Days per Charge', v_ar: '70 يوماً لكل شحنة' },
      { k_en: 'Connectivity', k_ar: 'الاتصال', v_en: 'Bluetooth 5.2 / Receiver', v_ar: 'بلوتوث 5.2 / مستقبل' }
    ]
  },
  {
    id: 11,
    category: 'speakers',
    price: 89,
    rating: 4.7,
    tag: '',
    featured: false,
    image: 'assets/images/pocket-speaker.jpg',
    name_en: 'NOVA Pocket Beat Mini',
    name_ar: 'نوفا بوكيت بيت ميني',
    cat_en: 'Speakers',
    cat_ar: 'مكبرات الصوت',
    desc_en: 'Rugged travel-ready mini Bluetooth speaker wrapped in deep slate waterproof fabric with braided carry strap.',
    desc_ar: 'مكبر صوت صغير متين للسفر مغطى بقماش مقاوم للماء بلون أزرق داكن مع حزام حمل مضفر.',
    specs: [
      { k_en: 'Power', k_ar: 'القدرة', v_en: '12W Punchy Audio', v_ar: '12 واط صوت قوي' },
      { k_en: 'Water Rating', k_ar: 'مقاومة الماء', v_en: 'IP67 Waterproof', v_ar: 'IP67 مقاوم للماء' },
      { k_en: 'Battery', k_ar: 'البطارية', v_en: '14 Hours Playtime', v_ar: '14 ساعة تشغيل' },
      { k_en: 'Weight', k_ar: 'الوزن', v_en: '240g Pocket Size', v_ar: '240 جم حجم الجيب' }
    ]
  },
  {
    id: 12,
    category: 'accessories',
    price: 59,
    rating: 4.9,
    tag: 'bestseller',
    featured: false,
    image: 'assets/images/shield-case.jpg',
    name_en: 'NOVA Shield Aramid Case',
    name_ar: 'غطاء نوفا شيلد أراميد',
    cat_en: 'Phone Accessories',
    cat_ar: 'إكسسوارات الهاتف',
    desc_en: 'Ultra-thin woven aramid fiber protective case with anodized aluminum camera ring and strong MagSafe array.',
    desc_ar: 'غطاء حماية فائق النحافة من ألياف الأراميد المنسوجة مع حلقة كاميرا من الألومنيوم ودعم قوي لـ MagSafe.',
    specs: [
      { k_en: 'Material', k_ar: 'الخامة', v_en: '1500D Aramid Fiber', v_ar: 'ألياف أراميد 1500D' },
      { k_en: 'Thickness', k_ar: 'السمك', v_en: '0.95mm Minimal', v_ar: '0.95 مم نحيف جداً' },
      { k_en: 'Magnets', k_ar: 'المغناطيس', v_en: 'N52 MagSafe Array', v_ar: 'مغناطيس N52 قوي' },
      { k_en: 'Weight', k_ar: 'الوزن', v_en: '21g Featherlight', v_ar: '21 جم خفيف جداً' }
    ]
  }
];

window.NovaProducts = (function () {
  const BASE_PATH = window.location.pathname.replace(/\\/g, '/').includes('/pages/') ? '../' : '';

  function getLang() {
    return window.NovaLang ? window.NovaLang.getLang() : 'en';
  }

  function t(key) {
    return window.NovaLang ? window.NovaLang.t(key) : key;
  }

  function tagLabel(tag) {
    if (tag === 'bestseller') return `<span class="badge badge-blue product-tag">${t('tag_bestseller')}</span>`;
    if (tag === 'new') return `<span class="badge badge-dark product-tag">${t('tag_new')}</span>`;
    if (tag === 'popular') return `<span class="badge badge-green product-tag">${t('tag_popular')}</span>`;
    return '';
  }

  function createCardHTML(product) {
    const lang = getLang();
    const name = lang === 'ar' ? product.name_ar : product.name_en;
    const cat = lang === 'ar' ? product.cat_ar : product.cat_en;
    const desc = lang === 'ar' ? product.desc_ar : product.desc_en;

    return `
      <article class="product-card reveal">
        <a href="${BASE_PATH}pages/product-details.html?id=${product.id}" class="product-media" aria-label="${name}">
          ${tagLabel(product.tag)}
          <img src="${BASE_PATH}${product.image}" alt="${name}" loading="lazy">
        </a>
        <div class="product-body">
          <div class="product-category">${cat}</div>
          <h3 class="product-title">
            <a href="${BASE_PATH}pages/product-details.html?id=${product.id}">${name}</a>
          </h3>
          <p class="product-desc">${desc}</p>
          <div class="product-price-row">
            <span class="product-price">$${product.price}</span>
            <span class="product-rating" aria-label="Rating ${product.rating} out of 5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              ${product.rating.toFixed(1)}
            </span>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-primary btn-sm" data-add-to-cart="${product.id}">
              ${t('btn_add_cart')}
            </button>
            <a href="${BASE_PATH}pages/product-details.html?id=${product.id}" class="btn btn-outline btn-sm">
              ${t('btn_view_details')}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderFeatured() {
    const container = document.getElementById('featured-products-grid');
    if (!container) return;
    const featured = window.NOVA_PRODUCTS.filter((p) => p.featured).slice(0, 4);
    container.innerHTML = featured.map(createCardHTML).join('');
  }

  function initCatalogPage() {
    const grid = document.getElementById('catalog-products-grid');
    if (!grid) return;

    const searchInput = document.getElementById('catalog-search');
    const sortSelect = document.getElementById('catalog-sort');
    const resultsCount = document.getElementById('catalog-results-count');
    const filterButtons = document.querySelectorAll('[data-category-filter]');

    // Read optional ?category= param
    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('category') || 'all';

    function setActivePill() {
      filterButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-category-filter') === activeCategory);
      });
    }

    function render() {
      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const sort = sortSelect ? sortSelect.value : 'featured';

      let list = window.NOVA_PRODUCTS.slice();

      if (activeCategory !== 'all') {
        list = list.filter((p) => p.category === activeCategory);
      }

      if (query) {
        list = list.filter((p) => {
          const hay = `${p.name_en} ${p.name_ar} ${p.desc_en} ${p.desc_ar} ${p.cat_en} ${p.cat_ar}`.toLowerCase();
          return hay.includes(query);
        });
      }

      if (sort === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else if (sort === 'name-asc') {
        const lang = getLang();
        list.sort((a, b) => {
          const na = lang === 'ar' ? a.name_ar : a.name_en;
          const nb = lang === 'ar' ? b.name_ar : b.name_en;
          return na.localeCompare(nb);
        });
      }

      if (resultsCount) {
        const noun = list.length === 1 ? t('results_count_single') : t('results_count_plural');
        resultsCount.textContent = `${list.length} ${noun}`;
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3>${t('no_products_title')}</h3>
            <p>${t('no_products_desc')}</p>
            <button type="button" class="btn btn-primary btn-sm" id="reset-catalog-btn">${t('btn_reset_filters')}</button>
          </div>
        `;
        const resetBtn = document.getElementById('reset-catalog-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            activeCategory = 'all';
            if (searchInput) searchInput.value = '';
            if (sortSelect) sortSelect.value = 'featured';
            setActivePill();
            render();
          });
        }
        return;
      }

      grid.innerHTML = list.map(createCardHTML).join('');
    }

    setActivePill();
    render();

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-category-filter');
        setActivePill();
        render();
      });
    });

    if (searchInput) searchInput.addEventListener('input', render);
    if (sortSelect) sortSelect.addEventListener('change', render);
    document.addEventListener('nova:langchange', render);
  }

  function initDetailsPage() {
    const container = document.getElementById('product-details-container');
    if (!container) return;

    const relatedGrid = document.getElementById('related-products-grid');
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'), 10) || 1;
    const product = window.NOVA_PRODUCTS.find((p) => p.id === id);

    function render() {
      if (!product) {
        container.innerHTML = `
          <div class="empty-state">
            <h3>${t('details_not_found_title')}</h3>
            <p>${t('details_not_found_desc')}</p>
            <a href="${BASE_PATH}pages/products.html" class="btn btn-primary">${t('details_back_to_products')}</a>
          </div>
        `;
        return;
      }

      const lang = getLang();
      const name = lang === 'ar' ? product.name_ar : product.name_en;
      const cat = lang === 'ar' ? product.cat_ar : product.cat_en;
      const desc = lang === 'ar' ? product.desc_ar : product.desc_en;

      document.title = `${name} — NOVA STORE`;
      const breadcrumbName = document.getElementById('breadcrumb-product-name');
      if (breadcrumbName) breadcrumbName.textContent = name;

      const specsHTML = product.specs
        .map(
          (s) => `
          <div class="spec-item">
            <span>${lang === 'ar' ? s.k_ar : s.k_en}</span>
            <strong>${lang === 'ar' ? s.v_ar : s.v_en}</strong>
          </div>
        `
        )
        .join('');

      container.innerHTML = `
        <div class="details-grid reveal">
          <div class="details-image-card">
            <img src="${BASE_PATH}${product.image}" alt="${name}">
          </div>
          <div class="details-info">
            <div class="product-category">${cat}</div>
            <h1 class="details-title">${name}</h1>
            <div class="details-price-row">
              <span class="details-price">$${product.price.toFixed(2)}</span>
              <span class="badge badge-green">${t('details_in_stock')}</span>
              <span class="product-rating">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ${product.rating.toFixed(1)}
              </span>
            </div>
            <p class="details-description">${desc}</p>
            <div class="purchase-row">
              <div class="qty-control" aria-label="${t('details_qty_label')}">
                <button type="button" id="qty-dec" aria-label="Decrease quantity">−</button>
                <input type="number" id="details-qty" value="1" min="1" max="99" aria-label="${t('details_qty_label')}">
                <button type="button" id="qty-inc" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="btn btn-primary btn-lg" data-add-to-cart="${product.id}" data-qty-source="#details-qty">
                ${t('btn_add_cart')}
              </button>
              <a href="${BASE_PATH}pages/products.html" class="btn btn-outline btn-lg">
                ${t('details_back_to_products')}
              </a>
            </div>
            <div class="specs-card">
              <h3>${t('details_specs_title')}</h3>
              <div class="specs-list">${specsHTML}</div>
            </div>
          </div>
        </div>
      `;

      const qtyInput = document.getElementById('details-qty');
      document.getElementById('qty-dec').addEventListener('click', () => {
        qtyInput.value = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1);
      });
      document.getElementById('qty-inc').addEventListener('click', () => {
        qtyInput.value = Math.min(99, (parseInt(qtyInput.value, 10) || 1) + 1);
      });

      if (relatedGrid) {
        const sameCat = window.NOVA_PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
        const others = window.NOVA_PRODUCTS.filter((p) => p.category !== product.category && p.id !== product.id);
        const related = [...sameCat, ...others].slice(0, 4);
        relatedGrid.innerHTML = related.map(createCardHTML).join('');
      }
    }

    render();
    document.addEventListener('nova:langchange', render);
  }

  function init() {
    renderFeatured();
    initCatalogPage();
    initDetailsPage();
    document.addEventListener('nova:langchange', renderFeatured);
  }

  return { init, createCardHTML };
})();
