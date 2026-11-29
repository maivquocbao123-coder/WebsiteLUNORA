(function () {
  'use strict';

  var L = window.LUNORA = window.LUNORA || {};

  var COUPON_KEY = 'lunora_coupon';
  var MAX_QTY = 10;
  var FREE_SHIP_FROM = 500000;   // Miễn phí vận chuyển từ mức này
  var SHIP_FEE = 30000;          // Phí vận chuyển nếu chưa đủ mức

  // Mã giảm giá: bạn thêm/sửa tại đây
  var COUPONS = {
    LUNORA10: { label: 'Giảm 10% tổng đơn', type: 'percent', value: 10, min: 0 },
    MOON50:   { label: 'Giảm 50.000đ cho đơn từ 300.000đ', type: 'amount', value: 50000, min: 300000 },
    FREESHIP: { label: 'Miễn phí vận chuyển', type: 'freeship', value: 0, min: 0 }
  };

  /* ===== Mã giảm giá đang dùng (lưu để trang thanh toán dùng lại) ===== */
  function getCoupon() {
    try { return localStorage.getItem(COUPON_KEY) || ''; } catch (e) { return ''; }
  }
  function setCoupon(code) {
    try {
      if (code) localStorage.setItem(COUPON_KEY, code);
      else localStorage.removeItem(COUPON_KEY);
    } catch (e) {}
  }

  /* ===== Tính toàn bộ đơn hàng (dùng cho cả giỏ hàng và thanh toán) ===== */
  function calcOrder() {
    var products = window.PRODUCTS || [];
    var items = [];

    L.getCart().forEach(function (c) {
      var p = products.filter(function (x) { return x.id === c.id; })[0];
      if (p) {
        items.push({ product: p, qty: c.qty, size: c.size || '', lineTotal: p.price * c.qty });
      }
    });

    var subtotal = items.reduce(function (sum, it) { return sum + it.lineTotal; }, 0);
    var shipping = (items.length && subtotal < FREE_SHIP_FROM) ? SHIP_FEE : 0;
    var discount = 0;
    var coupon = null;
    var couponNote = '';

    var code = getCoupon();
    var rule = COUPONS[code];
    if (code && rule) {
      if (subtotal < rule.min) {
        couponNote = 'Mã ' + code + ' áp dụng cho đơn từ ' + L.formatPrice(rule.min) + '.';
      } else {
        coupon = { code: code, label: rule.label };
        if (rule.type === 'percent') discount = Math.round(subtotal * rule.value / 100);
        if (rule.type === 'amount') discount = Math.min(rule.value, subtotal);
        if (rule.type === 'freeship') shipping = 0;
      }
    }

    return {
      items: items,
      count: items.reduce(function (n, it) { return n + it.qty; }, 0),
      subtotal: subtotal,
      discount: discount,
      shipping: shipping,
      total: subtotal - discount + shipping,
      coupon: coupon,
      couponNote: couponNote,
      freeShipFrom: FREE_SHIP_FROM
    };
  }

  L.calcOrder = calcOrder;
  L.getCoupon = getCoupon;
  L.setCoupon = setCoupon;
  L.COUPONS = COUPONS;

  /* =====================================================
     TRANG GIỎ HÀNG
     ===================================================== */
  var msg = { text: '', ok: false };

  function changeQty(id, size, delta) {
    var cart = L.getCart();
    cart.forEach(function (c) {
      if (c.id === id && (c.size || '') === size) {
        c.qty = Math.min(MAX_QTY, Math.max(1, c.qty + delta));
      }
    });
    L.saveCart(cart);
  }

  function setQty(id, size, value) {
    var n = parseInt(value, 10);
    if (isNaN(n) || n < 1) n = 1;
    if (n > MAX_QTY) n = MAX_QTY;
    var cart = L.getCart();
    cart.forEach(function (c) {
      if (c.id === id && (c.size || '') === size) c.qty = n;
    });
    L.saveCart(cart);
  }

  function removeItem(id, size) {
    var cart = L.getCart().filter(function (c) {
      return !(c.id === id && (c.size || '') === size);
    });
    L.saveCart(cart);
  }

  function itemHtml(it) {
    var p = it.product;
    var meta = [];
    if (it.size) meta.push(it.size);
    meta.push(p.material);
    return '' +
      '<div class="cart-item" data-id="' + p.id + '" data-size="' + it.size + '">' +
        '<a class="cart-thumb" href="product-detail.html?id=' + p.id + '" role="img" aria-label="' + p.name + '" ' +
          'style="background-image:url(\'' + p.image + '\')"></a>' +
        '<div class="cart-info">' +
          '<h3><a href="product-detail.html?id=' + p.id + '">' + p.name + '</a></h3>' +
          '<p class="cart-meta">' + meta.join(' · ') + '</p>' +
          '<p class="cart-unit">' + L.formatPrice(p.price) + '</p>' +
        '</div>' +
        '<div class="qty qty--sm">' +
          '<button type="button" data-act="dec" aria-label="Giảm">−</button>' +
          '<input type="number" class="cart-qty-input" value="' + it.qty + '" min="1" max="' + MAX_QTY + '" aria-label="Số lượng">' +
          '<button type="button" data-act="inc" aria-label="Tăng">+</button>' +
        '</div>' +
        '<div class="cart-line">' + L.formatPrice(it.lineTotal) + '</div>' +
        '<button type="button" class="cart-remove" data-act="remove" aria-label="Xóa sản phẩm">×</button>' +
      '</div>';
  }

  function summaryHtml(o) {
    // Thanh tiến độ miễn phí vận chuyển
    var ship = '';
    if (o.subtotal < o.freeShipFrom) {
      var pct = Math.round(o.subtotal / o.freeShipFrom * 100);
      ship =
        '<div class="ship-note">Mua thêm <strong>' + L.formatPrice(o.freeShipFrom - o.subtotal) +
        '</strong> để được miễn phí vận chuyển' +
        '<div class="ship-bar"><span style="width:' + pct + '%"></span></div></div>';
    } else {
      ship = '<div class="ship-note ship-note--ok">Đơn hàng của bạn được miễn phí vận chuyển</div>';
    }

    // Khối mã giảm giá
    var couponBlock;
    if (o.coupon) {
      couponBlock =
        '<div class="coupon-applied">' +
          '<span><strong>' + o.coupon.code + '</strong> · ' + o.coupon.label + '</span>' +
          '<button type="button" data-act="remove-coupon">Bỏ mã</button>' +
        '</div>';
    } else {
      couponBlock =
        '<form class="coupon-form" id="coupon-form" novalidate>' +
          '<input type="text" id="coupon-input" placeholder="Nhập mã giảm giá" aria-label="Mã giảm giá" autocomplete="off">' +
          '<button type="submit">Áp dụng</button>' +
        '</form>';
    }

    var note = msg.text || o.couponNote;
    var noteClass = 'form-msg' + (msg.ok ? ' ok' : '');

    return '' +
      '<aside class="cart-summary">' +
        '<h3>Tóm tắt đơn hàng</h3>' +
        ship +
        couponBlock +
        '<p class="' + noteClass + '" role="alert">' + note + '</p>' +
        '<div class="sum-row"><span>Tạm tính (' + o.count + ' sản phẩm)</span><span>' + L.formatPrice(o.subtotal) + '</span></div>' +
        (o.discount ? '<div class="sum-row sum-row--discount"><span>Giảm giá</span><span>-' + L.formatPrice(o.discount) + '</span></div>' : '') +
        '<div class="sum-row"><span>Phí vận chuyển</span><span>' + (o.shipping ? L.formatPrice(o.shipping) : 'Miễn phí') + '</span></div>' +
        '<div class="sum-row sum-total"><span>Tổng cộng</span><span>' + L.formatPrice(o.total) + '</span></div>' +
        '<a class="btn btn--block" href="checkout.html">Tiến hành thanh toán</a>' +
        '<a class="cart-continue" href="products.html">← Tiếp tục mua sắm</a>' +
      '</aside>';
  }

  function render() {
    var root = document.getElementById('cart-root');
    if (!root) return;

    var o = calcOrder();
    L.updateBadges();

    if (!o.items.length) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<h3>Giỏ hàng của bạn đang trống</h3>' +
          '<p>Hãy chọn vài món trang sức bạc yêu thích nhé.</p>' +
          '<a class="btn" href="products.html">Khám phá sản phẩm</a>' +
        '</div>';
      return;
    }

    root.innerHTML =
      '<div class="cart-layout">' +
        '<div class="cart-list">' +
          o.items.map(itemHtml).join('') +
          '<div class="cart-list-foot">' +
            '<button type="button" class="link-btn" data-act="clear">Xóa toàn bộ giỏ hàng</button>' +
          '</div>' +
        '</div>' +
        summaryHtml(o) +
      '</div>';
  }

  function initCart() {
    var root = document.getElementById('cart-root');
    if (!root) return;

    root.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn) return;
      var act = btn.dataset.act;
      var row = btn.closest('.cart-item');
      var id = row ? Number(row.dataset.id) : 0;
      var size = row ? row.dataset.size : '';

      if (act === 'inc') changeQty(id, size, 1);
      else if (act === 'dec') changeQty(id, size, -1);
      else if (act === 'remove') removeItem(id, size);
      else if (act === 'clear') {
        if (!window.confirm('Xóa toàn bộ sản phẩm trong giỏ hàng?')) return;
        L.saveCart([]);
        setCoupon('');
      } else if (act === 'remove-coupon') {
        setCoupon('');
        msg = { text: '', ok: false };
      }
      render();
    });

    root.addEventListener('change', function (e) {
      if (!e.target.classList.contains('cart-qty-input')) return;
      var row = e.target.closest('.cart-item');
      setQty(Number(row.dataset.id), row.dataset.size, e.target.value);
      render();
    });

    root.addEventListener('submit', function (e) {
      if (e.target.id !== 'coupon-form') return;
      e.preventDefault();
      var code = document.getElementById('coupon-input').value.trim().toUpperCase();
      if (!code) {
        msg = { text: 'Vui lòng nhập mã giảm giá.', ok: false };
      } else if (!COUPONS[code]) {
        msg = { text: 'Mã giảm giá không hợp lệ.', ok: false };
      } else {
        setCoupon(code);
        var o = calcOrder();
        msg = o.coupon
          ? { text: 'Đã áp dụng mã ' + code + '.', ok: true }
          : { text: o.couponNote, ok: false };
      }
      render();
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', initCart);
})();