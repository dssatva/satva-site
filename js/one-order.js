/* 29 Nov 2026, owner: "in the whole site, let all the orders placed go to the
   order page (dssatva.com/order/), take out all the redundant buttons ... name
   the button 'Check price & order' and redirect all the buttons to one place".
   Both screens (computer and phone). Loaded after kit-custom-8002.js and
   cart-8002.js. Static buttons are changed in index.html; this file handles the
   ones those scripts build:
   - Build your own kit card: one "Check price & order" button (Customise hidden
     by CSS "ONE ORDER PAGE" in site-index.css / center-8002.css).
   - "Not ordered yet? Place it now" tag and every product card's Add to cart
     button -> /order/. The floating cart button is hidden.
   The click catcher runs on window in the capture phase, before the old
   picker / cart / scroll-to-QR handlers, so they never open. */
(function () {
  var URL = "/order/", LABEL = "Check price & order";
  var SEL = ".kitpill, .kk-buy, .kk-enq, .kk-cust, .kc-btn, .kc-enq, .otag, .fenq, .cart-add, [data-kitcustom], [data-kitbuy]";

  window.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(SEL);
    if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation();
    location.href = URL;
  }, true);

  function relabel() {
    /* 29 Nov (later): the yellow Customise button becomes the one button */
    [].forEach.call(document.querySelectorAll(".kc-btn"), function (a) {
      if (a.getAttribute("data-oo") !== "1") { a.innerHTML = LABEL + ' <span aria-hidden="true">&rarr;</span>'; a.setAttribute("data-oo", "1"); }
    });
    [].forEach.call(document.querySelectorAll(".cart-add span"), function (s) {
      if (s.textContent !== LABEL) s.textContent = LABEL;
    });
  }
  relabel();
  var grid = document.getElementById("pgrid");
  if (grid) new MutationObserver(relabel).observe(grid, { childList: true, subtree: true });
  var kp = document.getElementById("kitphone");
  if (kp) new MutationObserver(relabel).observe(kp, { childList: true, subtree: true });
})();
