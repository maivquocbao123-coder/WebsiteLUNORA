(function () {
  'use strict';

  var PAGE_SIZE = 12;

  /* ===== Dùng chung ===== */
  function fillGrid(id, list) {
    var el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = list.map(function (p) { return window.LUNORA.productCard(p); }).join('');
    window.LUNORA.refreshWishButtons();
  }

  // Bỏ dấu tiếng Việt để tìm kiếm "nhan" ra "Nhẫn"
  function normalize(s) {
    return String(s)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  /* ===== TRANG CHỦ ===== */
  function initHome() {
    var all = window.PRODUCTS || [];
    fillGrid('bestseller-grid', all.filter(function (p) { return p.bestseller; }).slice(0, 8));
    fillGrid('moonlight-grid', all.filter(function (p) { return p.moonlight; }).slice(0, 4));
  }

  /* ===== TRANG SẢN PHẨM ===== */
  function initProducts() {
    var grid = document.getElementById('product-grid');
    if (!grid) return;

    var all = window.PRODUCTS || [];
    var cats = window.LUNORA.CATEGORIES || [];

    var elChips = document.getElementById('category-chips');
    var elSearch = document.getElementById('filter-search');
    var elPrice = document.getElementById('filter-price');
    var elSort = document.getElementById('filter-sort');
    var elMoon = document.getElementById('filter-moon');
    var elCount = document.getElementById('result-count');
    var elMore = document.getElementById('load-more');
    var elEmpty = document.getElementById('empty-state');
    var elReset = document.getElementById('reset-filters');
    var elTitle = document.getElementById('page-title');
    var elCrumb = document.getElementById('crumb-current');

    // Đọc bộ lọc từ đường dẫn: products.html?category=ring&q=nhan
    var params = new URLSearchParams(location.search);
    var urlCat = params.get('category');
    var validCat = cats.some(function (c) { return c.slug === urlCat; });

    var state = {
      category: validCat ? urlCat : 'all',
      q: params.get('q') || '',
      price: 'all',
      sort: 'default',
      moon: false,
      shown: PAGE_SIZE
    };

    function getFiltered() {
      var q = normalize(state.q.trim());
      var range = state.price.split('-');
      var min = Number(range[0]) || 0;
      var max = Number(range[1]) || Infinity;

      var list = all.filter(function (p) {
        if (state.category !== 'all' && p.category !== state.category) return false;
        if (p.price < min || p.price > max) return false;
        if (state.moon && !p.moonlight) return false;
        if (q && normalize(p.name + ' ' + p.desc).indexOf(q) === -1) return false;
        return true;
      });

      if (state.sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
      else if (state.sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
      else if (state.sort === 'new') list.sort(function (a, b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0); });
      else if (state.sort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name, 'vi'); });

      return list;
    }

    function renderChips() {
      var items = [{ slug: 'all', label: 'Tất cả' }].concat(cats);
      elChips.innerHTML = items.map(function (c) {
        var on = c.slug === state.category ? ' active' : '';
        return '<button type="button" class="chip' + on + '" data-cat="' + c.slug + '">' + c.label + '</button>';
      }).join('');
    }

    function syncUrl() {
      var p = new URLSearchParams();
      if (state.category !== 'all') p.set('category', state.category);
      if (state.q.trim()) p.set('q', state.q.trim());
      var qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    }

    function render() {
      var list = getFiltered();
      var visible = list.slice(0, state.shown);

      grid.innerHTML = visible.map(function (p) { return window.LUNORA.productCard(p); }).join('');
      window.LUNORA.refreshWishButtons();

      elCount.textContent = list.length
        ? 'Hiển thị ' + visible.length + ' / ' + list.length + ' sản phẩm'
        : '';
      elEmpty.hidden = list.length !== 0;
      elMore.hidden = visible.length >= list.length;

      var label = 'Tất cả sản phẩm';
      cats.forEach(function (c) { if (c.slug === state.category) label = c.label; });
      elTitle.textContent = label;
      elCrumb.textContent = label;
      document.title = label + ' | LUNORA';

      renderChips();
      syncUrl();
    }

    function resetPaging() { state.shown = PAGE_SIZE; }

    // Sự kiện
    elChips.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      state.category = btn.dataset.cat;
      resetPaging();
      render();
    });
    elSearch.addEventListener('input', function () {
      state.q = elSearch.value;
      resetPaging();
      render();
    });
    elPrice.addEventListener('change', function () {
      state.price = elPrice.value;
      resetPaging();
      render();
    });
    elSort.addEventListener('change', function () {
      state.sort = elSort.value;
      resetPaging();
      render();
    });
    elMoon.addEventListener('change', function () {
      state.moon = elMoon.checked;
      resetPaging();
      render();
    });
    elMore.addEventListener('click', function () {
      state.shown += PAGE_SIZE;
      render();
    });
    elReset.addEventListener('click', function () {
      state.category = 'all';
      state.q = '';
      state.price = 'all';
      state.sort = 'default';
      state.moon = false;
      elSearch.value = '';
      elPrice.value = 'all';
      elSort.value = 'default';
      elMoon.checked = false;
      resetPaging();
      render();
    });

    elSearch.value = state.q;
    render();
  }

  /* ===== Khởi chạy theo từng trang ===== */
  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.dataset.page;
    if (page === 'home') initHome();
    if (page === 'products') initProducts();
  });
})();