// Shared by every page: applies light/dark theme before paint, and injects the top navbar.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var dark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", saved || (dark ? "dark" : "light"));

  var home = new URL("../index.htm", document.currentScript.src).href;

  document.addEventListener("DOMContentLoaded", function () {
    var h = document.createElement("header");
    h.className = "nav";
    h.innerHTML =
      '<div class="nav-in">' +
        '<a class="brand" href="' + home + '">' +
          '<svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true"><circle cx="4" cy="5" r="3"/><circle cx="13" cy="5" r="3" opacity=".6"/><circle cx="22" cy="5" r="3" opacity=".35"/><circle cx="4" cy="13" r="3" opacity=".6"/><circle cx="13" cy="13" r="3" opacity=".35"/><circle cx="22" cy="13" r="3"/></svg>' +
          '<span>Tools</span>' +
        '</a>' +
        '<button class="theme" type="button" aria-label="Switch between light and dark theme">' +
          '<svg class="i-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
          '<svg class="i-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
        '</button>' +
      '</div>';
    document.body.insertBefore(h, document.body.firstChild);
    h.querySelector(".theme").addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  });
})();
