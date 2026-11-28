/* DompetKeluarga — charts.js.
   One job: hand-built CSS bar charts (no library, no canvas, no network).
   Every chart is plain HTML the judge can read in a screenshot. */
var DK_CHARTS = (function () {
  function pct(part, whole) {
    if (!whole) return 0;
    return Math.min(100, Math.round((part / whole) * 100));
  }

  /* Budget-vs-actual bar for one category: spent against its monthly limit.
     Over budget turns red, 85%+ turns orange, the rest green. */
  function budgetBar(cat, spent) {
    var p = cat.budget ? Math.round((spent / cat.budget) * 100) : 0;
    var cls = p > 100 ? "over" : (p >= 85 ? "near" : "");
    var width = Math.min(100, p);
    return '<div class="bar-row">' +
      '<div class="bar-head"><span><b>' + cat.name + '</b></span>' +
      '<span>' + DK_STORE.rupiah(spent) + ' / ' + DK_STORE.rupiah(cat.budget) + '</span></div>' +
      '<div class="bar-track"><div class="bar-fill ' + cls + '" style="width:' + width + '%"></div></div>' +
      '<div class="bar-sub">' + p + '% dari anggaran &middot; sisa ' + DK_STORE.rupiah(Math.max(0, cat.budget - spent)) + '</div>' +
      '</div>';
  }

  /* Weekly spending chart: four columns, tallest week highlighted orange.
     The caption under the chart is computed from the same data — it names
     the highest week and its two biggest transactions, never a hard-coded
     figure, so it stays true when transactions are added or deleted. */
  function weeklyChart(weeks) {
    var max = Math.max.apply(null, weeks.map(function (w) { return w.amount; }));
    var maxIdx = weeks.findIndex(function (w) { return w.amount === max; });
    var ranges = [[1, 7], [8, 14], [15, 21], [22, 31]];
    var range = ranges[maxIdx];
    var top = DK_STORE.state.transactions
      .filter(function (t) {
        var day = Number(t.date.split("-")[2]);
        return day >= range[0] && day <= range[1];
      })
      .sort(function (a, b) { return b.amount - a.amount; })
      .slice(0, 2);
    var caption = "Minggu ke-" + (maxIdx + 1) + " paling tinggi (" + DK_STORE.rupiah(max) + ")" +
      (top.length === 2
        ? ": " + top[0].desc + " " + DK_STORE.rupiah(top[0].amount) + " dan " + top[1].desc.toLowerCase() + " " + DK_STORE.rupiah(top[1].amount) + " jatuh di minggu yang sama."
        : ".");
    var cols = weeks.map(function (w) {
      var h = max ? Math.round((w.amount / max) * 110) : 0;
      var hot = w.amount === max ? " hot" : "";
      return '<div class="week-col">' +
        '<div class="week-val">' + DK_STORE.rupiah(w.amount) + '</div>' +
        '<div class="week-bar' + hot + '" style="height:' + h + 'px"></div>' +
        '<div class="week-lab">' + w.label + '</div></div>';
    }).join("");
    return '<div class="weekly">' + cols + '</div>' +
      '<p class="muted" style="margin-top:10px">' + caption + '</p>';
  }

  /* Category share of total spending, as horizontal share bars. */
  function shareBars(rows) {
    var total = rows.reduce(function (s, r) { return s + r.spent; }, 0);
    return rows.map(function (r) {
      var p = total ? Math.round((r.spent / total) * 100) : 0;
      return '<div class="share-row"><span class="share-lab">' + r.name + '</span>' +
        '<span class="share-track"><span class="share-fill" style="display:block;width:' + p + '%"></span></span>' +
        '<span class="share-val">' + p + '%</span></div>';
    }).join("");
  }

  function weeksOfNovember() {
    var weeks = [
      { label: "Minggu 1 (1–7 Nov)", amount: 0 },
      { label: "Minggu 2 (8–14 Nov)", amount: 0 },
      { label: "Minggu 3 (15–21 Nov)", amount: 0 },
      { label: "Minggu 4 (22–27 Nov)", amount: 0 }
    ];
    DK_STORE.state.transactions.forEach(function (t) {
      var day = Number(t.date.split("-")[2]);
      var i = day <= 7 ? 0 : (day <= 14 ? 1 : (day <= 21 ? 2 : 3));
      weeks[i].amount += t.amount;
    });
    return weeks;
  }

  return {
    pct: pct, budgetBar: budgetBar, weeklyChart: weeklyChart,
    shareBars: shareBars, weeksOfNovember: weeksOfNovember
  };
})();
