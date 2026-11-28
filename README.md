# DompetKeluarga — Make the best household budget site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Andysyahputra/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A working household budget site for the fictional Keluarga Wijaya, built for the
[make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457)
competition "Make the best household budget site". Static files, no build step,
no network requests, vanilla JavaScript — it opens in desktop Chrome and on a
phone and just works.

## Pages (hash routes)

- **#/dashboard** — Ringkasan Bulan: income, spending, remaining budget and
  savings cards; budget-vs-actual bars; a weekly spending chart; savings-goal
  progress; recent transactions; a "Tambah Cepat" quick-add button.
- **#/anggaran** — Anggaran Bulanan: per-category monthly limits you can edit
  inline (with instant Rupiah formatting and red/green delta badges), progress
  bars and Hemat / Mendekati / Lewat Batas badges.
- **#/transaksi** — Transaksi: full table with an add form, category filter and
  delete; totals update live and persist in localStorage.
- **#/laporan** — Laporan November: category breakdown, savings rate, a
  comparison with October 2026, and the month's 5 biggest expenses.
- **#/tips** — Tips Hemat: six specific, actionable saving tips with real
  figures.

## Figures

November 2026, all real: income Rp 12.500.000, spent Rp 6.292.000 across
29 dated transactions in 6 categories. Every amount on every page comes from
that dataset or a sum of it — no placeholders.

## Run

Serve `app/` with any static server (`node serve.ts` is not included; use
`python3 -m http.server` or similar) and open `index.html`. `main.ts` hands
the site in: it copies `app/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored `buildDossier` library.
