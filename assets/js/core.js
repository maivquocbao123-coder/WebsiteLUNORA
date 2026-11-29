(function () {
  'use strict';

  var WISH_KEY = 'lunora_wishlist';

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

  /* ===== Yêu thích ===== */
  function getWishlist() {
    try {
      var d = JSON.parse(localStorage.getItem(WISH_KEY));
      return Array.isArray(d) ? d : [];
    } catch (e) {
      return [];
    }
  }

  function saveWishlist(list) {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  // Trả về true nếu sau khi bấm sản phẩm đang được yêu thích
  function toggleWishlist(id) {
    var list = getWishlist();
    var idx = list.indexOf(id);
    if (idx === -1) list.push(id);
    else list.splice(idx, 1);
    saveWishlist(list);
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
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', on);
    if (window.LUNORA && window.LUNORA.updateBadges) window.LUNORA.updateBadges();
  });

  /* ===== Xuất ra để file khác dùng ===== */
  window.LUNORA = window.LUNORA || {};
  window.LUNORA.formatPrice = formatPrice;
  window.LUNORA.getWishlist = getWishlist;
  window.LUNORA.productCard = function (p) { return productCard(p); };
  window.LUNORA.refreshWishButtons = refreshWishButtons;
})();