/* ============================================================
   Leonis AI 推广位交互（P2 顶部通栏 / P3 悬浮窗）
   - 悬浮窗首次进入延迟 3 秒出现，避免打断首屏阅读
   - 关闭按钮写 localStorage 时间戳，7 天内不再展示
   - 无依赖、渐进增强：脚本失效时页面仍完全可用
   ============================================================ */
(function () {
  'use strict';

  var WEEK = 7 * 24 * 60 * 60 * 1000;
  var KEY = { topbar: 'leonis_dismiss_topbar', dock: 'leonis_dismiss' };
  var DELAY = 3000;

  function read(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* 隐私模式下静默忽略 */ } }
  function dismissed(k) {
    var t = parseInt(read(k), 10);
    return !!t && (Date.now() - t) < WEEK;
  }

  var topbar = document.querySelector('[data-leonis-topbar]');
  var dock = document.querySelector('[data-leonis-dock]');
  var scrim = document.querySelector('[data-leonis-scrim]');
  var handle = dock && dock.querySelector('[data-leonis-toggle]');

  /* —— P2 顶部通栏 —— */
  if (topbar) {
    if (dismissed(KEY.topbar)) {
      topbar.parentNode && topbar.parentNode.removeChild(topbar);
    } else {
      var tx = topbar.querySelector('[data-leonis-close="topbar"]');
      tx && tx.addEventListener('click', function () {
        write(KEY.topbar, String(Date.now()));
        topbar.parentNode && topbar.parentNode.removeChild(topbar);
      });
    }
  }

  /* —— P3 悬浮窗 / FAB —— */
  function closeDock() {
    if (!dock) return;
    dock.classList.remove('is-open');
    if (scrim) scrim.hidden = true;
    if (handle) handle.setAttribute('aria-expanded', 'false');
  }

  function openDock() {
    if (!dock) return;
    dock.classList.add('is-open');
    if (scrim && window.matchMedia('(max-width:1199px)').matches) scrim.hidden = false;
    if (handle) handle.setAttribute('aria-expanded', 'true');
  }

  if (dock && !dismissed(KEY.dock)) {
    window.setTimeout(function () {
      dock.hidden = false;
      // 下一帧再加入场 class，确保过渡生效
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () { dock.classList.add('is-in'); });
      });
    }, DELAY);

    handle && handle.addEventListener('click', function () {
      dock.classList.contains('is-open') ? closeDock() : openDock();
    });

    var dx = dock.querySelector('[data-leonis-close="dock"]');
    dx && dx.addEventListener('click', function () {
      write(KEY.dock, String(Date.now()));
      closeDock();
      dock.parentNode && dock.parentNode.removeChild(dock);
      if (scrim && scrim.parentNode) scrim.parentNode.removeChild(scrim);
    });

    scrim && scrim.addEventListener('click', closeDock);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dock.classList.contains('is-open')) closeDock();
    });
  } else if (dock) {
    dock.parentNode && dock.parentNode.removeChild(dock);
    if (scrim && scrim.parentNode) scrim.parentNode.removeChild(scrim);
  }

  /* —— 终端卡「复制」按钮 —— */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-leonis-copy]') : null;
    if (!btn) return;
    var pre = btn.closest('.leo-term') && btn.closest('.leo-term').querySelector('pre');
    if (!pre || !navigator.clipboard) return;
    navigator.clipboard.writeText(pre.innerText.trim()).then(function () {
      var old = btn.textContent;
      btn.textContent = '已复制';
      window.setTimeout(function () { btn.textContent = old; }, 1600);
    }).catch(function () { /* 忽略 */ });
  });
})();
