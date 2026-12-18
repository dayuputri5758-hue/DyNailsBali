(function () {
  'use strict';

  var WA_NUMBER = '6285792981213';
  var CART_STORAGE_KEY = 'dy_nails_static_cart_v1';
  var ORDER_STORAGE_KEY = 'dy_nails_static_last_order_v1';

  var CATEGORIES = [
    {
      slug: 'daily-minimalist',
      name: 'Daily & Minimalist',
      desc: 'Warna nude susu lembut, glazed pearl, dan French tip klasik untuk tampilan anggun setiap hari.',
      image: './images/image_2.png'
    },
    {
      slug: 'glam-occasion',
      name: 'Glam & Occasion',
      desc: 'Kilau cat-eye mewah, mutiara bridal, chrome Y2K, dan aksen floral 3D untuk momen istimewa.',
      image: './images/image_3.png'
    },
    {
      slug: 'nail-care-tools',
      name: 'Nail Care & Tools',
      desc: 'Gel lem kuku, sticky tabs, vitamin kutikula, mini buffer kit, dan perlengkapan ukur kuku.',
      image: './images/image_4.png'
    }
  ];

  var FEATURED_SLUGS = [
    '3d-floral-coquette',
    'bali-sunset-glam',
    'bridal-pearl-luxury',
    'cat-eye-rose-shimmer'
  ];

  var SIZE_OPTIONS = [
    'XS',
    'S',
    'M',
    'L',
    'Custom Size (Kirim Foto Koin via Chat)'
  ];

  var PRODUCTS = [
    {
      id: 82,
      slug: '3d-floral-coquette',
      name: '3D Floral Coquette',
      category: 'glam-occasion',
      hasSizes: true,
      price: 165000,
      stock: 8,
      image: './images/image_3.png',
      gallery: ['./images/image_3.png', './images/image_7.png', './images/image_9.png'],
      shortDesc: 'Ukiran bunga 3D lembut dari gel pahat dipadukan mutiara kecil dan gradasi blush romantis.',
      desc: '3D Floral Coquette dipahat langsung dengan tangan sehingga tiap kelopak bunga tampak berdimensi dan mewah.\n\nDisegel rapi dengan gel pelindung agar tidak mudah tersangkut.'
    },
    {
      id: 88,
      slug: 'bali-sunset-glam',
      name: 'Bali Sunset Glam',
      category: 'glam-occasion',
      hasSizes: true,
      price: 155000,
      stock: 12,
      image: './images/image_7.png',
      gallery: ['./images/image_7.png', './images/image_8.png', './images/image_9.png'],
      shortDesc: 'Perpaduan gradasi coral rose keemasan dan aksen gold foil yang terinspirasi senja pantai Canggu.',
      desc: 'Bali Sunset Glam menghadirkan kehangatan senja Bali pada kuku Anda.\n\nSempurna untuk beach club, liburan resort, maupun perayaan ulang tahun.'
    },
    {
      id: 70,
      slug: 'bridal-pearl-luxury',
      name: 'Bridal Pearl Luxury',
      category: 'glam-occasion',
      hasSizes: true,
      price: 185000,
      stock: 8,
      image: './images/image_3.png',
      gallery: ['./images/image_3.png', './images/image_5.png', './images/image_9.png'],
      shortDesc: 'Set pengantin eksklusif dengan glaze mutiara, micro-pearl 3D, dan aksen rose gold untuk hari pernikahan.',
      desc: 'Bridal Pearl Luxury dirancang khusus untuk pengantin dan acara formal berkesan.\n\nSangat disarankan memilih Custom Size agar pas sempurna saat momen pemasangan cincin.'
    },
    {
      id: 64,
      slug: 'cat-eye-rose-shimmer',
      name: 'Cat Eye Rose Shimmer',
      category: 'glam-occasion',
      hasSizes: true,
      price: 135000,
      stock: 11,
      image: './images/image_8.png',
      gallery: ['./images/image_8.png', './images/image_3.png', './images/image_9.png'],
      shortDesc: 'Efek velvet cat-eye rose gold yang memantulkan cahaya mewah dari setiap sudut gerakan tangan.',
      desc: 'Cat Eye Rose Shimmer menggunakan gel magnetik premium dengan kilau 3D lembut yang tampak memukau saat makan malam, pesta, maupun sesi foto.\n\nDilengkapi kit pemasangan lengkap dan dapat digunakan kembali.'
    },
    {
      id: 76,
      slug: 'y2k-silver-chrome',
      name: 'Y2K Silver Chrome',
      category: 'glam-occasion',
      hasSizes: true,
      price: 145000,
      stock: 10,
      image: './images/image_8.png',
      gallery: ['./images/image_8.png', './images/image_3.png', './images/image_9.png'],
      shortDesc: 'Kilau metalik silver chrome dengan garis abstrak modern yang berani dan mencuri perhatian.',
      desc: 'Y2K Silver Chrome menggabungkan chrome powder berkualitas tinggi dan builder gel bening untuk efek cermin yang tajam.\n\nCocok untuk konser, pesta malam, dan editorial photoshoot.'
    },
    {
      id: 34,
      slug: 'french-tip-classic',
      name: 'French Tip Classic',
      category: 'daily-minimalist',
      hasSizes: true,
      price: 85000,
      stock: 14,
      image: './images/image_6.png',
      gallery: ['./images/image_6.png', './images/image_2.png', './images/image_9.png'],
      shortDesc: 'Desain micro-French putih bersih di atas dasar nude pink transparan. Elegan, natural, dan cocok untuk aktivitas harian maupun kerja.',
      desc: 'French Tip Classic dibuat dengan tangan menggunakan soft gel berkualitas salon untuk tampilan kuku rapi sepanjang hari.\n\nIsi dalam 1 set: 10 kuku press-on custom, mini nail file, wooden cuticle stick, alcohol prep pad, lem gel, dan sticky tabs.'
    },
    {
      id: 40,
      slug: 'milky-nude-gloss',
      name: 'Milky Nude Gloss',
      category: 'daily-minimalist',
      hasSizes: true,
      price: 79000,
      stock: 16,
      image: './images/image_5.png',
      gallery: ['./images/image_5.png', './images/image_1.png', './images/image_9.png'],
      shortDesc: 'Warna putih susu sheer dengan kilau kaca lembut yang membuat jari tampak jenjang dan bersih.',
      desc: 'Milky Nude Gloss menghadirkan efek healthy nails ala studio manicure Bali tanpa perlu ke salon.\n\nRingan, lentur, dapat dipakai ulang hingga berkali-kali, dan dilengkapi kit pemasangan lengkap.'
    },
    {
      id: 46,
      slug: 'pastel-ribbon-set',
      name: 'Pastel Ribbon Set',
      category: 'daily-minimalist',
      hasSizes: true,
      price: 105000,
      stock: 10,
      image: './images/image_2.png',
      gallery: ['./images/image_2.png', './images/image_7.png', './images/image_9.png'],
      shortDesc: 'Sentuhan pita pastel mungil yang dilukis tangan di atas warna blush lembut untuk gaya feminin manis.',
      desc: 'Pastel Ribbon Set memadukan nuansa balletcore yang lembut dengan detail pita halus.\n\nCocok dipakai untuk kencan, hangout santai, maupun hadiah manis untuk sahabat.'
    },
    {
      id: 52,
      slug: 'soft-pink-ombre',
      name: 'Soft Pink Ombre',
      category: 'daily-minimalist',
      hasSizes: true,
      price: 95000,
      stock: 12,
      image: './images/image_7.png',
      gallery: ['./images/image_7.png', './images/image_1.png', './images/image_9.png'],
      shortDesc: 'Gradasi aura blush pink ke putih susu yang halus dan romantis, aman dipadukan dengan berbagai outfit.',
      desc: 'Soft Pink Ombre dibuat dengan teknik airbrush gel berlapis sehingga transisi warnanya terlihat mulus seperti kuku alami.\n\nTersedia pilihan ukuran XS–L serta Custom Size dengan foto koin.'
    },
    {
      id: 58,
      slug: 'sheer-daisy-minimalist',
      name: 'Sheer Daisy Minimalist',
      category: 'daily-minimalist',
      hasSizes: true,
      price: 110000,
      stock: 9,
      image: './images/image_1.png',
      gallery: ['./images/image_1.png', './images/image_2.png', './images/image_9.png'],
      shortDesc: 'Aksen bunga daisy mini di atas base sheer ivory yang segar dan ceria untuk suasana tropis Bali.',
      desc: 'Sheer Daisy Minimalist dilukis satu per satu oleh artist kami di Bali dengan lapisan top coat anti-gores.\n\nNyaman dipakai mengetik dan beraktivitas sehari-hari.'
    },
    {
      id: 94,
      slug: 'nail-glue-gel-strong-hold',
      name: 'Nail Glue Gel Strong Hold',
      category: 'nail-care-tools',
      hasSizes: false,
      price: 55000,
      stock: 20,
      image: './images/image_4.png',
      gallery: ['./images/image_4.png'],
      shortDesc: 'Lem cair press-on nails daya rekat kuat hingga 14 hari namun tetap aman dilepas dengan remover.',
      desc: 'Nail Glue Gel Strong Hold diformulasikan khusus agar press-on nails menempel kokoh tanpa gelembung udara.\n\nBotol kuas praktis memudahkan aplikasi tipis dan merata.'
    },
    {
      id: 95,
      slug: 'sticky-tabs-lem-stiker-24pcs',
      name: 'Sticky Tabs Lem Stiker 24pcs',
      category: 'nail-care-tools',
      hasSizes: false,
      price: 45000,
      stock: 20,
      image: './images/image_4.png',
      gallery: ['./images/image_4.png'],
      shortDesc: 'Lem jelly bening fleksibel isi 24 lembar berbagai ukuran, praktis untuk pemakaian singkat & bisa dilepas pasang.',
      desc: 'Sticky Tabs Lem Stiker 24pcs sangat cocok untuk Anda yang ingin mengganti desain press-on nails dengan cepat tanpa merusak permukaan kuku palsu.\n\nTahan air untuk aktivitas harian 2–5 hari.'
    },
    {
      id: 96,
      slug: 'vitamin-cuticle-oil',
      name: 'Vitamin Cuticle Oil',
      category: 'nail-care-tools',
      hasSizes: false,
      price: 65000,
      stock: 15,
      image: './images/image_4.png',
      gallery: ['./images/image_4.png'],
      shortDesc: 'Minyak perawatan kutikula botani dengan Vitamin E dan aroma mawar lembut untuk menjaga kuku tetap lembap.',
      desc: 'Vitamin Cuticle Oil menutrisi kulit di sekitar kuku agar tetap halus, sehat, dan bebas kering.\n\nIdeal digunakan setelah melepas press-on nails atau sebagai perawatan harian.'
    },
    {
      id: 97,
      slug: 'mini-nail-buffer-file-kit',
      name: 'Mini Nail Buffer & File Kit',
      category: 'nail-care-tools',
      hasSizes: false,
      price: 48000,
      stock: 18,
      image: './images/image_4.png',
      gallery: ['./images/image_4.png'],
      shortDesc: 'Paket kikir dan buffer halus 2 sisi plus pendorong kutikula kayu untuk persiapan kuku sebelum memasang press-on.',
      desc: 'Mini Nail Buffer & File Kit membantu merapikan bentuk kuku asli serta menghaluskan permukaan kuku agar daya rekat lem jauh lebih maksimal.'
    },
    {
      id: 98,
      slug: 'custom-sizing-kit',
      name: 'Custom Sizing Kit',
      category: 'nail-care-tools',
      hasSizes: false,
      price: 75000,
      stock: 14,
      image: './images/image_9.png',
      gallery: ['./images/image_9.png', './images/image_4.png'],
      shortDesc: 'Set sampel 10 nomor tip kuku bening (0–9) dalam bentuk Almond & Coffin untuk menentukan ukuran permanen Anda.',
      desc: 'Custom Sizing Kit memudahkan Anda mencoba langsung seluruh nomor ukuran kuku di rumah.\n\nSimpan catatan nomor tiap jari Anda untuk pemesanan berikutnya di DY NAILS BALI.'
    }
  ];

  var SHIPPING_METHODS = [
    {
      id: 'reguler',
      label: 'JNE / J&T Reguler',
      desc: 'Pengiriman reguler ke seluruh Indonesia (estimasi 2–4 hari kerja)',
      cost: 15000
    },
    {
      id: 'studio',
      label: 'Instant / Ambil di Studio Bali',
      desc: 'Kurir instant area Bali atau ambil langsung di Mengwi, Badung (Gratis)',
      cost: 0
    }
  ];

  var PAYMENT_METHODS = [
    {
      id: 'qris',
      label: 'QRIS',
      badge: 'Instan',
      subtext: 'DANA · GoPay · ShopeePay · OVO · Mobile Banking',
      channels: ['DANA', 'GoPay', 'ShopeePay', 'OVO', 'QRIS BCA / Mobile Banking']
    },
    {
      id: 'bacs',
      label: 'Transfer Bank',
      badge: 'Cek Manual / WA',
      subtext: 'Bank BCA · Bank Mandiri',
      channels: ['Bank BCA — 1234-567-890', 'Bank Mandiri — 145-00-1234567-8']
    },
    {
      id: 'cod',
      label: 'COD (Bayar di Tempat)',
      badge: 'Bayar ke Kurir',
      subtext: 'Bayar tunai saat paket diterima (tidak berlaku untuk Custom Size)',
      channels: ['COD — Bayar Tunai ke Kurir']
    }
  ];

  var state = {
    activeCategory: 'all',
    searchQuery: '',
    detailSlug: PRODUCTS[0].slug,
    detailSize: 'S',
    detailQty: 1,
    detailImageIdx: 0,
    directCheckoutItem: null,
    selectedShipping: 'reguler',
    selectedPayment: 'qris',
    selectedChannel: 'DANA',
    toastTimer: null
  };

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRupiah(amount) {
    var val = Math.max(0, Math.round(Number(amount) || 0));
    return 'Rp ' + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function getCategoryBySlug(slug) {
    return CATEGORIES.find(function (c) { return c.slug === slug; }) || null;
  }

  function getProductBySlug(slug) {
    return PRODUCTS.find(function (p) { return p.slug === slug; }) || null;
  }

  function isCustomSizeName(sizeText) {
    return String(sizeText || '').toLowerCase().indexOf('custom') !== -1;
  }

  function loadCart() {
    try {
      var raw = window.localStorage.getItem(CART_STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {}
    updateCartBadge();
  }

  function loadLastOrder() {
    try {
      var raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveLastOrder(order) {
    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch (e) {}
  }

  function updateCartBadge() {
    var badge = document.getElementById('dy-cart-count-badge');
    if (!badge) return;
    var totalQty = loadCart().reduce(function (acc, item) {
      return acc + (Number(item.qty) || 0);
    }, 0);
    badge.textContent = String(totalQty);
  }

  function showToast(message) {
    var toast = document.getElementById('dy-action-toast');
    var text = document.getElementById('dy-action-toast-text');
    if (!toast || !text || !message) return;
    text.textContent = message;
    toast.hidden = false;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3000);
  }

  function addToCart(product, size, qty) {
    var cart = loadCart();
    var itemSize = product.hasSizes ? (size || 'S') : 'Standar';
    var key = product.slug + '__' + itemSize;
    var existing = cart.find(function (c) { return c.key === key; });
    if (existing) {
      existing.qty = Math.min(product.stock, existing.qty + qty);
      existing.checked = true;
    } else {
      cart.push({
        key: key,
        slug: product.slug,
        name: product.name,
        price: product.price,
        stock: product.stock,
        image: product.image,
        size: itemSize,
        qty: Math.min(product.stock, Math.max(1, qty)),
        checked: true
      });
    }
    saveCart(cart);
    showToast(product.name + ' (' + itemSize + ') ditambahkan ke keranjang');
  }

  function buildProductCardHtml(product) {
    var ctaLabel = product.hasSizes ? 'Pilih Ukuran' : 'Tambah ke Keranjang';
    var ctaAction = product.hasSizes ? 'detail' : 'quick-add';
    return (
      '<article class="dy-product-card">' +
        '<a href="#produk/' + escHtml(product.slug) + '" class="dy-product-card__media" data-open-product="' + escHtml(product.slug) + '">' +
          '<img src="' + escHtml(product.image) + '" alt="' + escHtml(product.name) + '" loading="lazy" />' +
        '</a>' +
        '<div class="dy-product-card__body">' +
          '<div class="dy-product-card__meta">' +
            '<div><span class="dy-badge dy-badge--status">Stok: ' + escHtml(product.stock) + ' slot</span></div>' +
            '<a href="#produk/' + escHtml(product.slug) + '" class="dy-product-card__title-link" data-open-product="' + escHtml(product.slug) + '">' +
              '<h3 class="dy-product-card__title">' + escHtml(product.name) + '</h3>' +
            '</a>' +
            '<div class="dy-product-card__price">' + escHtml(formatRupiah(product.price)) + '</div>' +
          '</div>' +
          '<footer class="dy-product-card__footer">' +
            '<button type="button" class="dy-btn dy-btn-primary dy-btn-full" data-card-action="' + ctaAction + '" data-slug="' + escHtml(product.slug) + '">' +
              escHtml(ctaLabel) +
            '</button>' +
          '</footer>' +
        '</div>' +
      '</article>'
    );
  }

  function renderHome() {
    var catGrid = document.getElementById('dy-home-categories-grid');
    if (catGrid) {
      catGrid.innerHTML = CATEGORIES.map(function (cat) {
        return (
          '<a href="#toko" class="dy-cat-card" data-filter-cat="' + escHtml(cat.slug) + '">' +
            '<div class="dy-cat-card__media">' +
              '<img src="' + escHtml(cat.image) + '" alt="' + escHtml(cat.name) + '" loading="lazy" />' +
            '</div>' +
            '<div class="dy-cat-card__body">' +
              '<h3 class="dy-cat-card__title">' + escHtml(cat.name) + '</h3>' +
              '<p class="dy-cat-card__desc">' + escHtml(cat.desc) + '</p>' +
            '</div>' +
          '</a>'
        );
      }).join('');
    }

    var featGrid = document.getElementById('dy-home-featured-grid');
    if (featGrid) {
      var featProducts = FEATURED_SLUGS.map(getProductBySlug).filter(Boolean);
      featGrid.innerHTML = featProducts.map(buildProductCardHtml).join('');
    }
  }

  function renderShop() {
    var pillsWrap = document.getElementById('dy-shop-filter-pills');
    var searchInput = document.getElementById('dy-shop-search-input');
    var metaEl = document.getElementById('dy-shop-results-meta');
    var grid = document.getElementById('dy-shop-products-grid');
    if (!pillsWrap || !grid) return;

    if (searchInput && searchInput.value !== state.searchQuery) {
      searchInput.value = state.searchQuery;
    }

    var counts = { all: PRODUCTS.length };
    CATEGORIES.forEach(function (c) {
      counts[c.slug] = PRODUCTS.filter(function (p) { return p.category === c.slug; }).length;
    });

    var pills = [{ slug: 'all', name: 'Semua Produk (' + counts.all + ')' }].concat(
      CATEGORIES.map(function (c) {
        return { slug: c.slug, name: c.name + ' (' + counts[c.slug] + ')' };
      })
    );

    pillsWrap.innerHTML = pills.map(function (pill) {
      var activeClass = state.activeCategory === pill.slug ? ' is-active' : '';
      return '<button type="button" class="dy-filter-pill' + activeClass + '" data-cat-pill="' + escHtml(pill.slug) + '">' + escHtml(pill.name) + '</button>';
    }).join('');

    var qLower = state.searchQuery.trim().toLowerCase();
    var filtered = PRODUCTS.filter(function (p) {
      var catOk = state.activeCategory === 'all' || p.category === state.activeCategory;
      if (!catOk) return false;
      if (!qLower) return true;
      return (
        p.name.toLowerCase().indexOf(qLower) !== -1 ||
        p.shortDesc.toLowerCase().indexOf(qLower) !== -1 ||
        p.desc.toLowerCase().indexOf(qLower) !== -1
      );
    });

    var catObj = getCategoryBySlug(state.activeCategory);
    var catLabel = catObj ? catObj.name : 'Semua Kategori';
    if (metaEl) {
      metaEl.textContent = 'Menampilkan ' + filtered.length + ' produk (' + catLabel + ')' + (qLower ? ' untuk kata kunci "' + state.searchQuery + '"' : '') + '.';
    }

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="dy-empty-box" style="grid-column:1 / -1">' +
          '<h3 style="margin-top:0">Produk tidak ditemukan</h3>' +
          '<p>Coba ubah kata kunci pencarian atau pilih kategori lain.</p>' +
          '<button type="button" class="dy-btn dy-btn-secondary" id="dy-reset-shop-filter">Reset Filter</button>' +
        '</div>';
      return;
    }

    grid.innerHTML = filtered.map(buildProductCardHtml).join('');
  }

  function renderProductDetail() {
    var container = document.getElementById('dy-product-detail-container');
    if (!container) return;

    var product = getProductBySlug(state.detailSlug) || PRODUCTS[0];
    var idx = PRODUCTS.findIndex(function (p) { return p.slug === product.slug; });
    var prevProd = PRODUCTS[(idx - 1 + PRODUCTS.length) % PRODUCTS.length];
    var nextProd = PRODUCTS[(idx + 1) % PRODUCTS.length];
    var catObj = getCategoryBySlug(product.category);
    var activeImg = product.gallery[state.detailImageIdx] || product.image;

    var thumbsHtml = product.gallery.length > 1
      ? '<div class="dy-detail-thumbs">' + product.gallery.map(function (img, i) {
          var activeCls = i === state.detailImageIdx ? ' is-active' : '';
          return '<button type="button" class="dy-detail-thumb-btn' + activeCls + '" data-thumb-idx="' + i + '" aria-label="Foto ' + (i + 1) + '"><img src="' + escHtml(img) + '" alt="' + escHtml(product.name) + '" /></button>';
        }).join('') + '</div>'
      : '';

    var sizeSectionHtml = product.hasSizes
      ? '<div class="dy-size-label">Ukuran: <strong>' + escHtml(state.detailSize) + '</strong></div>' +
        '<div class="dy-size-chips" role="group" aria-label="Pilih ukuran kuku">' +
          SIZE_OPTIONS.map(function (sz) {
            var sel = state.detailSize === sz ? ' is-selected' : '';
            var icon = isCustomSizeName(sz) ? '<span class="material-symbols-outlined" aria-hidden="true">photo_camera</span>' : '';
            return '<button type="button" class="dy-size-chip' + sel + '" data-size-val="' + escHtml(sz) + '">' + icon + '<span>' + escHtml(sz) + '</span></button>';
          }).join('') +
        '</div>'
      : '<p style="margin:0 0 16px;font-size:13px;color:var(--dy-on-surface-variant)"><strong>Kemasan:</strong> Siap Pakai (Kit / Alat Perawatan Studio)</p>';

    container.innerHTML =
      '<div class="dy-detail-breadcrumb">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
          '<a href="#toko" class="dy-btn dy-btn-secondary dy-btn-sm" data-nav="toko"><span class="material-symbols-outlined" aria-hidden="true">arrow_back</span><span>Kembali ke Toko</span></a>' +
          '<span style="font-size:13px;color:var(--dy-on-surface-variant)">' + escHtml(catObj ? catObj.name : 'Katalog') + ' / <strong>' + escHtml(product.name) + '</strong></span>' +
        '</div>' +
        '<div style="display:flex;gap:8px">' +
          '<a href="#produk/' + escHtml(prevProd.slug) + '" class="dy-icon-btn" title="Produk sebelumnya: ' + escHtml(prevProd.name) + '"><span class="material-symbols-outlined" aria-hidden="true">chevron_left</span></a>' +
          '<a href="#produk/' + escHtml(nextProd.slug) + '" class="dy-icon-btn" title="Produk berikutnya: ' + escHtml(nextProd.name) + '"><span class="material-symbols-outlined" aria-hidden="true">chevron_right</span></a>' +
        '</div>' +
      '</div>' +
      '<div class="dy-detail-grid">' +
        '<div class="dy-detail-gallery">' +
          '<div class="dy-detail-main-img-wrap"><img src="' + escHtml(activeImg) + '" alt="' + escHtml(product.name) + '" /></div>' +
          thumbsHtml +
        '</div>' +
        '<div>' +
          '<div class="dy-single-badges">' +
            '<span class="dy-badge dy-badge--status">Stok: ' + escHtml(product.stock) + ' slot</span>' +
            '<span class="dy-badge dy-badge--success">Handmade di Bali</span>' +
          '</div>' +
          '<h1 class="dy-detail-title">' + escHtml(product.name) + '</h1>' +
          '<div class="dy-detail-price">' + escHtml(formatRupiah(product.price)) + '</div>' +
          '<div class="dy-detail-short-desc">' + escHtml(product.shortDesc) + '</div>' +
          sizeSectionHtml +
          '<div class="dy-detail-actions-row">' +
            '<div class="dy-qty-stepper">' +
              '<button type="button" class="dy-qty-btn" data-detail-qty="-1" aria-label="Kurangi jumlah"><span class="material-symbols-outlined">remove</span></button>' +
              '<span class="dy-qty-val">' + escHtml(state.detailQty) + '</span>' +
              '<button type="button" class="dy-qty-btn" data-detail-qty="1" aria-label="Tambah jumlah"><span class="material-symbols-outlined">add</span></button>' +
            '</div>' +
            '<button type="button" id="dy-detail-add-btn" class="dy-btn dy-btn-outline dy-add-cart-main">Tambah ke Keranjang</button>' +
            '<button type="button" id="dy-detail-buy-btn" class="dy-btn dy-btn-primary dy-direct-co-main"><span class="material-symbols-outlined" aria-hidden="true">bolt</span><span>Langsung Checkout</span></button>' +
          '</div>' +
          '<div class="dy-detail-full-desc">' + escHtml(product.desc) + '</div>' +
        '</div>' +
      '</div>' +
      '<aside class="dy-coin-guide-box" aria-label="Cara Ukur Custom Size Pakai Koin">' +
        '<header class="dy-coin-guide-box__header">' +
          '<span class="dy-coin-guide-box__icon" aria-hidden="true"><span class="material-symbols-outlined">monetization_on</span></span>' +
          '<div>' +
            '<h2 class="dy-coin-guide-box__title">Cara Ukur Custom Size Pakai Koin</h2>' +
            '<p class="dy-coin-guide-box__subtitle">Dijamin pas (custom fit) cukup pakai koin Rp500 atau Rp1.000</p>' +
          '</div>' +
        '</header>' +
        '<p style="margin:0;font-size:14px;color:var(--dy-on-surface-variant)">Letakkan jari Anda rata di atas meja di sebelah koin Rp500 atau Rp1.000, ambil foto tajam dari atas (tegak lurus), lalu kirimkan foto tersebut melalui Live Chat setelah checkout.</p>' +
        '<div class="dy-coin-guide-box__steps">' +
          '<span><strong>1.</strong> Sejajarkan jari &amp; koin Rp500/Rp1.000</span>' +
          '<span><strong>2.</strong> Foto tegak lurus di cahaya terang</span>' +
          '<span><strong>3.</strong> Kirim ke Live Chat studio kami</span>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:12px">' +
          '<button type="button" class="dy-btn dy-btn-primary" data-dy-open-chat="coin-guide"><span class="material-symbols-outlined" aria-hidden="true">chat_bubble_outline</span><span>Chat untuk Kirim Foto Jari</span></button>' +
          '<a href="#size-guide" class="dy-btn dy-btn-secondary" data-nav="size-guide">Lihat Tabel Ukuran (mm)</a>' +
        '</div>' +
      '</aside>';
  }

  function renderCart() {
    var root = document.getElementById('dy-cart-root');
    if (!root) return;
    var cart = loadCart();

    if (!cart.length) {
      root.innerHTML =
        '<div class="dy-empty-box">' +
          '<span class="material-symbols-outlined" style="font-size:44px;color:var(--dy-rose-gold)" aria-hidden="true">shopping_bag</span>' +
          '<h2>Keranjang Belanja Masih Kosong</h2>' +
          '<p style="color:var(--dy-on-surface-variant)">Yuk pilih koleksi press-on nails favoritmu di katalog studio kami.</p>' +
          '<a href="#toko" class="dy-btn dy-btn-primary" data-nav="toko">Belanja Sekarang</a>' +
        '</div>';
      return;
    }

    var selectedItems = cart.filter(function (it) { return it.checked !== false; });
    var allChecked = selectedItems.length === cart.length;
    var selectedSubtotal = selectedItems.reduce(function (sum, it) {
      return sum + (it.price * it.qty);
    }, 0);

    var rowsHtml = cart.map(function (it) {
      var isChecked = it.checked !== false;
      return (
        '<div class="dy-cart-row' + (isChecked ? '' : ' is-unselected') + '" data-cart-key="' + escHtml(it.key) + '">' +
          '<input type="checkbox" class="dy-cart-checkbox" data-cart-toggle="' + escHtml(it.key) + '"' + (isChecked ? ' checked' : '') + ' aria-label="Pilih ' + escHtml(it.name) + '" />' +
          '<img src="' + escHtml(it.image) + '" alt="' + escHtml(it.name) + '" class="dy-cart-row__thumb" />' +
          '<div class="dy-cart-row__info">' +
            '<h3 class="dy-cart-row__title"><a href="#produk/' + escHtml(it.slug) + '" style="text-decoration:none;color:inherit">' + escHtml(it.name) + '</a></h3>' +
            '<div class="dy-cart-row__meta">Ukuran: <strong>' + escHtml(it.size) + '</strong> · ' + escHtml(formatRupiah(it.price)) + '</div>' +
            '<div class="dy-cart-row__controls">' +
              '<div class="dy-qty-stepper">' +
                '<button type="button" class="dy-qty-btn" data-cart-qty="-1" data-key="' + escHtml(it.key) + '" aria-label="Kurangi"><span class="material-symbols-outlined">remove</span></button>' +
                '<span class="dy-qty-val">' + escHtml(it.qty) + '</span>' +
                '<button type="button" class="dy-qty-btn" data-cart-qty="1" data-key="' + escHtml(it.key) + '" aria-label="Tambah"><span class="material-symbols-outlined">add</span></button>' +
              '</div>' +
              '<button type="button" class="dy-btn dy-btn-secondary dy-btn-sm" data-cart-remove="' + escHtml(it.key) + '"><span class="material-symbols-outlined" aria-hidden="true">delete</span><span>Hapus</span></button>' +
            '</div>' +
          '</div>' +
          '<div class="dy-cart-row__subtotal">' + escHtml(formatRupiah(it.price * it.qty)) + '</div>' +
        '</div>'
      );
    }).join('');

    root.innerHTML =
      '<div class="dy-cart-layout">' +
        '<div>' +
          '<div class="dy-cart-select-toolbar">' +
            '<label class="dy-cart-select-all-label">' +
              '<input type="checkbox" id="dy-static-select-all" class="dy-cart-checkbox"' + (allChecked ? ' checked' : '') + ' />' +
              '<span>Pilih Semua (' + cart.length + ' produk)</span>' +
            '</label>' +
            '<span class="dy-cart-select-count-pill">Dipilih: ' + selectedItems.length + ' dari ' + cart.length + '</span>' +
          '</div>' +
          '<div class="dy-cart-items-list">' + rowsHtml + '</div>' +
        '</div>' +
        '<aside class="dy-summary-card">' +
          '<h2 class="dy-summary-card__title">Total Keranjang Belanja</h2>' +
          '<div class="dy-summary-row"><span>Produk dipilih untuk Cek Out</span><strong>' + selectedItems.length + ' item</strong></div>' +
          '<div class="dy-summary-row"><span>Subtotal pilihan</span><strong>' + escHtml(formatRupiah(selectedSubtotal)) + '</strong></div>' +
          '<div class="dy-summary-row"><span>Pengiriman</span><span>Dihitung di Checkout</span></div>' +
          '<div class="dy-summary-row is-total"><span>Perkiraan total</span><strong>' + escHtml(formatRupiah(selectedSubtotal)) + '</strong></div>' +
          '<div style="margin-top:18px;display:flex;flex-direction:column;gap:10px">' +
            '<button type="button" id="dy-cart-proceed-btn" class="dy-btn dy-btn-primary dy-btn-full"' + (selectedItems.length ? '' : ' disabled') + '>Cek Out</button>' +
            '<a href="#toko" class="dy-btn dy-btn-secondary dy-btn-full" data-nav="toko">Lanjut Belanja</a>' +
          '</div>' +
        '</aside>' +
      '</div>';
  }

  function getCheckoutItems() {
    if (state.directCheckoutItem) {
      return [state.directCheckoutItem];
    }
    return loadCart().filter(function (it) { return it.checked !== false; });
  }

  function renderCheckout() {
    var root = document.getElementById('dy-checkout-root');
    if (!root) return;

    var items = getCheckoutItems();
    if (!items.length) {
      root.innerHTML =
        '<div class="dy-empty-box">' +
          '<h2>Belum Ada Produk yang Dipilih untuk Checkout</h2>' +
          '<p style="color:var(--dy-on-surface-variant)">Silakan pilih produk di Toko atau centang minimal 1 produk di Keranjang.</p>' +
          '<a href="#toko" class="dy-btn dy-btn-primary" data-nav="toko">Lihat Katalog Produk</a>' +
        '</div>';
      return;
    }

    var hasCustomSize = items.some(function (it) { return isCustomSizeName(it.size); });
    if (hasCustomSize && state.selectedPayment === 'cod') {
      state.selectedPayment = 'qris';
      state.selectedChannel = 'DANA';
    }

    var subtotal = items.reduce(function (sum, it) { return sum + (it.price * it.qty); }, 0);
    var shipObj = SHIPPING_METHODS.find(function (s) { return s.id === state.selectedShipping; }) || SHIPPING_METHODS[0];
    var grandTotal = subtotal + shipObj.cost;

    var customNotice = hasCustomSize
      ? '<div class="dy-checkout-coin-note">' +
          '<span class="material-symbols-outlined" aria-hidden="true">monetization_on</span>' +
          '<div><strong>Pesanan Custom Size: Bayar Dulu Sebelum Kirim Foto Tangan</strong><br />Khusus pesanan Custom Size tidak mendukung COD dan wajib pembayaran di awal via QRIS atau Transfer Bank. Setelah konfirmasi bayar, tombol Kirim Foto Koin via WhatsApp langsung terbuka.</div>' +
        '</div>'
      : '';

    var shippingHtml = SHIPPING_METHODS.map(function (s) {
      var sel = state.selectedShipping === s.id ? ' is-selected' : '';
      return (
        '<label class="dy-option-card' + sel + '">' +
          '<input type="radio" name="dy_shipping" value="' + escHtml(s.id) + '"' + (state.selectedShipping === s.id ? ' checked' : '') + ' />' +
          '<div class="dy-option-card__body">' +
            '<div class="dy-option-card__top"><span>' + escHtml(s.label) + '</span><span>' + (s.cost === 0 ? 'Gratis' : escHtml(formatRupiah(s.cost))) + '</span></div>' +
            '<div class="dy-option-card__sub">' + escHtml(s.desc) + '</div>' +
          '</div>' +
        '</label>'
      );
    }).join('');

    var paymentHtml = PAYMENT_METHODS.map(function (p) {
      var blocked = (hasCustomSize && p.id === 'cod');
      var sel = (!blocked && state.selectedPayment === p.id) ? ' is-selected' : '';
      var blockCls = blocked ? ' is-blocked' : '';
      var channelsHtml = (!blocked && state.selectedPayment === p.id && p.channels.length)
        ? '<div class="dy-pay-channels">' + p.channels.map(function (ch) {
            var chSel = state.selectedChannel === ch ? ' is-selected' : '';
            return '<button type="button" class="dy-pay-channel-btn' + chSel + '" data-pay-channel="' + escHtml(ch) + '">' + escHtml(ch) + '</button>';
          }).join('') + '</div>'
        : '';

      return (
        '<label class="dy-option-card' + sel + blockCls + '">' +
          '<input type="radio" name="dy_payment" value="' + escHtml(p.id) + '"' + (state.selectedPayment === p.id && !blocked ? ' checked' : '') + (blocked ? ' disabled' : '') + ' />' +
          '<div class="dy-option-card__body">' +
            '<div class="dy-option-card__top"><span>' + escHtml(p.label) + '</span><span class="dy-badge dy-badge--status">' + escHtml(blocked ? 'Nonaktif (Custom Size)' : p.badge) + '</span></div>' +
            '<div class="dy-option-card__sub">' + escHtml(p.subtext) + '</div>' +
            channelsHtml +
          '</div>' +
        '</label>'
      );
    }).join('');

    var itemsSummaryHtml = items.map(function (it) {
      return (
        '<div class="dy-summary-row" style="align-items:flex-start;gap:10px">' +
          '<span><strong>' + escHtml(it.name) + '</strong><br /><small style="color:var(--dy-on-surface-variant)">Ukuran: ' + escHtml(it.size) + ' × ' + it.qty + '</small></span>' +
          '<strong style="white-space:nowrap">' + escHtml(formatRupiah(it.price * it.qty)) + '</strong>' +
        '</div>'
      );
    }).join('');

    root.innerHTML =
      customNotice +
      '<form id="dy-checkout-form" class="dy-checkout-layout">' +
        '<div class="dy-page-stack">' +
          '<div class="dy-card-surface">' +
            '<h2 style="margin-top:0;font-size:22px">Alamat &amp; Data Penerima</h2>' +
            '<div class="dy-form-row-2">' +
              '<div class="dy-form-field"><label for="co_name">Nama Lengkap *</label><input type="text" id="co_name" required placeholder="Contoh: Ida Putri Prabawati" /></div>' +
              '<div class="dy-form-field"><label for="co_phone">Nomor WhatsApp / Telepon *</label><input type="tel" id="co_phone" required placeholder="0857-xxxx-xxxx" /></div>' +
            '</div>' +
            '<div class="dy-form-field" style="margin-top:14px"><label for="co_address">Alamat Lengkap (Jalan, No. Rumah, RT/RW) *</label><input type="text" id="co_address" required placeholder="Contoh: Jl. Sanggiang II No. 83, Br. Sangiang" /></div>' +
            '<div class="dy-form-row-2" style="margin-top:14px">' +
              '<div class="dy-form-field"><label for="co_city">Kota / Kabupaten *</label><input type="text" id="co_city" required placeholder="Contoh: Badung / Denpasar" /></div>' +
              '<div class="dy-form-field"><label for="co_province">Provinsi *</label><select id="co_province" required>' +
                '<option value="Bali">Bali</option>' +
                '<option value="DKI Jakarta">DKI Jakarta</option>' +
                '<option value="Jawa Barat">Jawa Barat</option>' +
                '<option value="Jawa Tengah">Jawa Tengah</option>' +
                '<option value="Jawa Timur">Jawa Timur</option>' +
                '<option value="DI Yogyakarta">DI Yogyakarta</option>' +
                '<option value="Banten">Banten</option>' +
                '<option value="Nusa Tenggara Barat">Nusa Tenggara Barat</option>' +
                '<option value="Sumatera / Kalimantan / Sulawesi / Lainnya">Sumatera / Kalimantan / Sulawesi / Lainnya</option>' +
              '</select></div>' +
            '</div>' +
            '<div class="dy-form-field" style="margin-top:14px"><label for="co_note">Catatan Pesanan (opsional)</label><textarea id="co_note" rows="2" placeholder="Contoh: Bentuk kuku Almond Short / warna lebih soft"></textarea></div>' +
          '</div>' +

          '<div class="dy-card-surface">' +
            '<h2 style="margin-top:0;font-size:22px">Metode Pengiriman</h2>' +
            '<div class="dy-option-stack">' + shippingHtml + '</div>' +
          '</div>' +

          '<div class="dy-card-surface">' +
            '<h2 style="margin-top:0;font-size:22px">Metode Pembayaran</h2>' +
            '<div class="dy-option-stack">' + paymentHtml + '</div>' +
          '</div>' +
        '</div>' +

        '<aside class="dy-summary-card">' +
          '<h2 class="dy-summary-card__title">Ringkasan Pesanan</h2>' +
          itemsSummaryHtml +
          '<div class="dy-summary-row" style="border-top:1px solid var(--dy-outline-variant);margin-top:8px;padding-top:12px"><span>Subtotal Produk</span><strong>' + escHtml(formatRupiah(subtotal)) + '</strong></div>' +
          '<div class="dy-summary-row"><span>Ongkos Kirim (' + escHtml(shipObj.label) + ')</span><strong>' + (shipObj.cost === 0 ? 'Gratis' : escHtml(formatRupiah(shipObj.cost))) + '</strong></div>' +
          '<div class="dy-summary-row is-total"><span>Total Pembayaran</span><strong>' + escHtml(formatRupiah(grandTotal)) + '</strong></div>' +
          '<div style="margin-top:18px;display:flex;flex-direction:column;gap:10px">' +
            '<button type="submit" class="dy-btn dy-btn-primary dy-btn-full">Buat Pesanan Sekarang</button>' +
            '<a href="#keranjang" class="dy-btn dy-btn-secondary dy-btn-full" data-nav="keranjang">Kembali ke Keranjang</a>' +
          '</div>' +
        '</aside>' +
      '</form>';
  }

  function buildOrderWhatsAppUrl(order) {
    var lines = [
      '*Halo DY NAILS BALI!* 🤍',
      'Saya baru saja membuat pesanan *#' + order.orderNumber + '*.',
      '',
      '*Data Pemesan:*',
      '• Nama: ' + order.customer.name,
      '• No. WhatsApp: ' + order.customer.phone,
      '• Pengiriman: ' + order.shipping.label,
      '• Alamat: ' + order.customer.address + ', ' + order.customer.city + ', ' + order.customer.province,
      '• Pembayaran: ' + order.paymentLabel + (order.channel ? ' (' + order.channel + ')' : ''),
      '• Total Tagihan: *' + formatRupiah(order.total) + '*',
      '',
      '*Rincian Orderan:*'
    ];

    order.items.forEach(function (it, i) {
      lines.push((i + 1) + '. *' + it.name + '* (Ukuran: ' + it.size + ') × ' + it.qty + ' — ' + formatRupiah(it.price * it.qty));
    });

    if (order.customer.note) {
      lines.push('');
      lines.push('*Catatan Pesanan:* ' + order.customer.note);
    }

    if (order.hasCustomSize) {
      lines.push('');
      lines.push('Saya memesan Custom Size dan ingin mengirimkan foto pengukuran kuku dengan koin Rp500/Rp1.000 agar hasilnya presisi. Mohon arahannya ya, terima kasih! 🤍');
    } else {
      lines.push('');
      lines.push('Mohon diproses ya kak, terima kasih! 🤍');
    }

    return 'https://api.whatsapp.com/send?phone=' + WA_NUMBER + '&text=' + encodeURIComponent(lines.join('\n'));
  }

  function renderOrderSuccess() {
    var root = document.getElementById('dy-order-success-root');
    if (!root) return;
    var order = loadLastOrder();

    if (!order) {
      root.innerHTML =
        '<div class="dy-empty-box">' +
          '<h2>Belum Ada Pesanan Terbaru</h2>' +
          '<a href="#toko" class="dy-btn dy-btn-primary" data-nav="toko">Mulai Belanja</a>' +
        '</div>';
      return;
    }

    var waUrl = buildOrderWhatsAppUrl(order);
    var canSendPhoto = !order.hasCustomSize || order.paidConfirmed;

    var customCard = order.hasCustomSize
      ? '<section class="dy-custom-size-next-card">' +
          '<div>' +
            '<span class="dy-eyebrow">Pesanan Custom Size #' + escHtml(order.orderNumber) + ' · ' + (canSendPhoto ? 'Langkah 2 dari 2' : 'Langkah 1 dari 2') + '</span>' +
            '<h2 style="margin:6px 0 8px">' + (canSendPhoto ? 'Pembayaran Dikonfirmasi! Lanjut ke Chat WhatsApp untuk Kirim Foto Tangan' : 'Konfirmasi Pembayaran Dulu untuk Kirim Foto Tangan') + '</h2>' +
            '<p style="margin:0;font-size:14px;color:var(--dy-on-surface-variant)">' + (canSendPhoto ? 'Klik tombol di bawah untuk langsung masuk ke WhatsApp Studio DY NAILS BALI dengan rincian order otomatis, lalu kirim foto kuku Anda bersama koin Rp500/Rp1.000.' : 'Untuk pesanan Custom Size, klik tombol "Konfirmasi Sudah Bayar" pada kartu pembayaran di bawah terlebih dahulu agar tombol Kirim Foto Tangan via WhatsApp terbuka.') + '</p>' +
          '</div>' +
          '<div>' +
            (canSendPhoto
              ? '<a href="' + escHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="dy-btn dy-btn-primary"><span class="material-symbols-outlined" aria-hidden="true">chat_bubble_outline</span><span>Lanjut ke Chat WhatsApp (Kirim Rincian &amp; Foto Tangan)</span></a>'
              : '<span class="dy-btn dy-btn-secondary is-disabled"><span class="material-symbols-outlined" aria-hidden="true">lock</span><span>Selesaikan &amp; Konfirmasi Pembayaran Dulu</span></span>') +
          '</div>' +
        '</section>'
      : '';

    var payDetailHtml = '';
    if (order.paymentMethod === 'qris') {
      payDetailHtml =
        '<div style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;padding:16px;background:var(--dy-surface);border-radius:var(--dy-radius);border:1px solid var(--dy-outline-variant)">' +
          '<div style="padding:14px;background:#fff;border:1px solid var(--dy-rose-gold);border-radius:var(--dy-radius);text-align:center">' +
            '<span class="dy-badge dy-badge--status" style="margin-bottom:8px">QRIS DY NAILS BALI</span>' +
            '<svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#2A2426" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="5.5" y="5.5" width="2" height="2" fill="#854F57" stroke="none"/><rect x="16.5" y="5.5" width="2" height="2" fill="#854F57" stroke="none"/><rect x="5.5" y="16.5" width="2" height="2" fill="#854F57" stroke="none"/><path d="M14 14h3v3h-3zM19 14h2v2M14 19h2v2M18 18h3v3h-3z"/></svg>' +
          '</div>' +
          '<div style="flex:1;min-width:220px">' +
            '<h3 style="margin-top:0">Scan QRIS (' + escHtml(order.channel) + ')</h3>' +
            '<p style="font-size:14px;color:var(--dy-on-surface-variant);margin-bottom:10px">Scan kode QRIS di atas melalui aplikasi DANA, GoPay, ShopeePay, OVO, atau Mobile Banking sebesar <strong>' + escHtml(formatRupiah(order.total)) + '</strong>.</p>' +
          '</div>' +
        '</div>';
    } else if (order.paymentMethod === 'bacs') {
      payDetailHtml =
        '<div class="dy-form-row-2">' +
          '<div class="dy-card-surface" style="padding:16px"><strong>Bank BCA</strong><div style="font-family:var(--dy-font-mono);font-size:16px;margin:4px 0">1234-567-890</div><small>a.n. DY NAILS BALI</small></div>' +
          '<div class="dy-card-surface" style="padding:16px"><strong>Bank Mandiri</strong><div style="font-family:var(--dy-font-mono);font-size:16px;margin:4px 0">145-00-1234567-8</div><small>a.n. DY NAILS BALI</small></div>' +
        '</div>';
    } else {
      payDetailHtml =
        '<p style="margin:0;font-size:14px">Siapkan uang tunai sebesar <strong>' + escHtml(formatRupiah(order.total)) + '</strong> untuk dibayarkan langsung kepada kurir saat paket tiba.</p>';
    }

    var confirmBanner = order.paidConfirmed
      ? '<div class="dy-pay-confirmed-banner"><span class="material-symbols-outlined" aria-hidden="true">check_circle</span><div><strong>Pembayaran Telah Dikonfirmasi!</strong><div style="font-size:13px">Terima kasih, pesanan Anda siap diproses oleh Studio DY NAILS BALI.</div></div></div>'
      : (order.paymentMethod !== 'cod'
        ? '<button type="button" id="dy-static-confirm-pay-btn" class="dy-btn dy-btn-primary"><span class="material-symbols-outlined" aria-hidden="true">verified</span><span>Konfirmasi Sudah Bayar</span></button>'
        : '');

    var rowsHtml = order.items.map(function (it) {
      return '<tr><td><strong>' + escHtml(it.name) + '</strong> <small>(Ukuran: ' + escHtml(it.size) + ')</small> × ' + it.qty + '</td><td>' + escHtml(formatRupiah(it.price * it.qty)) + '</td></tr>';
    }).join('');

    root.innerHTML =
      '<div class="dy-order-success-stack">' +
        '<div class="dy-thankyou-banner">Terima kasih, ' + escHtml(order.customer.name) + '! Pesanan #' + escHtml(order.orderNumber) + ' telah kami terima.</div>' +
        customCard +
        '<section class="dy-thankyou-pay-card">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid var(--dy-outline-variant);padding-bottom:12px">' +
            '<div><span class="dy-eyebrow">Pesanan #' + escHtml(order.orderNumber) + '</span><h2 style="margin:4px 0 0">' + escHtml(order.paymentLabel) + '</h2></div>' +
            '<div style="font-family:var(--dy-font-display);font-size:24px;color:var(--dy-primary);font-weight:600">' + escHtml(formatRupiah(order.total)) + '</div>' +
          '</div>' +
          payDetailHtml +
          confirmBanner +
          (!order.hasCustomSize
            ? '<div><a href="' + escHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="dy-btn dy-btn-secondary"><span class="material-symbols-outlined" aria-hidden="true">chat_bubble_outline</span><span>Kirim Rincian ke WhatsApp Studio</span></a></div>'
            : '') +
        '</section>' +
        '<section class="dy-card-surface">' +
          '<h2 style="margin-top:0;font-size:22px">Rincian Pesanan</h2>' +
          '<div class="dy-order-shipping-box" style="margin-bottom:18px">' +
            '<div class="dy-order-shipping-box__head"><span class="material-symbols-outlined" aria-hidden="true">local_shipping</span><span>Data Penerima &amp; Pengiriman</span></div>' +
            '<div class="dy-order-shipping-box__grid">' +
              '<div class="dy-order-shipping-box__item"><span class="dy-order-shipping-box__label">Nama Penerima</span><strong class="dy-order-shipping-box__val">' + escHtml(order.customer.name) + '</strong></div>' +
              '<div class="dy-order-shipping-box__item"><span class="dy-order-shipping-box__label">No. Telepon / WhatsApp</span><strong class="dy-order-shipping-box__val">' + escHtml(order.customer.phone) + '</strong></div>' +
              '<div class="dy-order-shipping-box__item"><span class="dy-order-shipping-box__label">Pengiriman Dipilih</span><strong class="dy-order-shipping-box__val">' + escHtml(order.shipping.label) + '</strong></div>' +
              '<div class="dy-order-shipping-box__item dy-order-shipping-box__item--wide"><span class="dy-order-shipping-box__label">Alamat Pengiriman</span><strong class="dy-order-shipping-box__val">' + escHtml(order.customer.address + ', ' + order.customer.city + ', ' + order.customer.province) + '</strong></div>' +
            '</div>' +
          '</div>' +
          '<table class="dy-order-table">' +
            '<thead><tr><th>Produk</th><th>Total</th></tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
            '<tfoot>' +
              '<tr><td>Subtotal Produk</td><td>' + escHtml(formatRupiah(order.subtotal)) + '</td></tr>' +
              '<tr><td>Pengiriman (' + escHtml(order.shipping.label) + ')</td><td>' + (order.shipping.cost === 0 ? 'Gratis' : escHtml(formatRupiah(order.shipping.cost))) + '</td></tr>' +
              '<tr><td><strong>Total Tagihan</strong></td><td><strong style="color:var(--dy-primary);font-size:16px">' + escHtml(formatRupiah(order.total)) + '</strong></td></tr>' +
            '</tfoot>' +
          '</table>' +
          '<div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap">' +
            '<a href="#toko" class="dy-btn dy-btn-secondary" data-nav="toko">Belanja Lagi</a>' +
            '<a href="#beranda" class="dy-btn dy-btn-outline" data-nav="beranda">Kembali ke Beranda</a>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  function setActiveNav(routeKey) {
    document.querySelectorAll('.dy-nav-link').forEach(function (link) {
      var target = link.getAttribute('data-nav');
      var isMatch = (target === routeKey) || (routeKey === 'produk' && target === 'toko');
      link.classList.toggle('is-current', isMatch);
    });
  }

  function navigateTo(hashString) {
    var clean = (hashString || '#beranda').replace(/^#/, '');
    var parts = clean.split('/');
    var view = parts[0] || 'beranda';

    var validViews = ['beranda', 'toko', 'produk', 'size-guide', 'about-us', 'contact-us', 'keranjang', 'checkout', 'pesanan-berhasil'];
    if (validViews.indexOf(view) === -1) {
      view = 'beranda';
    }

    if (view === 'produk' && parts[1]) {
      var found = getProductBySlug(parts[1]);
      if (found) {
        state.detailSlug = found.slug;
        state.detailSize = found.hasSizes ? 'S' : 'Standar';
        state.detailQty = 1;
        state.detailImageIdx = 0;
      }
    }

    document.querySelectorAll('.dy-view').forEach(function (sec) {
      sec.hidden = sec.id !== ('view-' + view);
    });

    setActiveNav(view);

    if (view === 'beranda') renderHome();
    if (view === 'toko') renderShop();
    if (view === 'produk') renderProductDetail();
    if (view === 'keranjang') renderCart();
    if (view === 'checkout') renderCheckout();
    if (view === 'pesanan-berhasil') renderOrderSuccess();

    var mobileDrawer = document.getElementById('dy-mobile-nav-drawer');
    var mobileBtn = document.getElementById('dy-mobile-menu-toggle');
    if (mobileDrawer && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openProductPage(slug) {
    var prod = getProductBySlug(slug);
    if (!prod) return;
    state.detailSlug = prod.slug;
    state.detailSize = prod.hasSizes ? 'S' : 'Standar';
    state.detailQty = 1;
    state.detailImageIdx = 0;
    window.location.hash = '#produk/' + prod.slug;
  }

  function bindGlobalEvents() {
    window.addEventListener('hashchange', function () {
      navigateTo(window.location.hash);
    });

    document.addEventListener('click', function (e) {
      // Category card on Home -> filter Shop
      var catLink = e.target.closest('[data-filter-cat]');
      if (catLink) {
        state.activeCategory = catLink.getAttribute('data-filter-cat') || 'all';
        state.searchQuery = '';
        return;
      }

      // Open product detail
      var prodLink = e.target.closest('[data-open-product]');
      if (prodLink) {
        e.preventDefault();
        openProductPage(prodLink.getAttribute('data-open-product'));
        return;
      }

      // Product card button ("Pilih Ukuran" or "Tambah ke Keranjang")
      var cardBtn = e.target.closest('[data-card-action]');
      if (cardBtn) {
        var action = cardBtn.getAttribute('data-card-action');
        var slug = cardBtn.getAttribute('data-slug');
        var prod = getProductBySlug(slug);
        if (!prod) return;
        if (action === 'quick-add') {
          addToCart(prod, 'Standar', 1);
        } else {
          openProductPage(slug);
        }
        return;
      }

      // Shop filter pills
      var pillBtn = e.target.closest('[data-cat-pill]');
      if (pillBtn) {
        state.activeCategory = pillBtn.getAttribute('data-cat-pill') || 'all';
        renderShop();
        return;
      }

      if (e.target.closest('#dy-reset-shop-filter')) {
        state.activeCategory = 'all';
        state.searchQuery = '';
        renderShop();
        return;
      }

      // Detail gallery thumbnail
      var thumbBtn = e.target.closest('[data-thumb-idx]');
      if (thumbBtn) {
        state.detailImageIdx = Number(thumbBtn.getAttribute('data-thumb-idx')) || 0;
        renderProductDetail();
        return;
      }

      // Detail size chip
      var sizeBtn = e.target.closest('[data-size-val]');
      if (sizeBtn) {
        state.detailSize = sizeBtn.getAttribute('data-size-val');
        if (isCustomSizeName(state.detailSize)) {
          showToast('Pilih Custom Size? Kirim foto koin via Live Chat setelah checkout!');
        }
        renderProductDetail();
        return;
      }

      // Detail quantity +/-
      var dQtyBtn = e.target.closest('[data-detail-qty]');
      if (dQtyBtn) {
        var prodD = getProductBySlug(state.detailSlug) || PRODUCTS[0];
        var delta = Number(dQtyBtn.getAttribute('data-detail-qty')) || 0;
        state.detailQty = Math.max(1, Math.min(prodD.stock, state.detailQty + delta));
        renderProductDetail();
        return;
      }

      // Detail Add to Cart
      if (e.target.closest('#dy-detail-add-btn')) {
        var prodA = getProductBySlug(state.detailSlug) || PRODUCTS[0];
        state.directCheckoutItem = null;
        addToCart(prodA, state.detailSize, state.detailQty);
        return;
      }

      // Detail Direct Checkout
      if (e.target.closest('#dy-detail-buy-btn')) {
        var prodB = getProductBySlug(state.detailSlug) || PRODUCTS[0];
        state.directCheckoutItem = {
          key: prodB.slug + '__' + (prodB.hasSizes ? state.detailSize : 'Standar'),
          slug: prodB.slug,
          name: prodB.name,
          price: prodB.price,
          stock: prodB.stock,
          image: prodB.image,
          size: prodB.hasSizes ? state.detailSize : 'Standar',
          qty: state.detailQty,
          directOnly: true
        };
        window.location.hash = '#checkout';
        return;
      }

      // Cart quantity +/- & remove
      var cQtyBtn = e.target.closest('[data-cart-qty]');
      if (cQtyBtn) {
        var key = cQtyBtn.getAttribute('data-key');
        var dlt = Number(cQtyBtn.getAttribute('data-cart-qty')) || 0;
        var cart = loadCart();
        var item = cart.find(function (c) { return c.key === key; });
        if (item) {
          item.qty = Math.max(1, Math.min(item.stock || 20, item.qty + dlt));
          saveCart(cart);
          renderCart();
        }
        return;
      }

      var cRemBtn = e.target.closest('[data-cart-remove]');
      if (cRemBtn) {
        var rKey = cRemBtn.getAttribute('data-cart-remove');
        saveCart(loadCart().filter(function (c) { return c.key !== rKey; }));
        renderCart();
        showToast('Produk dihapus dari keranjang');
        return;
      }

      if (e.target.closest('#dy-cart-proceed-btn')) {
        state.directCheckoutItem = null;
        window.location.hash = '#checkout';
        return;
      }

      // Payment channel chips
      var chBtn = e.target.closest('[data-pay-channel]');
      if (chBtn) {
        state.selectedChannel = chBtn.getAttribute('data-pay-channel');
        renderCheckout();
        return;
      }

      // Order Success Confirm Payment
      if (e.target.closest('#dy-static-confirm-pay-btn')) {
        var order = loadLastOrder();
        if (order) {
          order.paidConfirmed = true;
          saveLastOrder(order);
          renderOrderSuccess();
          showToast('Pembayaran dikonfirmasi! Terima kasih.');
        }
        return;
      }

      // Live Chat Drawer Open / Close
      var opener = e.target.closest('[data-dy-open-chat]');
      if (opener) {
        var panel = document.getElementById('dy-live-chat-panel');
        var trigger = document.getElementById('dy-live-chat-trigger');
        if (panel) {
          var willOpen = (opener === trigger) ? panel.hidden : true;
          panel.hidden = !willOpen;
          if (trigger) trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        }
        return;
      }

      if (e.target.closest('#dy-chat-close') || e.target.closest('[data-dy-close-chat]')) {
        var cPanel = document.getElementById('dy-live-chat-panel');
        var cTrigger = document.getElementById('dy-live-chat-trigger');
        if (cPanel) cPanel.hidden = true;
        if (cTrigger) cTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('change', function (e) {
      if (e.target.id === 'dy-static-select-all') {
        var checked = e.target.checked;
        var cart = loadCart().map(function (it) {
          it.checked = checked;
          return it;
        });
        saveCart(cart);
        renderCart();
        return;
      }

      var itemToggle = e.target.getAttribute('data-cart-toggle');
      if (itemToggle) {
        var nextCart = loadCart().map(function (it) {
          if (it.key === itemToggle) it.checked = e.target.checked;
          return it;
        });
        saveCart(nextCart);
        renderCart();
        return;
      }

      if (e.target.name === 'dy_shipping') {
        state.selectedShipping = e.target.value;
        renderCheckout();
        return;
      }

      if (e.target.name === 'dy_payment') {
        state.selectedPayment = e.target.value;
        var pm = PAYMENT_METHODS.find(function (m) { return m.id === state.selectedPayment; });
        state.selectedChannel = (pm && pm.channels.length) ? pm.channels[0] : '';
        renderCheckout();
      }
    });

    document.addEventListener('input', function (e) {
      if (e.target.id === 'dy-shop-search-input') {
        state.searchQuery = e.target.value || '';
        renderShop();
      }
    });

    document.addEventListener('submit', function (e) {
      if (e.target.id === 'dy-header-search-form') {
        e.preventDefault();
        var field = document.getElementById('dy-product-search-field');
        state.searchQuery = field ? field.value.trim() : '';
        state.activeCategory = 'all';
        var panel = document.getElementById('dy-header-search-panel');
        var btn = document.getElementById('dy-search-toggle');
        if (panel) panel.hidden = true;
        if (btn) btn.setAttribute('aria-expanded', 'false');
        window.location.hash = '#toko';
        renderShop();
        return;
      }

      if (e.target.id === 'dy-static-contact-form') {
        e.preventDefault();
        var name = document.getElementById('dy_name').value.trim();
        var email = document.getElementById('dy_email').value.trim();
        var wa = document.getElementById('dy_whatsapp').value.trim();
        var msg = document.getElementById('dy_message').value.trim();

        var lines = [
          'Halo DY NAILS BALI, saya ingin konsultasi / kirim pesan dari website:',
          '',
          '• Nama: ' + name,
          '• Email: ' + email,
          '• No. WhatsApp: ' + (wa || '-'),
          '• Pesan / Detail Custom Order:',
          msg,
          '',
          'Mohon arahannya ya, terima kasih! 🤍'
        ];
        var waHref = 'https://api.whatsapp.com/send?phone=' + WA_NUMBER + '&text=' + encodeURIComponent(lines.join('\n'));
        window.open(waHref, '_blank', 'noopener,noreferrer');

        var statusBox = document.getElementById('dy-contact-wa-status');
        if (statusBox) {
          statusBox.innerHTML =
            '<div class="dy-pay-confirmed-banner">' +
              '<span class="material-symbols-outlined" aria-hidden="true">check_circle</span>' +
              '<div>Terima kasih, <strong>' + escHtml(name) + '</strong>! Pesan otomatis telah disiapkan.<br />' +
              '<a href="' + escHtml(waHref) + '" target="_blank" rel="noopener noreferrer" class="dy-btn dy-btn-primary dy-btn-sm" style="margin-top:8px">Buka WhatsApp Sekarang</a></div>' +
            '</div>';
        }
        showToast('Mengarahkan pesan ke WhatsApp DY NAILS BALI...');
        return;
      }

      if (e.target.id === 'dy-checkout-form') {
        e.preventDefault();
        var items = getCheckoutItems();
        if (!items.length) return;

        var shipObj = SHIPPING_METHODS.find(function (s) { return s.id === state.selectedShipping; }) || SHIPPING_METHODS[0];
        var payObj = PAYMENT_METHODS.find(function (p) { return p.id === state.selectedPayment; }) || PAYMENT_METHODS[0];
        var subtotal = items.reduce(function (sum, it) { return sum + (it.price * it.qty); }, 0);
        var hasCustom = items.some(function (it) { return isCustomSizeName(it.size); });

        var orderObj = {
          orderNumber: 'DY' + String(Math.floor(1000 + Math.random() * 9000)),
          createdAt: new Date().toISOString(),
          items: items,
          subtotal: subtotal,
          shipping: shipObj,
          total: subtotal + shipObj.cost,
          paymentMethod: payObj.id,
          paymentLabel: payObj.label,
          channel: state.selectedChannel,
          hasCustomSize: hasCustom,
          paidConfirmed: false,
          customer: {
            name: document.getElementById('co_name').value.trim(),
            phone: document.getElementById('co_phone').value.trim(),
            address: document.getElementById('co_address').value.trim(),
            city: document.getElementById('co_city').value.trim(),
            province: document.getElementById('co_province').value,
            note: document.getElementById('co_note').value.trim()
          }
        };

        saveLastOrder(orderObj);

        if (state.directCheckoutItem) {
          state.directCheckoutItem = null;
        } else {
          // Keep unchecked items safely in localStorage cart!
          var checkedKeys = items.map(function (it) { return it.key; });
          saveCart(loadCart().filter(function (c) { return checkedKeys.indexOf(c.key) === -1; }));
        }

        showToast('Pesanan #' + orderObj.orderNumber + ' berhasil dibuat!');
        window.location.hash = '#pesanan-berhasil';
      }
    });

    // Header toggles
    var searchBtn = document.getElementById('dy-search-toggle');
    var searchPanel = document.getElementById('dy-header-search-panel');
    var searchField = document.getElementById('dy-product-search-field');
    if (searchBtn && searchPanel) {
      searchBtn.addEventListener('click', function () {
        var open = searchPanel.hidden;
        searchPanel.hidden = !open;
        searchBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open && searchField) searchField.focus();
      });
    }

    var menuBtn = document.getElementById('dy-mobile-menu-toggle');
    var menuDrawer = document.getElementById('dy-mobile-nav-drawer');
    if (menuBtn && menuDrawer) {
      menuBtn.addEventListener('click', function () {
        var open = menuDrawer.hidden;
        menuDrawer.hidden = !open;
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateCartBadge();
    bindGlobalEvents();
    navigateTo(window.location.hash || '#beranda');
  });
})();
