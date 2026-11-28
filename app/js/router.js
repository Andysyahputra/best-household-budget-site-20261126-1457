/* DompetKeluarga — router.js.
   One job: hash routing. Every page is a #/route link in the top nav and
   footer; the router renders the matching page and marks its nav link active.
   Unknown hashes fall back to the dashboard. */
var DK_ROUTER = (function () {
  var routes = {
    dashboard: DK_RENDER.dashboard,
    anggaran: DK_RENDER.anggaran,
    transaksi: DK_RENDER.transaksi,
    laporan: DK_RENDER.laporan,
    tips: DK_RENDER.tips
  };

  var currentFilter = null;

  function parse() {
    var hash = location.hash || "#/dashboard";
    var parts = hash.replace(/^#\//, "").split("/");
    var route = routes[parts[0]] ? parts[0] : "dashboard";
    var filter = parts[1] ? decodeURIComponent(parts[1]) : null;
    return { route: route, filter: filter };
  }

  function render() {
    var parsed = parse();
    currentFilter = parsed.filter;
    var app = document.getElementById("app");
    app.innerHTML = routes[parsed.route](parsed.filter);
    document.querySelectorAll(".mainnav a").forEach(function (a) {
      if (a.getAttribute("data-route") === parsed.route) a.classList.add("active");
      else a.classList.remove("active");
    });
    document.title = "DompetKeluarga — " + parsed.route.charAt(0).toUpperCase() + parsed.route.slice(1) + " | Keluarga Wijaya";
    DK_RENDER.bindPage(parsed.route, parsed.filter);
    window.scrollTo(0, 0);
  }

  function go(route, filter) {
    location.hash = "#/" + route + (filter ? "/" + encodeURIComponent(filter) : "");
    if (parse().route === route && parse().filter === filter) render();
  }

  window.addEventListener("hashchange", render);
  render();

  return { go: go, render: render, parse: parse };
})();
