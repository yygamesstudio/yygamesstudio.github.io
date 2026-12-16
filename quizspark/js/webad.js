/* The website's ad banner (Google AdSense). The Android app uses its own native banner instead.
   It stays completely off until both values below are filled in, which needs an approved AdSense site. */
(function () {
  const CLIENT = "";                // "ca-pub-..." once yygamesstudio.com is approved in AdSense
  const SLOT = "";                  // the ad unit number of a 320x50 / 728x90 display unit
  if (typeof IS_WEB === "undefined" || !IS_WEB || !CLIENT || !SLOT) return;

  let box = null;
  function create() {
    const s = document.createElement("script");
    s.async = true; s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + CLIENT;
    document.head.append(s);
    box = document.createElement("div"); box.id = "webad"; box.setAttribute("aria-label", "Advertisement");
    const ins = document.createElement("ins");
    ins.className = "adsbygoogle"; ins.style.cssText = "display:inline-block;width:320px;height:50px";
    ins.dataset.adClient = CLIENT; ins.dataset.adSlot = SLOT;
    box.append(ins); document.body.append(box);
  }
  window.WebAd = {
    show(on) {
      const first = on && !box;
      if (first) create();
      document.body.classList.toggle("has-webad", !!on);
      if (first) (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  };
})();
