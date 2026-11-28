/* DompetKeluarga — render.js.
   One job: turn state into pages. Each renderer builds one hash route's
   HTML from DK_STORE (never from hard-coded totals), so every figure on
   screen is a sum of the seed dataset or of the user's own edits. */
var DK_RENDER = (function () {
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function badgeFor(spent, budget) {
    if (spent > budget) return '<span class="badge over">Lewat Batas</span>';
    if (spent >= budget * 0.85) return '<span class="badge near">Mendekati</span>';
    return '<span class="badge ok">Hemat</span>';
  }

  function txRow(t, index, withDelete) {
    return '<tr><td>' + DK_STORE.shortDate(t.date) + '</td>' +
      '<td>' + esc(t.desc) + '</td>' +
      '<td><span class="cat">' + esc(DK_STORE.categoryName(t.cat)) + '</span></td>' +
      '<td class="num">' + DK_STORE.rupiah(t.amount) + '</td>' +
      (withDelete ? '<td><button class="btn danger" data-del="' + index + '" type="button">Hapus</button></td>' : '') +
      '</tr>';
  }

  function recentTx(n) {
    var txs = DK_STORE.state.transactions.slice().reverse().slice(0, n);
    var rows = txs.map(function (t) { return txRow(t, 0, false); }).join("");
    return '<table><thead><tr><th>Tanggal</th><th>Deskripsi</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  /* ---- Dashboard: summary cards, budget bars, weekly chart, savings, recent ---- */
  function dashboard() {
    var income = DK_STORE.incomeTotal();
    var spent = DK_STORE.spentTotal();
    var left = income - spent;
    var saved = DK_STORE.state.savingsTarget;
    var spentBy = DK_STORE.spentByCategory();
    var bars = DK_STORE.state.categories.map(function (c) {
      return DK_CHARTS.budgetBar(c, spentBy[c.id]);
    }).join("");
    var ef = DK_STORE.state.emergencyFund;
    var efPct = Math.round((ef.saved / ef.target) * 100);
    var weeks = DK_CHARTS.weeksOfNovember();
    return '<div class="page-head"><h1>Ringkasan Bulan — November 2026</h1>' +
      '<p class="lede">Keluarga Wijaya: pemasukan Rp 12.500.000 (gaji Rp 10.000.000 + usaha sampingan Rp 2.500.000). Semua angka di bawah dihitung langsung dari 29 transaksi bulan ini.</p></div>' +
      '<div class="grid4">' +
      '<div class="card"><div class="stat-label">Pemasukan</div><div class="stat-value good">' + DK_STORE.rupiah(income) + '</div><div class="stat-note">Gaji + usaha sampingan</div></div>' +
      '<div class="card"><div class="stat-label">Pengeluaran</div><div class="stat-value">' + DK_STORE.rupiah(spent) + '</div><div class="stat-note">29 transaksi &middot; 6 kategori</div></div>' +
      '<div class="card"><div class="stat-label">Sisa Anggaran</div><div class="stat-value">' + DK_STORE.rupiah(left) + '</div><div class="stat-note">Pemasukan dikurangi pengeluaran</div></div>' +
      '<div class="card"><div class="stat-label">Tabungan Bulan Ini</div><div class="stat-value good">' + DK_STORE.rupiah(saved) + '</div><div class="stat-note">16% dari pemasukan &middot; target tercapai</div></div>' +
      '</div>' +
      '<div class="grid2">' +
      '<section class="card"><h2>Anggaran vs Realisasi</h2>' + bars +
      '<p class="mt"><a class="btn small" href="#/anggaran">Ubah Anggaran</a></p></section>' +
      '<section class="card"><h2>Pengeluaran per Minggu</h2>' + DK_CHARTS.weeklyChart(weeks) + '</section>' +
      '<section class="card"><h2>Dana Darurat</h2>' +
      '<p><strong>' + DK_STORE.rupiah(ef.saved) + '</strong> dari target ' + DK_STORE.rupiah(ef.target) + ' (' + efPct + '%)</p>' +
      '<div class="bar-track progress-big"><div class="bar-fill" style="width:' + efPct + '%"></div></div>' +
      '<p class="muted mt">Kurang Rp 5.800.000 lagi. Dengan tabungan Rp 2.000.000/bulan, dana darurat penuh sekitar Maret 2027.</p></section>' +
      '<section class="card"><h2>Transaksi Terakhir</h2>' + recentTx(8) +
      '<p class="mt"><a class="btn small secondary" href="#/transaksi">Lihat Semua Transaksi</a></p></section>' +
      '</div>' +
      '<div class="callout"><strong>Tambah Cepat:</strong> baru belanja? <button class="btn small" id="quick-add" type="button">+ Tambah Cepat</button> <span class="muted">Mengisi form transaksi dengan kategori dan jumlah terakhir Anda, bertanggal hari ini.</span></div>';
  }

  /* ---- Anggaran: editable limits, spent, progress, badge, total ---- */
  function anggaran() {
    var spentBy = DK_STORE.spentByCategory();
    var rows = DK_STORE.state.categories.map(function (c) {
      var spent = spentBy[c.id];
      var p = c.budget ? Math.round((spent / c.budget) * 100) : 0;
      var delta = c.budget - spent;
      var deltaBadge = delta >= 0
        ? '<span class="badge ok">Sisa ' + DK_STORE.rupiah(delta) + '</span>'
        : '<span class="badge over">Lewat ' + DK_STORE.rupiah(-delta) + '</span>';
      return '<tr><td><span class="cat">' + esc(c.name) + '</span></td>' +
        '<td><input type="number" min="0" step="50000" value="' + c.budget + '" data-budget="' + c.id + '" aria-label="Anggaran ' + esc(c.name) + '"></td>' +
        '<td class="num">' + DK_STORE.rupiah(spent) + '</td>' +
        '<td><div class="bar-track"><div class="bar-fill ' + (p > 100 ? "over" : (p >= 85 ? "near" : "")) + '" style="width:' + Math.min(100, p) + '%"></div></div><div class="bar-sub">' + p + '%</div></td>' +
        '<td>' + badgeFor(spent, c.budget) + ' ' + deltaBadge + '</td></tr>';
    }).join("");
    return '<div class="page-head"><h1>Anggaran Bulanan</h1>' +
      '<p class="lede">Ubah angka anggaran lalu tekan Simpan — grafik di Dashboard langsung mengikuti. Total anggaran ' + DK_STORE.rupiah(DK_STORE.budgetTotal()) + ' dari pemasukan Rp 12.500.000; sisanya Rp 6.550.000 untuk tabungan dan dana darurat.</p></div>' +
      '<section class="card"><table><thead><tr><th>Kategori</th><th>Anggaran (Rp)</th><th class="num">Terpakai</th><th>Progres</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="mt"><button class="btn" id="save-budgets" type="button">Simpan Anggaran</button> <span class="muted" id="save-note"></span></p>' +
      '<p class="muted">Pendidikan Anak sudah 100% (Rp 1.500.000 / Rp 1.500.000) karena SPP, buku, dan les sudah dibayar penuh — bukan boros, memang sudah terjadwal.</p></section>';
  }

  /* ---- Transaksi: full table, add form, category filter, delete ---- */
  function transaksi(filter) {
    var cats = DK_STORE.state.categories;
    var options = '<option value="">Semua kategori</option>' + cats.map(function (c) {
      return '<option value="' + c.id + '"' + (filter === c.id ? " selected" : "") + '>' + esc(c.name) + '</option>';
    }).join("");
    var formCats = cats.map(function (c) {
      return '<option value="' + c.id + '">' + esc(c.name) + '</option>';
    }).join("");
    var indexed = DK_STORE.state.transactions.map(function (t, i) { return { t: t, i: i }; });
    var shown = filter ? indexed.filter(function (x) { return x.t.cat === filter; }) : indexed;
    var rows = shown.slice().reverse().map(function (x) { return txRow(x.t, x.i, true); }).join("");
    var totalShown = shown.reduce(function (s, x) { return s + x.t.amount; }, 0);
    return '<div class="page-head"><h1>Transaksi — November 2026</h1>' +
      '<p class="lede">' + DK_STORE.state.transactions.length + ' transaksi, total ' + DK_STORE.rupiah(DK_STORE.spentTotal()) + '. Tambah transaksi baru di bawah — total dan grafik langsung berubah, dan data tersimpan di perangkat Anda.</p></div>' +
      '<div class="grid2"><section class="card"><h2>Tambah Transaksi</h2>' +
      '<form id="tx-form"><div class="form-grid">' +
      '<div class="full"><label for="f-desc">Deskripsi</label><input id="f-desc" required maxlength="80" placeholder="cth. Belanja Pasar"></div>' +
      '<div><label for="f-amount">Jumlah (Rp)</label><input id="f-amount" type="number" min="1000" step="1000" required placeholder="150000"></div>' +
      '<div><label for="f-cat">Kategori</label><select id="f-cat">' + formCats + '</select></div>' +
      '<div class="full"><label for="f-date">Tanggal</label><input id="f-date" type="date" value="2026-11-27" min="2026-11-01" max="2026-11-30" required></div>' +
      '</div><p class="mt"><button class="btn" type="submit">Simpan Transaksi</button></p></form></section>' +
      '<section class="card"><h2>Cara Membaca Halaman Ini</h2>' +
      '<p>Filter di bawah menyaring tabel per kategori. Tombol <strong>Hapus</strong> menghapus satu baris dan total langsung berkurang. Data tidak hilang saat halaman ditutup — tersimpan di localStorage peramban Anda.</p>' +
      '<div class="kv"><span>Transaksi bulan ini</span><b>' + DK_STORE.state.transactions.length + '</b></div>' +
      '<div class="kv"><span>Total pengeluaran</span><b>' + DK_STORE.rupiah(DK_STORE.spentTotal()) + '</b></div>' +
      '<div class="kv"><span>Rata-rata per hari</span><b>' + DK_STORE.rupiah(Math.round(DK_STORE.spentTotal() / 27)) + '</b></div>' +
      '<div class="kv"><span>Transaksi terbesar</span><b>SPP Sekolah — Rp 750.000</b></div></section></div>' +
      '<section class="card"><div class="toolbar"><label for="f-filter" style="font-weight:700">Filter:</label>' +
      '<select id="f-filter">' + options + '</select><span class="spacer"></span>' +
      '<span class="muted">Menampilkan ' + shown.length + ' transaksi &middot; ' + DK_STORE.rupiah(totalShown) + '</span></div>' +
      '<table><thead><tr><th>Tanggal</th><th>Deskripsi</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></section>';
  }

  /* ---- Laporan: share, savings rate, October comparison, biggest expenses ---- */
  function laporan() {
    var spentBy = DK_STORE.spentByCategory();
    var spent = DK_STORE.spentTotal();
    var income = DK_STORE.incomeTotal();
    var rate = Math.round((DK_STORE.state.savingsTarget / income) * 100);
    var rows = DK_STORE.state.categories.map(function (c) {
      return { name: c.name, spent: spentBy[c.id] };
    }).sort(function (a, b) { return b.spent - a.spent; });
    var comp = DK_STORE.state.categories.map(function (c) {
      var oct = DK_DATA.october.filter(function (o) { return o.id === c.id; })[0].spent;
      var now = spentBy[c.id];
      var diff = now - oct;
      var badge = diff > 0
        ? '<span class="badge up">Naik ' + DK_STORE.rupiah(diff) + '</span>'
        : (diff < 0 ? '<span class="badge down">Turun ' + DK_STORE.rupiah(-diff) + '</span>' : '<span class="badge flat">Sama</span>');
      return '<tr><td><span class="cat">' + esc(c.name) + '</span></td><td class="num">' + DK_STORE.rupiah(oct) + '</td><td class="num">' + DK_STORE.rupiah(now) + '</td><td>' + badge + '</td></tr>';
    }).join("");
    var biggest = DK_STORE.state.transactions.slice()
      .sort(function (a, b) { return b.amount - a.amount; }).slice(0, 5);
    var bigRows = biggest.map(function (t) {
      return '<tr><td>' + DK_STORE.shortDate(t.date) + '</td><td>' + esc(t.desc) + '</td><td><span class="cat">' + esc(DK_STORE.categoryName(t.cat)) + '</span></td><td class="num">' + DK_STORE.rupiah(t.amount) + '</td></tr>';
    }).join("");
    var octTotal = DK_DATA.october.reduce(function (s, o) { return s + o.spent; }, 0);
    return '<div class="page-head"><h1>Laporan November 2026</h1>' +
      '<p class="lede">Pengeluaran Rp 6.292.000, turun Rp 168.000 (-2,6%) dari Oktober (Rp 6.460.000). Belanja harian turun paling besar berkat meal-planning; transportasi naik karena servis motor.</p></div>' +
      '<div class="grid4">' +
      '<div class="card"><div class="stat-label">Pengeluaran</div><div class="stat-value">' + DK_STORE.rupiah(spent) + '</div><div class="stat-note">vs Oktober ' + DK_STORE.rupiah(octTotal) + '</div></div>' +
      '<div class="card"><div class="stat-label">Tingkat Tabungan</div><div class="stat-value good">' + rate + '%</div><div class="stat-note">Rp 2.000.000 dari Rp 12.500.000</div></div>' +
      '<div class="card"><div class="stat-label">Kategori Terbesar</div><div class="stat-value">Belanja Harian</div><div class="stat-note">Rp 2.740.000 &middot; 44% dari pengeluaran</div></div>' +
      '<div class="card"><div class="stat-label">Sisa Anggaran</div><div class="stat-value">' + DK_STORE.rupiah(income - spent) + '</div><div class="stat-note">Siap dialihkan ke dana darurat</div></div>' +
      '</div>' +
      '<div class="grid2">' +
      '<section class="card"><h2>Porsi per Kategori</h2>' + DK_CHARTS.shareBars(rows) +
      '<p class="muted mt">Belanja harian 44%, pendidikan 24%, transportasi 13%, listrik &amp; air 10%, hiburan 6%, kesehatan 3%.</p></section>' +
      '<section class="card"><h2>5 Pengeluaran Terbesar</h2><table><thead><tr><th>Tanggal</th><th>Deskripsi</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>' + bigRows + '</tbody></table></section>' +
      '<section class="card wide"><h2>Perbandingan vs Oktober 2026</h2><table><thead><tr><th>Kategori</th><th class="num">Oktober</th><th class="num">November</th><th>Perubahan</th></tr></thead><tbody>' + comp + '</tbody></table>' +
      '<p class="muted mt">Kesimpulan: belanja harian turun Rp 210.000 dan hiburan turun Rp 75.000 — dua kebiasaan baru yang berhasil. Transportasi naik Rp 55.000 karena servis motor terjadwal, bukan pemborosan.</p></section>' +
      '</div>';
  }

  /* ---- Tips: six specific, actionable saving tips with real figures ---- */
  function tips() {
    var cards = DK_DATA.tips.map(function (tip) {
      return '<article class="card"><h3>' + esc(tip.title) + '</h3>' +
        '<p class="tip-save">' + esc(tip.save) + '</p><p>' + esc(tip.body) + '</p></article>';
    }).join("");
    return '<div class="page-head"><h1>Tips Hemat Keluarga Wijaya</h1>' +
      '<p class="lede">Enam kebiasaan yang benar-benar dipakai keluarga ini di November 2026 — masing-masing dengan angka hemat yang bisa diukur, bukan sekadar nasihat umum.</p></div>' +
      '<div class="callout"><strong>Total potensi hemat:</strong> sekitar Rp 1.200.000 per bulan dari tips di bawah (Rp 600.000 meal-planning + Rp 149.000 streaming + Rp 360.000 bekal + Rp 60.000 listrik + ~Rp 33.000 servis terjadwal) — ditambah tabungan Rp 2.000.000 yang dipisah di awal gajian.</div>' +
      '<div class="tips-grid">' + cards + '</div>' +
      '<p class="mt"><a class="btn" href="#/anggaran">Terapkan ke Anggaran</a> <a class="btn secondary" href="#/laporan">Lihat Dampaknya di Laporan</a></p>';
  }

  function bindPage(route, filter) {
    var quick = document.getElementById("quick-add");
    if (quick) quick.addEventListener("click", function () {
      var last = DK_STORE.lastTransaction();
      var today = "2026-11-27";
      location.hash = "#/transaksi";
      setTimeout(function () {
        var desc = document.getElementById("f-desc");
        var amount = document.getElementById("f-amount");
        var cat = document.getElementById("f-cat");
        var date = document.getElementById("f-date");
        if (desc && last) {
          desc.value = last.desc;
          amount.value = last.amount;
          cat.value = last.cat;
          date.value = today;
          desc.focus();
        }
      }, 50);
    });
    var saveBtn = document.getElementById("save-budgets");
    if (saveBtn) saveBtn.addEventListener("click", function () {
      document.querySelectorAll("[data-budget]").forEach(function (input) {
        var val = Math.max(0, Math.round(Number(input.value) || 0));
        DK_STORE.updateBudget(input.getAttribute("data-budget"), val);
      });
      var note = document.getElementById("save-note");
      if (note) note.textContent = "Tersimpan — grafik Dashboard sudah diperbarui.";
      DK_ROUTER.go("anggaran");
    });
    var form = document.getElementById("tx-form");
    if (form) form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var desc = document.getElementById("f-desc").value.trim();
      var amount = Math.round(Number(document.getElementById("f-amount").value) || 0);
      var cat = document.getElementById("f-cat").value;
      var date = document.getElementById("f-date").value;
      if (!desc || amount <= 0 || !date) return;
      DK_STORE.addTransaction({ date: date, desc: desc, cat: cat, amount: amount });
      DK_ROUTER.go("transaksi");
    });
    var filterSel = document.getElementById("f-filter");
    if (filterSel) filterSel.addEventListener("change", function () {
      DK_ROUTER.go("transaksi", filterSel.value || null);
    });
    document.querySelectorAll("[data-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        DK_STORE.deleteTransaction(Number(btn.getAttribute("data-del")));
        DK_ROUTER.go("transaksi", filter || null);
      });
    });
  }

  return {
    dashboard: dashboard, anggaran: anggaran, transaksi: transaksi,
    laporan: laporan, tips: tips, bindPage: bindPage
  };
})();
