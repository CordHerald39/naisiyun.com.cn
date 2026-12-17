/* 广告弹窗 + 站点交互。弹窗不做任何记忆：每次加载都会弹出，点关闭即隐藏。 */
(function () {
  'use strict';

  var overlay = document.getElementById('popup-overlay');
  var closeBtn = document.querySelector('.popup-close');

  function openPopup() {
    if (!overlay) { return; }
    overlay.hidden = false;
    overlay.style.display = 'flex';
    document.body.classList.add('lock-scroll');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      try { closeBtn.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function closePopup() {
    if (!overlay) { return; }
    overlay.style.display = 'none';
    overlay.hidden = true;
    document.body.classList.remove('lock-scroll');
  }

  // 图片加载失败时隐藏图片，避免弹窗出现破图占位
  var adImg = document.querySelector('.popup-image');
  if (adImg) {
    adImg.addEventListener('error', function () { this.style.display = 'none'; });
  }

  function bind() {
    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        closePopup();
      });
    }
    if (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) { closePopup(); }
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay && overlay.style.display !== 'none') { closePopup(); }
    });
    // 每次页面加载（含刷新、从缓存恢复）都会执行一次弹出
    openPopup();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
