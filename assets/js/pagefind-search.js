(function () {
  'use strict';

  var modal = document.getElementById('pagefind-search-modal');
  if (!modal) {
    return;
  }

  var container = document.getElementById('pagefind-search-container');
  var triggers = document.querySelectorAll('[data-pagefind-trigger]');
  var closeButtons = modal.querySelectorAll('[data-pagefind-close]');
  var shortcutBadges = document.querySelectorAll('[data-pagefind-shortcut]');

  var pagefindInitialized = false;
  var previousFocus = null;

  var isMac =
    typeof navigator !== 'undefined' &&
    /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || '');

  shortcutBadges.forEach(function (badge) {
    badge.textContent = isMac ? '⌘K' : 'Ctrl K';
  });

  function isEditableTarget(target) {
    if (!target) {
      return false;
    }
    var tag = target.tagName;
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      target.isContentEditable
    );
  }

  function initPagefind() {
    if (pagefindInitialized || !container) {
      return;
    }

    if (typeof window.PagefindUI !== 'function') {
      container.innerHTML =
        '<p class="pagefind-modal__unavailable">' +
        'Search index is not available yet. Run <code>npm run build</code> or <code>npm run search:index</code> to generate the Pagefind index.' +
        '</p>';
      return;
    }

    var bundlePath = modal.getAttribute('data-pagefind-bundle-path') || '/pagefind/';
    var showSubResults = modal.getAttribute('data-pagefind-show-sub-results') !== 'false';
    var showImages = modal.getAttribute('data-pagefind-show-images') === 'true';
    var excerptLength = parseInt(modal.getAttribute('data-pagefind-excerpt-length') || '30', 10);
    var placeholder = modal.getAttribute('data-pagefind-placeholder') || 'Search documentation...';
    var resetStyles = modal.getAttribute('data-pagefind-reset-styles') === 'true';

    new window.PagefindUI({
      element: '#pagefind-search-container',
      bundlePath: bundlePath,
      showSubResults: showSubResults,
      showImages: showImages,
      excerptLength: isNaN(excerptLength) ? 30 : excerptLength,
      resetStyles: resetStyles,
      translations: {
        placeholder: placeholder,
      },
    });

    pagefindInitialized = true;
  }

  function focusSearchInput() {
    var input = modal.querySelector('.pagefind-ui__search-input');
    if (input) {
      input.focus();
      input.select();
    }
  }

  function openModal() {
    if (!modal.hidden) {
      focusSearchInput();
      return;
    }

    previousFocus = document.activeElement;
    initPagefind();
    modal.hidden = false;
    document.body.classList.add('pagefind-modal-open');

    requestAnimationFrame(function () {
      focusSearchInput();
    });
  }

  function closeModal() {
    if (modal.hidden) {
      return;
    }

    modal.hidden = true;
    document.body.classList.remove('pagefind-modal-open');

    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus();
    }
    previousFocus = null;
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      openModal();
    });
  });

  closeButtons.forEach(function (el) {
    el.addEventListener('click', function (event) {
      event.preventDefault();
      closeModal();
    });
  });

  document.addEventListener('keydown', function (event) {
    var key = event.key ? event.key.toLowerCase() : '';

    // Cmd+K (macOS) or Ctrl+K (Windows/Linux)
    if ((event.metaKey || event.ctrlKey) && !event.altKey && key === 'k') {
      event.preventDefault();
      if (modal.hidden) {
        openModal();
      } else {
        closeModal();
      }
      return;
    }

    // Esc closes the modal when open
    if (key === 'escape' && !modal.hidden) {
      event.preventDefault();
      closeModal();
      return;
    }

    // '/' shortcut opens search when not typing in an editable field
    if (
      key === '/' &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      modal.hidden &&
      !isEditableTarget(event.target)
    ) {
      event.preventDefault();
      openModal();
    }
  });
})();
