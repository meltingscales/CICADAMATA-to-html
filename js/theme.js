// Theme toggle: system -> dark -> light. Stored per-viewer.
(function () {
  var root = document.documentElement;
  var order = ["system", "dark", "light"];

  function read() {
    try { return localStorage.getItem("dx-theme") || "system"; } catch (e) { return "system"; }
  }
  function apply(mode) {
    if (mode === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", mode);
    var btn = document.querySelector(".theme-toggle");
    if (btn) btn.textContent = "Theme: " + mode;
  }

  apply(read());

  document.addEventListener("DOMContentLoaded", function () {
    apply(read());
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = order[(order.indexOf(read()) + 1) % order.length];
      try { localStorage.setItem("dx-theme", next); } catch (e) {}
      apply(next);
    });
  });
})();
