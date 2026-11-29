(function () {
  'use strict';

  var WISH_KEY = 'lunora_wishlist';
  var CART_KEY = 'lunora_cart';

  /* ===== Tiện ích ===== */
  function formatPrice(n) {
    return Number(n).toLocaleString('vi-VN') + 'đ';
  }

  function categoryLabel(slug) {
    var cats = (window.LUNORA && window.LUNORA.CATEGORIES) || [];
    for (var i = 0; i < cats.length; i++) {
      if (cats[i].slug === slug) return cats[i].label;
    }
    return '';
  }

  function readList(key) {
    try {
      var d = JSON.parse(localStorage.getItem(key));
      return Array.isArray(d) ? d : [];
    } catch (e) {
      return [];
    }
  }

  function writeList(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch (e) {}
  }

  /* ===== Yêu thích ===== */
  function getWishlist() { return readList(WISH_KEY); }

  // Trả về true nếu sau khi bấm sản phẩm đang được yêu thích
  function toggleWishlist(id) {
    var list = getWishlist();
    var idx = list.indexOf(id);
    if (idx === -1) list.push(id);
    else list.splice(idx, 1);
    writeList(WISH_KEY, list);
    return idx === -1;
  }

  function refreshWishButtons() {
    var list = getWishlist();
    document.querySelectorAll('.wish-btn').forEach(function (btn) {
      var on = list.indexOf(Number(btn.dataset.id)) !== -1;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on);
    });
  }

  /* ===== Giỏ hàng: [{ id, qty, size }] ===== */
  function getCart() { return readList(CART_KEY); }
  function saveCart(list) { writeList(CART_KEY, list); }

  function addToCart(id, qty, size) {
    var cart = getCart();
    size = size || '';
    var found = null;
    cart.forEach(function (item) {
      if (item.id === id && (item.size || '') === size) found = item;
    });
    if (found) found.qty = Math.min(found.qty + qty, 99);
    else cart.push({ id: id, qty: qty, size: size });
    saveCart(cart);
    if (window.LUNORA && window.LUNORA.updateBadges) window.LUNORA.updateBadges();
  }

  /* ===== Thông báo nhỏ (toast) ===== */
  var toastTimer;
  function showToast(message) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ===== Thẻ sản phẩm ===== */
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>';

  function productCard(p) {
    var badge = '';
    if (p.oldPrice && p.oldPrice > p.price) {
      var pct = Math.round((1 - p.price / p.oldPrice) * 100);
      badge = '<span class="product-badge product-badge--sale">-' + pct + '%</span>';
    } else if (p.isNew) {
      badge = '<span class="product-badge">Mới</span>';
    }

    var oldPrice = (p.oldPrice && p.oldPrice > p.price)
      ? '<span class="price-old">' + formatPrice(p.oldPrice) + '</span>'
      : '';
    var link = 'product-detail.html?id=' + p.id;

    return '' +
      '<article class="product-card">' +
        '<div class="product-media">' +
          '<a class="product-thumb" href="' + link + '" role="img" aria-label="' + p.name + '" ' +
            'style="background-image:url(\'' + p.image + '\')"></a>' +
          badge +
          '<button class="wish-btn" type="button" data-id="' + p.id + '" aria-label="Thêm vào yêu thích" aria-pressed="false">' + HEART + '</button>' +
        '</div>' +
        '<div class="product-info">' +
          '<p class="product-cat">' + categoryLabel(p.category) + '</p>' +
          '<h3 class="product-name"><a href="' + link + '">' + p.name + '</a></h3>' +
          '<div class="product-price"><span class="price">' + formatPrice(p.price) + '</span>' + oldPrice + '</div>' +
        '</div>' +
      '</article>';
  }

  /* ===== Bấm nút tim (dùng cho mọi trang) ===== */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.wish-btn');
    if (!btn) return;
    e.preventDefault();
    var on = toggleWishlist(Number(btn.dataset.id));
    document.querySelectorAll('.wish-btn[data-id="' + btn.dataset.id + '"]').forEach(function (b) {
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
    if (window.LUNORA && window.LUNORA.updateBadges) window.LUNORA.updateBadges();
  });

  /* ===== Xuất ra để file khác dùng ===== */
  window.LUNORA = window.LUNORA || {};
  var L = window.LUNORA;
  L.formatPrice = formatPrice;
  L.categoryLabel = categoryLabel;
  L.getWishlist = getWishlist;
  L.toggleWishlist = toggleWishlist;
  L.refreshWishButtons = refreshWishButtons;
  L.getCart = getCart;
  L.saveCart = saveCart;
  L.addToCart = addToCart;
  L.showToast = showToast;
  L.HEART = HEART;
  L.productCard = function (p) { return productCard(p); };
})();