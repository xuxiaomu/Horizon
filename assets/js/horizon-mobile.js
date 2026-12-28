(function () {
  'use strict';

  var REFRESH_URL = 'https://github.com/xuxiaomu/Horizon/issues/new?title=' +
    encodeURIComponent('更新日报') + '&body=' +
    encodeURIComponent('点击下方 Create issue 提交后，约 3~5 分钟刷新日报页面即可看到最新内容。');
  var detailsList = [];

  var MOBILE_CSS = `
.hz-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .5rem;
  margin: 0 0 1rem;
}
.hz-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: .5rem .9rem;
  border: 1px solid var(--hz-border);
  border-radius: 999px;
  background: var(--hz-surface);
  color: var(--hz-text) !important;
  font-size: .86rem;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  text-decoration: none !important;
  -webkit-tap-highlight-color: transparent;
}
.hz-btn:active { transform: scale(.97); }
.hz-btn-primary {
  background: var(--hz-accent) !important;
  border-color: var(--hz-accent) !important;
  color: #fff !important;
}
.hz-updated {
  font-size: .8rem;
  color: var(--hz-text-muted);
  margin: 0 0 .9rem;
}

.main-content details.hz-item {
  background: var(--hz-surface);
  border: 1px solid var(--hz-border);
  border-radius: 12px;
  margin: .65rem 0;
  padding: 0;
  overflow: hidden;
}
.main-content details.hz-item > summary.hz-item-summary {
  display: flex;
  align-items: flex-start;
  gap: .55rem;
  padding: .85rem .95rem;
  cursor: pointer;
  list-style: none;
  font-weight: 600;
  line-height: 1.5;
  color: var(--hz-text);
}
.hz-item-summary::-webkit-details-marker { display: none; }
.hz-item-summary::marker { content: ''; }
.hz-item-summary::after {
  content: '▾';
  flex: 0 0 auto;
  margin-inline-start: auto;
  color: var(--hz-text-muted);
  font-size: .9rem;
  transition: transform .15s ease;
}
details.hz-item[open] > summary.hz-item-summary::after { transform: rotate(180deg); }
.hz-item-title { flex: 1 1 auto; font-size: .98rem; }
.hz-item-summary .score-badge { flex: 0 0 auto; margin-inline-start: 0; }
.hz-item-body {
  padding: .15rem .95rem 1rem;
  border-top: 1px solid var(--hz-border);
}
.hz-item-body p { font-size: .94rem; line-height: 1.8; margin: .65rem 0; }
.hz-item-body .source-line { font-size: .8rem; margin-top: .5rem; }
.hz-orig-link { margin: .7rem 0 0; font-size: .85rem; }
.hz-item-body .tag-line { display: none; }
.hz-item-body details { margin: .7rem 0; }
.hz-item-body details summary { font-size: .85rem; }

@media (max-width: 768px) {
  .page-header { padding: 1.4rem 1rem 1.2rem !important; }
  .page-header .project-name { font-size: 1.45rem; }
  .page-header .project-tagline { font-size: .9rem; }
  .main-content { padding: 1.1rem 1rem 2.5rem !important; font-size: 16px; }
  .main-content h2 { font-size: 1.25rem; margin-top: 1.4rem; }
  .main-content h3 { font-size: 1.02rem; }
  .lang-toggle { top: 8px !important; right: 8px !important; }
  .lang-toggle button { font-size: .72rem; padding: .25em .7em; }
  .main-content > ol { padding-block: .5em; padding-inline: 1.8em .7em; }
  .main-content > ol > li { padding: .25em 0; margin-bottom: 0; }
}
`;

  function injectStyles() {
    var style = document.createElement('style');
    style.id = 'hz-mobile-styles';
    style.textContent = MOBILE_CSS;
    document.head.appendChild(style);
  }

  function onReady(fn) {
    if (document.readyState === 'complete') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  function scoreTier(score) {
    if (score >= 9) return 'high';
    if (score >= 7) return 'good';
    if (score >= 5) return 'mid';
    return 'low';
  }

  function markExtraSourceLines() {
    var paragraphs = document.querySelectorAll('.main-content p');
    paragraphs.forEach(function (p) {
      var text = p.textContent.trim();
      if (/^(rss|reddit|github|hackernews|hn|telegram|gdelt|google_news|google news|twitter|openbb)\s*·/i.test(text)) {
        p.classList.add('source-line');
      }
    });
  }

  function isItemAnchor(el) {
    if (!el || el.tagName !== 'P') return false;
    return !!el.querySelector('a[id^="item-"]');
  }

  function getItemId(el) {
    var anchor = el.querySelector('a[id^="item-"]');
    return anchor ? anchor.id : null;
  }

  function buildDetails(anchorEl, h3El, contentNodes) {
    var id = getItemId(anchorEl);
    if (!id) return null;

    var titleLink = h3El.querySelector('a');
    var title = (titleLink ? titleLink.textContent : h3El.textContent)
      .replace(/⭐\uFE0F?\s*\d+(?:\.\d+)?\/10/g, '')
      .trim();
    var originalUrl = titleLink ? titleLink.getAttribute('href') : '';

    var score = null;
    var badgeEl = h3El.querySelector('.score-badge');
    if (badgeEl && badgeEl.textContent.trim()) {
      score = parseFloat(badgeEl.textContent.trim());
    } else {
      var match = h3El.textContent.match(/⭐\uFE0F?\s*(\d+(?:\.\d+)?)\/10/);
      if (match) score = parseFloat(match[1]);
    }

    var details = document.createElement('details');
    details.className = 'hz-item';
    details.id = id;

    var summary = document.createElement('summary');
    summary.className = 'hz-item-summary';

    var titleSpan = document.createElement('span');
    titleSpan.className = 'hz-item-title';
    titleSpan.textContent = title;
    summary.appendChild(titleSpan);

    if (score !== null && !isNaN(score)) {
      var badge = document.createElement('span');
      badge.className = 'score-badge';
      badge.setAttribute('data-tier', scoreTier(score));
      badge.textContent = score.toFixed(1);
      badge.title = 'AI 评分 ' + score.toFixed(1) + '/10';
      summary.appendChild(badge);
    }
    details.appendChild(summary);

    var body = document.createElement('div');
    body.className = 'hz-item-body';

    if (originalUrl) {
      var linkRow = document.createElement('p');
      linkRow.className = 'hz-orig-link';
      var link = document.createElement('a');
      link.href = originalUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = '阅读原文 ↗';
      linkRow.appendChild(link);
      body.appendChild(linkRow);
    }

    contentNodes.forEach(function (node) {
      if (node.tagName === 'HR') {
        node.remove();
      } else {
        body.appendChild(node);
      }
    });

    details.appendChild(body);
    return details;
  }

  function setupAccordion() {
    var main = document.querySelector('.main-content');
    if (!main) return;

    var h2s = Array.prototype.slice.call(main.children).filter(function (el) {
      return el.tagName === 'H2';
    });

    h2s.forEach(function (h2) {
      var siblings = [];
      var node = h2.nextElementSibling;
      while (node && node.tagName !== 'H2') {
        siblings.push(node);
        node = node.nextElementSibling;
      }

      var i = 0;
      while (i < siblings.length) {
        var el = siblings[i];
        if (!isItemAnchor(el)) {
          i += 1;
          continue;
        }

        var h3Index = -1;
        for (var j = i + 1; j < siblings.length; j += 1) {
          if (isItemAnchor(siblings[j])) break;
          if (siblings[j].tagName === 'H3') {
            h3Index = j;
            break;
          }
        }
        if (h3Index === -1) {
          i += 1;
          continue;
        }

        var contentNodes = [];
        var k = h3Index + 1;
        while (k < siblings.length && !isItemAnchor(siblings[k])) {
          contentNodes.push(siblings[k]);
          k += 1;
        }

        var details = buildDetails(el, siblings[h3Index], contentNodes);
        if (!details) {
          i += 1;
          continue;
        }

        main.insertBefore(details, el);
        el.remove();
        siblings[h3Index].remove();
        detailsList.push(details);
        i = k;
      }
    });

    document.querySelectorAll('a[href^="#item-"]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        var id = link.getAttribute('href').slice(1);
        var target = document.getElementById(id);
        if (target && target.tagName === 'DETAILS') {
          target.open = true;
          event.preventDefault();
          if (history.replaceState) history.replaceState(null, '', '#' + id);
          setTimeout(function () {
            target.scrollIntoView({ block: 'start', behavior: 'smooth' });
          }, 30);
        }
      });
    });

    function openFromHash() {
      var raw = location.hash.slice(1);
      var id = raw;
      try { id = decodeURIComponent(raw); } catch (e) { id = raw; }
      if (!id) return;
      var target = document.getElementById(id);
      if (target && target.tagName === 'DETAILS' && target.classList.contains('hz-item')) {
        target.open = true;
        setTimeout(function () {
          target.scrollIntoView({ block: 'start' });
        }, 30);
      }
    }
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
  }

  function injectToolbar() {
    var main = document.querySelector('.main-content');
    if (!main) return;

    var bar = document.createElement('div');
    bar.className = 'hz-toolbar';

    var update = document.createElement('a');
    update.className = 'hz-btn hz-btn-primary';
    update.href = REFRESH_URL;
    update.target = '_blank';
    update.rel = 'noopener';
    update.textContent = '手动更新日报 ↗';
    update.title = '打开 GitHub 新建 Issue 页面，点击提交即可更新日报';
    bar.appendChild(update);

    if (detailsList.length) {
      var expandAll = document.createElement('button');
      expandAll.type = 'button';
      expandAll.className = 'hz-btn';
      expandAll.textContent = '全部展开';
      expandAll.addEventListener('click', function () {
        detailsList.forEach(function (item) { item.open = true; });
      });
      bar.appendChild(expandAll);

      var collapseAll = document.createElement('button');
      collapseAll.type = 'button';
      collapseAll.className = 'hz-btn';
      collapseAll.textContent = '全部收起';
      collapseAll.addEventListener('click', function () {
        detailsList.forEach(function (item) { item.open = false; });
      });
      bar.appendChild(collapseAll);
    }

    main.insertBefore(bar, main.firstChild);
  }

  injectStyles();
  onReady(function () {
    markExtraSourceLines();
    setupAccordion();
    injectToolbar();
  });
})();
