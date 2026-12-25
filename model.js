// Enjin skor kesihatan, tahap risiko dan simulasi. Semua ambang ditulis di sini supaya mudah disemak dan diubah.
const SCMAP = {};
for (const [k, v] of Object.entries(SC)) {
  const [pasaran, sektor] = k.split('|');
  for (const x of v.split(';')) {
    const i = x.indexOf(' '), kod = x.slice(0, i), n = x.slice(i + 1);
    SCMAP[kod] = {kod, nama: /Ltd|Public/.test(n) ? n : n + ' Bhd', pasaran, sektor, baharu: BAHARU.includes(kod)};
  }
}
const num = v => v === '-' ? null : +v.replace('s', '');
// Pulangkan mata bagi ambang pertama yang dilepasi: tangga(nilai, [[ambang, mata], ...], mata terendah)
const tangga = (v, a, lain) => { for (const [t, m] of a) if (v >= t) return m; return lain; };

const BANK = ['BIMB', 'MBSB'];
function skor(c) {
  const bahagian = [];
  const tambah = (nama, item) => {
    const ada = item.filter(x => x[0] !== null);
    if (ada.length) bahagian.push({nama, mata: ada.reduce((s, x) => s + x[1], 0), penuh: ada.reduce((s, x) => s + x[2], 0)});
  };
  const sekali = c.epsG !== null && c.epsG > 300;            // keuntungan luar biasa sekali sahaja
  const bukan = c.opm !== null && c.nm > c.opm * 1.5;        // untung terutamanya bukan operasi
  const f = sekali || bukan ? 0.5 : 1;
  tambah(['Keuntungan', 'Profitability'], [
    [c.roe, f * tangga(c.roe, [[15, 15], [10, 12], [5, 8], [0, 4]], 0), 15],
    [c.nm, f * tangga(c.nm, [[15, 15], [8, 11], [3, 7], [0, 3]], 0), 15]]);
  if (!c.bank) {
    tambah(['Kekuatan kewangan', 'Financial strength'], [
      [c.de, c.de <= .3 ? 18 : c.de <= .6 ? 14 : c.de <= 1 ? 9 : c.de <= 1.5 ? 5 : 1, 18],
      [c.cr, tangga(c.cr, [[2, 12], [1.5, 10], [1, 7], [.7, 3]], 0), 12]]);
    tambah(['Aliran tunai', 'Cash flow'], [[c.fcf, tangga(c.fcf, [[10, 15], [5, 11], [0, 7]], 0), 15]]);
  }
  tambah(['Pertumbuhan', 'Growth'], [
    [c.revG, tangga(c.revG, [[10, 7], [3, 5], [0, 3]], 0), 7],
    [c.epsG, sekali ? 2 : tangga(c.epsG, [[15, 8], [5, 6], [0, 4]], 0), 8]]);
  const bayar = c.pe ? c.dy * c.pe : null;                   // nisbah bayaran dividen, % keuntungan
  const berat = c.dy > 0 && (bayar === null || bayar > 100);
  tambah(['Dividen', 'Dividend'], [[c.dy, Math.max(0, tangga(c.dy, [[5, 10], [3, 8], [1, 5], [.01, 2]], 0) - (berat ? 4 : 0)), 10]]);
  const m = bahagian.reduce((s, b) => s + b.mata, 0), p = bahagian.reduce((s, b) => s + b.penuh, 0);
  return {jumlah: Math.round(m / p * 100), bahagian, sekali, bukan, bayar, berat};
}
// Turun naik tahunan daripada julat harga harian (kaedah Parkinson): sigma = julat / 1.665 x akar(252), minimum 15%.
const turunNaik = julat => Math.max(15, julat / Math.sqrt(4 * Math.log(2)) * Math.sqrt(252));
const tahap = c => c.sig >= 40 || c.skor < 35 ? 2 : c.sig < 25 && c.skor >= 50 ? 0 : 1;
// Teks dwibahasa disimpan sebagai [Bahasa Melayu, English]
const TAHAP = [['Lebih rendah', 'Lower'], ['Sederhana', 'Moderate'], ['Tinggi', 'High']];

// Taburan normal kumulatif (penghampiran Zelen & Severo)
function cdf(x) {
  const t = 1 / (1 + .2316419 * Math.abs(x)), d = .3989422804 * Math.exp(-x * x / 2);
  const p = d * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x > 0 ? 1 - p : p;
}
// Andaian pulangan tahunan (dividen termasuk): 2% bagi skor 0 hingga 10% bagi skor 100.
const pulanganAsal = s => Math.round((2 + .08 * s) * 2) / 2;
function simulasi(sig, mu, tahun) {
  const s = sig / 100, m = Math.log(1 + mu / 100) - s * s / 2, a = s * Math.sqrt(tahun);
  const q = z => Math.exp(m * tahun + z * a);
  return {rugi: cdf(-m * tahun / a), rugi20: cdf((Math.log(.8) - m * tahun) / a), buruk: q(-1.2816), tengah: q(0), baik: q(1.2816)};
}

