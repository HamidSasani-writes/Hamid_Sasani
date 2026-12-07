
/*
  Footnote direction: every footnote follows its own language.
  - Persian footnote  -> right-to-left, number on the right
  - English footnote  -> left-to-right, number on the left
  The direction is taken from the first Persian or Latin letter in the footnote.
  Digits, punctuation and the return arrow are ignored.
  To force a direction for one footnote, add data-dir="rtl" or data-dir="ltr"
  to its <li> (or <p>).
*/
(function () {
  var RTL_LETTER = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
  var DIGIT = /[\u0660-\u0669\u06F0-\u06F9]/;
  var LTR_LETTER = /[A-Za-z\u00C0-\u024F]/;

  function detect(text) {
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (DIGIT.test(ch)) continue;
      if (RTL_LETTER.test(ch)) return 'rtl';
      if (LTR_LETTER.test(ch)) return 'ltr';
    }
    return null;
  }

  function fallback(el) {
    var host = el.closest('.article-content, .inline-post-content');
    return host && host.getAttribute('dir') === 'ltr' ? 'ltr' : 'rtl';
  }

  function applyFootnoteDirections(scope) {
    (scope || document).querySelectorAll('.footnotes li, .footnotes p').forEach(function (el) {
      var forced = el.getAttribute('data-dir');
      var dir = (forced === 'rtl' || forced === 'ltr') ? forced : (detect(el.textContent || '') || fallback(el));
      el.setAttribute('dir', dir);
    });
  }

  window.applyFootnoteDirections = applyFootnoteDirections;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { applyFootnoteDirections(); });
  } else {
    applyFootnoteDirections();
  }
})();
