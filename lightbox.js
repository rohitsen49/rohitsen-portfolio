/* Enlarge screenshots on click or keyboard.
   Each image inside a <figure> is wrapped in a button. The button opens a
   native <dialog> with a larger copy of the image. Escape, the Close button,
   or a click outside the image closes it, and focus returns to the image. */
(function () {
  'use strict';

  if (!window.HTMLDialogElement) { return; }

  var dialog = null;
  var dialogImg = null;
  var lastTrigger = null;

  function buildDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Enlarged image');

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'lightbox-close';
    close.setAttribute('aria-label', 'Close enlarged image');
    close.textContent = '×';
    close.addEventListener('click', function () { dialog.close(); });

    dialogImg = document.createElement('img');
    dialogImg.alt = '';

    dialog.appendChild(close);
    dialog.appendChild(dialogImg);

    // A click on the dialog itself (outside the image) closes it.
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) { dialog.close(); }
    });

    dialog.addEventListener('close', function () {
      if (lastTrigger) { lastTrigger.focus(); lastTrigger = null; }
    });

    document.body.appendChild(dialog);
  }

  function open(img, trigger) {
    if (!dialog) { buildDialog(); }
    lastTrigger = trigger;
    dialogImg.src = img.currentSrc || img.src;
    dialogImg.alt = img.alt;
    dialog.showModal();
    dialog.querySelector('.lightbox-close').focus();
  }

  function init() {
    var images = document.querySelectorAll('figure > img, figure > a > img, figure img');
    for (var i = 0; i < images.length; i++) {
      var img = images[i];
      // Skip images already wrapped, and images inside a link, which should keep their link.
      if (img.parentNode.classList.contains('zoom-trigger') || img.closest('a')) { continue; }

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'zoom-trigger';
      button.setAttribute('aria-label', 'Enlarge image: ' + (img.alt || 'screenshot'));
      img.parentNode.insertBefore(button, img);
      button.appendChild(img);

      button.addEventListener('click', (function (image, btn) {
        return function () { open(image, btn); };
      })(img, button));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