const KO = FIN.trim().split('\n').map(l => {
  const a = l.split(' '), n = a.map(num), i = SCMAP[a[1]];
  const c = {tk: a[0], kod: a[1], nama: i.nama, sektor: i.sektor, harga: n[2], mc: n[3], pe: n[4], epsG: n[5], dy: n[6], rev: n[7], revG: n[8], ni: n[9],
    nm: n[10], roe: n[11], fcf: n[12], de: n[13], cr: n[14], p: n.slice(15, 20), sen: a.slice(15, 20).map(x => x.endsWith('s')), julat: n[20], bank: BANK.includes(a[0]), opm: BUKAN_TERAS[a[0]] ?? null};
  const s = skor(c);
  c.s = s; c.skor = s.jumlah; c.sig = turunNaik(c.julat); c.tahap = tahap(c);
  c.rugi1 = simulasi(c.sig, pulanganAsal(c.skor), 1).rugi;
  return c;
});
const KOD = Object.fromEntries(KO.map(c => [c.kod, c]));

// Campuran aset ikut profil risiko: [simpanan & sukuk, ETF / unit trust syariah, saham individu], % daripada wang pelaburan
const PROFIL = [
  {nama: ['Konservatif', 'Conservative'], campur: [60, 30, 10], kadar: .3, ket: ['Anda utamakan modal kekal selamat. Saham individu hanya bahagian kecil.', 'You put keeping your capital first. Individual shares are only a small part.'], syarat: ['risiko lebih rendah, skor 60 ke atas, dividen 2.5% ke atas', 'lower risk, score of 60 or more, dividend yield of 2.5% or more']},
  {nama: ['Sederhana', 'Moderate'], campur: [35, 40, 25], kadar: .45, ket: ['Anda terima turun naik sederhana untuk peluang pulangan lebih baik.', 'You accept moderate swings for a chance of better returns.'], syarat: ['risiko lebih rendah atau sederhana, skor 60 ke atas', 'lower or moderate risk, score of 60 or more']},
  {nama: ['Agresif', 'Aggressive'], campur: [10, 45, 45], kadar: .6, ket: ['Anda sanggup lihat nilai jatuh besar demi pertumbuhan jangka panjang.', 'You can sit through large falls in pursuit of long-term growth.'], syarat: ['skor 55 ke atas, hasil atau keuntungan tumbuh 10% ke atas', 'score of 55 or more, revenue or earnings growing 10% or more']}];
function senaraiPendek(r, n = 6) {
  const lulus = KO.filter(c => !c.s.sekali && !c.s.bukan && (r === 0 ? c.tahap === 0 && c.skor >= 60 && c.dy >= 2.5 : r === 1 ? c.tahap < 2 && c.skor >= 60 : c.skor >= 55 && (c.revG >= 10 || c.epsG >= 10)));
  const kira = c => r === 2 ? c.skor + Math.min(30, Math.max(c.revG || 0, 0)) / 2 : c.skor;
  const guna = new Set();
  return lulus.sort((a, b) => kira(b) - kira(a) || b.mc - a.mc).filter(c => !guna.has(c.sektor) && guna.add(c.sektor)).slice(0, n);
}
function bajet(b, r) {
  const kwsp = b.gaji * b.kwsp / 100, bersih = b.gaji - kwsp - b.potong, baki = bersih - b.komit, lebih = baki - b.belanja;
  const perlu = b.komit + b.belanja, bulan = perlu > 0 ? b.dana / perlu : 0;
  let kadar = 0, sebab;
  if (bersih <= 0) sebab = ['Semak semula angka: potongan melebihi gaji.', 'Check your figures: deductions are more than your salary.'];
  else if (lebih <= 0) sebab = ['Belanja dan komitmen sudah melebihi gaji bersih. Kurangkan dahulu sebelum melabur.', 'Spending and commitments use up all of your take-home pay. Bring them down before investing.'];
  else if (b.hutang) sebab = ['Selesaikan hutang berkos tinggi dahulu. Kosnya biasanya lebih besar daripada pulangan pelaburan yang munasabah.', 'Clear high-cost debt first. It usually costs more than an investment can reasonably earn.'];
  else if (bulan < 1) sebab = ['Bina dana kecemasan sekurang-kurangnya satu bulan perbelanjaan dahulu.', 'Build an emergency fund of at least one month of expenses first.'];
  else if (bulan < 3) { kadar = PROFIL[r].kadar * .35; sebab = ['Mula kecil. Sebahagian besar lebihan masih pergi ke dana kecemasan sehingga cukup 3 bulan.', 'Start small. Most of your surplus still goes to the emergency fund until it covers 3 months.']; }
  else if (bulan < 6) { kadar = PROFIL[r].kadar * .7; sebab = ['Dana kecemasan sudah melepasi 3 bulan. Teruskan sehingga 6 bulan sambil melabur.', 'Your emergency fund covers more than 3 months. Keep building to 6 months while you invest.']; }
  else { kadar = PROFIL[r].kadar; sebab = ['Dana kecemasan sudah cukup 6 bulan. Anda boleh melabur pada kadar penuh profil anda.', 'Your emergency fund covers 6 months. You can invest at the full rate for your profile.']; }
  const labur = Math.min(Math.max(0, lebih) * kadar, Math.max(0, bersih) * .3);
  const simpan = lebih > 0 ? Math.min(lebih - labur, lebih * .8 - labur < 0 ? 0 : lebih * .8 - labur) : 0;
  return {kwsp, bersih, baki, lebih, perlu, bulan, labur, simpan, bebas: Math.max(0, lebih - labur - simpan), pct: bersih > 0 ? labur / bersih * 100 : 0, sebab,
    capai: simpan > 0 && bulan < 6 ? Math.ceil((perlu * 6 - b.dana) / simpan) : 0};
}
