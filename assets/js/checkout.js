(function () {
  'use strict';

  /* =====================================================
     THÔNG TIN THANH TOÁN MÔ PHỎNG: BẠN ĐIỀN TẠI ĐÂY
     - bankBin: mã BIN ngân hàng (MB 970422, Vietcombank 970436,
       Techcombank 970407, ACB 970416, BIDV 970418, VietinBank 970415,
       VPBank 970432, TPBank 970423)
     - accountNo: số tài khoản. Dùng số giả, đừng dùng tài khoản của người khác.
     ===================================================== */
  var PAYMENT = {
    bankBin: '970436',
    bankName: 'Vietcombank',
    accountNo: '1053535373',
    accountName: 'CONG TY LUNORA',
    momoPhone: '0375 733 811',
    momoName: 'LUNORA SILVER JEWELRY'
  };

  var METHODS = [
    { key: 'cod',    title: 'Thanh toán khi nhận hàng (COD)', desc: 'Trả tiền mặt cho nhân viên giao hàng.' },
    { key: 'vietqr', title: 'Chuyển khoản VietQR',            desc: 'Quét mã bằng ứng dụng ngân hàng.' },
    { key: 'momo',   title: 'Ví MoMo',                        desc: 'Chuyển tiền qua ví MoMo.' },
    { key: 'card',   title: 'Thẻ Visa / Mastercard',          desc: 'Thanh toán bằng thẻ quốc tế.' }
  ];

  var state = { method: 'cod', code: '' };
  var L;

  function $(id) { return document.getElementById(id); }
  function val(id) { var el = $(id); return el ? el.value.trim() : ''; }

  /* ===== Giao diện ===== */
  function field(id, label, value, attrs) {
    return '<div class="field"><label for="' + id + '">' + label + '</label>' +
           '<input id="' + id + '" value="' + L.esc(value || '') + '" ' + (attrs || '') + '></div>';
  }

  function summaryItems(o) {
    return o.items.map(function (it) {
      var p = it.product;
      return '<div class="co-item">' +
        '<div class="co-thumb" style="background-image:url(\'' + p.image + '\')"><span class="co-qty">' + it.qty + '</span></div>' +
        '<div class="co-name">' + p.name + (it.size ? '<small>' + it.size + '</small>' : '') + '</div>' +
        '<div>' + L.formatPrice(it.lineTotal) + '</div></div>';
    }).join('');
  }

  function panelHtml(o) {
    var m = state.method;
    var total = L.formatPrice(o.total);

    if (m === 'cod') {
      return '<p>Bạn thanh toán <strong>' + total + '</strong> khi nhận hàng. Vui lòng kiểm tra sản phẩm trước khi thanh toán.</p>';
    }

    if (m === 'vietqr') {
      var qr = 'https://img.vietqr.io/image/' + PAYMENT.bankBin + '-' + PAYMENT.accountNo + '-compact2.png' +
        '?amount=' + o.total + '&addInfo=' + encodeURIComponent(state.code) +
        '&accountName=' + encodeURIComponent(PAYMENT.accountName);
      return '<div class="qr-wrap">' +
        '<div class="qr-box">' +
          '<img src="' + qr + '" alt="Mã VietQR" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
          '<div class="qr-fallback">Mã QR minh họa</div>' +
        '</div>' +
        '<dl class="bank-info">' +
          '<div><dt>Ngân hàng</dt><dd>' + PAYMENT.bankName + '</dd></div>' +
          '<div><dt>Số tài khoản</dt><dd>' + PAYMENT.accountNo + '</dd></div>' +
          '<div><dt>Chủ tài khoản</dt><dd>' + PAYMENT.accountName + '</dd></div>' +
          '<div><dt>Số tiền</dt><dd><strong>' + total + '</strong></dd></div>' +
          '<div><dt>Nội dung</dt><dd><strong>' + state.code + '</strong></dd></div>' +
        '</dl></div>' +
        '<p class="pay-note">Đây là thanh toán mô phỏng. Sau khi quét mã, bấm "Đặt hàng" để hoàn tất.</p>';
    }

    if (m === 'momo') {
      return '<dl class="bank-info">' +
        '<div><dt>Số điện thoại MoMo</dt><dd>' + PAYMENT.momoPhone + '</dd></div>' +
        '<div><dt>Tên tài khoản</dt><dd>' + PAYMENT.momoName + '</dd></div>' +
        '<div><dt>Số tiền</dt><dd><strong>' + total + '</strong></dd></div>' +
        '<div><dt>Nội dung</dt><dd><strong>' + state.code + '</strong></dd></div>' +
        '</dl><p class="pay-note">Đây là thanh toán mô phỏng. Sau khi chuyển, bấm "Đặt hàng" để hoàn tất.</p>';
    }

    return field('co-cardnum', 'Số thẻ', '', 'inputmode="numeric" autocomplete="off" placeholder="1234 5678 9012 3456"') +
      field('co-cardname', 'Tên in trên thẻ', '', 'autocomplete="off" placeholder="NGUYEN VAN A"') +
      '<div class="field-row">' +
        field('co-exp', 'Hết hạn (MM/YY)', '', 'inputmode="numeric" autocomplete="off" placeholder="08/29"') +
        field('co-cvv', 'CVV', '', 'inputmode="numeric" autocomplete="off" placeholder="123"') +
      '</div>' +
      '<p class="pay-note">LUNORA không lưu thông tin thẻ của bạn. Thẻ thử: 4242 4242 4242 4242, hạn bất kỳ trong tương lai, CVV bất kỳ.</p>';
  }

  function renderPanel() {
    $('pay-panel').innerHTML = panelHtml(L.calcOrder());
  }

  function render() {
    var root = $('checkout-root');
    var o = L.calcOrder();

    if (!o.items.length) {
      root.innerHTML =
        '<div class="empty-state"><h3>Giỏ hàng của bạn đang trống</h3>' +
        '<p>Hãy chọn sản phẩm trước khi thanh toán.</p>' +
        '<a class="btn" href="products.html">Khám phá sản phẩm</a></div>';
      return;
    }

    state.code = L.orders.genCode();
    var u = L.auth.currentUser() || {};
    var hint = u.email ? '' :
      '<p class="login-hint">Đã có tài khoản? <a href="login.html?next=checkout.html"><u>Đăng nhập</u></a> để điền nhanh thông tin và lưu lịch sử đơn hàng.</p>';

    var methods = METHODS.map(function (m) {
      return '<label class="pay-option' + (m.key === state.method ? ' active' : '') + '">' +
        '<input type="radio" name="pay" value="' + m.key + '"' + (m.key === state.method ? ' checked' : '') + '>' +
        '<div><strong>' + m.title + '</strong><span>' + m.desc + '</span></div></label>';
    }).join('');

    root.innerHTML =
      '<div class="checkout-layout">' +
        '<form id="checkout-form" novalidate>' +
          '<div class="form-card"><h3>Thông tin giao hàng</h3>' + hint +
            '<div class="field-row">' +
              field('co-name', 'Họ và tên', u.name, 'autocomplete="name"') +
              field('co-phone', 'Số điện thoại', u.phone, 'inputmode="tel" autocomplete="tel"') +
            '</div>' +
            field('co-email', 'Email', u.email, 'type="email" autocomplete="email"') +
            '<div class="field-row">' +
              field('co-city', 'Tỉnh / Thành phố', '', 'autocomplete="address-level1"') +
              field('co-address', 'Địa chỉ cụ thể', u.address, 'autocomplete="street-address"') +
            '</div>' +
            '<div class="field"><label for="co-note">Ghi chú (không bắt buộc)</label>' +
              '<textarea id="co-note" placeholder="Ví dụ: giao giờ hành chính, gói quà..."></textarea></div>' +
          '</div>' +
          '<div class="form-card"><h3>Phương thức thanh toán</h3>' +
            '<div class="pay-list">' + methods + '</div>' +
            '<div class="pay-panel" id="pay-panel"></div>' +
          '</div>' +
        '</form>' +

        '<aside class="cart-summary">' +
          '<h3>Đơn hàng của bạn</h3>' + summaryItems(o) +
          '<div class="sum-row"><span>Tạm tính</span><span>' + L.formatPrice(o.subtotal) + '</span></div>' +
          (o.discount ? '<div class="sum-row sum-row--discount"><span>Giảm giá (' + o.coupon.code + ')</span><span>-' + L.formatPrice(o.discount) + '</span></div>' : '') +
          '<div class="sum-row"><span>Phí vận chuyển</span><span>' + (o.shipping ? L.formatPrice(o.shipping) : 'Miễn phí') + '</span></div>' +
          '<div class="sum-row sum-total"><span>Tổng cộng</span><span>' + L.formatPrice(o.total) + '</span></div>' +
          '<p class="form-msg" id="checkout-msg" role="alert"></p>' +
          '<button class="btn btn--block" type="submit" form="checkout-form" id="place-order">Đặt hàng</button>' +
          '<a class="cart-continue" href="cart.html">← Quay lại giỏ hàng</a>' +
        '</aside>' +
      '</div>';

    renderPanel();
  }

  /* ===== Kiểm tra dữ liệu ===== */
  function luhn(num) {
    var sum = 0, alt = false;
    for (var i = num.length - 1; i >= 0; i--) {
      var n = parseInt(num.charAt(i), 10);
      if (alt) { n *= 2; if (n > 9) n -= 9; }
      sum += n;
      alt = !alt;
    }
    return sum % 10 === 0;
  }

  function validate() {
    $('checkout-root').querySelectorAll('.invalid').forEach(function (el) { el.classList.remove('invalid'); });

    function bad(id, text) {
      var el = $(id);
      if (el) { el.classList.add('invalid'); el.focus(); }
      return text;
    }

    if (val('co-name').length < 2) return bad('co-name', 'Vui lòng nhập họ và tên người nhận.');
    if (!L.isPhone(val('co-phone'))) return bad('co-phone', 'Số điện thoại gồm 10 số, bắt đầu bằng 0.');
    if (!L.isEmail(val('co-email'))) return bad('co-email', 'Vui lòng nhập email hợp lệ.');
    if (val('co-city').length < 2) return bad('co-city', 'Vui lòng nhập tỉnh / thành phố.');
    if (val('co-address').length < 5) return bad('co-address', 'Vui lòng nhập địa chỉ giao hàng cụ thể.');

    if (state.method === 'card') {
      var num = val('co-cardnum').replace(/\s/g, '');
      if (num.length < 13 || !luhn(num)) return bad('co-cardnum', 'Số thẻ không hợp lệ.');
      if (val('co-cardname').length < 2) return bad('co-cardname', 'Vui lòng nhập tên in trên thẻ.');
      var m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(val('co-exp'));
      if (!m) return bad('co-exp', 'Ngày hết hạn không hợp lệ (định dạng MM/YY).');
      var now = new Date();
      var y = 2000 + Number(m[2]);
      var mo = Number(m[1]);
      if (y < now.getFullYear() || (y === now.getFullYear() && mo < now.getMonth() + 1)) {
        return bad('co-exp', 'Thẻ đã hết hạn.');
      }
      if (!/^\d{3,4}$/.test(val('co-cvv'))) return bad('co-cvv', 'Mã CVV gồm 3 hoặc 4 chữ số.');
    }
    return '';
  }

  /* ===== Màn hình thành công ===== */
  function successHtml(order) {
    return '<div class="success-box">' +
      '<div class="success-icon">✓</div>' +
      '<h2>Đặt hàng thành công</h2>' +
      '<p>Cảm ơn <strong>' + L.esc(order.customer.name) + '</strong>. Mã đơn hàng của bạn là</p>' +
      '<div class="order-code">' + order.code + '</div>' +
      '<p class="success-note">Hãy lưu mã này cùng số điện thoại đặt hàng để tra cứu vận đơn.</p>' +
      '<div class="success-body">' +
        '<h3>Chi tiết đơn hàng</h3>' + L.orders.detailHtml(order) +
        '<h3 style="margin-top:24px">Hành trình đơn hàng</h3>' + L.orders.timelineHtml(order) +
      '</div>' +
      '<div class="success-actions">' +
        '<a class="btn" href="account.html#track">Tra cứu vận đơn</a>' +
        '<a class="btn btn--outline" href="products.html">Tiếp tục mua sắm</a>' +
      '</div></div>';
  }

  function placeOrder() {
    var msg = $('checkout-msg');
    var err = validate();
    msg.textContent = err;
    if (err) return;

    var btn = $('place-order');
    btn.disabled = true;
    btn.textContent = 'Đang xử lý...';

    setTimeout(function () {
      var user = L.auth.currentUser();
      var note = '';
      if (state.method === 'card') {
        var num = val('co-cardnum').replace(/\s/g, '');
        var brand = /^4/.test(num) ? 'Visa' : (/^(5[1-5]|2[2-7])/.test(num) ? 'Mastercard' : 'Thẻ');
        note = brand + ' •••• ' + num.slice(-4);
      }

      var order = L.orders.create({
        code: state.code,
        userEmail: user ? user.email : '',
        payment: state.method,
        paymentNote: note,
        customer: {
          name: val('co-name'),
          phone: L.normPhone(val('co-phone')),
          email: val('co-email'),
          city: val('co-city'),
          address: val('co-address'),
          note: val('co-note')
        }
      });

      L.saveCart([]);
      L.setCoupon('');
      L.updateBadges();
      $('checkout-root').innerHTML = successHtml(order);
      window.scrollTo(0, 0);
    }, 900);
  }

  /* ===== Khởi chạy ===== */
  document.addEventListener('DOMContentLoaded', function () {
    L = window.LUNORA;
    var root = $('checkout-root');
    if (!root) return;

    render();

    root.addEventListener('change', function (e) {
      if (e.target.name !== 'pay') return;
      state.method = e.target.value;
      root.querySelectorAll('.pay-option').forEach(function (el) {
        el.classList.toggle('active', el.querySelector('input').checked);
      });
      renderPanel();
    });

    root.addEventListener('input', function (e) {
      var t = e.target;
      if (t.id === 'co-cardnum') {
        t.value = t.value.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim();
      } else if (t.id === 'co-exp') {
        var x = t.value.replace(/\D/g, '').slice(0, 4);
        t.value = x.length > 2 ? x.slice(0, 2) + '/' + x.slice(2) : x;
      } else if (t.id === 'co-cvv') {
        t.value = t.value.replace(/\D/g, '').slice(0, 4);
      }
      t.classList.remove('invalid');
    });

    root.addEventListener('submit', function (e) {
      if (e.target.id !== 'checkout-form') return;
      e.preventDefault();
      placeOrder();
    });
  });
})();