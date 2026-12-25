{
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const AWAL = {gaji: 3500, kwsp: 11, potong: 60, komit: 900, belanja: 1200, dana: 6500, hutang: false};
const CONTOH = () => ({id: 0, kod: '', nama: 'Syarikat A', contoh: true, unit: 1000, kos: 0, mula: true, ev: [{t: '2025-03-10', h: 1, d: 30}, {t: '2025-11-28', h: 1.3, d: 20}, {t: '2026-05-29', h: 1.55, d: 25}, {t: '2026-12-24', h: 1.8, d: 0}]});
const S = {en: 0, mahir: 0, jawab: {tempoh: 1, jatuh: 1, dana: 1, alami: 0, stabil: 1}, siap: false, pilih: null, b: {...AWAL}, kod: '2089', amaun: 1000, tahun: 5, mu: null, banding: [], pantau: [], kira: CONTOH(), pegang: [], tutup: ''};
const sah = k => k && Array.isArray(k.ev) && k.ev.length > 1 && k.ev.every(e => e && typeof e === 'object');
const muat = d => { if (d && typeof d === 'object') for (const k of Object.keys(S)) if (k in d && (typeof d[k] === typeof S[k] && d[k] !== null || k === 'mu' || k === 'pilih')) S[k] = d[k]; if (!KOD[S.kod]) S.kod = '2089'; if (!sah(S.kira)) S.kira = CONTOH(); S.pegang = Array.isArray(S.pegang) ? S.pegang.filter(sah) : []; };
try { muat(JSON.parse(localStorage.getItem('labur-syariah') || 'null')); } catch (e) {}
muat(window.claude?.hot?.data);
window.claude?.hot?.snapshot?.(() => S);
const simpan = () => { try { localStorage.setItem('labur-syariah', JSON.stringify(S)); } catch (e) {} };

// L(ms, en) memilih bahasa; P memilih daripada pasangan [ms, en]
const L = (m, e) => S.en ? e : m, P = a => Array.isArray(a) ? a[S.en ? 1 : 0] : a;
const rm = (v, d = 0) => (v < 0 ? '−' : '') + 'RM' + Math.abs(v).toLocaleString('en-MY', {minimumFractionDigits: d, maximumFractionDigits: d});
const pc = (v, d = 1) => v === null ? '–' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(d) + '%', tp = v => (v > 0 ? '+' : '') + pc(v);
const nb = (v, d = 2) => v === null ? '–' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(d);
const besar = m => Math.abs(m) >= 1000 ? rm(m / 1000, 1) + L(' bilion', ' bn') : rm(m) + L(' juta', ' m');
const BLN = [['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']];
const tkh = t => { const [y, m, d] = String(t).split('-'); return d ? `${+d} ${BLN[S.en ? 1 : 0][m - 1]} ${y}` : '–'; };
const hariIni = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const WR = ['var(--blue)', 'var(--mid)', 'var(--red)'], WT = ['var(--blue)', 'var(--mut)', 'var(--red)'];
const pilihan = (a, v) => a.map(([k, t]) => `<option value="${k}"${k === v ? ' selected' : ''}>${esc(P(t))}</option>`).join('');
const ASET = [['Simpanan & sukuk', 'Savings & sukuk'], ['ETF / unit trust syariah', 'Shariah ETF / unit trust'], ['Saham individu', 'Individual shares']];

// ---------- profil risiko
const KUIZ = [
  ['tempoh', ['Bila anda perlukan wang ini?', 'When will you need this money?'], [['Kurang 3 tahun', 'Within 3 years'], ['3 hingga 7 tahun', '3 to 7 years'], ['Lebih 7 tahun', 'After 7 years']]],
  ['jatuh', ['Pelaburan RM1,000 jatuh kepada RM800 dalam sebulan. Anda akan…', 'Your RM1,000 falls to RM800 in a month. You would…'], [['Jual semua', 'Sell everything'], ['Tunggu', 'Wait'], ['Tambah jika syarikat masih sihat', 'Add more if the company is still healthy']]],
  ['dana', ['Dana kecemasan anda cukup untuk…', 'Your emergency fund covers…'], [['Kurang sebulan', 'Less than a month'], ['1 hingga 5 bulan', '1 to 5 months'], ['6 bulan atau lebih', '6 months or more']]],
  ['alami', ['Pengalaman anda dengan saham?', 'Your experience with shares?'], [['Belum pernah', 'None yet'], ['Pernah cuba', 'Tried it'], ['Biasa membaca laporan kewangan', 'I read financial reports']]],
  ['stabil', ['Pendapatan anda…', 'Your income is…'], [['Tidak tetap', 'Irregular'], ['Tetap', 'Steady'], ['Tetap, dengan lebihan setiap bulan', 'Steady, with money left over each month']]]];
function risiko() {
  if (S.pilih !== null) return S.pilih;
  const j = S.jawab, t = Object.values(j).reduce((a, b) => a + b, 0);
  return j.tempoh === 0 || j.dana === 0 ? 0 : t <= 4 ? 0 : t <= 7 ? 1 : 2;
}
function lProfil() {
  $('kuiz').innerHTML = KUIZ.map(([k, s, o]) => `<fieldset><legend>${P(s)}</legend><div class="row">${o.map((x, i) => `<button data-k="${k}" data-v="${i}" aria-pressed="${S.jawab[k] === i}">${P(x)}</button>`).join('')}</div></fieldset>`).join('');
  const r = risiko(), p = PROFIL[r], kunci = S.pilih === null && (S.jawab.tempoh === 0 || S.jawab.dana === 0);
  $('hasil').innerHTML = `<span class="k">${S.pilih === null ? L('Profil anda ikut jawapan', 'Your profile, from your answers') : L('Profil pilihan sendiri', 'Profile you chose')}</span><div class="big" style="font-size:clamp(34px,4.4vw,54px)">${P(p.nama)}</div><p>${P(p.ket)}</p>${kunci ? `<p class="r">${L('Dihadkan kepada Konservatif kerana wang diperlukan dalam masa terdekat atau dana kecemasan belum ada.', 'Limited to Conservative because you need the money soon or have no emergency fund yet.')}</p>` : ''}<h3>${L('Campuran wang pelaburan', 'How to split your investment money')}</h3>${ASET.map((n, i) => `<div><div class="row" style="justify-content:space-between"><span>${P(n)}</span><b>${p.campur[i]}%</b></div><div class="bar"><i style="width:${p.campur[i]}%"></i></div></div>`).join('')}
  <h3>${L('Tukar profil sendiri', 'Choose a profile yourself')}</h3><div class="row">${PROFIL.map((x, i) => `<button data-p="${i}" aria-pressed="${r === i}">${P(x.nama)}</button>`).join('')}${S.pilih !== null ? `<button data-p="">${L('Ikut kuiz', 'Use the quiz')}</button>` : ''}</div><a class="btn pri" href="#bajet">${L('Seterusnya: kira bajet gaji', 'Next: work out your budget')}</a>`;
}
$('v-profil').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) { S.jawab[b.dataset.k] = +b.dataset.v; S.pilih = null; S.siap = true; } else S.pilih = b.dataset.p === '' ? null : +b.dataset.p;
  const f = b.dataset.k ? `[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]` : `[data-p="${b.dataset.p}"]`;
  lProfil(); lUtama(); lBajet(); simpan(); document.querySelector('#v-profil ' + f)?.focus();
});

