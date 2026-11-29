(function () {
  'use strict';

  var L;
  var TABS = [
    { key: 'profile', label: 'Thông tin' },
    { key: 'orders', label: 'Đơn hàng' },
    { key: 'track', label: 'Tra cứu vận đơn' }
  ];

  function $(id) { return document.getElementById(id); }

  function currentTab() {
    var h = location.hash.replace('#', '');
    return TABS.some(function (t) { return t.key === h; }) ? h : 'profile';
  }

  function loginPrompt(tab) {
    var next = encodeURIComponent('account.html#' + tab);
    return '<div class="empty-state"><h3>Vui lòng đăng nhập</h3>' +
      '<p>Đăng nhập để xem thông tin tài khoản và lịch sử đơn hàng.</p>' +
      '<a class="btn" href="login.html?next=' + next + '">Đăng nhập</a> ' +
      '<a class="btn btn--outline" href="login.html#register">Đăng ký</a></div>';
  }

  function profilePanel(u) {
    return '<form id="profile-form" class="profile-form" novalidate>' +
      '<div class="field"><label for="pf-name">Họ và tên</label><input id="pf-name" value="' + L.esc(u.name) + '"></div>' +
      '<div class="field"><label for="pf-email">Email</label><input id="pf-email" value="' + L.esc(u.email) + '" readonly></div>' +
      '<div class="field"><label for="pf-phone">Số điện thoại</label><input id="pf-phone" value="' + L.esc(u.phone) + '"></div>' +
      '<div class="field"><label for="pf-address">Địa chỉ nhận hàng</label><input id="pf-address" value="' + L.esc(u.address) + '"></div>' +
      '<p class="form-msg" id="pf-msg" role="alert"></p>' +
      '<button class="btn" type="submit">Lưu thay đổi</button></form>';
  }

  function ordersPanel(u) {
    var list = L.orders.all().filter(function (o) { return o.userEmail === u.email; });
    if (!list.length) {
      return '<div class="empty-state"><h3>Bạn chưa có đơn hàng nào</h3>' +
        '<p>Các đơn hàng bạn đặt khi đã đăng nhập sẽ hiện ở đây.</p>' +
        '<a class="btn" href="products.html">Khám phá sản phẩm</a></div>';
    }
    return list.map(function (o) {
      var done = L.orders.isDelivered(o) ? ' oc-status--done' : '';
      return '<details class="order-card">' +
        '<summary>' +
          '<span class="oc-code">' + o.code + '</span>' +
          '<span class="oc-date">' + L.orders.formatDate(o.createdAt) + '</span>' +
          '<span class="oc-status' + done + '">' + L.orders.statusLabel(o) + '</span>' +
          '<span class="oc-total">' + L.formatPrice(o.total) + '</span>' +
        '</summary>' +
        '<div class="oc-body">' + L.orders.detailHtml(o) +
          '<h4 class="oc-sub">Hành trình đơn hàng</h4>' + L.orders.timelineHtml(o) + '</div>' +
      '</details>';
    }).join('');
  }

  function trackPanel() {
    return '<p class="track-intro">Nhập mã đơn hàng và số điện thoại đặt hàng để xem hành trình vận chuyển.</p>' +
      '<form id="track-form" class="track-form" novalidate>' +
        '<div class="field"><label for="track-code">Mã đơn hàng</label><input id="track-code" placeholder="Ví dụ: LN2410301234" autocomplete="off"></div>' +
        '<div class="field"><label for="track-phone">Số điện thoại</label><input id="track-phone" inputmode="tel" placeholder="Số điện thoại đặt hàng"></div>' +
        '<button class="btn" type="submit">Tra cứu</button>' +
      '</form>' +
      '<p class="form-msg" id="track-msg" role="alert"></p>' +
      '<div class="track-result" id="track-result"></div>' +
      '<p class="pay-note">Đơn hàng mô phỏng chỉ tra cứu được trên trình duyệt đã đặt hàng.</p>';
  }

  function render() {
    var root = $('account-root');
    var user = L.auth.currentUser();
    var tab = currentTab();

    var head = user
      ? '<div class="account-head"><p>Xin chào, <strong id="acc-name">' + L.esc(user.name) + '</strong></p>' +
        '<button type="button" class="link-btn" data-act="logout">Đăng xuất</button></div>'
      : '';

    var tabs = '<nav class="account-tabs">' + TABS.map(function (t) {
      return '<a class="chip' + (t.key === tab ? ' active' : '') + '" href="#' + t.key + '">' + t.label + '</a>';
    }).join('') + '</nav>';

    var body;
    if (tab === 'track') body = trackPanel();
    else if (!user) body = loginPrompt(tab);
    else body = tab === 'orders' ? ordersPanel(user) : profilePanel(user);

    root.innerHTML = head + tabs + '<div class="acc-panel">' + body + '</div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    L = window.LUNORA;
    var root = $('account-root');
    if (!root) return;

    render();
    window.addEventListener('hashchange', render);

    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-act="logout"]')) {
        L.auth.logout();
        location.href = 'index.html';
      }
    });

    root.addEventListener('submit', function (e) {
      e.preventDefault();

      /* Lưu thông tin cá nhân */
      if (e.target.id === 'profile-form') {
        var msg = $('pf-msg');
        var name = $('pf-name').value.trim();
        var phone = $('pf-phone').value.trim();
        if (name.length < 2) { msg.textContent = 'Vui lòng nhập họ và tên.'; return; }
        if (phone && !L.isPhone(phone)) { msg.textContent = 'Số điện thoại gồm 10 số, bắt đầu bằng 0.'; return; }
        L.auth.updateUser({ name: name, phone: phone ? L.normPhone(phone) : '', address: $('pf-address').value.trim() });
        msg.textContent = '';
        $('acc-name').textContent = name;
        L.showToast('Đã lưu thông tin tài khoản');
      }

      /* Tra cứu vận đơn */
      if (e.target.id === 'track-form') {
        var tmsg = $('track-msg');
        var result = $('track-result');
        var code = $('track-code').value.trim();
        var tphone = $('track-phone').value.trim();
        result.innerHTML = '';
        if (!code || !tphone) { tmsg.textContent = 'Vui lòng nhập mã đơn hàng và số điện thoại đặt hàng.'; return; }

        var order = L.orders.find(code, tphone);
        if (!order) { tmsg.textContent = 'Không tìm thấy đơn hàng. Hãy kiểm tra lại mã đơn và số điện thoại.'; return; }

        tmsg.textContent = '';
        result.innerHTML =
          '<div class="track-head"><div><span class="oc-code">' + order.code + '</span>' +
          '<span class="oc-date"> · Đặt lúc ' + L.orders.formatDate(order.createdAt) + '</span></div>' +
          '<span class="oc-status' + (L.orders.isDelivered(order) ? ' oc-status--done' : '') + '">' + L.orders.statusLabel(order) + '</span></div>' +
          L.orders.timelineHtml(order) +
          '<h4 class="oc-sub">Chi tiết đơn hàng</h4>' + L.orders.detailHtml(order);
      }
    });
  });
})();