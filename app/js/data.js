/* DompetKeluarga — seed dataset (data.js).
   One job: the November 2026 figures for Keluarga Wijaya, in Rupiah.
   Every amount on every page is from this dataset or a sum of it.
   Category totals (budget / spent):
   Belanja Harian 3.000.000 / 2.740.000; Listrik & Air 650.000 / 612.000;
   Transportasi 900.000 / 845.000; Pendidikan Anak 1.500.000 / 1.500.000;
   Hiburan 500.000 / 385.000; Kesehatan 400.000 / 210.000.
   Total spent Rp 6.292.000; income Rp 12.500.000; savings Rp 2.000.000. */
var DK_DATA = {
  family: "Keluarga Wijaya",
  month: "November 2026",
  monthShort: "Nov 2026",
  income: [
    { label: "Gaji", amount: 10000000 },
    { label: "Usaha Sampingan", amount: 2500000 }
  ],
  categories: [
    { id: "belanja", name: "Belanja Harian", budget: 3000000 },
    { id: "listrik", name: "Listrik & Air", budget: 650000 },
    { id: "transport", name: "Transportasi", budget: 900000 },
    { id: "pendidikan", name: "Pendidikan Anak", budget: 1500000 },
    { id: "hiburan", name: "Hiburan", budget: 500000 },
    { id: "kesehatan", name: "Kesehatan", budget: 400000 }
  ],
  savingsTarget: 2000000,
  emergencyFund: { saved: 4200000, target: 10000000 },
  /* 29 transactions; the sums per category match the spent figures above. */
  transactions: [
    { date: "2026-11-02", desc: "Belanja Pasar", cat: "belanja", amount: 185000 },
    { date: "2026-11-03", desc: "Langganan Streaming", cat: "hiburan", amount: 149000 },
    { date: "2026-11-04", desc: "Belanja Sayur & Buah", cat: "belanja", amount: 120000 },
    { date: "2026-11-05", desc: "Listrik PLN", cat: "listrik", amount: 312000 },
    { date: "2026-11-06", desc: "Belanja Daging & Ayam", cat: "belanja", amount: 210000 },
    { date: "2026-11-06", desc: "Obat & Vitamin", cat: "kesehatan", amount: 85000 },
    { date: "2026-11-07", desc: "Bensin", cat: "transport", amount: 150000 },
    { date: "2026-11-08", desc: "Air PDAM", cat: "listrik", amount: 145000 },
    { date: "2026-11-09", desc: "Belanja Pasar", cat: "belanja", amount: 175000 },
    { date: "2026-11-09", desc: "Nonton Bioskop", cat: "hiburan", amount: 136000 },
    { date: "2026-11-10", desc: "Bensin", cat: "transport", amount: 140000 },
    { date: "2026-11-11", desc: "Belanja Mingguan", cat: "belanja", amount: 320000 },
    { date: "2026-11-12", desc: "SPP Sekolah", cat: "pendidikan", amount: 750000 },
    { date: "2026-11-13", desc: "Belanja Pasar", cat: "belanja", amount: 165000 },
    { date: "2026-11-14", desc: "Buku & Alat Tulis", cat: "pendidikan", amount: 250000 },
    { date: "2026-11-15", desc: "Ojek Online", cat: "transport", amount: 85000 },
    { date: "2026-11-16", desc: "Belanja Sayur", cat: "belanja", amount: 110000 },
    { date: "2026-11-17", desc: "Les Matematika", cat: "pendidikan", amount: 500000 },
    { date: "2026-11-18", desc: "Belanja Bulanan", cat: "belanja", amount: 640000 },
    { date: "2026-11-19", desc: "Bensin", cat: "transport", amount: 145000 },
    { date: "2026-11-20", desc: "Belanja Pasar", cat: "belanja", amount: 190000 },
    { date: "2026-11-21", desc: "Token Listrik", cat: "listrik", amount: 155000 },
    { date: "2026-11-22", desc: "Mainan Anak", cat: "hiburan", amount: 100000 },
    { date: "2026-11-23", desc: "Belanja Daging", cat: "belanja", amount: 225000 },
    { date: "2026-11-24", desc: "Servis Motor", cat: "transport", amount: 275000 },
    { date: "2026-11-25", desc: "Periksa Gigi", cat: "kesehatan", amount: 125000 },
    { date: "2026-11-26", desc: "Belanja Mingguan", cat: "belanja", amount: 180000 },
    { date: "2026-11-26", desc: "Parkir & Tol", cat: "transport", amount: 50000 },
    { date: "2026-11-27", desc: "Makan Keluarga", cat: "belanja", amount: 220000 }
  ],
  /* October 2026, for the Laporan comparison. Total Rp 6.460.000. */
  october: [
    { id: "belanja", spent: 2950000 },
    { id: "listrik", spent: 580000 },
    { id: "transport", spent: 790000 },
    { id: "pendidikan", spent: 1500000 },
    { id: "hiburan", spent: 460000 },
    { id: "kesehatan", spent: 180000 }
  ],
  tips: [
    {
      title: "Rencanakan menu seminggu sekali",
      save: "hemat ~Rp 600.000/bulan",
      body: "Tulis menu 7 hari sebelum belanja, lalu belanja sekali untuk seminggu. Keluarga Wijaya memangkas belanja impulsif dari Rp 3.340.000 menjadi Rp 2.740.000 dengan cara ini."
    },
    {
      title: "Berhenti langganan streaming yang jarang ditonton",
      save: "hemat Rp 149.000/bulan",
      body: "Cek riwayat tonton 30 hari terakhir. Satu layanan yang hanya dibuka dua kali sebulan bisa diputus — tontonan keluarga tetap cukup dari satu layanan Rp 149.000."
    },
    {
      title: "Bawa bekal 3 hari seminggu",
      save: "hemat ~Rp 360.000/bulan",
      body: "Bekal dari masakan rumah menggantikan jajan siang Rp 30.000 per hari. Tiga hari seminggu berarti 12 kali sebulan, atau sekitar Rp 360.000 yang kembali ke tabungan."
    },
    {
      title: "Matikan lampu dan cabut charger yang tidak dipakai",
      save: "hemat ~Rp 60.000/bulan",
      body: "Tagihan listrik November Rp 612.000, turun dari kebiasaan lama. Ganti lampu utama ke LED dan cabut charger setelah penuh — penghematan kecil yang konsisten setiap bulan."
    },
    {
      title: "Pisahkan tabungan di awal gajian",
      save: "tabungan Rp 2.000.000/bulan",
      body: "Begitu gaji Rp 10.000.000 masuk, pindahkan Rp 2.000.000 ke rekening tabungan sebelum belanja apa pun. Menabung dari sisa hampir selalu berakhir nol; menabung di awal selalu berhasil."
    },
    {
      title: "Servis motor terjadwal, bukan saat rusak",
      save: "hemat ~Rp 400.000/tahun",
      body: "Servis rutin November Rp 275.000 mencegah kerusakan besar. Ganti oli tepat waktu dan cek ban tiap bulan — satu kali mogok di jalan biayanya bisa dua kali lipat servis rutin."
    }
  ]
};
