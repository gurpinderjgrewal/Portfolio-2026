/**
 * Runs as a plain inline script, before React. If the site's own JavaScript can't be
 * downloaded, or takes more than 20 seconds, it shows the error screen instead of a stuck loader.
 */
export const START_GUARD = `(function () {
  var fail = function () {
    if (!window.__siteStarted) document.documentElement.classList.add("did-not-start");
  };
  addEventListener("error", function (event) {
    var el = event.target;
    if (el && el.tagName === "SCRIPT" && el.src.indexOf("/_next/") > -1) fail();
  }, true);
  setTimeout(fail, 20000);
})();`;

declare global {
  interface Window {
    __siteStarted?: boolean;
  }
}
