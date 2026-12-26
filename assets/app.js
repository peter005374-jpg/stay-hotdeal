/* 여기서 놀자 — 숙소 목록 렌더링 · 검색 · 번호 필터 */
(function () {
  "use strict";

  var data = window.STAY_DATA || {};
  var site = data.site || {};
  var stays = (data.stays || []).slice().sort(function (a, b) {
    return a.no - b.no; // 번호 오름차순: [01], [02] …
  });

  var input = document.getElementById("searchInput");
  var clearBtn = document.getElementById("clearBtn");
  var form = document.getElementById("searchForm");
  var chipsEl = document.getElementById("chips");
  var grid = document.getElementById("grid");
  var emptyEl = document.getElementById("empty");
  var emptyReset = document.getElementById("emptyReset");
  var resultCount = document.getElementById("resultCount");
  var resultHint = document.getElementById("resultHint");

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatCount(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // ── 정적 문구·링크 ─────────────────────
  (function applySite() {
    var links = document.querySelectorAll(".ig-link, .ig-foot");
    Array.prototype.forEach.call(links, function (a) {
      if (site.instagramUrl) a.href = site.instagramUrl;
    });
    var footHandle = document.getElementById("footHandle");
    if (footHandle && site.handle) footHandle.textContent = site.handle;
    var heroHandle = document.getElementById("heroHandle");
    if (heroHandle && site.handle) heroHandle.textContent = site.handle;
    var heroTagline = document.getElementById("heroTagline");
    if (heroTagline && site.tagline) heroTagline.textContent = site.tagline;

    var list = document.getElementById("disclosureList");
    if (list && site.disclosures && site.disclosures.length) {
      list.innerHTML = site.disclosures
        .map(function (line) {
          return "<p>" + escapeHtml(line) + "</p>";
        })
        .join("");
    }
    if (resultHint && site.updated) {
      resultHint.textContent = "번호순 · " + site.updated + " 가격 기준";
    }
  })();

  // ── 검색 ─────────────────────────────
  function haystack(s) {
    var no2 = pad2(s.no);
    return [no2, s.no, "[" + no2 + "]", s.no + "호", s.no + "번", s.region, s.theme, s.name,
      s.dateLabel, s.discount, s.price, s.priceNote, s.extraNote]
      .concat(s.facts || [])
      .concat(s.keywords || [])
      .join(" ")
      .toLowerCase();
  }

  function matches(s, rawQuery) {
    var q = rawQuery.trim().toLowerCase();
    if (!q) return true;

    // "1", "01", "[01]", "1호", "1번" 처럼 번호만 입력하면 해당 번호만 정확히
    var numOnly = q.match(/^\[?0?(\d+)\]?\s*(호|번)?$/);
    if (numOnly) return s.no === Number(numOnly[1]);

    // 그 외에는 지역·숙소명·키워드 등에 모든 단어가 포함되는지
    var hay = haystack(s);
    return q.split(/\s+/).every(function (term) {
      return hay.indexOf(term) !== -1;
    });
  }

  // ── 칩 ───────────────────────────────
  function buildChips() {
    var html = '<button type="button" class="chip" data-key="" aria-pressed="true">전체</button>';
    stays.forEach(function (s) {
      var key = pad2(s.no);
      html +=
        '<button type="button" class="chip" data-key="' + key + '" aria-pressed="false">[' +
        key + "] " + escapeHtml(s.region) + "</button>";
    });
    chipsEl.innerHTML = html;
  }

  function syncChips(query) {
    var q = query.trim().toLowerCase();
    var chips = chipsEl.querySelectorAll(".chip");
    Array.prototype.forEach.call(chips, function (chip) {
      var key = chip.getAttribute("data-key");
      var pressed;
      if (key === "") {
        pressed = q === "";
      } else {
        var n = String(Number(key));
        pressed = q === key || q === "[" + key + "]" || q === n || q === "[" + n + "]";
      }
      chip.setAttribute("aria-pressed", pressed ? "true" : "false");
    });
  }

  // ── 카드 ─────────────────────────────
  function cardHtml(s, index) {
    var noLabel = "[" + pad2(s.no) + "]";
    var regionLine = escapeHtml(s.region) + " · " + escapeHtml(s.theme);

    var rating =
      s.rating != null
        ? '<p class="rating-row"><span class="star" aria-hidden="true">★</span><b>' +
          escapeHtml(Number(s.rating).toFixed(1)) +
          '</b><span class="dot" aria-hidden="true">·</span><span>후기 ' +
          escapeHtml(formatCount(s.reviewCount || 0)) +
          "</span></p>"
        : "";

    var extra = s.extraNote ? '<p class="deal-extra">' + escapeHtml(s.extraNote) + "</p>" : "";
    var note = s.priceNote ? '<p class="deal-note">' + escapeHtml(s.priceNote) + "</p>" : "";

    var facts =
      s.facts && s.facts.length
        ? '<ul class="facts">' +
          s.facts
            .map(function (f) {
              return "<li>" + escapeHtml(f) + "</li>";
            })
            .join("") +
          "</ul>"
        : "";

    var rel = "noopener noreferrer" + (s.affiliate ? " nofollow sponsored" : "");
    var adBadge = s.affiliate ? '<span class="badge-ad">AD</span>' : "";

    var sub = s.subLink
      ? '<a class="sub-link" href="' +
        escapeHtml(s.subLink.url) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(s.subLink.label) +
        ' <span aria-hidden="true">↗</span></a>'
      : "";

    return (
      '<article class="card" style="animation-delay:' +
      Math.min(index * 60, 240) +
      'ms">' +
      '<div class="thumb">' +
      '<img src="' +
      escapeHtml(s.image) +
      '" alt="' +
      escapeHtml(s.imageAlt || s.name) +
      '" width="800" height="600" loading="' +
      (index < 2 ? "eager" : "lazy") +
      '" decoding="async">' +
      '<div class="thumb-badges"><span class="badge">' +
      escapeHtml(noLabel) +
      "</span>" +
      adBadge +
      "</div>" +
      '<span class="thumb-region">' +
      regionLine +
      "</span>" +
      "</div>" +
      '<div class="card-body">' +
      '<h2 class="name">' +
      escapeHtml(s.name) +
      "</h2>" +
      rating +
      '<div class="deal">' +
      '<div class="deal-top"><span class="deal-date">' +
      escapeHtml(s.dateLabel) +
      '</span><span class="deal-off">' +
      escapeHtml(s.discount) +
      "</span></div>" +
      '<strong class="deal-price">' +
      escapeHtml(s.price) +
      "</strong>" +
      note +
      extra +
      "</div>" +
      facts +
      '<div class="card-actions">' +
      '<a class="cta" href="' +
      escapeHtml(s.link) +
      '" target="_blank" rel="' +
      rel +
      '">' +
      "<span>" +
      escapeHtml(s.linkLabel || "가격 보기") +
      '</span><span class="arrow" aria-hidden="true">→</span>' +
      "</a>" +
      sub +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function render() {
    var query = input.value || "";
    var list = stays.filter(function (s) {
      return matches(s, query);
    });

    if (list.length) {
      grid.innerHTML = list
        .map(function (s, i) {
          return cardHtml(s, i);
        })
        .join("");
      grid.hidden = false;
      emptyEl.hidden = true;
    } else {
      grid.innerHTML = "";
      grid.hidden = true;
      emptyEl.hidden = false;
    }

    var q = query.trim();
    resultCount.textContent = q
      ? "‘" + q + "’ 검색 결과 " + list.length + "곳"
      : "전체 " + list.length + "곳";

    clearBtn.hidden = q.length === 0;
    syncChips(query);
  }

  // ── 이벤트 ────────────────────────────
  input.addEventListener("input", render);

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    render();
    input.blur();
  });

  clearBtn.addEventListener("click", function () {
    input.value = "";
    render();
    input.focus();
  });

  chipsEl.addEventListener("click", function (ev) {
    var chip = ev.target.closest(".chip");
    if (!chip) return;
    var key = chip.getAttribute("data-key");
    input.value = key; // "전체" = ""
    render();
    var bar = document.querySelector(".result-bar");
    if (bar && window.scrollY > 220) {
      bar.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  emptyReset.addEventListener("click", function () {
    input.value = "";
    render();
  });

  // "#01", "#1" 같은 해시로 바로 필터 (예: .../#01)
  function applyHash() {
    var h = decodeURIComponent(location.hash.replace(/^#/, "")).trim();
    if (h) input.value = h;
  }

  window.addEventListener("hashchange", function () {
    applyHash();
    render();
  });

  buildChips();
  applyHash();
  render();
})();
