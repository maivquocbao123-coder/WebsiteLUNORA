(function () {
  'use strict';

  if (window.__lunoraExtras) return;
  window.__lunoraExtras = true;

  var L = window.LUNORA = window.LUNORA || {};

  /* =====================================================
     TIỆN ÍCH
     ===================================================== */
  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Bỏ dấu tiếng Việt để tìm "nhan" ra "Nhẫn"
  function norm(s) {
    return String(s)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function money(n) { return Number(n).toLocaleString('vi-VN') + 'đ'; }
  function products() { return window.PRODUCTS || []; }

  function catLabel(slug) {
    var cats = L.CATEGORIES || [];
    for (var i = 0; i < cats.length; i++) {
      if (cats[i].slug === slug) return cats[i].label;
    }
    return '';
  }

  var toastTimer;
  function toast(msg) {
    var el = $('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  // Trang nào chưa nạp dữ liệu sản phẩm thì nạp thêm
  function withProducts(cb) {
    if (window.PRODUCTS) return cb();
    var s = document.createElement('script');
    s.src = 'assets/js/products-data.js';
    s.onload = cb;
    s.onerror = cb;
    document.body.appendChild(s);
  }

  /* =====================================================
     1. TÌM KIẾM NHANH (Ctrl + K)
     ===================================================== */
  var searchApi = { open: function () {}, close: function () {}, isOpen: function () { return false; } };

  function initSearch() {
    var TAGS = ['Nhẫn', 'Dây chuyền', 'Vòng tay', 'Bông tai', 'Lắc chân', 'Moonstone'];
    var SEARCH_ICON = '<svg class="search-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

    var overlay = document.createElement('div');
    overlay.className = 'search-overlay';
    overlay.id = 'search-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Tìm kiếm sản phẩm');
    overlay.innerHTML =
      '<div class="search-box">' +
        '<div class="search-field">' + SEARCH_ICON +
          '<input type="search" id="search-input" placeholder="Tìm nhẫn, dây chuyền, moonstone..." autocomplete="off" aria-label="Tìm kiếm">' +
          '<button type="button" class="search-close" id="search-close" aria-label="Đóng tìm kiếm">Esc</button>' +
        '</div>' +
        '<div class="search-body" id="search-body"></div>' +
      '</div>';
    document.body.appendChild(overlay);

    var input = $('search-input');
    var body = $('search-body');
    var results = [];
    var active = -1;
    var lastFocus = null;

    function find(q) {
      var n = norm(q.trim());
      if (!n) return [];
      var out = [];
      products().forEach(function (p) {
        var name = norm(p.name);
        var hay = name + ' ' + norm(p.desc);
        if (hay.indexOf(n) === -1) return;
        var score = 0;
        if (name.indexOf(n) === 0) score += 3;
        else if (name.indexOf(n) !== -1) score += 2;
        if (p.bestseller) score += 1;
        out.push({ p: p, score: score });
      });
      out.sort(function (a, b) { return b.score - a.score; });
      return out.map(function (x) { return x.p; });
    }

    function itemHtml(p, i) {
      return '<a class="search-item" href="product-detail.html?id=' + p.id + '" data-i="' + i + '">' +
        '<span class="search-thumb" style="background-image:url(\'' + p.image + '\')"></span>' +
        '<span class="search-info"><strong>' + esc(p.name) + '</strong><small>' + esc(catLabel(p.category)) + '</small></span>' +
        '<span class="search-price">' + money(p.price) + '</span></a>';
    }

    function paintActive() {
      var items = body.querySelectorAll('.search-item');
      items.forEach(function (el, i) { el.classList.toggle('active', i === active); });
      if (items[active]) items[active].scrollIntoView({ block: 'nearest' });
    }

    function render() {
      var q = input.value.trim();
      if (!q) {
        results = [];
        active = -1;
        body.innerHTML = '<p class="search-hint">Gợi ý tìm kiếm</p><div class="search-tags">' +
          TAGS.map(function (t) { return '<button type="button" class="chip" data-tag="' + t + '">' + t + '</button>'; }).join('') +
          '</div>';
        return;
      }
      var found = find(q);
      results = found.slice(0, 6);
      active = results.length ? 0 : -1;
      if (!found.length) {
        body.innerHTML = '<p class="search-empty">Không tìm thấy sản phẩm cho “<strong>' + esc(q) + '</strong>”.<br>Hãy thử từ khóa khác như “nhẫn”, “dây chuyền”, “moonstone”.</p>';
        return;
      }
      body.innerHTML = results.map(itemHtml).join('') +
        '<a class="search-all" href="products.html?q=' + encodeURIComponent(q) + '">Xem tất cả ' + found.length + ' kết quả</a>';
      paintActive();
    }

    function open() {
      lastFocus = document.activeElement;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      render();
      setTimeout(function () { input.focus(); input.select(); }, 40);
    }

    function close() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function isOpen() { return overlay.classList.contains('open'); }

    input.addEventListener('input', render);

    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && results.length) {
        e.preventDefault();
        active = (active + 1) % results.length;
        paintActive();
      } else if (e.key === 'ArrowUp' && results.length) {
        e.preventDefault();
        active = (active - 1 + results.length) % results.length;
        paintActive();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        var q = input.value.trim();
        if (active >= 0 && results[active]) location.href = 'product-detail.html?id=' + results[active].id;
        else if (q) location.href = 'products.html?q=' + encodeURIComponent(q);
      }
    });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.closest('#search-close')) return close();
      var tag = e.target.closest('[data-tag]');
      if (tag) {
        input.value = tag.dataset.tag;
        render();
        input.focus();
      }
    });

    body.addEventListener('mouseover', function (e) {
      var item = e.target.closest('.search-item');
      if (!item) return;
      active = Number(item.dataset.i);
      paintActive();
    });

    document.addEventListener('click', function (e) {
      if (e.target.closest('#search-open')) {
        e.preventDefault();
        open();
      }
    });

    searchApi = { open: open, close: close, isOpen: isOpen };
  }

  /* =====================================================
     2. ĐỒNG HỒ ĐẾM NGƯỢC (ưu đãi tuần)
     ===================================================== */
  function initCountdown() {
    var box = document.querySelector('[data-countdown]');
    if (!box) return;

    // Ưu đãi kết thúc lúc 23:59:59 Chủ nhật tuần này, nên đồng hồ luôn đếm và tự lặp lại mỗi tuần.
    // Muốn chốt một ngày cố định, thay cả hàm bằng:  return new Date('2026-12-31T23:59:59');
    function endTime() {
      var now = new Date();
      var add = (7 - now.getDay()) % 7;
      return new Date(now.getFullYear(), now.getMonth(), now.getDate() + add, 23, 59, 59, 999);
    }

    var end = endTime();
    var el = {
      d: box.querySelector('[data-cd="d"]'),
      h: box.querySelector('[data-cd="h"]'),
      m: box.querySelector('[data-cd="m"]'),
      s: box.querySelector('[data-cd="s"]')
    };
    var endLabel = box.querySelector('[data-cd-end]');

    function pad(n) { return String(n).padStart(2, '0'); }

    function paintEnd() {
      if (endLabel) endLabel.textContent = pad(end.getDate()) + '/' + pad(end.getMonth() + 1);
    }

    function tick() {
      var diff = end - new Date();
      if (diff <= 0) {
        end = endTime();
        diff = end - new Date();
        paintEnd();
      }
      var s = Math.floor(diff / 1000);
      if (el.d) el.d.textContent = pad(Math.floor(s / 86400));
      if (el.h) el.h.textContent = pad(Math.floor(s % 86400 / 3600));
      if (el.m) el.m.textContent = pad(Math.floor(s % 3600 / 60));
      if (el.s) el.s.textContent = pad(s % 60);
    }

    paintEnd();
    tick();
    setInterval(tick, 1000);
  }

  // Nút sao chép mã giảm giá (data-copy="MOON50")
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      if (ok) resolve(); else reject();
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy]');
    if (!btn) return;
    var code = btn.dataset.copy;
    copyText(code).then(
      function () { toast('Đã sao chép mã ' + code); },
      function () { toast('Hãy nhập mã thủ công: ' + code); }
    );
  });

  /* =====================================================
     3. CHATBOT TƯ VẤN (trả lời theo từ khóa)
     ===================================================== */
  function initChat() {
    var QUICK = ['Chọn size nhẫn', 'Phí giao hàng', 'Mã giảm giá', 'Bảo quản bạc', 'Gợi ý quà tặng', 'Tra cứu đơn hàng'];
    var STORE = 'lunora_chat';

    function m(rx) { return function (n) { return rx.test(n); }; }

    /* ----- Thẻ sản phẩm nhỏ trong khung chat ----- */
    function cards(list) {
      return list.map(function (p) {
        return '<a class="chat-prod" href="product-detail.html?id=' + p.id + '">' +
          '<span class="chat-prod-thumb" style="background-image:url(\'' + p.image + '\')"></span>' +
          '<span><strong>' + esc(p.name) + '</strong><br>' + money(p.price) + '</span></a>';
      }).join('');
    }

    function pick(filterFn, count) {
      return products().filter(filterFn).sort(function (a, b) {
        return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0) || a.id - b.id;
      }).slice(0, count || 3);
    }

    function detectCategory(n) {
      if (/\bnhan\b(?! (hang|duoc|tin|ve|lai))/.test(n)) return 'ring';
      if (/day chuyen|vong co/.test(n)) return 'necklace';
      if (/vong tay|lac tay/.test(n)) return 'bracelet';
      if (/bong tai|khuyen tai|hoa tai/.test(n)) return 'earrings';
      if (/lac chan/.test(n)) return 'anklet';
      if (/\bset\b|bo qua|qua tang/.test(n)) return 'gift-set';
      return '';
    }

    // Đọc số tiền: "400k", "1 triệu", "1.500.000", "500"
    function parseAmount(n) {
      while (/(\d)[.,](\d{3})/.test(n)) n = n.replace(/(\d)[.,](\d{3})/g, '$1$2');
      var r = /(\d+(?:[.,]\d+)?)\s*(k|nghin|ngan|trieu|tr)?/.exec(n);
      if (!r) return 0;
      var v = parseFloat(r[1].replace(',', '.'));
      var u = r[2];
      if (u === 'k' || u === 'nghin' || u === 'ngan') v *= 1000;
      else if (u === 'trieu' || u === 'tr') v *= 1000000;
      else if (v < 1000) v *= 1000;
      return Math.round(v);
    }

    /* ----- Kịch bản trả lời: kiểm tra từ trên xuống, khớp luật nào trả lời luật đó ----- */
    var RULES = [
      { t: m(/cam on|thanks|thank you/),
        a: function () { return 'Rất vui được hỗ trợ bạn! Cần thêm gì, bạn cứ nhắn cho LUNORA nhé.'; } },

      { t: m(/ma giam|giam gia|coupon|voucher|khuyen mai|uu dai|lunora10|moon50|freeship/),
        a: function () {
          return 'Các mã đang áp dụng (nhập ở trang <a href="cart.html">Giỏ hàng</a>):<br>' +
            '• <b>LUNORA10</b>: giảm 10% tổng đơn<br>' +
            '• <b>MOON50</b>: giảm 50.000đ cho đơn từ 300.000đ<br>' +
            '• <b>FREESHIP</b>: miễn phí vận chuyển';
        } },

      { t: m(/tra cuu|van don|ma don|theo doi don|don hang (cua|da)|hanh trinh/),
        a: function () {
          return 'Bạn vào <a href="account.html#track">Tra cứu vận đơn</a>, nhập mã đơn hàng và số điện thoại đặt hàng để xem hành trình. ' +
            'Nếu đã đăng nhập, các đơn của bạn nằm ở mục <a href="account.html#orders">Đơn hàng</a>.';
        } },

      { t: m(/giao hang|van chuyen|\bship\b|phi giao|bao lau|thoi gian giao|nhan hang/),
        a: function () {
          return 'LUNORA giao hàng toàn quốc trong 2 đến 4 ngày làm việc. Đơn từ <b>500.000đ</b> được miễn phí vận chuyển, ' +
            'đơn dưới mức này tính phí <b>30.000đ</b>. Chi tiết tại <a href="about.html#shipping">Giao hàng và đổi trả</a>.';
        } },

      { t: m(/doi tra|hoan tien|doi size|tra hang|doi hang/),
        a: function () {
          return 'Bạn được đổi trả trong <b>7 ngày</b> nếu sản phẩm lỗi hoặc không vừa size (chưa qua sử dụng, còn nguyên hộp). ' +
            'Đổi size miễn phí một lần. Xem <a href="about.html#shipping">chính sách đổi trả</a>.';
        } },

      { t: m(/bao hanh|danh bong|sua chua|hu hong/),
        a: function () {
          return 'LUNORA đánh bóng, làm sạch <b>miễn phí trọn đời</b> và bảo hành lỗi kỹ thuật trong <b>6 tháng</b>. ' +
            'Xem <a href="about.html#warranty">chính sách bảo hành</a> hoặc <a href="contact.html">liên hệ</a> để được hỗ trợ.';
        } },

      { t: m(/thanh toan|\bcod\b|vietqr|momo|visa|mastercard|the tin dung|chuyen khoan|tra tien/),
        a: function () {
          return 'LUNORA hỗ trợ 4 cách thanh toán: <b>COD</b> (khi nhận hàng), <b>chuyển khoản VietQR</b>, <b>ví MoMo</b> ' +
            'và <b>thẻ Visa/Mastercard</b>. Bạn chọn ở bước <a href="checkout.html">Thanh toán</a>.';
        } },

      { t: m(/size|kich co|do tay|chu vi|vua tay|co tay/),
        a: function () {
          return 'Mình gửi bạn cách chọn size nhé:<br>' +
            '• <b>Nhẫn</b>: đo chu vi ngón tay (mm) rồi đối chiếu bảng size 6 đến 10.<br>' +
            '• <b>Vòng tay</b>: lấy chu vi cổ tay cộng khoảng 2 cm.<br>' +
            '• <b>Dây chuyền</b>: 40 cm ôm cổ, 45 cm nằm dưới xương quai xanh.<br>' +
            'Bảng chi tiết ở <a href="about.html#size">Hướng dẫn chọn size</a>. Nếu số đo nằm giữa hai size, bạn nên chọn size lớn hơn.';
        } },

      { t: m(/bao quan|bi den|bi xin|xin mau|oxi hoa|ve sinh|lam sach|lau bac|lam sang/),
        a: function () {
          return 'Vài lưu ý để bạc luôn sáng:<br>' +
            '• Lau nhẹ bằng khăn mềm sau khi đeo, cất trong túi kín.<br>' +
            '• Tránh nước hoa, hóa chất, nước biển; tháo khi tắm hoặc tập thể thao.<br>' +
            '• Bạc xỉn là hiện tượng tự nhiên, LUNORA đánh bóng miễn phí trọn đời.<br>' +
            'Chi tiết: <a href="about.html#care">Cách bảo quản bạc</a>.';
        } },

      { t: m(/khac ten|khac chu|cho khac|khac theo yeu cau/),
        a: function () {
          return 'LUNORA nhận khắc tên cho một số mẫu có bề mặt phẳng, ví dụ Nhẫn Chữ Ký, Dây Chuyền Mặt Tròn, Dây Chuyền Chữ Cái. ' +
            'Bạn <a href="contact.html">liên hệ</a> để được tư vấn mẫu và thời gian hoàn thiện nhé.';
        } },

      { t: m(/925|chat lieu|bac that|di ung|ngua/),
        a: function () {
          return 'Sản phẩm của LUNORA làm từ <b>bạc 925</b> (92,5% bạc nguyên chất), có đóng dấu 925. ' +
            'Nếu da bạn nhạy cảm, hãy <a href="contact.html">nhắn cho LUNORA</a> để được tư vấn. ' +
            'Xem thêm <a href="about.html#material">Chất liệu bạc 925</a>.';
        } },

      { t: m(/lien he|hotline|so dien thoai|dia chi|cua hang|gio mo cua|email|zalo/),
        a: function () {
          var S = L.SITE || {};
          var tel = String(S.phone || '').replace(/\s/g, '');
          return '<b>Hotline:</b> <a href="tel:' + esc(tel) + '">' + esc(S.phone) + '</a><br>' +
            '<b>Email:</b> ' + esc(S.email) + '<br>' +
            '<b>Địa chỉ:</b> ' + esc(S.address) + '<br>' +
            '<b>Giờ mở cửa:</b> ' + esc(S.hours) + '<br>' +
            'Hoặc gửi tin nhắn tại <a href="contact.html">trang Liên hệ</a>.';
        } },

      { t: m(/qua tang|\bqua\b|sinh nhat|ky niem|valentine|tang ban|tang me|tang nguoi/),
        a: function () {
          return 'Mình gợi ý vài set quà đóng hộp sang trọng:' +
            cards(pick(function (p) { return p.category === 'gift-set'; }, 3)) +
            'Nhẫn đôi và dây chuyền chữ cái cũng được nhiều bạn chọn làm quà. ' +
            'Xem thêm <a href="products.html?category=gift-set">Set quà tặng</a>.';
        } },

      { t: function (n) {
          return /\b(duoi|toi da|khong qua|tren|tam|khoang|tu)\s*\d/.test(n) || /gia re|re nhat|ngan sach|gia tot/.test(n);
        },
        a: function (n) {
          var cat = detectCategory(n);
          var amt = parseAmount(n);
          var list = products().filter(function (p) { return !cat || p.category === cat; });
          var intro;
          if (amt) {
            var lo = 0, hi = Infinity;
            if (/tren|\btu\s*\d/.test(n)) { lo = amt; intro = 'Các món từ ' + money(amt) + ' trở lên:'; }
            else if (/tam|khoang/.test(n)) { lo = amt * 0.8; hi = amt * 1.2; intro = 'Các món trong khoảng ' + money(amt) + ':'; }
            else { hi = amt; intro = 'Các món có giá đến ' + money(amt) + ':'; }
            list = list.filter(function (p) { return p.price >= lo && p.price <= hi; })
              .sort(function (a, b) { return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0) || b.price - a.price; });
          } else {
            list = list.slice().sort(function (a, b) { return a.price - b.price; });
            intro = 'Những món có giá dễ chịu nhất:';
          }
          if (!list.length) {
            return 'Hiện chưa có sản phẩm ở mức giá này. Bạn xem <a href="products.html">tất cả sản phẩm</a> và lọc theo khoảng giá nhé.';
          }
          return intro + cards(list.slice(0, 3)) +
            '<a href="products.html' + (cat ? '?category=' + cat : '') + '">Xem thêm sản phẩm</a>';
        } },

      // Hỏi đúng tên một sản phẩm
      { t: function (n) { return !!productByName(n); },
        a: function (n) {
          var p = productByName(n);
          return 'Đây là món bạn đang hỏi:' + cards([p]) + esc(p.desc) +
            '<br>Bạn xem chi tiết để chọn size và thêm vào giỏ nhé.';
        } },

      { t: m(/moonlight|moonstone|bo suu tap/),
        a: function () {
          var moon = products().filter(function (p) { return p.moonlight; });
          return 'Moonlight là bộ sưu tập lấy cảm hứng từ vầng trăng, gồm ' + moon.length + ' thiết kế. Vài món nổi bật:' +
            cards(pick(function (p) { return p.moonlight; }, 3)) +
            'Xem toàn bộ tại <a href="collections.html">Bộ sưu tập Moonlight</a>.';
        } },

      { t: m(/ban chay|\bhot\b|pho bien|noi bat|duoc yeu thich/),
        a: function () {
          return 'Đây là những món được yêu thích nhất:' +
            cards(pick(function (p) { return p.bestseller; }, 3)) +
            '<a href="products.html">Xem tất cả sản phẩm</a>';
        } },

      { t: function (n) { return !!detectCategory(n); },
        a: function (n) {
          var cat = detectCategory(n);
          return 'Một vài mẫu <b>' + esc(catLabel(cat).toLowerCase()) + '</b> được yêu thích:' +
            cards(pick(function (p) { return p.category === cat; }, 3)) +
            '<a href="products.html?category=' + cat + '">Xem tất cả ' + esc(catLabel(cat).toLowerCase()) + '</a>';
        } },

      { t: m(/^(xin chao|chao|hello|hi|alo|hey)\b/),
        a: function () {
          return 'Chào bạn, mình là trợ lý của LUNORA. Bạn cần tư vấn về size, sản phẩm, quà tặng hay đơn hàng?';
        } }
    ];

    function productByName(n) {
      var best = null;
      products().forEach(function (p) {
        var name = norm(p.name);
        if (n.indexOf(name) !== -1 && (!best || name.length > norm(best.name).length)) best = p;
      });
      return best;
    }

    function answer(text) {
      var n = norm(text).trim();
      for (var i = 0; i < RULES.length; i++) {
        if (RULES[i].t(n)) return RULES[i].a(n);
      }
      var S = L.SITE || {};
      return 'Mình chưa hiểu rõ câu hỏi này. Bạn thử chọn một gợi ý bên dưới, hoặc liên hệ hotline <b>' + esc(S.phone) +
        '</b> / <a href="contact.html">trang Liên hệ</a> để nhân viên hỗ trợ nhé.';
    }

    /* ----- Giao diện ----- */
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'chat-fab';
    fab.setAttribute('aria-label', 'Mở chat tư vấn');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'chat-panel');
    fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/></svg><span>Tư vấn</span>';

    var panel = document.createElement('div');
    panel.className = 'chat-panel';
    panel.id = 'chat-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Chat tư vấn LUNORA');
    panel.innerHTML =
      '<div class="chat-head"><div><strong>LUNORA</strong><small>Trợ lý tư vấn</small></div>' +
        '<button type="button" id="chat-close" aria-label="Đóng chat">×</button></div>' +
      '<div class="chat-msgs" id="chat-msgs" aria-live="polite"></div>' +
      '<div class="chat-quick" id="chat-quick">' +
        QUICK.map(function (q) { return '<button type="button" class="chat-chip" data-q="' + q + '">' + q + '</button>'; }).join('') +
      '</div>' +
      '<form class="chat-form" id="chat-form" autocomplete="off">' +
        '<input type="text" id="chat-input" maxlength="300" placeholder="Nhập câu hỏi của bạn..." aria-label="Nhập câu hỏi">' +
        '<button type="submit">Gửi</button>' +
      '</form>';

    document.body.appendChild(panel);
    document.body.appendChild(fab);

    var msgsEl = $('chat-msgs');
    var inputEl = $('chat-input');

    /* ----- Lưu hội thoại trong phiên (đổi trang không mất) ----- */
    var state = { open: false, msgs: [] };
    try {
      var saved = JSON.parse(sessionStorage.getItem(STORE));
      if (saved && Array.isArray(saved.msgs)) state = saved;
    } catch (e) {}

    function persist() {
      state.msgs = state.msgs.slice(-40);
      try { sessionStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
    }

    function addMsg(from, html, save) {
      var div = document.createElement('div');
      div.className = 'msg msg--' + from;
      div.innerHTML = html;
      msgsEl.appendChild(div);
      msgsEl.scrollTop = msgsEl.scrollHeight;
      if (save) { state.msgs.push({ f: from, h: html }); persist(); }
    }

    function setOpen(open, focus) {
      state.open = open;
      panel.classList.toggle('open', open);
      fab.setAttribute('aria-expanded', open);
      persist();
      if (open && focus) setTimeout(function () { inputEl.focus(); }, 60);
      if (open) msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    function send(text) {
      text = text.trim();
      if (!text) return;
      addMsg('user', esc(text), true);

      var typing = document.createElement('div');
      typing.className = 'msg msg--bot typing';
      typing.innerHTML = '<span></span><span></span><span></span>';
      msgsEl.appendChild(typing);
      msgsEl.scrollTop = msgsEl.scrollHeight;

      setTimeout(function () {
        if (typing.parentNode) typing.parentNode.removeChild(typing);
        addMsg('bot', answer(text), true);
      }, 450 + Math.random() * 350);
    }

    // Khôi phục hội thoại cũ hoặc chào mở đầu
    if (state.msgs.length) {
      state.msgs.forEach(function (x) { addMsg(x.f, x.h, false); });
    } else {
      addMsg('bot', 'Chào bạn, mình là trợ lý của LUNORA. Bạn cần mình tư vấn điều gì? Bạn có thể chọn gợi ý bên dưới hoặc nhập câu hỏi.', true);
    }
    setOpen(!!state.open, false);

    fab.addEventListener('click', function () { setOpen(!state.open, true); });
    $('chat-close').addEventListener('click', function () { setOpen(false); fab.focus(); });

    $('chat-quick').addEventListener('click', function (e) {
      var chip = e.target.closest('[data-q]');
      if (chip) send(chip.dataset.q);
    });

    $('chat-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var text = inputEl.value;
      inputEl.value = '';
      send(text);
    });

    // Cho phím Esc đóng chat
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.open && !searchApi.isOpen()) setOpen(false);
    });
  }

  /* =====================================================
     4. NÚT LÊN ĐẦU TRANG
     ===================================================== */
  function initToTop() {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'to-top';
    b.setAttribute('aria-label', 'Lên đầu trang');
    b.textContent = '\u2191';
    document.body.appendChild(b);

    function onScroll() { b.classList.toggle('show', window.scrollY > 600); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    b.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===== Phím tắt chung: Ctrl/⌘ + K mở tìm kiếm, Esc đóng ===== */
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchApi.isOpen()) searchApi.close(); else searchApi.open();
    } else if (e.key === 'Escape' && searchApi.isOpen()) {
      searchApi.close();
    }
  });

  /* ===== Khởi chạy ===== */
  function start() {
    withProducts(function () {
      initSearch();
      initCountdown();
      initChat();
      initToTop();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();