// ---------- bajet
const MEDAN = [['gaji', ['Gaji kasar sebulan (RM)', 'Gross monthly salary (RM)']], ['kwsp', ['Caruman KWSP anda (%)', 'Your EPF contribution (%)']], ['potong', ['PERKESO, SIP, PCB, zakat (RM)', 'SOCSO, EIS, PCB tax, zakat (RM)']], ['komit', ['Komitmen: rumah, kereta, PTPTN (RM)', 'Commitments: home, car, PTPTN (RM)']], ['belanja', ['Belanja hidup sebulan (RM)', 'Monthly living costs (RM)']], ['dana', ['Dana kecemasan terkumpul (RM)', 'Emergency fund so far (RM)']]];
$('borang').innerHTML = MEDAN.map(([k, l]) => `<label><span id="bl-${k}"></span><input id="b-${k}" type="number" inputmode="decimal" min="0" ${k === 'kwsp' ? 'max="100"' : ''} step="any"></label>`).join('');
const isi = () => { for (const [k] of MEDAN) $('b-' + k).value = S.b[k]; $('b-hutang').checked = S.b.hutang; };
function lBajet() {
  for (const [k, l] of MEDAN) $('bl-' + k).textContent = P(l);
  const r = risiko(), h = bajet(S.b, r), u = h.bersih > 0 ? h.bersih : 1;
  const bhg = [[L('Komitmen', 'Commitments'), S.b.komit, 'var(--ink)'], [L('Belanja hidup', 'Living costs'), S.b.belanja, 'var(--mid)'], [L('Pelaburan', 'Investment'), h.labur, 'var(--red)'], [L('Dana kecemasan & simpanan', 'Emergency fund & savings'), h.simpan, 'var(--blue)'], [L('Baki bebas', 'Free to spend'), h.bebas, 'var(--line)']];
  $('bajetH').innerHTML = `<div><span class="k">${L('Cadangan pelaburan, profil', 'Suggested investment, profile:')} ${P(PROFIL[r].nama)}</span><div class="big">${pc(h.pct, h.pct < 10 ? 1 : 0)}</div><p>${L(`daripada gaji bersih, iaitu <b>${rm(h.labur)}</b> sebulan.`, `of take-home pay, or <b>${rm(h.labur)}</b> a month.`)}</p></div>
  <p>${P(h.sebab)}</p>${h.lebih < 0 ? `<p class="r">${L(`Kekurangan ${rm(-h.lebih)} sebulan.`, `You are short by ${rm(-h.lebih)} a month.`)}</p>` : ''}
  <div class="st" style="gap:6px"><div class="sb" role="img" aria-label="${L('Pembahagian gaji bersih', 'How take-home pay is split')}">${bhg.map(x => `<i style="flex:${Math.max(0, x[1])};background:${x[2]}"></i>`).join('')}</div>
  <div class="leg">${bhg.map(x => `<div><i style="background:${x[2]}"></i><span>${x[0]}</span><b>${rm(x[1])}</b><span>${pc(x[1] / u * 100, 0)}</span></div>`).join('')}<div><i></i><b>${L('Gaji bersih', 'Take-home pay')}</b><b>${rm(h.bersih)}</b><span></span></div></div>
  <p class="k">${L(`Selepas KWSP ${rm(h.kwsp)} dan potongan lain ${rm(S.b.potong)}.`, `After EPF of ${rm(h.kwsp)} and other deductions of ${rm(S.b.potong)}.`)}</p></div>
  <div><h3>${L(`Dana kecemasan: ${h.bulan.toFixed(1)} daripada 6 bulan`, `Emergency fund: ${h.bulan.toFixed(1)} of 6 months`)}</h3><div class="bar" style="margin:8px 0"><i style="width:${Math.min(100, h.bulan / 6 * 100)}%"></i></div>${h.capai ? `<p class="k">${L(`Dengan ${rm(h.simpan)} sebulan, sasaran 6 bulan (${rm(h.perlu * 6)}) dicapai dalam kira-kira ${h.capai} bulan.`, `At ${rm(h.simpan)} a month, you reach the 6-month target (${rm(h.perlu * 6)}) in about ${h.capai} months.`)}</p>` : ''}</div>
  ${h.labur > 0 ? `<div><h3>${L(`Bahagikan ${rm(h.labur)} itu`, `Splitting that ${rm(h.labur)}`)}</h3><div class="leg">${ASET.map((n, i) => `<div><i style="background:var(--blue);opacity:${1 - i * .3}"></i><span>${P(n)}</span><b>${rm(h.labur * PROFIL[r].campur[i] / 100)}</b><span>${PROFIL[r].campur[i]}%</span></div>`).join('')}</div><p class="k" style="margin-top:8px">${L('Jumlah kecil untuk saham boleh dikumpul beberapa bulan dahulu supaya kos brokeraj minimum tidak memakan pulangan.', 'Save up small amounts for shares over a few months so minimum brokerage does not eat into returns.')}</p></div>` : ''}
  <div class="row"><a class="btn pri" href="#utama">${L('Lihat syarikat yang sepadan', 'See matching companies')}</a><a class="btn" href="#profil">${L('Tukar profil', 'Change profile')}</a></div>`;
}
$('borang').addEventListener('input', e => { const k = e.target.id.slice(2); S.b[k] = Math.max(0, Math.min(k === 'kwsp' ? 100 : 1e7, +e.target.value || 0)); lBajet(); simpan(); });
$('b-hutang').addEventListener('change', e => { S.b.hutang = e.target.checked; lBajet(); simpan(); });
$('b-semula').addEventListener('click', () => { S.b = {...AWAL}; isi(); lBajet(); simpan(); });

// ---------- pengumuman penting
// Pegangan bermasalah: kodnya kini tidak patuh dalam senarai SC, atau peristiwa terakhir yang diisi ialah kehilangan status.
const masalah = () => S.pegang.filter(k => !k.jual && (k.kod && status(k.kod) ? !status(k.kod).patuh : !(k.ev.length % 2 === 0 ? k.mula : !k.mula)));
function lAmaran() {
  const m = masalah(), a = $('amaran'), nm = [...new Set(m.map(k => k.nama))];
  a.hidden = !m.length && S.tutup === '2026-11-27';
  a.innerHTML = '<div class="in">' + (m.length ? `<p><b>${L('Jual secepat mungkin:', 'Sell as soon as possible:')} ${nm.map(esc).join(', ')}.</b> ${L('Pegangan anda sudah tidak patuh syariah. Dividen dan kenaikan harga selepas tarikh gugur perlu didermakan.', 'Your holding is no longer Shariah-compliant. Dividends and price gains after the date it lost its status must be donated.')}</p><a class="btn pri" href="#penyucian" data-buka="${m[0].id}">${L('Kira bahagian derma', 'Work out the donation')}</a>`
    : `<p><b>${L('Pengumuman penting: 20 kaunter hilang status patuh syariah pada 27 November 2026.', 'Important notice: 20 counters lost Shariah-compliant status on 27 November 2026.')}</b> ${L('Jika anda memegangnya, jual secepat mungkin dan dermakan keuntungan selepas tarikh itu.', 'If you hold one, sell as soon as possible and donate any gains made after that date.')}</p><a class="btn pri" href="#penyucian">${L('Semak saham saya', 'Check my shares')}</a><button data-tutup>${L('Tutup', 'Dismiss')}</button>`) + '</div>';
}
$('amaran').addEventListener('click', e => {
  if (e.target.closest('[data-tutup]')) { S.tutup = '2026-11-27'; lAmaran(); simpan(); }
  const b = e.target.closest('[data-buka]'); if (b) buka(b.dataset.buka);
});

// ---------- penyucian (tathir)
const KIRAAN = [...new Set([...Object.keys(SCMAP), ...Object.keys(NAMA_TP)])].map(k => [k, namaKod(k)]).sort((a, b) => a[1].localeCompare(b[1]));
const cariKod = v => { const q = v.trim().toLowerCase(); if (!q) return null; const m = q.match(/\((\d{4,5})\)$/) || q.match(/^(\d{4,5})$/); if (m) return KIRAAN.find(x => x[0] === m[1]) || null; return KIRAAN.find(x => x[1].toLowerCase() === q || KOD[x[0]]?.tk.toLowerCase() === q) || null; };
const patuhPada = (k, i) => i % 2 === 0 ? k.mula : !k.mula;      // status bermula pada peristiwa i
const tajukEv = (k, i) => i === 0 ? L('Beli', 'Buy') : i === k.ev.length - 1 ? L('Jual, atau harga hari ini', 'Sell, or today’s price') : patuhPada(k, i) ? L('Kembali patuh syariah', 'Compliant again') : L('Hilang status patuh syariah', 'Loses Shariah status');
function ikutSejarah(k) {                                        // isi tarikh pertukaran status daripada senarai SC
  const r = RIWAYAT[k.kod] || [], beli = k.ev[0].t || '0', j = k.ev[k.ev.length - 1], ev = [k.ev[0]];
  const i0 = r.findIndex(x => !x.patuh); if (i0 < 0) { k.mula = true; k.ev = [k.ev[0], j]; return; }
  const rr = r.slice(i0), dulu = rr.filter(x => x.t <= beli); k.mula = dulu.length ? dulu[dulu.length - 1].patuh : true;
  let kini = k.mula; for (const x of rr) if (x.t > beli && x.patuh !== kini && (!j.t || x.t <= j.t)) { ev.push({t: x.t, h: 0, d: 0}); kini = x.patuh; }
  k.ev = [...ev, j];
}
function lBorangT() {
  const k = S.kira, st = k.kod ? status(k.kod) : null, n = k.ev.length;
  $('tBorang').innerHTML = `<label><span>${L('Kaunter: taip nama atau kod', 'Counter: type a name or code')}</span><input id="t-nama" autocomplete="off" autocorrect="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="t-l" value="${esc(k.contoh ? L('Syarikat A', 'Company A') : k.kod ? `${k.nama} (${k.kod})` : k.nama)}"></label><div class="cad" id="t-l"></div>
  ${k.contoh ? `<p class="k">${L('Contoh rekaan: Syarikat A hilang status, kemudian kembali patuh. Gantikan dengan saham anda.', 'Made-up example: Company A loses its status, then regains it. Replace it with your own shares.')}</p>` : st ? `<p><b class="${st.patuh ? 'bl' : 'r'}">${st.patuh ? L('Kini patuh syariah', 'Currently Shariah-compliant') : L('Kini tidak patuh syariah', 'Currently non-compliant')}</b>${st.sejak ? L(' sejak ', ' since ') + tkh(st.sejak) : ''}. <span class="k">${n > 2 ? L('Tarikh pertukaran status diisi daripada senarai SC. Masukkan harga pasaran pada setiap tarikh.', 'Status-change dates come from the SC lists. Enter the market price on each date.') : ''}</span></p>` : k.nama ? `<p class="k">${L('Kaunter ini tidak dikenali dalam senarai yang dimuatkan. Isi tarikh pertukaran status sendiri.', 'This counter is not in the lists loaded here. Enter the status-change dates yourself.')}</p>` : ''}
  <div class="f"><label><span>${L('Bilangan unit', 'Number of units')}</span><input id="t-unit" type="number" inputmode="numeric" min="1" step="1" value="${k.unit || ''}"></label><label><span>${L('Kos brokeraj dan yuran (RM)', 'Brokerage and fees (RM)')}</span><input id="t-kos" type="number" inputmode="decimal" min="0" step="any" value="${k.kos || ''}" placeholder="0"></label></div>
  <label style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="t-silap"${k.mula ? '' : ' checked'}><span>${L('Kaunter ini sudah tidak patuh semasa saya membelinya', 'The counter was already non-compliant when I bought it')}</span></label>
  ${k.ev.map((e, i) => `<div class="ev ${i === n - 1 ? (patuhPada(k, i - 1) ? '' : 'x') : patuhPada(k, i) ? '' : 'x'}"><h3>${i + 1}. ${tajukEv(k, i)}</h3><div class="g3"><label><span>${L('Tarikh', 'Date')}</span><input id="t-t${i}" data-i="${i}" data-f="t" type="date" value="${esc(e.t || '')}"></label><label><span>${L('Harga seunit (RM)', 'Price per unit (RM)')}</span><input id="t-h${i}" data-i="${i}" data-f="h" type="number" inputmode="decimal" min="0" step="any" value="${e.h || ''}"></label>${i < n - 1 ? `<label><span>${L('Dividen sehingga langkah seterusnya (RM)', 'Dividends until the next step (RM)')}</span><input id="t-d${i}" data-i="${i}" data-f="d" type="number" inputmode="decimal" min="0" step="any" value="${e.d || ''}" placeholder="0"></label>` : ''}</div></div>`).join('')}
  <div class="row"><button data-a="tambah"${n > 8 ? ' disabled' : ''}>${L('Tambah pertukaran status', 'Add a status change')}</button>${n > 2 ? `<button data-a="buang">${L('Buang pertukaran terakhir', 'Remove the last change')}</button>` : ''}<button data-a="kosong">${L('Kosongkan', 'Clear')}</button><button data-a="contoh">${L('Contoh', 'Example')}</button></div>
  <p class="k">${L('Beli beberapa kali? Kira setiap belian secara berasingan.', 'Bought more than once? Calculate each purchase separately.')}</p>`;
}
const KES = {
  patuh: ['Patuh: semua boleh disimpan', 'Compliant: keep all of it'], atas: ['Tidak patuh: dividen dan kenaikan harga didermakan', 'Non-compliant: donate dividends and price gains'],
  bawah: ['Tidak patuh, harga gugur di bawah kos: derma hanya lebihan atas kos', 'Non-compliant, price was below cost: donate only what exceeds cost'], silap: ['Terbeli semasa tidak patuh: semua keuntungan didermakan', 'Bought while non-compliant: donate all gains']};
