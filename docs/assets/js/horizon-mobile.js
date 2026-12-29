(function () {
  'use strict';

  var REPO_OWNER = 'xuxiaomu';
  var REPO_NAME = 'Horizon';
  var WORKFLOW_FILE = 'daily-summary.yml';
  var TOKEN_KEY = 'hz_github_refresh_token';
  var API_BASE = 'https://api.github.com';
  var detailsList = [];
  var refreshState = { busy: false, statusEl: null, buttonEl: null };
  var tokenModal = null;
  var tokenAfterSave = null;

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
  .hz-btn:disabled { opacity: .55; cursor: default; transform: none; }
  .hz-btn-ghost { background: transparent; }
  .hz-update-status {
    margin: -.25rem 0 1rem;
    font-size: .82rem;
    line-height: 1.6;
    color: var(--hz-text-muted);
  }
  .hz-update-status[data-kind="error"] { color: #e0652e; }
  .hz-update-status[data-kind="success"] { color: var(--hz-accent); }
  .hz-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 2000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background: rgba(0, 0, 0, .6);
  }
  .hz-modal {
    width: 100%;
    max-width: 28rem;
    max-height: 88vh;
    overflow-y: auto;
    box-sizing: border-box;
    padding: 1rem 1.1rem 1.2rem;
    border: 1px solid var(--hz-border);
    border-radius: 14px;
    background: var(--hz-bg);
    color: var(--hz-text);
    box-shadow: 0 12px 36px rgba(0, 0, 0, .35);
  }
  .hz-modal h3 { margin: .1rem 0 .6rem; font-size: 1.08rem; }
  .hz-modal p, .hz-modal li { font-size: .88rem; line-height: 1.7; }
  .hz-modal ol { margin: .4rem 0 .6rem; padding-inline-start: 1.3rem; }
  .hz-modal a { color: var(--hz-link); word-break: break-all; }
  .hz-modal input[type="password"] {
    width: 100%;
    box-sizing: border-box;
    margin: .5rem 0 .2rem;
    padding: .65rem .7rem;
    border: 1px solid var(--hz-border);
    border-radius: 8px;
    background: var(--hz-surface);
    color: var(--hz-text);
    font-size: 16px;
  }
  .hz-modal-actions { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .75rem; }
  .hz-modal-error { min-height: 1.2em; margin: .25rem 0 0; color: #e0652e; font-size: .82rem; }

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

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function readToken() {
    try { return window.localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; }
  }

  function writeToken(token) {
    try {
      if (token) window.localStorage.setItem(TOKEN_KEY, token);
      else window.localStorage.removeItem(TOKEN_KEY);
      return true;
    } catch (e) {
      return false;
    }
  }

  function setRefreshStatus(text, kind) {
    if (!refreshState.statusEl) return;
    refreshState.statusEl.textContent = text || '';
    refreshState.statusEl.setAttribute('data-kind', kind || '');
  }

  function setRefreshBusy(busy) {
    refreshState.busy = busy;
    if (refreshState.buttonEl) {
      refreshState.buttonEl.disabled = busy;
      refreshState.buttonEl.textContent = busy ? '更新中…' : '手动更新日报 ↻';
    }
  }

  function apiErrorText(status) {
    if (status === 401) return 'GitHub 令牌无效或已过期，请点“令牌设置”重新填写。';
    if (status === 403) return 'GitHub 拒绝了请求，请确认令牌已勾选 Actions 读写权限。';
    if (status === 404) return '找不到工作流或仓库，请检查令牌授权的仓库是否正确。';
    if (status === 422) return '触发参数错误，请确认 main 分支存在。';
    return 'GitHub 接口返回错误（HTTP ' + status + '）。';
  }

  function githubHeaders(token, hasJson) {
    var headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': 'Bearer ' + token,
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (hasJson) headers['Content-Type'] = 'application/json';
    return headers;
  }

  async function dispatchWorkflow(token) {
    var url = API_BASE + '/repos/' + REPO_OWNER + '/' + REPO_NAME +
      '/actions/workflows/' + WORKFLOW_FILE + '/dispatches';
    var res = await fetch(url, {
      method: 'POST',
      headers: githubHeaders(token, true),
      body: JSON.stringify({ ref: 'main' })
    });
    if (!res.ok) throw new Error(apiErrorText(res.status));
  }

  async function getWorkflowRuns(token) {
    var url = API_BASE + '/repos/' + REPO_OWNER + '/' + REPO_NAME +
      '/actions/workflows/' + WORKFLOW_FILE + '/runs?per_page=10';
    var res = await fetch(url, { headers: githubHeaders(token, false) });
    if (!res.ok) throw new Error(apiErrorText(res.status));
    var data = await res.json();
    return Array.isArray(data.workflow_runs) ? data.workflow_runs : [];
  }

  function isActiveRun(run) {
    return ['queued', 'in_progress', 'waiting', 'requested', 'pending'].indexOf(run.status) !== -1;
  }

  function reportUrl() {
    var d = new Date(Date.now() + 8 * 60 * 60 * 1000);
    var y = d.getUTCFullYear();
    var m = ('0' + (d.getUTCMonth() + 1)).slice(-2);
    var day = ('0' + d.getUTCDate()).slice(-2);
    return '/Horizon/' + y + '/' + m + '/' + day + '/summary-zh.html';
  }

  async function currentReportTimestamp() {
    try {
      var res = await fetch(reportUrl() + '?ts=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) return null;
      var html = await res.text();
      var m = html.match(/class="hz-updated"[^>]*>([^<]*)</);
      return m ? m[1] : null;
    } catch (e) {
      return null;
    }
  }

  async function waitForRunAppear(token, startedAt) {
    for (var i = 0; i < 30; i += 1) {
      await sleep(4000);
      var runs = await getWorkflowRuns(token);
      var found = null;
      for (var j = 0; j < runs.length; j += 1) {
        var r = runs[j];
        if (r.event === 'workflow_dispatch' && Date.parse(r.created_at) >= startedAt - 60000) {
          if (!found || Date.parse(r.created_at) > Date.parse(found.created_at)) found = r;
        }
      }
      if (found) return found;
      for (var k = 0; k < runs.length; k += 1) {
        if (isActiveRun(runs[k])) return runs[k];
      }
    }
    return null;
  }

  async function waitForRunCompletion(token, runId) {
    for (var i = 0; i < 90; i += 1) {
      var runs = await getWorkflowRuns(token);
      var current = null;
      for (var j = 0; j < runs.length; j += 1) {
        if (runs[j].id === runId) { current = runs[j]; break; }
      }
      if (current) {
        if (current.status === 'completed') return current;
        if (current.status === 'in_progress') setRefreshStatus('正在生成日报，通常需要 3~5 分钟…');
        else setRefreshStatus('已排队，等待 GitHub 运行…');
      }
      await sleep(8000);
    }
    throw new Error('等待更新超时，请稍后刷新页面查看。');
  }

  async function waitForPublishedReport(previousTimestamp) {
    for (var i = 0; i < 24; i += 1) {
      await sleep(5000);
      var current = await currentReportTimestamp();
      if (current && current !== previousTimestamp) return true;
    }
    return false;
  }

  async function beginRefresh(tokenOverride) {
    if (refreshState.busy) return;
    var token = tokenOverride || readToken();
    if (!token) {
      openTokenDialog(function (savedToken) { beginRefresh(savedToken); });
      return;
    }
    setRefreshBusy(true);
    setRefreshStatus('正在检查 GitHub 状态…');
    try {
      var runs = await getWorkflowRuns(token);
      var active = null;
      for (var i = 0; i < runs.length; i += 1) {
        if (isActiveRun(runs[i])) { active = runs[i]; break; }
      }
      var previousTimestamp = await currentReportTimestamp();
      var run = active;
      if (!run) {
        var startedAt = Date.now();
        await dispatchWorkflow(token);
        setRefreshStatus('已提交更新请求，等待 GitHub 开始运行…');
        run = await waitForRunAppear(token, startedAt);
        if (!run) throw new Error('请求已提交，但暂未查到运行记录，请稍后刷新页面查看。');
      } else {
        setRefreshStatus('检测到已有更新正在进行，等待完成…');
      }
      run = await waitForRunCompletion(token, run.id);
      if (run.conclusion !== 'success') {
        setRefreshBusy(false);
        setRefreshStatus('更新失败（' + (run.conclusion || '未知原因') + '），请稍后重试或到 GitHub Actions 查看。', 'error');
        return;
      }
      setRefreshStatus('日报生成完成，等待 GitHub Pages 发布…');
      var published = await waitForPublishedReport(previousTimestamp);
      if (published) {
        setRefreshStatus('已更新，正在打开最新日报…', 'success');
        window.location.href = reportUrl() + '?v=' + Date.now();
      } else {
        setRefreshBusy(false);
        setRefreshStatus('日报已生成，但页面发布稍有延迟，请稍后下拉刷新。', 'error');
      }
    } catch (err) {
      setRefreshBusy(false);
      setRefreshStatus((err && err.message) ? err.message : '更新失败，请检查网络后重试。', 'error');
    }
  }

  function closeTokenDialog() {
    if (tokenModal && tokenModal.parentNode) tokenModal.parentNode.removeChild(tokenModal);
    tokenModal = null;
    document.body.style.overflow = '';
  }

  function openTokenDialog(afterSave) {
    tokenAfterSave = typeof afterSave === 'function' ? afterSave : null;
    if (tokenModal) return;
    var backdrop = document.createElement('div');
    backdrop.className = 'hz-modal-backdrop';
    backdrop.innerHTML =
      '<div class="hz-modal" role="dialog" aria-modal="true" aria-labelledby="hz-token-title">' +
        '<h3 id="hz-token-title">设置 GitHub 更新令牌</h3>' +
        '<p>首次使用需要粘贴一个 GitHub 细粒度令牌。令牌只保存在本机浏览器里，只用于触发 <strong>xuxiaomu/Horizon</strong> 的日报更新。</p>' +
        '<ol>' +
          '<li>打开 GitHub 的细粒度令牌创建页</li>' +
          '<li>Repository access 只选 <strong>xuxiaomu/Horizon</strong></li>' +
          '<li>Permissions 里给 <strong>Actions: Read and write</strong></li>' +
          '<li>建议有效期设 90 天，生成后复制令牌粘贴到下面</li>' +
        '</ol>' +
        '<p><a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">前往 GitHub 创建令牌 ↗</a></p>' +
        '<input id="hz-token-input" type="password" autocomplete="off" placeholder="粘贴 GitHub 令牌" />' +
        '<p id="hz-modal-error" class="hz-modal-error"></p>' +
        '<div class="hz-modal-actions">' +
          '<button type="button" id="hz-token-save" class="hz-btn hz-btn-primary">保存</button>' +
          '<button type="button" id="hz-token-cancel" class="hz-btn">取消</button>' +
          '<button type="button" id="hz-token-clear" class="hz-btn hz-btn-ghost">清除令牌</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);
    tokenModal = backdrop;
    document.body.style.overflow = 'hidden';
    var input = backdrop.querySelector('#hz-token-input');
    var err = backdrop.querySelector('#hz-modal-error');
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeTokenDialog();
    });
    backdrop.querySelector('#hz-token-cancel').addEventListener('click', closeTokenDialog);
    backdrop.querySelector('#hz-token-clear').addEventListener('click', function () {
      writeToken('');
      if (input) input.value = '';
      closeTokenDialog();
      setRefreshStatus('已清除本机保存的令牌。');
    });
    backdrop.querySelector('#hz-token-save').addEventListener('click', function () {
      var value = input ? input.value.trim() : '';
      if (!value) {
        if (err) err.textContent = '请先粘贴 GitHub 令牌。';
        return;
      }
      var stored = writeToken(value);
      if (input) input.value = '';
      var cb = tokenAfterSave;
      closeTokenDialog();
      if (!stored) {
        setRefreshStatus('浏览器禁用了本地存储，令牌无法保存。', 'error');
        return;
      }
      if (cb) cb(value);
      else setRefreshStatus('令牌已保存，仅保存在本机浏览器。');
    });
    if (input) input.focus();
  }

  function injectToolbar() {
    var main = document.querySelector('.main-content');
    if (!main) return;

    var bar = document.createElement('div');
    bar.className = 'hz-toolbar';

    var update = document.createElement('button');
    update.type = 'button';
    update.className = 'hz-btn hz-btn-primary';
    update.textContent = '手动更新日报 ↻';
    update.title = '直接触发 GitHub Actions 更新日报（首次需设置令牌）';
    update.addEventListener('click', function () { beginRefresh(); });
    refreshState.buttonEl = update;
    bar.appendChild(update);

    var settings = document.createElement('button');
    settings.type = 'button';
    settings.className = 'hz-btn hz-btn-ghost';
    settings.textContent = '令牌设置';
    settings.title = '设置或清除 GitHub 更新令牌';
    settings.addEventListener('click', function () {
      openTokenDialog(function () {
        setRefreshStatus('令牌已保存，仅保存在本机浏览器。');
      });
    });
    bar.appendChild(settings);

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
    var status = document.createElement('div');
    status.className = 'hz-update-status';
    status.setAttribute('role', 'status');
    bar.parentNode.insertBefore(status, bar.nextSibling);
    refreshState.statusEl = status;
  }

  injectStyles();
  onReady(function () {
    markExtraSourceLines();
    setupAccordion();
    injectToolbar();
  });
})();
