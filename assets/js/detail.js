(function () {
  'use strict';

  var MAX_QTY = 10;

  function init() {
    var L = window.LUNORA;
    var root = document.getElementById('detail-root');
    if (!root) return;

    var id = Number(new URLSearchParams(location.search).get('id'));
    var all = window.PRODUCTS || [];
    var p = all.filter(function (x) { return x.id === id; })[0];

    /* ----- Không tìm thấy sản phẩm ----- */
    if (!p) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<h3>Không tìm thấy sản phẩm</h3>' +
          '<p>Sản phẩm này không tồn tại hoặc đã ngừng kinh doanh.</p>' +
          '<a class="btn" href="products.html">Xem tất cả sản phẩm</a>' +
        '</div>';
      document.title = 'Không tìm thấy sản phẩm | LUNORA';
      return;
    }

    var catLabel = L.categoryLabel(p.category);
    var sku = 'LN' + String(p.id).padStart(3, '0');
    var onSale = p.oldPrice && p.oldPrice > p.price;
    var pct = onSale ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

    document.title = p.name + ' | LUNORA';

    /* ----- Đường dẫn (breadcrumb) ----- */
    document.getElementById('detail-crumb').innerHTML =
      '<a href="index.html">Trang chủ</a> / ' +
      '<a href="products.html">Sản phẩm</a> / ' +
      '<a href="products.html?category=' + p.category + '">' + catLabel + '</a> / ' + p.name;

    /* ----- Khối chọn size ----- */
    var sizeHtml = '';
    if (p.sizes && p.sizes.length) {
      sizeHtml =
        '<div class="option" id="size-block">' +
          '<div class="option-head">' +
            '<span class="option-label">Kích cỡ</span>' +
            '<a class="option-link" href="about.html#size">Hướng dẫn chọn size</a>' +
          '</div>' +
          '<div class="size-options">' +
            p.sizes.map(function (s) {
              return '<button type="button" class="size-btn" data-size="' + s + '">' + s + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    /* ----- Giá ----- */
    var priceHtml = '<span class="price price--lg">' + L.formatPrice(p.price) + '</span>';
    if (onSale) {
      priceHtml += '<span class="price-old">' + L.formatPrice(p.oldPrice) + '</span>' +
                   '<span class="discount-tag">-' + pct + '%</span>';
    }

    var badge = onSale
      ? '<span class="product-badge product-badge--sale">-' + pct + '%</span>'
      : (p.isNew ? '<span class="product-badge">Mới</span>' : '');

    var collection = p.moonlight ? '<li><strong>Bộ sưu tập:</strong> Moonlight</li>' : '';

    /* ----- Giao diện chính ----- */
    root.innerHTML =
      '<div class="detail">' +
        '<div class="detail-media" role="img" aria-label="' + p.name + '" ' +
          'style="background-image:url(\'' + p.image + '\')">' + badge + '</div>' +

        '<div class="detail-info">' +
          '<p class="product-cat">' + catLabel + '</p>' +
          '<h1 class="detail-title">' + p.name + '</h1>' +
          '<p class="detail-sku">Mã: ' + sku + ' &nbsp;·&nbsp; <span class="in-stock">Còn hàng</span></p>' +
          '<div class="detail-price">' + priceHtml + '</div>' +
          '<p class="detail-desc">' + p.desc + '</p>' +

          sizeHtml +

          '<div class="option">' +
            '<span class="option-label">Số lượng</span>' +
            '<div class="qty">' +
              '<button type="button" data-qty="-1" aria-label="Giảm">−</button>' +
              '<input type="number" id="qty-input" value="1" min="1" max="' + MAX_QTY + '" aria-label="Số lượng">' +
              '<button type="button" data-qty="1" aria-label="Tăng">+</button>' +
            '</div>' +
          '</div>' +

          '<p class="form-msg" id="detail-msg" role="alert"></p>' +

          '<div class="detail-actions">' +
            '<button type="button" class="btn" id="add-cart">Thêm vào giỏ</button>' +
            '<button type="button" class="btn btn--outline" id="buy-now">Mua ngay</button>' +
            '<button type="button" class="wish-btn detail-wish" data-id="' + p.id + '" aria-pressed="false" aria-label="Yêu thích">' +
              L.HEART + '<span>Yêu thích</span></button>' +
          '</div>' +

          '<ul class="detail-perks">' +
            '<li>Miễn phí vận chuyển cho đơn từ 500.000đ</li>' +
            '<li>Đổi trả trong 7 ngày</li>' +
            '<li>Bảo hành và đánh bóng miễn phí trọn đời</li>' +
          '</ul>' +

          '<details class="acc" open>' +
            '<summary>Thông tin sản phẩm</summary>' +
            '<ul class="acc-body">' +
              '<li><strong>Chất liệu:</strong> ' + p.material + ' (đóng dấu 925)</li>' +
              '<li><strong>Loại:</strong> ' + catLabel + '</li>' +
              collection +
              '<li><strong>Đóng gói:</strong> Hộp LUNORA kèm túi vải và khăn lau bạc</li>' +
            '</ul>' +
          '</details>' +
          '<details class="acc">' +
            '<summary>Cách bảo quản bạc</summary>' +
            '<ul class="acc-body">' +
              '<li>Tránh tiếp xúc nước hoa, hóa chất, nước biển.</li>' +
              '<li>Tháo trang sức khi tắm hoặc tập thể thao.</li>' +
              '<li>Lau nhẹ bằng khăn mềm sau khi đeo, cất trong túi kín.</li>' +
            '</ul>' +
          '</details>' +
          '<details class="acc">' +
            '<summary>Giao hàng và đổi trả</summary>' +
            '<ul class="acc-body">' +
              '<li>Giao hàng toàn quốc trong 2 đến 4 ngày.</li>' +
              '<li>Miễn phí vận chuyển cho đơn từ 500.000đ.</li>' +
              '<li>Đổi trả trong 7 ngày nếu sản phẩm lỗi hoặc không vừa size.</li>' +
            '</ul>' +
          '</details>' +
          '<details class="acc">' +
            '<summary>Chính sách bảo hành</summary>' +
            '<ul class="acc-body">' +
              '<li>Đánh bóng và làm sạch miễn phí trọn đời.</li>' +
              '<li>Bảo hành lỗi kỹ thuật trong 6 tháng.</li>' +
            '</ul>' +
          '</details>' +
        '</div>' +
      '</div>';

    /* ----- Sản phẩm liên quan (đủ 4 món) ----- */
    var related = all.filter(function (x) { return x.category === p.category && x.id !== p.id; });
    if (related.length < 4) {
      all.forEach(function (x) {
        if (related.length < 4 && x.bestseller && x.id !== p.id && related.indexOf(x) === -1) related.push(x);
      });
    }
    var relGrid = document.getElementById('related-grid');
    relGrid.innerHTML = related.slice(0, 4).map(function (x) { return L.productCard(x); }).join('');
    L.refreshWishButtons();

    /* ----- Tương tác ----- */
    var selectedSize = '';
    var qtyInput = document.getElementById('qty-input');
    var msg = document.getElementById('detail-msg');

    function getQty() {
      var n = parseInt(qtyInput.value, 10);
      if (isNaN(n) || n < 1) n = 1;
      if (n > MAX_QTY) n = MAX_QTY;
      return n;
    }

    function addCurrent() {
      if (p.sizes && p.sizes.length && !selectedSize) {
        msg.textContent = 'Vui lòng chọn kích cỡ trước khi thêm vào giỏ.';
        var block = document.getElementById('size-block');
        block.classList.remove('shake');
        void block.offsetWidth; // chạy lại hiệu ứng rung
        block.classList.add('shake');
        return false;
      }
      msg.textContent = '';
      L.addToCart(p.id, getQty(), selectedSize);
      return true;
    }

    root.addEventListener('click', function (e) {
      var sizeBtn = e.target.closest('.size-btn');
      if (sizeBtn) {
        selectedSize = sizeBtn.dataset.size;
        root.querySelectorAll('.size-btn').forEach(function (b) {
          b.classList.toggle('active', b === sizeBtn);
        });
        msg.textContent = '';
        return;
      }

      var qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn) {
        qtyInput.value = Math.min(MAX_QTY, Math.max(1, getQty() + Number(qtyBtn.dataset.qty)));
        return;
      }

      if (e.target.closest('#add-cart')) {
        if (addCurrent()) L.showToast('Đã thêm "' + p.name + '" vào giỏ hàng');
        return;
      }

      if (e.target.closest('#buy-now')) {
        if (addCurrent()) location.href = 'cart.html';
      }
    });

    qtyInput.addEventListener('change', function () { qtyInput.value = getQty(); });
  }

  document.addEventListener('DOMContentLoaded', init);
})();