function lHasilT() {
  const k = S.kira, m = semakTathir(k), H = $('tHasil');
  document.querySelectorAll('#tBorang input[data-i]').forEach(x => x.setAttribute('aria-invalid', m.some(y => y[0] === +x.dataset.i && (x.dataset.f === 'h' ? y[1] === 'harga' : x.dataset.f === 't' && y[1] !== 'harga'))));
  if (m.length) {
    H.innerHTML = `<h2>${L('Lengkapkan maklumat', 'Complete the details')}</h2><ul>${m.map(([i, a]) => `<li>${a === 'unit' ? L('Isi bilangan unit.', 'Enter the number of units.') : `${i + 1}. ${tajukEv(k, i)}: ` + (a === 'harga' ? L('isi harga seunit.', 'enter the price per unit.') : a === 'tarikh' ? L('isi tarikh.', 'enter the date.') : L('tarikh mesti selepas langkah sebelumnya.', 'the date must be after the previous step.'))}</li>`).join('')}</ul>${k.kod && status(k.kod)?.patuh === false ? `<div class="tx"><p><b>${esc(k.nama)}: ${L('jual secepat mungkin.', 'sell as soon as possible.')}</b></p><p>${L('Kaunter ini tidak patuh syariah sejak ', 'This counter has been non-compliant since ')}${tkh(status(k.kod).sejak)}.</p></div>` : ''}`; return;
  }
  const r = kiraTathir(k), T = r.tempoh, akhir = T[T.length - 1], unt = r.jumlah;
  let amar = '';
  if (!r.patuhKini) {
    const gug = akhir.dari, wajib = akhir.kes === 'atas', silap = akhir.kes === 'silap';
    const tunggu = !wajib && !silap && r.nilai + r.div < r.C;
    amar = `<div class="tx"><p><b>${tunggu ? L('Jual, selewat-lewatnya sebaik sahaja pulang modal.', 'Sell, at the latest once you break even.') : L('Jual secepat mungkin.', 'Sell as soon as possible.')}</b> ${esc(k.nama || L('Kaunter ini', 'This counter'))} ${L('tidak patuh syariah sejak ', 'has been non-compliant since ')}${tkh(gug.t)}.</p><p>${silap ? L('SC menasihatkan jualan dalam sebulan selepas anda mengetahui statusnya.', 'SC advises selling within a month of finding out its status.') : wajib ? L('Harga pada tarikh itu sama atau melebihi kos anda, jadi jualan ialah wajib. Setiap dividen dan kenaikan selepasnya bukan milik anda.', 'The price on that date was at or above your cost, so you must sell. Any dividend or price gain since then is not yours to keep.')
      : r.nilai + r.div >= r.C ? L('Dividen dan nilai pasaran sudah menyamai kos anda. Kelonggaran untuk memegang telah tamat.', 'Dividends and market value now cover your cost. The allowance to keep holding has ended.')
      : L(`Harga masih di bawah kos, jadi SC membenarkan anda menunggu sehingga pulang modal, iaitu kira-kira ${rm(r.pulangModal, 3)} seunit selepas mengambil kira dividen. Menjual lebih awal juga boleh.`, `The price is still below cost, so SC lets you wait until you break even, at about ${rm(r.pulangModal, 3)} per unit after dividends. You may also sell earlier.`)}</p></div>`;
  } else if (T.length > 1) amar = `<p><b class="bl">${L('Kaunter ini sudah patuh semula.', 'This counter is compliant again.')}</b> ${L('Anda boleh terus memegangnya, tetapi asingkan bahagian derma di bawah.', 'You may keep holding it, but set aside the donation below.')}</p>`;
  const simpanP = Math.max(0, r.simpan), tot = r.derma + simpanP;
  H.innerHTML = `${amar}<div class="dua"><div><span class="k">${L('Didermakan', 'To donate')}</span><div class="big r">${rm(r.derma, 2)}</div></div><div><span class="k">${r.simpan < 0 ? L('Rugi bersih anda', 'Your net loss') : L('Keuntungan boleh disimpan', 'Profit you keep')}</span><div class="big">${rm(Math.abs(r.simpan), 2)}</div></div></div>
  ${tot > 0 ? `<div class="sbar" role="img" aria-label="${L('Nisbah derma dan simpan', 'Share donated and kept')}"><i style="flex:${r.derma};background:var(--redb)"></i><i style="flex:${simpanP};background:var(--blueb)"></i></div>` : ''}
  <svg id="garis" role="img" aria-label="${L('Harga dan status ikut masa', 'Price and status over time')}"></svg>
  <div class="scroll"><table><thead><tr><th>${L('Tempoh', 'Period')}</th><th>${L('Harga', 'Price')}</th><th>${L('Dividen', 'Dividends')}</th><th>${L('Derma', 'Donate')}</th></tr></thead><tbody>${T.map(x => `<tr><td style="white-space:normal">${tkh(x.dari.t)} – ${tkh(x.hingga.t)}<br><span class="k${x.patuh ? '' : ' r'}">${P(KES[x.kes])}</span></td><td>${x.ubah > 0 ? '+' : ''}${rm(x.ubah, 2)}</td><td>${rm(x.div, 2)}</td><td class="${x.derma > 0 ? 'r' : ''}">${rm(x.derma, 2)}</td></tr>`).join('')}
  ${r.dipotong > .004 ? `<tr><td style="white-space:normal">${L('Pelarasan: kenaikan yang hilang semula sebelum jualan', 'Adjustment: gains lost again before the sale')}</td><td></td><td></td><td>${rm(-r.dipotong, 2)}</td></tr>` : ''}
  ${r.kos ? `<tr><td>${L('Kos brokeraj dan yuran', 'Brokerage and fees')}</td><td>${rm(-r.kos, 2)}</td><td></td><td></td></tr>` : ''}<tr><td><b>${L('Jumlah', 'Total')}</b></td><td><b>${r.nilai - r.C > 0 ? '+' : ''}${rm(r.nilai - r.C, 2)}</b></td><td><b>${rm(r.div, 2)}</b></td><td class="r"><b>${rm(r.derma, 2)}</b></td></tr></tbody></table></div>
  <p>${unt >= 0 ? L(`Jumlah keuntungan ${rm(unt, 2)} − derma ${rm(r.derma, 2)} = <b>${rm(r.simpan, 2)}</b>. Modal ${rm(r.C, 2)} kekal milik anda.`, `Total profit ${rm(unt, 2)} − donation ${rm(r.derma, 2)} = <b>${rm(r.simpan, 2)}</b>. Your capital of ${rm(r.C, 2)} stays yours.`) : L(`Keseluruhannya pelaburan ini rugi ${rm(-unt, 2)}${r.derma > 0 ? ', tetapi dividen tempoh tidak patuh masih perlu didermakan' : ', jadi tiada keuntungan untuk didermakan'}.`, `Overall this investment lost ${rm(-unt, 2)}${r.derma > 0 ? ', but dividends from the non-compliant period must still be donated' : ', so there is no profit to donate'}.`)}</p>
  ${r.derma > 0 ? `<div><h3>${L('Ke mana derma ini disalurkan', 'Where to send the donation')}</h3><p style="margin-top:6px">${L('Rumah kebajikan tempatan yang berdaftar, baitulmal negeri, atau badan kebajikan lain. Simpan resit. Derma ini membersihkan pulangan tidak patuh dan tidak menggantikan zakat anda.', 'A registered local welfare home, your state baitulmal, or another charitable body. Keep the receipt. This donation cleanses non-compliant returns and does not replace your zakat.')}</p></div>` : ''}
  ${T.length > 2 || T.length === 2 && !k.mula ? `<p class="k">${L('Kiraan bagi kaunter yang kembali patuh ialah kaedah cadangan apps ini, kerana SC tidak menyatakan caranya. Sahkan dengan penasihat syariah.', 'The calculation for a counter that regains its status is this app’s proposed method, because SC does not specify one. Confirm it with a Shariah adviser.')}</p>` : ''}
  <div class="row"><button class="pri" data-a="simpan">${S.pegang.some(x => x.id === k.id && k.id) ? L('Kemas kini pegangan', 'Update holding') : L('Simpan dalam pegangan', 'Save to my holdings')}</button><button data-a="salin">${L('Salin ringkasan', 'Copy summary')}</button></div>`;
  lGaris(r);
}
function lGaris(r) {
  const s = $('garis'); if (!s) return; const W = s.clientWidth, k = S.kira, n = k.ev.length; if (!W) return;
  const H = 230, hh = k.ev.map(e => e.h), hi = Math.max(...hh), lo = Math.min(...hh), T = 40, B = 60, J = 34;
  const x = i => J + i / (n - 1) * (W - J * 2), y = v => hi === lo ? (T + H - B) / 2 : T + 14 + (hi - v) / (hi - lo) * (H - T - B - 28);
  let o = '';
  r.tempoh.forEach((p, i) => {
    const w = x(i + 1) - x(i), t = p.patuh ? L('Patuh', 'Compliant') : w < 92 ? L('Tidak', 'Not') : L('Tidak patuh', 'Not compliant');
    o += `<rect x="${x(i)}" y="${T - 24}" width="${w - 2}" height="${H - T - B + 24}" fill="${p.patuh ? 'var(--tint)' : 'var(--red)'}" opacity="${p.patuh ? 1 : .13}"/><text x="${x(i) + w / 2}" y="${T - 7}" text-anchor="middle" style="font-weight:600;fill:${p.patuh ? 'var(--blue)' : 'var(--red)'}">${w < 62 ? '' : t}</text>`;
  });
  r.tempoh.forEach((p, i) => o += `<line x1="${x(i)}" y1="${y(hh[i])}" x2="${x(i + 1)}" y2="${y(hh[i + 1])}" stroke="${p.patuh ? 'var(--blue)' : 'var(--red)'}" stroke-width="3"/>`);
  k.ev.forEach((e, i) => { const [ty, tm, td] = e.t.split('-'), ganjil = n > 5 && W < 520 && i % 2, naik = y(e.h) - 12 > T + 4; o += `<circle cx="${x(i)}" cy="${y(e.h)}" r="5" fill="var(--ink)"/><text x="${x(i)}" y="${naik ? y(e.h) - 11 : y(e.h) + 21}" text-anchor="middle">${rm(e.h, e.h < 1 ? 3 : 2)}</text>${ganjil ? '' : `<text x="${x(i)}" y="${H - 38}" text-anchor="middle">${+td} ${BLN[S.en ? 1 : 0][tm - 1]}</text><text x="${x(i)}" y="${H - 20}" text-anchor="middle" style="fill:var(--mut)">${ty}</text>`}`; });
  s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.style.height = H + 'px'; s.innerHTML = o;
}
function lPegang() {
  $('pegang').innerHTML = S.pegang.length ? S.pegang.map(k => {
    const ok = !semakTathir(k).length, r = ok ? kiraTathir(k) : null, b = masalah().includes(k);
    return `<div class="pg"><div><b>${esc(k.nama || L('Tanpa nama', 'Unnamed'))}</b><br><span class="${b ? 'r' : 'k'}">${k.jual ? L('Sudah dijual', 'Sold') : b ? L('Tidak patuh: jual secepat mungkin', 'Non-compliant: sell as soon as possible') : L('Patuh syariah', 'Shariah-compliant')} · ${(k.unit || 0).toLocaleString('en-MY')} ${L('unit', 'units')}</span></div>
    <div><span class="k">${L('Didermakan', 'To donate')}</span><br><b class="r">${r ? rm(r.derma, 2) : '–'}</b></div><div><span class="k">${r && r.simpan < 0 ? L('Rugi bersih', 'Net loss') : L('Boleh disimpan', 'You keep')}</span><br><b>${r ? rm(Math.abs(r.simpan), 2) : '–'}</b></div>
    <div class="row"><button data-buka="${k.id}">${L('Buka', 'Open')}</button><button data-jual="${k.id}" aria-pressed="${!!k.jual}">${L('Sudah jual', 'Sold')}</button><button data-padam="${k.id}">${L('Padam', 'Delete')}</button></div></div>`;
  }).join('') : `<p class="k">${L('Belum ada. Isi borang di atas dan tekan “Simpan dalam pegangan”.', 'Nothing yet. Fill in the form above and select “Save to my holdings”.')}</p>`;
}
const salin = k => JSON.parse(JSON.stringify(k));
function buka(id) { const k = S.pegang.find(x => x.id === +id); if (k) { S.kira = salin(k); lBorangT(); lHasilT(); simpan(); } }
function kiraBaru(kod) {                                         // mulakan kiraan untuk satu kaunter dengan tarikh SC
  S.kira = {id: 0, kod, nama: namaKod(kod), unit: 0, kos: 0, mula: true, ev: [{t: '', h: 0, d: 0}, {t: hariIni(), h: KOD[kod]?.harga || 0, d: 0}]};
  ikutSejarah(S.kira); lBorangT(); lHasilT(); simpan(); location.hash = 'penyucian'; scrollTo(0, 0); $('t-unit')?.focus({preventScroll: true});
}
function lCadangan(v) {                                          // cadangan kaunter semasa menaip
  const q = v.trim().toLowerCase(), l = q.length < 2 ? [] : KIRAAN.filter(x => (x[1] + ' ' + x[0] + ' ' + (KOD[x[0]]?.tk || '')).toLowerCase().includes(q)).sort((a, b) => b[1].toLowerCase().startsWith(q) - a[1].toLowerCase().startsWith(q)).slice(0, 6);
  $('t-l').innerHTML = l.map(x => `<button type="button" data-kod="${x[0]}">${esc(x[1])} (${x[0]})${status(x[0])?.patuh === false ? `<span class="r">&nbsp;· ${L('tidak patuh', 'non-compliant')}</span>` : ''}</button>`).join('');
  $('t-nama').setAttribute('aria-expanded', !!l.length);
}
// Pilih sebelum medan hilang fokus, supaya senarai tidak dilukis semula di bawah jari
$('tBorang').addEventListener('pointerdown', e => { if (e.target.closest('[data-kod]')) e.preventDefault(); });
$('tBorang').addEventListener('click', e => { const b = e.target.closest('[data-kod]'); if (b) { const n = $('t-nama'); n.value = `${namaKod(b.dataset.kod)} (${b.dataset.kod})`; n.dispatchEvent(new Event('change', {bubbles: true})); $('t-unit').focus({preventScroll: true}); } });
$('tBorang').addEventListener('input', e => {
  const k = S.kira, i = e.target.id, d = e.target.dataset;
  if (i === 't-nama') { lCadangan(e.target.value); return; }
  delete k.contoh;
  if (i === 't-unit') k.unit = Math.max(0, Math.floor(+e.target.value || 0)); else if (i === 't-kos') k.kos = Math.max(0, +e.target.value || 0);
  else if (d.f === 't') k.ev[+d.i].t = e.target.value; else if (d.f) k.ev[+d.i][d.f] = Math.max(0, +e.target.value || 0); else return;
  lHasilT(); simpan();
});
$('tBorang').addEventListener('change', e => {
  const k = S.kira;
  if (e.target.id === 't-nama') {
    const v = e.target.value.trim(), c = cariKod(v); if (!k.contoh && v === (k.kod ? `${k.nama} (${k.kod})` : k.nama)) return;
    if (k.contoh || k.kod !== (c?.[0] || '')) { k.id = 0; for (const x of k.ev) { x.h = 0; x.d = 0; } if (k.contoh) { k.ev[k.ev.length - 1].t = hariIni(); k.ev[0].t = ''; k.unit = 0; } }
    delete k.contoh; k.kod = c ? c[0] : ''; k.nama = c ? c[1] : v.slice(0, 80);
    if (c) { ikutSejarah(k); if (KOD[c[0]]) k.ev[k.ev.length - 1].h = KOD[c[0]].harga; }
  } else if (e.target.id === 't-silap') k.mula = !e.target.checked;
  else if (e.target.id === 't-t0' && k.kod && RIWAYAT[k.kod]) { const lama = k.ev.slice(1, -1); ikutSejarah(k); for (const x of k.ev.slice(1, -1)) { const y = lama.find(z => z.t === x.t); if (y) Object.assign(x, y); } }
  else return;
  lBorangT(); lHasilT(); simpan();
});
$('v-penyucian').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const k = S.kira, a = b.dataset.a, d = b.dataset;
  if (a === 'tambah') { delete k.contoh; k.ev.splice(-1, 0, {t: '', h: 0, d: 0}); }
  else if (a === 'buang') { delete k.contoh; k.ev.splice(-2, 1); }
  else if (a === 'contoh') S.kira = CONTOH();
  else if (a === 'kosong') S.kira = {id: 0, kod: '', nama: '', unit: 0, kos: 0, mula: true, ev: [{t: '', h: 0, d: 0}, {t: hariIni(), h: 0, d: 0}]};
  else if (a === 'simpan') { if (!k.id) k.id = Date.now(); const s = salin(k), i = S.pegang.findIndex(x => x.id === k.id); if (i < 0) S.pegang.push(s); else S.pegang[i] = {...s, jual: S.pegang[i].jual}; }
  else if (a === 'salin') {
    const r = kiraTathir(k), t = `${k.nama} · ${k.unit} ${L('unit', 'units')}\n${r.tempoh.map(x => `${tkh(x.dari.t)} – ${tkh(x.hingga.t)}: ${P(KES[x.kes])}; ${L('derma', 'donate')} ${rm(x.derma, 2)}`).join('\n')}\n${L('Didermakan', 'To donate')}: ${rm(r.derma, 2)}\n${L('Boleh disimpan', 'You keep')}: ${rm(r.simpan, 2)}`;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => b.textContent = L('Disalin', 'Copied'), () => b.textContent = L('Tidak dapat menyalin', 'Could not copy')); return;
  }
  else if (d.kira) { kiraBaru(d.kira); return; }
  else if (d.buka) { buka(d.buka); scrollTo(0, 0); return; }
  else if (d.jual) { const x = S.pegang.find(y => y.id === +d.jual); x.jual = !x.jual; }
  else if (d.padam) { S.pegang = S.pegang.filter(x => x.id !== +d.padam); if (k.id === +d.padam) k.id = 0; }
  else return;
  if (['tambah', 'buang', 'contoh', 'kosong'].includes(a)) lBorangT();
  lHasilT(); lPegang(); lAmaran(); simpan();
});
function lStatus() {
  $('gugurB').innerHTML = GUGUR.map(x => x.split(' ')[0]).filter(k => !BARU_TAK_PATUH.includes(k)).map(k => `<button data-kira="${k}">${esc(namaKod(k).replace(/ Bhd$/, ''))}</button>`).join('');
  $('taT').textContent = L(`${TERAPUNG.length} kaunter terapung`, `${TERAPUNG.length} floating counters`);
  const tr = SEJARAH.map(x => x[0]), st = (k, t) => { const a = RIWAYAT[k].filter(x => x.t <= t); return a.length ? (a[a.length - 1].patuh ? '' : 'x') : 'u'; };
  $('terapung').innerHTML = `<thead><tr><th>${L('Kaunter', 'Counter')}</th><th class="l">${L('Mei 2025 – Nov 2026', 'May 2025 – Nov 2026')}</th><th class="l hd">${L('Tidak patuh', 'Non-compliant')}</th><th class="l hd">${L('Patuh semula', 'Compliant again')}</th><th></th></tr></thead><tbody>${TERAPUNG.map(c => `<tr><td style="white-space:normal">${esc(c.nama)}<span class="hp k"><br>${tkh(c.gugur)} → ${tkh(c.kembali)}</span></td><td><div class="tl" role="img" aria-label="${L('Status ikut senarai', 'Status by list')}">${tr.map(t => `<i class="${st(c.kod, t)}"></i>`).join('')}</div></td><td class="l hd">${tkh(c.gugur)}</td><td class="l hd">${tkh(c.kembali)}</td><td><button data-kira="${c.kod}">${L('Kira', 'Calculate')}</button></td></tr>`).join('')}</tbody>`;
  $('tpT').textContent = L(`${TAK_PATUH.length} kaunter yang kini tidak patuh`, `${TAK_PATUH.length} counters currently non-compliant`);
  $('gugur').innerHTML = [...SEJARAH].reverse().map(([t]) => { const l = TAK_PATUH.filter(x => x.sejak === t); return l.length ? `<div class="st"><h3>${L('Sejak', 'Since')} ${tkh(t)}</h3><p>${l.map(x => `${esc(x.nama.replace(/ Bhd$/, ''))} (${x.kod})`).join(' · ')}</p></div>` : ''; }).join('');
}

