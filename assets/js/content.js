(function () {
  'use strict';

  var L;
  function $(id) { return document.getElementById(id); }

  /* =====================================================
     TRANG BỘ SƯU TẬP MOONLIGHT
     ===================================================== */
  function initCollections() {
    var grid = $('moon-grid');
    if (!grid) return;

    var moon = (window.PRODUCTS || []).filter(function (p) { return p.moonlight; });
    var cats = (L.CATEGORIES || []).filter(function (c) {
      return moon.some(function (p) { return p.category === c.slug; });
    });
    var chipsEl = $('moon-chips');
    var countEl = $('moon-count');
    var totalEl = $('moon-total');
    var current = 'all';

    if (totalEl) totalEl.textContent = moon.length;

    function render() {
      var list = moon.filter(function (p) {
        return current === 'all' || p.category === current;
      });

      grid.innerHTML = list.map(function (p) { return L.productCard(p); }).join('');
      L.refreshWishButtons();
      countEl.textContent = 'Hiển thị ' + list.length + ' sản phẩm';

      var items = [{ slug: 'all', label: 'Tất cả' }].concat(cats);
      chipsEl.innerHTML = items.map(function (c) {
        var on = c.slug === current ? ' active' : '';
        return '<button type="button" class="chip' + on + '" data-cat="' + c.slug + '">' + c.label + '</button>';
      }).join('');
    }

    chipsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      current = btn.dataset.cat;
      render();
    });

    render();
  }

  /* =====================================================
     TRANG LIÊN HỆ
     ===================================================== */
  function initContact() {
    var info = $('contact-info');
    if (!info) return;

    /* ----- Thông tin cửa hàng: lấy từ khối SITE trong components.js ----- */
    var S = L.SITE || {};
    var tel = String(S.phone || '').replace(/\s/g, '');

    info.innerHTML =
      '<div class="contact-card"><div><h4>Địa chỉ</h4><p>' + L.esc(S.address) + '</p></div></div>' +
      '<div class="contact-card"><div><h4>Hotline</h4><p><a href="tel:' + L.esc(tel) + '">' + L.esc(S.phone) + '</a></p></div></div>' +
      '<div class="contact-card"><div><h4>Email</h4><p><a href="mailto:' + L.esc(S.email) + '">' + L.esc(S.email) + '</a></p></div></div>' +
      '<div class="contact-card"><div><h4>Giờ mở cửa</h4><p>' + L.esc(S.hours) + '</p></div></div>';

    /* ----- Điền sẵn nếu đã đăng nhập ----- */
    var user = L.auth && L.auth.currentUser ? L.auth.currentUser() : null;
    if (user) {
      $('ct-name').value = user.name || '';
      $('ct-phone').value = user.phone || '';
      $('ct-email').value = user.email || '';
    }

    var form = $('contact-form');
    var done = $('contact-done');
    var msg = $('contact-msg');

    function fail(id, text) {
      var el = $(id);
      if (el) { el.classList.add('invalid'); el.focus(); }
      msg.textContent = text;
    }

    form.addEventListener('input', function (e) {
      e.target.classList.remove('invalid');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.querySelectorAll('.invalid').forEach(function (el) { el.classList.remove('invalid'); });
      msg.textContent = '';

      var name = $('ct-name').value.trim();
      var phone = $('ct-phone').value.trim();
      var email = $('ct-email').value.trim();
      var topic = $('ct-topic').value;
      var text = $('ct-message').value.trim();

      if (name.length < 2) return fail('ct-name', 'Vui lòng nhập họ và tên.');
      if (phone && !L.isPhone(phone)) return fail('ct-phone', 'Số điện thoại gồm 10 số, bắt đầu bằng 0.');
      if (!L.isEmail(email)) return fail('ct-email', 'Vui lòng nhập email hợp lệ.');
      if (text.length < 10) return fail('ct-message', 'Nội dung cần ít nhất 10 ký tự.');

      /* Mô phỏng: lưu tin nhắn trong trình duyệt (không gửi đi đâu) */
      var list = [];
      try { list = JSON.parse(localStorage.getItem('lunora_contacts')) || []; } catch (err) { list = []; }
      list.unshift({
        name: name,
        phone: phone ? L.normPhone(phone) : '',
        email: email,
        topic: topic,
        message: text,
        createdAt: Date.now()
      });
      try { localStorage.setItem('lunora_contacts', JSON.stringify(list.slice(0, 50))); } catch (err) {}

      form.hidden = true;
      done.hidden = false;
      $('contact-done-name').textContent = name;
      L.showToast('Đã gửi tin nhắn đến LUNORA');
    });

    $('contact-again').addEventListener('click', function () {
      form.reset();
      if (user) {
        $('ct-name').value = user.name || '';
        $('ct-phone').value = user.phone || '';
        $('ct-email').value = user.email || '';
      }
      done.hidden = true;
      form.hidden = false;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    L = window.LUNORA;
    initCollections();
    initContact();
  });
})();