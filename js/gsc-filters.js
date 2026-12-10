/* Copy buttons and download tracking for the free Search Console regex filter library. No libraries. */
(function () {
  'use strict';

  function track(name, params) {
    if (typeof window.gtag === 'function') { window.gtag('event', name, params || {}); }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  var toast = document.getElementById('gsc-toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 1800);
  }

  var buttons = document.querySelectorAll('.gsc-copy');
  Array.prototype.forEach.call(buttons, function (btn) {
    btn.addEventListener('click', function () {
      var regex = btn.getAttribute('data-regex');
      var name = btn.getAttribute('data-filter-name');
      copyText(regex).then(function (ok) {
        if (ok) {
          btn.textContent = 'Copied';
          btn.classList.add('is-copied');
          showToast('Regex copied');
          clearTimeout(btn._t);
          btn._t = setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('is-copied'); }, 1800);
        } else {
          var pre = btn.parentNode.querySelector('pre');
          if (pre && window.getSelection) {
            var sel = window.getSelection();
            var range = document.createRange();
            range.selectNodeContents(pre);
            sel.removeAllRanges();
            sel.addRange(range);
          }
          showToast('Press Ctrl+C or Cmd+C to copy the selected regex');
        }
        track('gsc_filter_copy', { filter_name: name, copy_success: ok });
      });
    });
  });

  var downloads = document.querySelectorAll('[data-gsc-download]');
  Array.prototype.forEach.call(downloads, function (a) {
    a.addEventListener('click', function () {
      track('gsc_filter_download', { file_name: a.getAttribute('data-gsc-download') });
    });
  });
})();
