(function () {
  "use strict";

  var L;
  var PAGE_SIZE = 6;

  /* ===== Tiện ích ===== */
  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Bỏ dấu tiếng Việt để tìm "size" hay "bao quan" đều ra kết quả
  function norm(s) {
    return String(s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  function fmtDate(iso) {
    var p = String(iso).split("-");
    return p[2] + "/" + p[1] + "/" + p[0];
  }

  // **đậm** và [chữ](liên-kết-nội-bộ). Liên kết chỉ nhận ký tự an toàn (không nhận http: hay javascript:)
      function fmt(s) {
    return esc(s)

      // Bold - In dam
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")

      // Underline - Gach chan
      .replace(/__([^_]+)__/g, "<u>$1</u>")

      // Italic - In nghieng
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")

      // Internal Link va External Link
      .replace(
        /\[([^\]]+)\]\((https:\/\/[a-z0-9._\/%?=&;#-]+|[a-z0-9._#?=\/-]+)\)/gi,
        function (match, text, url) {

          if (/^https:\/\//i.test(url)) {
            return '<a href="' + url +
              '" target="_blank" rel="noopener noreferrer">' +
              text + '</a>';
          }

          if (url.indexOf("//") === 0) {
            return match;
          }

          return '<a href="' + url + '">' +
            text + '</a>';
        }
      );
  }

  function allPosts() {
    return (window.BLOG_POSTS || []).slice().sort(function (a, b) {
      return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0);
    });
  }
  function cats() { return window.BLOG_CATEGORIES || []; }

  function catLabel(slug) {
    var c = cats().filter(function (x) { return x.slug === slug; })[0];
    return c ? c.label : "";
  }

  function plainText(post) {
    return post.content.map(function (b) {
      if (b[0] === "table") {
        return b[1].join(" ") + " " + b[2].map(function (r) { return r.join(" "); }).join(" ");
      }
      return Array.isArray(b[1]) ? b[1].join(" ") : b[1];
    }).join(" ");
  }

  function readMin(post) {
    return Math.max(1, Math.round(plainText(post).split(/\s+/).length / 180));
  }

  function postUrl(p) { return "blog-post.html?slug=" + encodeURIComponent(p.slug); }

  /* ===== Thành phần giao diện ===== */
    function thumb(p) {
    return '<a class="post-thumb" href="' + postUrl(p) + '">' +
      '<img src="' + esc(p.image) + '"' +
      ' alt="' + esc(p.imageAlt || p.title) + '"' +
      ' width="1200" height="800"' +
      (p.featured
        ? ' loading="eager"'
        : ' loading="lazy"') +
      ' decoding="async">' +
      '</a>';
  }

  function metaHtml(p) {
    return '<div class="post-meta"><span>' + fmtDate(p.date) + "</span><span>" + readMin(p) + " phút đọc</span></div>";
  }

  function cardHtml(p) {
    return '<article class="post-card">' + thumb(p) +
      '<div class="post-info">' +
        '<p class="product-cat">' + esc(catLabel(p.category)) + "</p>" +
        '<h3 class="post-title"><a href="' + postUrl(p) + '">' + esc(p.title) + "</a></h3>" +
        '<p class="post-excerpt">' + esc(p.excerpt) + "</p>" +
        metaHtml(p) +
      "</div></article>";
  }

  function featuredHtml(p) {
    return '<article class="post-featured">' + thumb(p) +
      '<div class="post-info">' +
        '<span class="featured-label">Bài nổi bật</span>' +
        '<p class="product-cat">' + esc(catLabel(p.category)) + "</p>" +
        '<h2 class="post-title"><a href="' + postUrl(p) + '">' + esc(p.title) + "</a></h2>" +
        '<p class="post-excerpt">' + esc(p.excerpt) + "</p>" +
        metaHtml(p) +
        '<a class="btn" href="' + postUrl(p) + '">Đọc bài viết</a>' +
      "</div></article>";
  }

  /* =====================================================
     TRANG DANH SÁCH BÀI VIẾT
     ===================================================== */
  function initList() {
    var grid = $("blog-grid");
    if (!grid) return;

    var elFeat = $("blog-featured");
    var elChips = $("blog-chips");
    var elSearch = $("blog-search");
    var elCount = $("blog-count");
    var elMore = $("blog-more");
    var elEmpty = $("blog-empty");
    var elReset = $("blog-reset");

    var params = new URLSearchParams(location.search);
    var urlCat = params.get("cat");
    var state = {
      cat: cats().some(function (c) { return c.slug === urlCat; }) ? urlCat : "all",
      q: params.get("q") || "",
      shown: PAGE_SIZE,
    };

    function match(p) {
      if (state.cat !== "all" && p.category !== state.cat) return false;
      var q = norm(state.q.trim());
      if (q && norm(p.title + " " + p.excerpt + " " + plainText(p)).indexOf(q) === -1) return false;
      return true;
    }

    function syncUrl() {
      var p = new URLSearchParams();
      if (state.cat !== "all") p.set("cat", state.cat);
      if (state.q.trim()) p.set("q", state.q.trim());
      var qs = p.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
    }

    function render() {
      var list = allPosts().filter(match);

      // Bài nổi bật chỉ hiện khi chưa lọc hoặc tìm kiếm
      var showFeat = state.cat === "all" && !state.q.trim();
      var featured = null;
      if (showFeat && list.length) {
        featured = list.filter(function (p) { return p.featured; })[0] || list[0];
      }
      var rest = featured ? list.filter(function (p) { return p !== featured; }) : list;
      var visible = rest.slice(0, state.shown);

      elFeat.innerHTML = featured ? featuredHtml(featured) : "";
      grid.innerHTML = visible.map(cardHtml).join("");

      elCount.textContent = list.length
        ? "Hiển thị " + (visible.length + (featured ? 1 : 0)) + " / " + list.length + " bài viết"
        : "";
      elEmpty.hidden = list.length !== 0;
      elMore.hidden = visible.length >= rest.length;

      var items = [{ slug: "all", label: "Tất cả" }].concat(cats());
      elChips.innerHTML = items.map(function (c) {
        var on = c.slug === state.cat ? " active" : "";
        return '<button type="button" class="chip' + on + '" data-cat="' + c.slug + '">' + esc(c.label) + "</button>";
      }).join("");

      syncUrl();
    }

    elChips.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      state.cat = btn.dataset.cat;
      state.shown = PAGE_SIZE;
      render();
    });
    elSearch.addEventListener("input", function () {
      state.q = elSearch.value;
      state.shown = PAGE_SIZE;
      render();
    });
    elMore.addEventListener("click", function () {
      state.shown += PAGE_SIZE;
      render();
    });
    elReset.addEventListener("click", function () {
      state.cat = "all";
      state.q = "";
      state.shown = PAGE_SIZE;
      elSearch.value = "";
      render();
    });

    elSearch.value = state.q;
    render();
  }

  /* =====================================================
     TRANG CHI TIẾT BÀI VIẾT
     ===================================================== */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      if (ok) resolve(); else reject();
    });
  }

  function renderBody(post) {
    var h = 0;
    var toc = [];

    var html = post.content.map(function (b) {
      var t = b[0];
      var v = b[1];
      if (t === "p") return "<p>" + fmt(v) + "</p>";
            if (t === "h2" || t === "h3") {
        h++;

        var headingId = "h-" + h;

        toc.push({
          id: headingId,
          text: v,
          level: t
        });

        return '<' + t + ' id="' + headingId + '">' +
          esc(v) +
          '</' + t + '>';
      }
      if (t === "ul" || t === "no") {
        return '<ul class="info-list' + (t === "no" ? " info-list--no" : "") + '">' +
          v.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul>";
      }
      if (t === "ol") {
        return '<ol class="step-list">' + v.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ol>";
      }
      if (t === "table") {
        return '<div class="table-wrap"><table class="data-table"><thead><tr>' +
          b[1].map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") +
          "</tr></thead><tbody>" +
          b[2].map(function (r) {
            return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
          }).join("") +
          "</tbody></table></div>";
      }
      if (t === "tip") return '<div class="post-tip"><strong>Lưu ý:</strong> ' + fmt(v) + "</div>";
      if (t === "quote") return '<blockquote class="post-quote">' + esc(v) + "</blockquote>";
      return "";
    }).join("");

        var tocHtml = "";

    if (toc.length >= 3) {
      tocHtml =
        '<nav class="post-toc" aria-label="Mục lục bài viết">' +
        '<p class="post-toc-title">Nội dung bài viết</p>' +

        toc.map(function (x) {
          var className = x.level === "h3"
            ? "toc-h3"
            : "toc-h2";

          return '<a class="' + className +
            '" href="#' + x.id + '">' +
            esc(x.text) + '</a>';
        }).join("") +

        '</nav>';
    }
    return tocHtml + html;
  }
  /* ===== SEO dong cho tung bai viet ===== */

  function setPostMeta(attr, key, value) {
    var selector = 'meta[' + attr + '="' + key + '"]';
    var tag = document.head.querySelector(selector);

    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attr, key);
      document.head.appendChild(tag);
    }

    tag.setAttribute("content", value);
  }

  function applyPostSEO(p) {
    var site = "https://websitelunora.vercel.app/";
    var url = new URL(postUrl(p), site).href;
    var image = new URL(p.image, site).href;
    var title = (p.seoTitle || p.title) + " | LUNORA";

    /* Title va Meta Description */

    document.title = title;

    setPostMeta("name", "description", p.excerpt);
    setPostMeta("name", "robots", "index, follow");

    /* Canonical */

    var canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = url;

    /* Open Graph */

    setPostMeta("property", "og:type", "article");
    setPostMeta("property", "og:title", title);
    setPostMeta("property", "og:description", p.excerpt);
    setPostMeta("property", "og:url", url);
    setPostMeta("property", "og:image", image);
    setPostMeta("property", "og:image:alt", p.title);
        /* Twitter / X Card */

    setPostMeta(
      "name",
      "twitter:card",
      "summary_large_image"
    );

    setPostMeta(
      "name",
      "twitter:title",
      title
    );

    setPostMeta(
      "name",
      "twitter:description",
      p.excerpt
    );

    setPostMeta(
      "name",
      "twitter:image",
      image
    );

    setPostMeta(
      "name",
      "twitter:image:alt",
      p.imageAlt || p.title
    );

    setPostMeta(
      "property",
      "article:published_time",
      p.date
    );

    setPostMeta(
      "property",
      "article:section",
      catLabel(p.category)
    );

    /* Structured Data - BlogPosting */

    var schema = document.getElementById("post-schema");

    if (!schema) {
      schema = document.createElement("script");
      schema.id = "post-schema";
      schema.type = "application/ld+json";
      document.head.appendChild(schema);
    }

    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",

      headline: p.title,
      description: p.excerpt,
      image: [image],
      datePublished: p.date,
      inLanguage: "vi",

      author: {
        "@type":
          p.author && p.author !== "LUNORA"
            ? "Person"
            : "Organization",

        name: p.author || "LUNORA"
      },

      publisher: {
        "@type": "Organization",
        name: "LUNORA",
        url: site,

        logo: {
          "@type": "ImageObject",
          url: site + "assets/images/logo/logo.png"
        }
      },

      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url
      }
    });

    return url;
  }
  function initPost() {
    var root = $("post-root");
    if (!root) return;

    var slug = new URLSearchParams(location.search).get("slug");
    var all = allPosts();
    var idx = -1;
    all.forEach(function (p, i) { if (p.slug === slug) idx = i; });

    /* ----- Không tìm thấy bài viết ----- */
    if (idx === -1) {
      root.innerHTML =
        '<div class="empty-state"><h3>Không tìm thấy bài viết</h3>' +
        "<p>Bài viết này không tồn tại hoặc đã được gỡ.</p>" +
        '<a class="btn" href="blog.html">Xem tất cả bài viết</a></div>';
      $("post-products").hidden = true;
      $("post-related-sec").hidden = true;
      $("read-progress").hidden = true;
      document.title = "Không tìm thấy bài viết | LUNORA";
      setPostMeta("name", "robots", "noindex, follow");
      return;
    }

    var p = all[idx];
    var label = catLabel(p.category);

    var canonicalUrl = applyPostSEO(p);

    $("post-crumb").innerHTML =
      '<a href="index.html">Trang chủ</a> / <a href="blog.html">Tin tức</a> / ' +
      '<a href="blog.html?cat=' + p.category + '">' + esc(label) + "</a> / " + esc(p.title);

    /* ----- Bài mới hơn / cũ hơn ----- */
    var newer = all[idx - 1];
    var older = all[idx + 1];
    var navHtml = '<div class="post-nav">' +
      (newer ? '<a class="prev" href="' + postUrl(newer) + '"><small>← Bài mới hơn</small><strong>' + esc(newer.title) + "</strong></a>" : "<span></span>") +
      (older ? '<a class="next" href="' + postUrl(older) + '"><small>Bài cũ hơn →</small><strong>' + esc(older.title) + "</strong></a>" : "<span></span>") +
      "</div>";

    var fbUrl = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(canonicalUrl);

    root.innerHTML =
      '<article class="post-article" id="post-article">' +
        '<header class="post-head">' +
          '<a class="post-cat-link" href="blog.html?cat=' + p.category + '">' + esc(label) + "</a>" +
          "<h1>" + esc(p.title) + "</h1>" +
          '<div class="post-meta"><span>' + fmtDate(p.date) + "</span><span>" + readMin(p) + " phút đọc</span><span>Bởi " + esc(p.author || "LUNORA") + "</span></div>" +
        "</header>" +
          '<div class="post-cover">' +
          '<img src="' + esc(p.image) + '"' +
          ' alt="' + esc(p.imageAlt || p.title) + '"' +
          ' width="1200" height="800"' +
          ' loading="eager"' +
          ' fetchpriority="high"' +
          ' decoding="async">' +
        '</div>' +
        '<div class="post-content">' + renderBody(p) + "</div>" +
        '<div class="post-share"><span>Chia sẻ</span>' +
          '<button type="button" class="share-btn" id="share-copy">Sao chép liên kết</button>' +
          '<a class="share-btn" href="' + fbUrl + '" target="_blank" rel="noopener noreferrer">Facebook</a>' +
        "</div>" +
        navHtml +
      "</article>";

    /* ----- Sản phẩm được nhắc trong bài ----- */
    var prods = (p.products || []).map(function (id) {
      return (window.PRODUCTS || []).filter(function (x) { return x.id === id; })[0];
    }).filter(Boolean);
    if (prods.length) {
      $("post-products-grid").innerHTML = prods.map(function (x) { return L.productCard(x); }).join("");
    } else {
      $("post-products").hidden = true;
    }

    /* ----- Bài viết liên quan (cùng chuyên mục trước, đủ 3 bài) ----- */
    var others = all.filter(function (x) { return x !== p; });
    var related = others.filter(function (x) { return x.category === p.category; });
    others.forEach(function (x) {
      if (related.length < 3 && related.indexOf(x) === -1) related.push(x);
    });
    $("post-related").innerHTML = related.slice(0, 3).map(cardHtml).join("");

    L.refreshWishButtons();

    /* ----- Nút sao chép liên kết ----- */
    $("share-copy").addEventListener("click", function () {
      copyText(canonicalUrl).then(
        function () { L.showToast("Đã sao chép liên kết bài viết"); },
        function () { L.showToast("Không sao chép được, hãy copy từ thanh địa chỉ"); }
      );
    });

    /* ----- Thanh tiến độ đọc ----- */
    var bar = $("read-progress").firstElementChild;
    var art = $("post-article");
    function onScroll() {
      var r = art.getBoundingClientRect();
      var vh = window.innerHeight;
      var d = r.height - vh * 0.7;
      var pct = d > 0 ? (vh * 0.3 - r.top) / d : 1;
      bar.style.width = Math.max(0, Math.min(1, pct)) * 100 + "%";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  document.addEventListener("DOMContentLoaded", function () {
    L = window.LUNORA;
    L.blogCard = cardHtml; // để trang khác (ví dụ trang chủ) dùng lại thẻ bài viết
    initList();
    initPost();
  });
})();