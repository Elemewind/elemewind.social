/* Keep the v2 namespace so existing drafts, scores and settings still load. */
(function () {
  "use strict";
  const key = "lorehaven.ethics.v2";

  window.LoreSave = {
    load(defaults) {
      const fresh = JSON.parse(JSON.stringify(defaults));
      try {
        return { ...fresh, ...JSON.parse(localStorage.getItem(key)) };
      } catch {
        return fresh;
      }
    },
    write(state) {
      try {
        localStorage.setItem(key, JSON.stringify(state));
        return true;
      } catch {
        return false;
      }
    }
  };
})();
