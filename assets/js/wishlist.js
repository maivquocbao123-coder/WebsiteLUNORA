(function () {
  'use strict';

  function render() {
    var L = window.LUNORA;
    var grid = document.getElementById('wish-grid');
    var empty = document.getElementById('wish-empty');
    var count = document.getElementById('wish-count');
    var clearBtn = document.getElementById('wish-clear');
    if (!grid) return;

    var all = window.PRODUCTS || [];
    var list = L.getWishlist().map(function (id) {
      return all.filter(function (p) { return p.id === id; })[0];
    }).filter(Boolean);

    grid.innerHTML = list.map(function (p) { return L.productCard(p); }).join('');
    L.refreshWishButtons();

    count.textContent = list.length ? 'Bạn có ' + list.length + ' sản phẩm yêu thích' : '';
    empty.hidden = list.length !== 0;
    clearBtn.hidden = list.length === 0;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var clearBtn = document.getElementById('wish-clear');
    if (!clearBtn) return;

    clearBtn.addEventListener('click', function () {
      if (!window.confirm('Xóa toàn bộ danh sách yêu thích?')) return;
      try { localStorage.removeItem('lunora_wishlist'); } catch (e) {}
      window.LUNORA.updateBadges();
      render();
    });

    // Bỏ tim một món thì món đó biến mất khỏi trang này
    // (xử lý bỏ tim nằm trong core.js, chạy trước dòng này)
    document.addEventListener('click', function (e) {
      if (e.target.closest('.wish-btn')) render();
    });

    render();
  });
})();