// ---------- peta
function lPeta() {
  const s = $('peta'), W = s.clientWidth; if (!W) return; s.setAttribute('aria-label', L('Peta risiko dan skor kesihatan syarikat', 'Map of company risk and health score'));
  const H = Math.max(380, Math.min(560, W * .66)), Lk = 34, R = 10, T = 26, B = 46;
  s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.style.height = H + 'px';
  const x = v => Lk + (Math.log(v) - Math.log(13.5)) / (Math.log(76) - Math.log(13.5)) * (W - Lk - R), y = v => T + (100 - v) / 95 * (H - T - B);
  const jj = c => (W < 560 ? .62 : 1) * (3.5 + Math.sqrt(c.mc) * 1.75);
  let o = `<rect x="${Lk}" y="${T}" width="${x(25) - Lk}" height="${y(50) - T}" fill="var(--tint)"/><rect x="${x(40)}" y="${T}" width="${W - R - x(40)}" height="${H - T - B}" fill="var(--red)" opacity=".07"/>
  <text x="${Lk + 6}" y="${T - 8}" style="font-weight:600;fill:var(--blue)">${P(TAHAP[0])}</text>${W < 350 ? '' : `<text x="${x(25) + 6}" y="${T - 8}" style="font-weight:600;fill:var(--mut)">${P(TAHAP[1])}</text>`}<text x="${x(40) + 4}" y="${T - 8}" style="fill:var(--red);font-weight:600">${P(TAHAP[2])}</text>`;
  for (const v of [20, 40, 60, 80, 100]) o += `<line x1="${Lk}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${Lk - 6}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
  for (const v of [15, 20, 30, 40, 60]) o += `<text x="${x(v)}" y="${H - B + 20}" text-anchor="middle">${v}%</text>`;
  o += `<text x="${W - R}" y="${H - 6}" text-anchor="end">${L('Turun naik harga setahun →', 'Yearly price volatility →')}</text>`;
  const kot = KO.map(c => ({x0: x(c.sig) - jj(c) * .6, x1: x(c.sig) + jj(c) * .6, y0: y(c.skor) - jj(c) * .6, y1: y(c.skor) + jj(c) * .6}));
  o += [...KO].sort((a, b) => b.mc - a.mc).map(c => `<a href="#saham-${c.kod}" data-i="${c.kod}" aria-label="${esc(c.nama)}, ${L('skor', 'score')} ${c.skor}, ${L('risiko', 'risk')}: ${P(TAHAP[c.tahap])}"><circle cx="${x(c.sig)}" cy="${y(c.skor)}" r="${jj(c)}" fill="${WR[c.tahap]}" fill-opacity=".72" stroke="var(--bg)" stroke-width="1.5"/></a>`).join('');
  for (const n of ['TENAGA', 'UTDPLT', 'NATGATE', 'MALAKOF', 'KLK', 'PCHEM', 'IHH', 'PMETAL', 'GAMUDA', 'PETGAS', 'SIMEPROP', 'BIMB', 'KPJ', 'NESTLE', 'IJM', 'MAXIS', 'SUNWAY', 'MBSB', 'AXIATA']) {
    const c = KO.find(k => k.tk === n), w = n.length * 10.2, cx = x(c.sig), cy = y(c.skor), r = jj(c);
    for (const [dx, dy] of [[r + 12, -4], [-r - 12 - w, -4], [r + 6, -r - 12], [r + 6, r + 16], [-r - w, -r - 12], [-r - w, r + 18]]) {
      const b = {x0: cx + dx, x1: cx + dx + w, y0: cy + dy - 9, y1: cy + dy + 13};
      if (b.x0 < Lk || b.x1 > W - R || b.y0 < T || b.y1 > H - B || kot.some(k => k.x0 < b.x1 && k.x1 > b.x0 && k.y0 < b.y1 && k.y1 > b.y0)) continue;
      kot.push(b);
      o += `<line x1="${cx + Math.sign(dx) * r * .7}" y1="${cy + (Math.abs(dy) > 5 ? Math.sign(dy) * r * .7 : 0)}" x2="${dx > 0 ? b.x0 - 2 : b.x1 + 2}" y2="${cy + dy + (Math.abs(dy) > 5 ? 2 : 4)}" stroke="var(--ink)"/><text x="${b.x0}" y="${b.y1 - 4}" pointer-events="none">${esc(n)}</text>`; break;
    }
  }
  s.innerHTML = o;
}
const baca = e => { const a = e.target.closest?.('a[data-i]'); if (a) { const c = KOD[a.dataset.i]; $('baca').textContent = L(`${c.nama}: skor ${c.skor}, turun naik ${c.sig.toFixed(0)}%, kebarangkalian rugi selepas setahun ${(c.rugi1 * 100).toFixed(0)}%.`, `${c.nama}: score ${c.skor}, volatility ${c.sig.toFixed(0)}%, chance of a loss after one year ${(c.rugi1 * 100).toFixed(0)}%.`); } };
$('peta').addEventListener('pointerover', baca); $('peta').addEventListener('focusin', baca);

const titik = t => `<span style="white-space:nowrap;color:${WT[t]}">${P(TAHAP[t])}</span>`;
const pautan = c => `<a href="#saham-${c.kod}">${esc(c.nama)}</a>`;
function lUtama() {
  const r = risiko(), sp = senaraiPendek(r);
  $('langkah').innerHTML = `<a class="btn pri" href="#profil">1. ${S.siap || S.pilih !== null ? L('Profil anda: ', 'Your profile: ') + P(PROFIL[r].nama) : L('Kenal pasti profil risiko', 'Find your risk profile')}</a><a class="btn" href="#bajet">2. ${L('Kira peratus gaji untuk dilabur', 'Work out how much to invest')}</a><a class="btn" href="#analisis">3. ${L('Semak syarikat sebelum beli', 'Check a company before you buy')}</a><a class="btn" href="#penyucian">4. ${L('Kira bahagian derma jika status gugur', 'Work out donations if status is lost')}</a><a class="btn" href="#panduan">${L('Baru bermula? Baca panduan', 'New to this? Read the guide')}</a>
  ${S.pantau.length ? `<h3 style="margin-top:8px">${L('Senarai pantau', 'Watchlist')}</h3><p>${S.pantau.filter(k => KOD[k]).map(k => pautan(KOD[k])).join(', ')}</p>` : ''}`;
  $('spT').textContent = L(`Senarai pendek untuk profil ${P(PROFIL[r].nama)}`, `Shortlist for the ${P(PROFIL[r].nama)} profile`);
  $('spK').textContent = L(`Syarat: ${P(PROFIL[r].syarat)}. Hadkan saham individu kepada ${PROFIL[r].campur[2]}% daripada wang pelaburan.`, `Criteria: ${P(PROFIL[r].syarat)}. Keep individual shares to ${PROFIL[r].campur[2]}% of your investment money.`);
  $('spJ').innerHTML = jadual(sp);
}
function jadual(l) {
  const RS = L('Risiko', 'Risk'), rg = [L('Rugi 1T', 'Loss 1Y'), c => (c.rugi1 * 100).toFixed(0) + '%'], sk = [L('Skor', 'Score'), c => c.skor], rk = [RS, c => titik(c.tahap)], dv = [L('Dividen', 'Dividend'), c => pc(c.dy)];
  const k = S.mahir ? [sk, rk, rg, [L('Harga', 'Price'), c => rm(c.harga, c.harga < 1 ? 3 : 2)], ['P/E', c => nb(c.pe, 1)], ['ROE', c => pc(c.roe)], [L('Hutang/ekuiti', 'Debt/equity'), c => nb(c.de)], [L('Tumbuh hasil', 'Revenue growth'), c => pc(c.revG)], dv, [L('1 tahun', '1 year'), c => pc(c.p[3])]] : [sk, rk, rg, ['1 lot', c => rm(c.harga * 100)], dv];
  return `<thead><tr><th>${L('Syarikat', 'Company')}</th>${k.map(x => `<th${x[0] === RS ? ' class="hd"' : ''}>${x[0]}</th>`).join('')}</tr></thead><tbody>${l.map(c => `<tr><td>${pautan(c)}<span class="hp"><br>${titik(c.tahap)}</span></td>${k.map(x => `<td${x[0] === RS ? ' class="hd"' : ''}>${x[1](c)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${k.length + 1}">${L('Tiada syarikat sepadan. Longgarkan tapisan.', 'No companies match. Loosen the filters.')}</td></tr>`}</tbody>`;
}

// ---------- analisis syarikat
function ulasan(c) {
  const b = [], r = [];
  if (c.s.sekali) r.push(L(`Keuntungan melonjak ${c.epsG.toFixed(0)}%, mungkin daripada keuntungan sekali sahaja. P/E ${nb(c.pe, 1)} boleh mengelirukan.`, `Earnings jumped ${c.epsG.toFixed(0)}%, probably from a one-off gain. The P/E of ${nb(c.pe, 1)} may mislead.`));
  if (c.s.bukan) r.push(L(`Margin bersih ${pc(c.nm)} jauh melebihi margin operasi ${pc(c.opm)}. Kebanyakan untung bukan daripada perniagaan teras, jadi markah keuntungan dikurangkan.`, `Net margin of ${pc(c.nm)} is far above the operating margin of ${pc(c.opm)}. Most profit does not come from the core business, so profitability marks are reduced.`));
  if (c.ni < 0) r.push(L(`Rugi bersih ${besar(-c.ni)} dalam 12 bulan terakhir.`, `Net loss of ${besar(-c.ni)} over the last 12 months.`));
  else if (!c.s.sekali && c.roe >= 15) b.push(L(`Pulangan ekuiti ${pc(c.roe)}: setiap RM100 modal menghasilkan kira-kira ${rm(c.roe)} setahun.`, `Return on equity of ${pc(c.roe)}: every RM100 of capital earns about ${rm(c.roe)} a year.`));
  else if (c.roe < 5) r.push(L(`Pulangan ekuiti hanya ${pc(c.roe)}.`, `Return on equity is only ${pc(c.roe)}.`));
  if (!c.bank) {
    if (c.de <= .3) b.push(L(`Hutang rendah, ${rm(c.de * 100)} bagi setiap RM100 ekuiti.`, `Low debt, ${rm(c.de * 100)} for every RM100 of equity.`)); else if (c.de > 1.5) r.push(L(`Hutang tinggi, ${rm(c.de * 100)} bagi setiap RM100 ekuiti.`, `High debt, ${rm(c.de * 100)} for every RM100 of equity.`));
    if (c.cr < 1) r.push(L(`Aset semasa tidak menampung liabiliti jangka pendek (nisbah ${nb(c.cr)}).`, `Current assets do not cover short-term liabilities (ratio ${nb(c.cr)}).`));
    if (c.fcf !== null && c.fcf >= 10) b.push(L(`Aliran tunai bebas kuat, ${pc(c.fcf)} daripada hasil.`, `Strong free cash flow, ${pc(c.fcf)} of revenue.`)); else if (c.fcf !== null && c.fcf < 0) r.push(L('Aliran tunai bebas negatif: lebih banyak tunai keluar daripada masuk.', 'Negative free cash flow: more cash goes out than comes in.'));
  }
  if (c.revG !== null && c.revG >= 10) b.push(L(`Hasil tumbuh ${pc(c.revG)} berbanding tahun lalu.`, `Revenue grew ${pc(c.revG)} on last year.`)); else if (c.revG !== null && c.revG < -5) r.push(L(`Hasil merosot ${pc(-c.revG)}.`, `Revenue fell ${pc(-c.revG)}.`));
  if (c.epsG !== null && c.epsG < -20) r.push(L(`Keuntungan sesaham jatuh ${pc(-c.epsG)}.`, `Earnings per share fell ${pc(-c.epsG)}.`));
  if (c.s.berat) r.push(c.s.bayar ? L(`Dividen melebihi keuntungan (${c.s.bayar.toFixed(0)}%), jadi mungkin tidak kekal.`, `Dividends exceed earnings (${c.s.bayar.toFixed(0)}%), so they may not last.`) : L('Dividen dibayar walaupun keuntungan negatif atau tiada data keuntungan sesaham.', 'It pays a dividend although earnings are negative or per-share earnings are not available.')); else if (c.dy >= 4) b.push(L(`Hasil dividen ${pc(c.dy)}.`, `Dividend yield of ${pc(c.dy)}.`));
  if (c.pe > 40) r.push(L(`P/E ${nb(c.pe, 1)} tergolong mahal.`, `A P/E of ${nb(c.pe, 1)} is expensive.`));
  if (c.julat < 1.5) r.push(L('Julat harga harian sangat kecil, mungkin kerana dagangan nipis. Risiko sebenar boleh lebih tinggi.', 'The daily price range is very small, possibly because few shares trade. The real risk may be higher.'));
  if (c.sen[3]) r.push(L('Disenaraikan kurang setahun, jadi sejarah masih pendek.', 'Listed for less than a year, so its history is short.'));
  return [b, r];
}
function lButir() {
  const c = KOD[S.kod], [b, r] = ulasan(c), pn = S.pantau.includes(c.kod), bd = S.banding.includes(c.kod), b12 = L('12 bulan', '12 months'), sk = L('Suku terkini', 'Latest quarter'), st = L(' setahun', ' on the year');
  const kad = [[L('Harga 1 lot', 'Price of 1 lot'), rm(c.harga * 100, 2), L('100 unit, sebelum kos', '100 units, before costs')], ['P/E', nb(c.pe, 1), L('Harga berbanding keuntungan setahun', 'Price against one year’s earnings')], [L('Hasil dividen', 'Dividend yield'), pc(c.dy), L('Dividen setahun ÷ harga', 'Yearly dividend ÷ price')], ['ROE', pc(c.roe), L('Untung atas modal pemegang saham', 'Profit on shareholders’ capital')],
    ...(S.mahir ? [[L('Margin bersih', 'Net margin'), pc(c.nm), L('Untung daripada setiap RM100 hasil', 'Profit from each RM100 of revenue')], [L('Hutang/ekuiti', 'Debt/equity'), nb(c.de), sk], [L('Nisbah semasa', 'Current ratio'), nb(c.cr), sk], [L('Margin tunai bebas', 'Free cash flow margin'), pc(c.fcf), b12], [L('Hasil', 'Revenue'), besar(c.rev), pc(c.revG) + st], [L('Untung bersih', 'Net profit'), besar(c.ni), 'EPS ' + pc(c.epsG) + st], [L('Modal pasaran', 'Market value'), besar(c.mc * 1000), L('Nilai semua saham', 'Value of all shares')], [L('Turun naik', 'Volatility'), pc(c.sig, 0), L('Anggaran setahun', 'Yearly estimate')]] : [])];
  const max = Math.max(...c.p.map(Math.abs), 10);
  $('butir').innerHTML = `<style>.kd{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:18px 24px}.kd b{display:block;font-size:22px}.pr{display:grid;grid-template-columns:5.2em 1fr 4.8em;gap:10px;align-items:center}.pr div{position:relative;height:20px}.pr div::before{content:'';position:absolute;left:50%;top:-3px;bottom:-3px;border-left:1px solid var(--mid)}.pr i{position:absolute;height:100%}.pr b{text-align:right}ul{margin:0;padding-left:20px;display:grid;gap:6px}.tg{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.tg b{display:block;font-size:clamp(18px,2.4vw,24px)}</style>
  <div class="st" style="gap:28px"><div class="row" style="justify-content:space-between;align-items:end"><div class="st" style="gap:6px"><h1>${esc(c.nama)}</h1><span class="k">${esc(c.tk)} · ${c.kod} · ${P(SEKTOR[c.sektor])} · ${rm(c.harga, c.harga < 1 ? 3 : 2)} ${L('pada', 'on')} ${tkh('2026-12-24')} · ${L('Patuh syariah (SC)', 'Shariah-compliant (SC)')}</span></div>
  <div class="row"><button id="d-p" aria-pressed="${pn}">${pn ? L('Dipantau', 'Watching') : L('Pantau', 'Watch')}</button><button id="d-b" aria-pressed="${bd}">${bd ? L('Dalam bandingan', 'In comparison') : L('Banding', 'Compare')}</button></div></div>
  <div class="g c2"><div class="st" style="gap:18px"><h2>${L('Kesihatan kewangan', 'Financial health')}</h2><div class="row" style="align-items:end"><span class="big">${c.skor}</span><span>${L('daripada 100. Risiko:', 'out of 100. Risk:')} <b>${titik(c.tahap)}</b></span></div>
  ${c.s.bahagian.map(x => `<div><div class="row" style="justify-content:space-between"><span>${P(x.nama)}</span><b>${x.mata % 1 ? x.mata.toFixed(1) : x.mata} / ${x.penuh}</b></div><div class="bar"><i style="width:${x.mata / x.penuh * 100}%"></i></div></div>`).join('')}
  ${b.length ? `<h3 class="bl">${L('Kekuatan', 'Strengths')}</h3><ul>${b.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${r.length ? `<h3 class="r">${L('Perlu diawasi', 'Watch out for')}</h3><ul>${r.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>
  <div class="st" style="gap:18px"><h2>${L('Rugi atau tidak?', 'Could you lose money?')}</h2><div class="row" style="align-items:end;flex-wrap:nowrap"><span class="big r" id="d-r" style="flex:none"></span><span id="d-rt"></span></div>
  <svg id="kipas" role="img" aria-label="${L('Julat hasil simulasi', 'Range of simulated results')}"></svg><div class="tg" id="d-s"></div>
  <div class="f"><label><span>${L('Jumlah dilabur (RM)', 'Amount invested (RM)')}</span><input id="d-a" type="number" inputmode="decimal" min="0" value="${S.amaun}"></label><label><span>${L('Tempoh', 'Period')}: <b id="d-tl"></b></span><input id="d-t" type="range" min="1" max="10" value="${S.tahun}"></label></div>
  <label><span>${L('Andaian pulangan setahun, termasuk dividen', 'Assumed yearly return, dividends included')}: <b id="d-ml"></b></span><input id="d-m" type="range" min="-5" max="15" step="0.5" value="${S.mu ?? pulanganAsal(c.skor)}"></label>
  <p class="k">${L('Simulasi statistik, bukan ramalan pasti. Hasil sebenar boleh di luar julat ini.', 'A statistical simulation, not a firm forecast. Real results can fall outside this range.')} <a href="#kaedah">${L('Lihat kaedah', 'See the method')}</a>.</p></div></div>
  <div class="g c2"><div class="st"><h2>${L('Trend harga', 'Price trend')}</h2>${[['1 bulan', '1 month'], ['3 bulan', '3 months'], ['6 bulan', '6 months'], ['1 tahun', '1 year'], ['5 tahun', '5 years']].map((n, i) => { const v = c.p[i], w = Math.abs(v) / max * 50; return `<div class="pr"><span>${P(n)}${c.sen[i] ? '*' : ''}</span><div><i style="width:${w}%;${v < 0 ? 'right:50%;background:var(--red)' : 'left:50%;background:var(--blue)'}"></i></div><b>${tp(v)}</b></div>`; }).join('')}${c.sen.some(Boolean) ? `<p class="k">${L('* Sejak penyenaraian, kerana tempoh penyenaraian lebih pendek.', '* Since listing, because the company has been listed for a shorter time.')}</p>` : ''}<p class="k">${L('Perubahan harga sahaja, tidak termasuk dividen. Prestasi lampau tidak menjamin masa depan.', 'Price change only, without dividends. Past performance does not guarantee the future.')}</p></div>
  <div class="st"><h2>${L('Nombor utama', 'Key numbers')}</h2><div class="kd">${kad.map(x => `<div><span class="k">${x[0]}</span><b>${x[1]}</b><span class="k">${x[2]}</span></div>`).join('')}</div><p class="k">${L('Sumber', 'Source')}: <a href="https://www.tradingview.com/symbols/MYX-${encodeURIComponent(c.tk)}/">TradingView</a>. ${L(`Sahkan dengan laporan syarikat: cari kod ${c.kod} di`, `Confirm with the company’s reports: search code ${c.kod} at`)} <a href="https://www.bursamalaysia.com">bursamalaysia.com</a>.</p></div></div>
  <div id="d-bd"></div></div>`;
  lSim(); lBanding();
}
function lSim() {
  const c = KOD[S.kod], mu = S.mu ?? pulanganAsal(c.skor), h = simulasi(c.sig, mu, S.tahun), svg = $('kipas'); if (!svg) return;
  const th = L(S.tahun + ' tahun', S.tahun + (S.tahun === 1 ? ' year' : ' years'));
  $('d-r').textContent = (h.rugi * 100).toFixed(0) + '%';
  $('d-rt').textContent = L(`kebarangkalian rugi selepas ${th}, dan ${(h.rugi20 * 100).toFixed(0)}% untuk rugi lebih 20%.`, `chance of a loss after ${th}, and ${(h.rugi20 * 100).toFixed(0)}% of losing more than 20%.`);
  $('d-tl').textContent = th; $('d-ml').textContent = pc(mu);
  $('d-s').innerHTML = [[L('Buruk', 'Bad'), h.buruk], [L('Tengah', 'Middle'), h.tengah], [L('Baik', 'Good'), h.baik]].map(([n, v]) => `<div><span class="k">${n}</span><b class="${v < 1 ? 'r' : 'bl'}">${rm(S.amaun * v)}</b><span class="k">${tp((v - 1) * 100)}</span></div>`).join('');
  const W = svg.clientWidth, H = 200; if (!W) return; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px';
  const t = Array.from({length: 25}, (_, i) => S.tahun * i / 24), q = t.map(v => v ? simulasi(c.sig, mu, v) : {buruk: 1, tengah: 1, baik: 1});
  const hi = Math.max(1.2, ...q.map(v => v.baik)) * 1.03, lo = Math.min(.8, ...q.map(v => v.buruk)) * .97, x = v => v / S.tahun * (W - 4) + 2, y = v => 8 + (hi - v) / (hi - lo) * (H - 34);
  const g = k => q.map((v, i) => `${x(t[i]).toFixed(1)},${y(v[k]).toFixed(1)}`);
  svg.innerHTML = `<polygon points="${g('baik').join(' ')} ${g('buruk').reverse().join(' ')}" fill="var(--blue)" opacity=".18"/><polyline points="${g('tengah').join(' ')}" fill="none" stroke="var(--blue)" stroke-width="3"/><line x1="0" x2="${W}" y1="${y(1)}" y2="${y(1)}" stroke="var(--red)" stroke-dasharray="6 4"/><text x="4" y="${H - 6}">${L('Hari ini', 'Today')}</text><text x="${W - 4}" y="${H - 6}" text-anchor="end">${th}</text><text x="4" y="${y(1) + 40 > H - 24 ? y(1) - 40 : y(1) + 40}" style="fill:var(--red)">${L('Modal asal', 'Amount put in')}</text>`;
}
function lBanding() {
  const l = S.banding.filter(k => KOD[k]).map(k => KOD[k]); if (!$('d-bd')) return;
  const b = [[L('Skor', 'Score'), c => c.skor], [L('Risiko', 'Risk'), c => titik(c.tahap)], [L('Rugi selepas 1 tahun', 'Loss after 1 year'), c => (c.rugi1 * 100).toFixed(0) + '%'], ['P/E', c => nb(c.pe, 1)], [L('Hasil dividen', 'Dividend yield'), c => pc(c.dy)], ['ROE', c => pc(c.roe)], [L('Hutang/ekuiti', 'Debt/equity'), c => nb(c.de)], [L('Tumbuh hasil', 'Revenue growth'), c => pc(c.revG)], [L('Harga setahun', 'Price, 1 year'), c => tp(c.p[3])]];
  $('d-bd').innerHTML = l.length ? `<div class="st"><h2>${L('Bandingan', 'Comparison')}</h2><div class="scroll"><table><thead><tr><th></th>${l.map(c => `<th><a href="#saham-${c.kod}">${esc(c.tk)}</a></th>`).join('')}</tr></thead><tbody>${b.map(x => `<tr><td>${x[0]}</td>${l.map(c => `<td>${x[1](c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="row"><button id="d-k">${L('Kosongkan bandingan', 'Clear comparison')}</button>${l.length < 2 ? `<span class="k">${L('Buka syarikat lain dan tekan Banding untuk menambah, sehingga 3.', 'Open another company and select Compare to add it, up to 3.')}</span>` : ''}</div></div>` : '';
}
$('butir').addEventListener('input', e => {
  const v = +e.target.value;
  if (e.target.id === 'd-a') S.amaun = Math.max(0, Math.min(1e8, v || 0)); else if (e.target.id === 'd-t') S.tahun = v; else if (e.target.id === 'd-m') S.mu = v; else return;
  lSim(); simpan();
});
$('butir').addEventListener('click', e => {
  const i = e.target.id, k = S.kod;
  if (i === 'd-p') S.pantau = S.pantau.includes(k) ? S.pantau.filter(x => x !== k) : [...S.pantau, k];
  else if (i === 'd-b') S.banding = S.banding.includes(k) ? S.banding.filter(x => x !== k) : [...S.banding, k].slice(-3);
  else if (i === 'd-k') S.banding = []; else return;
  lButir(); lUtama(); simpan(); $(i)?.focus();
});
function lAnalisis() {
  const q = $('a-cari').value.trim().toLowerCase(), s = $('a-sek').value, r = $('a-ris').value, u = $('a-sus').value, naik = ['rugi1', 'pe', 'lot'].includes(u);
  const v = c => u === 'lot' ? c.harga : c[u] ?? (naik ? 1e9 : -1e9);
  const l = KO.filter(c => (!q || (c.nama + ' ' + c.tk + ' ' + c.kod).toLowerCase().includes(q)) && (!s || c.sektor === s) && (r === '' || c.tahap === +r)).sort((a, b) => (naik ? v(a) - v(b) : v(b) - v(a)) || b.mc - a.mc);
  $('a-n').textContent = L(`${l.length} syarikat. “Rugi 1T” ialah kebarangkalian rugi selepas setahun.`, `${l.length} ${l.length === 1 ? 'company' : 'companies'}. “Loss 1Y” is the chance of a loss after one year.`); $('a-j').innerHTML = jadual(l);
}
for (const i of ['a-cari', 'a-sek', 'a-ris', 'a-sus']) $(i).addEventListener('input', lAnalisis);

// ---------- senarai SC
const SEMUA = Object.values(SCMAP).sort((a, b) => a.nama.localeCompare(b.nama)), PAS = {M: ['Utama', 'Main'], A: 'ACE', L: 'LEAP'}; let hal = 0;
function lPilihan() {
  const sek = [['', ['Semua sektor', 'All sectors']], ...Object.entries(SEKTOR)], g = (i, a) => { const v = $(i).value; $(i).innerHTML = pilihan(a, v || a[0][0]); };
  g('a-sek', sek); g('s-sek', sek); g('a-ris', [['', ['Semua', 'All']], ['0', TAHAP[0]], ['1', TAHAP[1]], ['2', TAHAP[2]]]);
  g('a-sus', [['skor', ['Skor tertinggi', 'Highest score']], ['rugi1', ['Kebarangkalian rugi terendah', 'Lowest chance of loss']], ['dy', ['Dividen tertinggi', 'Highest dividend']], ['pe', ['P/E terendah', 'Lowest P/E']], ['lot', ['Harga 1 lot termurah', 'Cheapest lot']], ['mc', ['Modal pasaran terbesar', 'Largest market value']]]);
  g('s-pas', [['', ['Semua', 'All']], ['M', ['Pasaran Utama', 'Main Market']], ['A', 'ACE'], ['L', 'LEAP']]);
  g('s-st', [['', ['Semua yang patuh', 'All compliant']], ['b', ['Baharu dikelaskan patuh (54)', 'Newly classified compliant (54)']], ['a', ['Ada analisis (69)', 'With analysis (69)']]]);
  $('a-cari').placeholder = L('Nama, kod atau singkatan', 'Name, code or ticker'); $('s-cari').placeholder = L('Nama atau kod, cth. 5347', 'Name or code, e.g. 5347');
}
function lSenarai() {
  const q = $('s-cari').value.trim().toLowerCase(), s = $('s-sek').value, p = $('s-pas').value, t = $('s-st').value;
  const l = SEMUA.filter(c => (!q || (c.nama + ' ' + c.kod + ' ' + (KOD[c.kod]?.tk || '')).toLowerCase().includes(q)) && (!s || c.sektor === s) && (!p || c.pasaran === p) && (!t || (t === 'b' ? c.baharu : KOD[c.kod])));
  const n = Math.max(1, Math.ceil(l.length / 40)); hal = Math.min(Math.max(0, hal), n - 1);
  const g = q.length > 1 ? TAK_PATUH.filter(x => (x.nama + ' ' + x.kod).toLowerCase().includes(q)) : [];
  $('s-am').innerHTML = g.map(x => `<div class="row"><p class="r"><b>${esc(x.nama)} (${x.kod})</b>: ${L('tidak patuh syariah sejak', 'non-compliant since')} ${tkh(x.sejak)}. ${L('Jika anda memegangnya, jual secepat mungkin.', 'If you hold it, sell as soon as possible.')}</p><button data-kira="${x.kod}">${L('Kira derma', 'Work out donation')}</button></div>`).join('')
    + (l.length ? `<p>${L(`<b>${l.length}</b> kaunter patuh syariah sepadan.`, `<b>${l.length}</b> compliant ${l.length === 1 ? 'counter matches' : 'counters match'}.`)}</p>` : g.length ? '' : `<p>${L('Tiada dalam senarai patuh syariah. Semak ejaan atau kod. Jika betul, anggap ia tidak diluluskan sehingga disahkan dengan SC.', 'Not on the Shariah-compliant list. Check the spelling or code. If it is right, treat the counter as not approved until you confirm with SC.')}</p>`);
  $('s-j').innerHTML = l.length ? `<thead><tr><th>${L('Syarikat', 'Company')}</th><th class="l">${L('Kod', 'Code')}</th><th class="l">${L('Pasaran', 'Market')}</th></tr></thead><tbody>${l.slice(hal * 40, hal * 40 + 40).map(c => `<tr><td style="white-space:normal">${KOD[c.kod] ? pautan(c) : esc(c.nama)}${c.baharu ? ` <span class="bl">(${L('baharu', 'new')})</span>` : ''}<br><span class="k">${P(SEKTOR[c.sektor])}</span></td><td class="l">${c.kod}</td><td class="l">${P(PAS[c.pasaran])}</td></tr>`).join('')}</tbody>` : '';
  $('s-h').textContent = L(`Halaman ${hal + 1} daripada ${n}`, `Page ${hal + 1} of ${n}`); $('s-l').disabled = !hal; $('s-r').disabled = hal >= n - 1;
}
for (const i of ['s-cari', 's-sek', 's-pas', 's-st']) $(i).addEventListener('input', () => { hal = 0; lSenarai(); });
$('s-l').addEventListener('click', () => { hal--; lSenarai(); }); $('s-r').addEventListener('click', () => { hal++; lSenarai(); });
$('s-am').addEventListener('click', e => { const b = e.target.closest('[data-kira]'); if (b) kiraBaru(b.dataset.kira); });

// ---------- panduan dan bilangan sektor
function lPanduan() {
  $('kos').innerHTML = [500, 1000, 5000, 20000].map(v => { const k = Math.max(8, v * .0008) + v * .0003 + Math.ceil(v / 1000); return `<div><div class="row" style="justify-content:space-between"><span>${L('Beli', 'Buy')} ${rm(v)}</span><b>${rm(k, 2)} (${pc(k / v * 100, 2)})</b></div><div class="bar"><i style="width:${k / v * 100 / 2 * 100}%"></i></div></div>`; }).join('');
  $('istilah').innerHTML = [[['Skor kesihatan', 'Health score'], ['Gred 0–100 yang dikira apps ini daripada keuntungan, hutang, tunai, pertumbuhan dan dividen.', 'A 0–100 grade this app calculates from profit, debt, cash, growth and dividends.']], ['P/E', ['Harga dibahagi keuntungan setahun. P/E 15 bermaksud anda membayar RM15 bagi setiap RM1 keuntungan.', 'Price divided by one year’s earnings. A P/E of 15 means you pay RM15 for each RM1 of profit.']], ['ROE', ['Untung atas modal pemegang saham. Lebih tinggi biasanya lebih cekap, tetapi hutang besar boleh menaikkannya.', 'Profit on shareholders’ capital. Higher usually means more efficient, but heavy debt can inflate it.']], [['Hasil dividen', 'Dividend yield'], ['Dividen setahun dibahagi harga saham. Hasil yang terlalu tinggi kadangkala tanda harga sedang jatuh.', 'One year’s dividend divided by the price. A very high yield can be a sign of a falling price.']], [['Turun naik', 'Volatility'], ['Betapa kuat harga bergerak. 30% bermaksud pergerakan sekitar 30% setahun ialah perkara biasa.', 'How strongly the price moves. 30% means a move of around 30% in a year is normal.']], [['Penyucian (tathir)', 'Purification (tathir)'], ['Mendermakan bahagian pulangan yang tidak patuh syariah supaya selebihnya bersih.', 'Donating the non-compliant part of a return so that the rest is clean.']], ['Sukuk', ['Sijil pelaburan patuh syariah yang biasanya lebih stabil daripada saham.', 'Shariah-compliant investment certificates, usually steadier than shares.']]].map(([a, b]) => `<div><dt>${P(a)}</dt><dd>${P(b)}</dd></div>`).join('');
  const n = {}; for (const c of SEMUA) n[c.sektor] = (n[c.sektor] || 0) + 1;
  $('sekBar').innerHTML = Object.entries(n).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div><div class="row" style="justify-content:space-between"><span>${P(SEKTOR[k])}</span><b>${v}</b></div><div class="bar"><i style="width:${v / 275 * 100}%"></i></div></div>`).join('');
}

// ---------- navigasi, bahasa dan mod
const VIEW = ['utama', 'penyucian', 'profil', 'bajet', 'analisis', 'senarai', 'panduan', 'kaedah'];
const helai = b => { $('helai').hidden = !b; $('lagi').setAttribute('aria-expanded', b); };
$('lagi').addEventListener('click', () => helai($('helai').hidden));
document.addEventListener('click', e => { if (!e.target.closest('#helai, #lagi') || e.target.closest('#helai a')) helai(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') helai(false); });
function pergi(awal) {
  const h = location.hash.slice(1), m = h.match(/^saham-(\d+)$/); let v = VIEW.includes(h) ? h : 'utama';
  if (m && KOD[m[1]]) { v = 'analisis'; if (S.kod !== m[1]) { S.kod = m[1]; S.mu = null; simpan(); } }
  for (const x of VIEW) $('v-' + x).hidden = x !== v;
  document.querySelectorAll('nav a, #helai a').forEach(a => { if (a.getAttribute('href') === '#' + v) { a.setAttribute('aria-current', 'page'); const n = a.parentElement; if (n.scrollWidth > n.clientWidth) n.scrollLeft = a.offsetLeft - n.offsetLeft - 40; } else a.removeAttribute('aria-current'); });
  helai(false); if (['profil', 'senarai', 'panduan', 'kaedah'].includes(v)) $('lagi').setAttribute('aria-current', 'true'); else $('lagi').removeAttribute('aria-current');
  if (v === 'utama') lPeta(); if (v === 'analisis') lButir(); if (v === 'penyucian') lHasilT(); if (!awal) scrollTo(0, 0);
}
function semua() {
  document.documentElement.lang = S.en ? 'en' : 'ms';
  for (const [i, v] of [['m0', !S.mahir], ['m1', S.mahir], ['l0', !S.en], ['l1', S.en]]) $(i).setAttribute('aria-pressed', !!v);
  lPilihan(); lProfil(); lBajet(); lUtama(); lAnalisis(); lSenarai(); lPanduan(); lStatus(); lAmaran(); lBorangT(); lPegang();
}
for (const [i, k, v] of [['m0', 'mahir', 0], ['m1', 'mahir', 1], ['l0', 'en', 0], ['l1', 'en', 1]]) $(i).addEventListener('click', () => { S[k] = v; semua(); pergi(true); simpan(); });
addEventListener('hashchange', () => pergi());
isi(); semua(); pergi(true);
let lebar = innerWidth; addEventListener('resize', () => { if (innerWidth !== lebar) { lebar = innerWidth; lPeta(); lSim(); if (!$('v-penyucian').hidden) lHasilT(); } });
document.fonts?.ready.then(() => lPeta());
}
