(function () {
  'use strict';

  var L = window.LUNORA = window.LUNORA || {};
  var KEY = 'lunora_orders';

  /* Hành trình đơn hàng: "after" là số phút kể từ lúc đặt hàng. Bạn có thể sửa. */
  var STEPS = [
    { label: 'Đã đặt hàng',        note: 'LUNORA đã nhận được đơn của bạn.',          after: 0 },
    { label: 'Đã xác nhận',        note: 'Đơn hàng đã được xác nhận.',                after: 1 },
    { label: 'Đang đóng gói',      note: 'Sản phẩm đang được kiểm tra và đóng gói.',  after: 3 },
    { label: 'Đang giao hàng',     note: 'Đơn vị vận chuyển đang giao đến bạn.',      after: 6 },
    { label: 'Giao thành công',    note: 'Cảm ơn bạn đã mua sắm tại LUNORA.',         after: 10 }
  ];

  var PAYMENT_LABELS = {
    cod: 'Thanh toán khi nhận hàng (COD)',
    vietqr: 'Chuyển khoản VietQR',
    momo: 'Ví MoMo',
    card: 'Thẻ Visa / Mastercard'
  };

  function all() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(d) ? d : [];
    } catch (e) {
      return [];
    }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  function pad(n) { return String(n).padStart(2, '0'); }

  function genCode() {
    var d = new Date();
    var ymd = String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate());
    return 'LN' + ymd + Math.floor(1000 + Math.random() * 9000);
  }

  function formatDate(ts) {
    var d = new Date(ts);
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() +
           ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function statusIndex(order) {
    var minutes = (Date.now() - order.createdAt) / 60000;
    var idx = 0;
    STEPS.forEach(function (s, i) { if (minutes >= s.after) idx = i; });
    return idx;
  }

  function create(data) {
    var o = L.calcOrder();
    var order = {
      code: data.code,
      createdAt: Date.now(),
      userEmail: data.userEmail || '',
      customer: data.customer,
      payment: data.payment,
      paymentNote: data.paymentNote || '',
      items: o.items.map(function (it) {
        return {
          id: it.product.id,
          name: it.product.name,
          price: it.product.price,
          qty: it.qty,
          size: it.size,
          image: it.product.image
        };
      }),
      subtotal: o.subtotal,
      discount: o.discount,
      shipping: o.shipping,
      total: o.total,
      coupon: o.coupon ? o.coupon.code : ''
    };
    var list = all();
    list.unshift(order);
    save(list);
    return order;
  }

  function find(code, phone) {
    code = String(code || '').trim().toUpperCase();
    var p = L.normPhone(phone);
    return all().filter(function (o) {
      return o.code === code && L.normPhone(o.customer.phone) === p;
    })[0] || null;
  }

  /* ===== Giao diện dùng chung ===== */
  function timelineHtml(order) {
    var idx = statusIndex(order);
    var last = STEPS.length - 1;
    return '<ol class="timeline">' + STEPS.map(function (s, i) {
      var cls = i < idx ? 'done' : (i === idx ? 'current' : '');
      if (idx === last && i === last) cls = 'done';
      var when = i <= idx
        ? formatDate(order.createdAt + s.after * 60000) + ' · ' + s.note
        : 'Đang chờ cập nhật';
      return '<li class="' + cls + '"><span class="dot"></span>' +
             '<div><strong>' + s.label + '</strong><p>' + when + '</p></div></li>';
    }).join('') + '</ol>';
  }

  function detailHtml(o) {
    var rows = o.items.map(function (it) {
      return '<div class="od-item"><span>' + L.esc(it.name) +
        (it.size ? ' · ' + L.esc(it.size) : '') + ' × ' + it.qty + '</span>' +
        '<span>' + L.formatPrice(it.price * it.qty) + '</span></div>';
    }).join('');

    var payNote = o.payment === 'cod'
      ? 'Thanh toán khi nhận hàng'
      : 'Đã ghi nhận thanh toán (mô phỏng)' + (o.paymentNote ? ' · ' + L.esc(o.paymentNote) : '');

    return '<div class="od">' + rows +
      '<div class="od-item"><span>Tạm tính</span><span>' + L.formatPrice(o.subtotal) + '</span></div>' +
      (o.discount ? '<div class="od-item od-discount"><span>Giảm giá' + (o.coupon ? ' (' + L.esc(o.coupon) + ')' : '') +
        '</span><span>-' + L.formatPrice(o.discount) + '</span></div>' : '') +
      '<div class="od-item"><span>Phí vận chuyển</span><span>' + (o.shipping ? L.formatPrice(o.shipping) : 'Miễn phí') + '</span></div>' +
      '<div class="od-item od-total"><span>Tổng cộng</span><span>' + L.formatPrice(o.total) + '</span></div>' +
      '<div class="od-info">' +
        '<p><strong>Người nhận:</strong> ' + L.esc(o.customer.name) + ' · ' + L.esc(o.customer.phone) + '</p>' +
        '<p><strong>Địa chỉ:</strong> ' + L.esc(o.customer.address) + ', ' + L.esc(o.customer.city) + '</p>' +
        (o.customer.note ? '<p><strong>Ghi chú:</strong> ' + L.esc(o.customer.note) + '</p>' : '') +
        '<p><strong>Thanh toán:</strong> ' + PAYMENT_LABELS[o.payment] + ' — ' + payNote + '</p>' +
      '</div></div>';
  }

  L.orders = {
    STEPS: STEPS,
    PAYMENT_LABELS: PAYMENT_LABELS,
    all: all,
    genCode: genCode,
    create: create,
    find: find,
    formatDate: formatDate,
    statusIndex: statusIndex,
    statusLabel: function (o) { return STEPS[statusIndex(o)].label; },
    isDelivered: function (o) { return statusIndex(o) === STEPS.length - 1; },
    timelineHtml: timelineHtml,
    detailHtml: detailHtml
  };
})();