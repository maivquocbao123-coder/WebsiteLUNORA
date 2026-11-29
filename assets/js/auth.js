(function () {
  'use strict';

  var L = window.LUNORA = window.LUNORA || {};
  var USERS_KEY = 'lunora_users';
  var SESSION_KEY = 'lunora_session';

  /* ===== Tiện ích dùng chung ===== */
  function read(key, fallback) {
    try {
      var d = JSON.parse(localStorage.getItem(key));
      return d === null || d === undefined ? fallback : d;
    } catch (e) {
      return fallback;
    }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s).trim()); }
  function normPhone(s) {
    s = String(s || '').replace(/[\s.\-]/g, '');
    if (s.indexOf('+84') === 0) s = '0' + s.slice(3);
    return s;
  }
  function isPhone(s) { return /^0\d{9}$/.test(normPhone(s)); }

  /* Mã hóa mật khẩu một chiều (SHA-256). Chỉ để mô phỏng, thực tế việc này làm ở máy chủ. */
  function hash(text) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
        return Array.from(new Uint8Array(buf)).map(function (b) {
          return b.toString(16).padStart(2, '0');
        }).join('');
      });
    }
    return Promise.resolve(btoa(unescape(encodeURIComponent(text))));
  }

  /* ===== Tài khoản ===== */
  function currentUser() {
    var email = read(SESSION_KEY, '');
    if (!email) return null;
    var u = read(USERS_KEY, []).filter(function (x) { return x.email === email; })[0];
    if (!u) return null;
    return { name: u.name, email: u.email, phone: u.phone || '', address: u.address || '' };
  }

  function register(info) {
    var email = info.email.trim().toLowerCase();
    var users = read(USERS_KEY, []);
    if (users.some(function (u) { return u.email === email; })) {
      return Promise.resolve({ ok: false, error: 'Email này đã được đăng ký.' });
    }
    return hash(email + ':' + info.password).then(function (h) {
      users.push({
        name: info.name.trim(),
        email: email,
        phone: info.phone.trim(),
        address: '',
        pass: h,
        createdAt: Date.now()
      });
      write(USERS_KEY, users);
      write(SESSION_KEY, email);
      return { ok: true };
    });
  }

  function login(email, password) {
    email = email.trim().toLowerCase();
    var user = read(USERS_KEY, []).filter(function (u) { return u.email === email; })[0];
    var fail = { ok: false, error: 'Email hoặc mật khẩu không đúng.' };
    if (!user) return Promise.resolve(fail);
    return hash(email + ':' + password).then(function (h) {
      if (h !== user.pass) return fail;
      write(SESSION_KEY, email);
      return { ok: true };
    });
  }

  function logout() {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  function updateUser(fields) {
    var email = read(SESSION_KEY, '');
    var users = read(USERS_KEY, []);
    users.forEach(function (u) {
      if (u.email === email) {
        if (fields.name !== undefined) u.name = fields.name;
        if (fields.phone !== undefined) u.phone = fields.phone;
        if (fields.address !== undefined) u.address = fields.address;
      }
    });
    write(USERS_KEY, users);
  }

  L.esc = esc;
  L.isEmail = isEmail;
  L.isPhone = isPhone;
  L.normPhone = normPhone;
  L.auth = {
    currentUser: currentUser,
    register: register,
    login: login,
    logout: logout,
    updateUser: updateUser
  };

  /* =====================================================
     TRANG ĐĂNG NHẬP / ĐĂNG KÝ
     ===================================================== */
  function safeNext() {
    var n = new URLSearchParams(location.search).get('next') || '';
    return /^[a-z0-9-]+\.html(#[a-z]+)?$/.test(n) ? n : 'account.html';
  }

  function setMsg(el, text) { el.textContent = text; }

  function initAuthPage() {
    var root = document.getElementById('auth-root');
    if (!root) return;

    if (currentUser()) {
      location.replace(safeNext());
      return;
    }

    var loginForm = document.getElementById('login-form');
    var regForm = document.getElementById('register-form');
    var tabs = root.querySelectorAll('.auth-tab');

    function showTab(name) {
      tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.tab === name); });
      loginForm.hidden = name !== 'login';
      regForm.hidden = name !== 'register';
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () { showTab(t.dataset.tab); });
    });
    showTab(location.hash === '#register' ? 'register' : 'login');

    /* Đăng nhập */
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('login-msg');
      var email = document.getElementById('login-email').value;
      var pass = document.getElementById('login-pass').value;

      if (!isEmail(email)) return setMsg(msg, 'Vui lòng nhập email hợp lệ.');
      if (!pass) return setMsg(msg, 'Vui lòng nhập mật khẩu.');
      setMsg(msg, '');

      login(email, pass).then(function (r) {
        if (!r.ok) setMsg(msg, r.error);
        else location.href = safeNext();
      });
    });

    /* Đăng ký */
    regForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('reg-msg');
      var name = document.getElementById('reg-name').value.trim();
      var phone = document.getElementById('reg-phone').value;
      var email = document.getElementById('reg-email').value;
      var pass = document.getElementById('reg-pass').value;
      var pass2 = document.getElementById('reg-pass2').value;

      if (name.length < 2) return setMsg(msg, 'Vui lòng nhập họ và tên.');
      if (!isPhone(phone)) return setMsg(msg, 'Số điện thoại gồm 10 số, bắt đầu bằng 0.');
      if (!isEmail(email)) return setMsg(msg, 'Vui lòng nhập email hợp lệ.');
      if (pass.length < 6) return setMsg(msg, 'Mật khẩu cần ít nhất 6 ký tự.');
      if (pass !== pass2) return setMsg(msg, 'Mật khẩu nhập lại không khớp.');
      setMsg(msg, '');

      register({ name: name, phone: normPhone(phone), email: email, password: pass }).then(function (r) {
        if (!r.ok) setMsg(msg, r.error);
        else location.href = safeNext();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initAuthPage);
})();