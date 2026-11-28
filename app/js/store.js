/* DompetKeluarga — store.js.
   One job: state + persistence. Seeds localStorage from DK_DATA on first
   load, then every page reads totals from here, so adding, deleting or
   editing a budget updates the dashboard, budget page and report together. */
var DK_STORE = (function () {
  var KEY = "dompetkeluarga-v1";

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function seed() {
    return {
      categories: clone(DK_DATA.categories),
      transactions: clone(DK_DATA.transactions),
      savingsTarget: DK_DATA.savingsTarget,
      emergencyFund: clone(DK_DATA.emergencyFund)
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.transactions && parsed.categories) return parsed;
      }
    } catch (e) { /* storage unavailable: fall back to the seed in memory */ }
    var fresh = seed();
    save(fresh);
    return fresh;
  }

  var state = load();

  function save(next) {
    state = next || state;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    return state;
  }

  function reset() { return save(seed()); }

  function incomeTotal() {
    return DK_DATA.income.reduce(function (s, row) { return s + row.amount; }, 0);
  }

  function spentByCategory() {
    var out = {};
    state.categories.forEach(function (c) { out[c.id] = 0; });
    state.transactions.forEach(function (t) {
      if (out[t.cat] !== undefined) out[t.cat] += t.amount;
    });
    return out;
  }

  function spentTotal() {
    return state.transactions.reduce(function (s, t) { return s + t.amount; }, 0);
  }

  function budgetTotal() {
    return state.categories.reduce(function (s, c) { return s + c.budget; }, 0);
  }

  function categoryName(id) {
    var found = state.categories.filter(function (c) { return c.id === id; })[0];
    return found ? found.name : id;
  }

  function addTransaction(tx) {
    var next = clone(state);
    next.transactions.push({
      date: tx.date, desc: tx.desc, cat: tx.cat, amount: tx.amount
    });
    next.transactions.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    return save(next);
  }

  function deleteTransaction(index) {
    var next = clone(state);
    next.transactions.splice(index, 1);
    return save(next);
  }

  function updateBudget(id, budget) {
    var next = clone(state);
    next.categories.forEach(function (c) {
      if (c.id === id) c.budget = budget;
    });
    return save(next);
  }

  function lastTransaction() {
    return state.transactions[state.transactions.length - 1] || null;
  }

  function rupiah(n) {
    return "Rp " + Number(n || 0).toLocaleString("id-ID");
  }

  function shortDate(iso) {
    var parts = iso.split("-");
    var months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    return Number(parts[2]) + " " + months[Number(parts[1]) - 1];
  }

  return {
    get state() { return state; },
    load: load, save: save, reset: reset,
    incomeTotal: incomeTotal, spentByCategory: spentByCategory,
    spentTotal: spentTotal, budgetTotal: budgetTotal,
    categoryName: categoryName, addTransaction: addTransaction,
    deleteTransaction: deleteTransaction, updateBudget: updateBudget,
    lastTransaction: lastTransaction, rupiah: rupiah, shortDate: shortDate
  };
})();
