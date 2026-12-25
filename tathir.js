// Tathir: status syariah ikut masa, dan pembahagian keuntungan kepada yang boleh disimpan dan yang perlu didermakan.
const RIWAYAT = {}, NAMA_TP = {};                    // kod -> [{t, patuh}], kod -> nama dalam Jadual 2
for (const [t, j1, j2] of SEJARAH) {
  for (const k of j1.split(' ')) (RIWAYAT[k] ??= []).push({t, patuh: true});
  for (const x of j2.split(';')) { const i = x.indexOf(' '), k = x.slice(0, i); NAMA_TP[k] = x.slice(i + 1) + ' Bhd'; (RIWAYAT[k] ??= []).push({t, patuh: false}); }
}
const namaKod = k => SCMAP[k]?.nama || NAMA_TP[k] || k;
function status(kod) {                               // status terkini yang diketahui
  const r = RIWAYAT[kod], a = r?.[r.length - 1];
  if (a && !a.patuh) return {patuh: false, sejak: a.t};
  return SCMAP[kod] ? {patuh: true, sejak: a?.t || null} : null;
}
const TAK_PATUH = Object.keys(NAMA_TP).filter(k => status(k)?.patuh === false).map(k => ({kod: k, nama: namaKod(k), sejak: status(k).sejak}));
// Terapung: pernah dikelaskan tidak patuh, kemudian dikelaskan patuh semula
const TERAPUNG = Object.keys(RIWAYAT).filter(k => status(k)?.patuh && RIWAYAT[k].some(x => !x.patuh))
  .map(k => ({kod: k, nama: namaKod(k), gugur: RIWAYAT[k].find(x => !x.patuh).t, kembali: RIWAYAT[k][RIWAYAT[k].length - 1].t}));

/* k = {unit, kos, mula, ev: [{t, h, d}, ...]}
   ev[0] = belian, ev[tengah] = setiap pertukaran status, ev[akhir] = jualan atau harga hari ini.
   d = dividen (RM) diterima antara peristiwa itu dengan peristiwa berikutnya. mula = kaunter patuh semasa dibeli.
   Peraturan SC:
   - harga pada tarikh kuat kuasa >= kos: keuntungan sehingga tarikh itu disimpan; dividen dan kenaikan harga selepasnya didermakan.
   - harga < kos: dividen boleh disimpan sehingga dividen diterima + nilai pasaran = kos; lebihannya didermakan.
     (Dividen yang diterima sebelum tarikh kuat kuasa kekal boleh disimpan.)
   - terbeli semasa tidak patuh: semua keuntungan dan dividen didermakan, kos sahaja disimpan.
   Kaedah apps (tiada panduan khusus SC): tempoh tidak patuh ditutup pada tarikh kaunter patuh semula; kenaikan selepas itu boleh disimpan. */
function kiraTathir(k) {
  const u = k.unit, C = u * k.ev[0].h + (k.kos || 0), n = k.ev.length - 1, tempoh = [];
  let div = 0, dermaDiv = 0, dermaModal = 0;
  for (let i = 0; i < n; i++) {
    const a = k.ev[i], b = k.ev[i + 1], patuh = i % 2 === 0 ? k.mula : !k.mula, D = a.d || 0, ubah = (b.h - a.h) * u, naik = Math.max(0, ubah);
    let kes = 'patuh', derma = 0;
    div += D;
    if (!patuh) {
      if (i === 0) { kes = 'silap'; derma = D + naik; }
      else if (a.h * u >= C - 1e-9) { kes = 'atas'; derma = D + naik; }
      else { kes = 'bawah'; derma = Math.min(D + Math.max(0, b.h * u - C), Math.max(0, div - dermaDiv - dermaModal + b.h * u - C)); }
    }
    const modal = kes === 'bawah' ? derma - Math.min(derma, D) : Math.min(derma, naik);
    dermaModal += modal; dermaDiv += derma - modal;
    tempoh.push({dari: a, hingga: b, patuh, ubah, div: D, derma, kes});
  }
  const nilai = k.ev[n].h * u, untungModal = nilai - C, jumlah = untungModal + div;
  const dm = Math.min(dermaModal, Math.max(0, untungModal));    // kenaikan yang hilang semula sebelum jualan tidak pernah diterima
  const derma = dermaDiv + dm;
  return {tempoh, C, nilai, div, jumlah, derma, dermaDiv, dermaModal: dm, dipotong: dermaModal - dm, simpan: jumlah - derma,
    patuhKini: tempoh[n - 1].patuh, pulangModal: Math.max(0, (C - div) / u), kos: k.kos || 0};
}
// Pulangkan senarai masalah: [indeks peristiwa, 'harga' | 'tarikh' | 'turutan'] atau 'unit'
function semakTathir(k) {
  const m = [];
  if (!(k.unit > 0)) m.push([-1, 'unit']);
  k.ev.forEach((e, i) => { if (!(e.h > 0)) m.push([i, 'harga']); if (!e.t) m.push([i, 'tarikh']); else if (i && k.ev[i - 1].t && e.t < k.ev[i - 1].t) m.push([i, 'turutan']); });
  return m;
}
