/* Rush Hour — aplikasi utama (versi 1). */
(function () {
  'use strict';
  const VER = '1 (14 Des 2026)', KEY = 'rushhour.v1';
  const E = window.RushEngine, TH = window.FlowThemes, THEMES = TH.THEMES;
  THEMES.forEach((t) => (t.cost = Math.round(t.cost / 2.5)));
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const IN_ARENA = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();

  // ---------- Ikon ----------
  const P = {
    play: '<path d="M7 4v16l13-8z" fill="currentColor" stroke="none"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', inf: '<path d="M7 9.5a2.5 2.5 0 1 0 0 5c2.5 0 7.5-5 10-5a2.5 2.5 0 1 1 0 5c-2.5 0-7.5-5-10-5z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', pal: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>', gear: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    back: '<path d="m15 18-6-6 6-6"/>', undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>', pause: '<path d="M9 5v14M15 5v14"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    check: '<path d="m5 12 5 5 9-10"/>', shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>', flame: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>', zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', leaf: '<path d="M12 2C6 6 4 12 6 20c8-1 13-7 12-16-2-1-4-2-6-2z"/><path d="M6 20 16 8"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>', download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', star: '<path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/>'
  };
  const ic = (n, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  const starSvg = (on) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P.star.match(/d="([^"]+)"/)[1]}" fill="${on ? '#F59E0B' : 'color-mix(in srgb,currentColor 20%,transparent)'}"/></svg>`;
  const stars = (n) => `<span class="stars" aria-label="${n} dari 3 bintang">${[0, 1, 2].map((i) => starSvg(i < n)).join('')}</span>`;

  P.film = '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>';
  P.next = '<path d="M6 5v14l9-7z" fill="currentColor"/><path d="M18 5v14"/>';
  P.car = '<path d="M5 16h14M5 16a2 2 0 1 0 4 0M15 16a2 2 0 1 0 4 0M3 16v-4l2-5h14l2 5v4"/>';
  P.zoom = '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/>';
  P.zoomout = '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6"/>';
  const LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="#1F2937"/><rect x="3" y="10" width="11" height="5" rx="2" fill="#EF4444"/><rect x="16" y="3" width="5" height="10" rx="2" fill="#FACC15"/><rect x="5" y="17" width="10" height="4" rx="2" fill="#3B82F6"/><path d="M15 12.5h6" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>';

  // ---------- Penyimpanan ----------
  const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function defaults() {
    return { v: 1, theme: 'kertas', tried: ['kertas'], set: { sound: true, vib: true, timer: true, motion: false },
      prog: {}, cur: {}, lastWon: null, last: null, lastLv: null, tier: 0, daily: { last: null, streak: 0, best: 0, done: {} }, tt: { best: 0, plays: 0 }, log: {}, played: 0, imported: false, seenHelp: false };
  }
  function migrate(d) {
    const b = defaults(); if (!d || typeof d !== 'object') return b;
    const o = Object.assign(b, d);
    ['set', 'daily', 'tt'].forEach((k) => (o[k] = Object.assign(defaults()[k], d[k] || {})));
    if (!THEMES.some((t) => t.id === o.theme)) o.theme = 'kertas';
    o.v = 1; return o;
  }
  let S; try { S = migrate(JSON.parse(localStorage.getItem(KEY))); } catch (e) { S = migrate(null); }
  let saveT = 0;
  function save(now) { clearTimeout(saveT); const w = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }; if (now) w(); else saveT = setTimeout(w, 250); }

  // ---------- Bintang ----------
  const levelStars = () => Object.values(S.prog).reduce((a, p) => a + (p.stars || 0), 0);
  const totalStars = () => levelStars() + Object.keys(S.daily.done).length * 3 + Math.min(30, S.tt.best * 2);
  const tierDone = (ti) => { const t = E.TIERS[ti], from = E.TIERS.slice(0, ti).reduce((a, x) => a + x.count, 0); let d = 0, s = 0; for (let i = from; i < from + t.count; i++) if (S.prog[i]) { d++; s += S.prog[i].stars; } return { d, s, from, t }; };
  const fmt = (sec) => { sec = Math.max(0, Math.round(sec)); return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`; };
  const GREET = { kertas: 'Siap mengurai kemacetan?', neon: 'Jalanan kota menyala, ayo keluarkan mobil merah.', sakura: 'Parkiran taman sakura sedang padat.', retro: 'PLAYER 1 SIAP?', laut: 'Dermaga penuh perahu, bebaskan perahu merah.', hutan: 'Jalan setapak hutan sedang macet.', senja: 'Jam pulang kantor, jalanan padat.', galaksi: 'Antrean pesawat di stasiun bintang.', salju: 'Kereta salju terjebak di lapangan.', kopi: 'Seruput kopi, lalu urai kemacetan.', permen: 'Parkiran toko permen penuh sesak.', mint: 'Segar dan tenang, ayo berpikir.', lavender: 'Pelan saja, jalan pasti terbuka.', gurun: 'Karavan menunggu jalan di gurun.', malam: 'Parkiran malam yang sunyi.', lava: 'Keluar sebelum lava mendekat!', aurora: 'Jalan di bawah cahaya utara.', gugur: 'Daun gugur menutupi parkiran.', langit: 'Langit cerah, jalan lapang.', batik: 'Gang sempit penuh motif.', permata: 'Parkiran berkilau permata.', matrix: 'Urai kemacetan data.', halloween: 'Labu-labu menghalangi jalan.', natal: 'Kereta hadiah butuh jalan keluar.', arkade: 'INSERT COIN · SIAP MAIN', origami: 'Mobil kertas antre rapi.', kontras: 'Tampilan tajam tanpa animasi.', butawarna: 'Warna kendaraan mudah dibedakan.' };

  // ---------- Tema ----------
  let previewId = null;
  const byId = (id) => THEMES.find((t) => t.id === id) || THEMES[0];
  const theme = () => byId(previewId || S.theme);
  const colorOf = (k) => (theme().cb ? TH.CB : TH.COLORS)[k % 12];
  const nameOf = (k) => (theme().cb ? `nomor ${k + 1}` : TH.NAMES[k % 12]);
  function applyTheme() {
    const t = theme(), r = document.documentElement.style;
    r.setProperty('--bg', t.bg); r.setProperty('--base', t.base); r.setProperty('--card', t.card); r.setProperty('--ink', t.ink); r.setProperty('--mut', t.mut);
    r.setProperty('--acc', t.acc); r.setProperty('--acci', t.accInk); r.setProperty('--board', t.board); r.setProperty('--grid', t.grid);
    r.setProperty('--line', t.line || `1px solid color-mix(in srgb,${t.ink} 12%,transparent)`);
    r.setProperty('--rad', t.path === 'pixel' ? '4px' : t.path === 'soft' ? '24px' : '18px');
    document.documentElement.style.colorScheme = t.dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').setAttribute('content', t.base);
    document.body.classList.toggle('still', !!t.still);
    document.body.classList.toggle('hc', t.id === 'kontras');
    document.body.classList.toggle('reduce', !!S.set.motion);
    if (window.TemaHidup) TemaHidup.apply({ id: t.id, name: t.still ? 'kertas' : t.name, dark: t.dark, bg: t.base, ink: t.ink, acc: t.acc, conf: t.conf });
    buildCells(); if (G && screen === 'game') draw();
  }
  const FX_TAG = { stars: 'Bintang berkelip', petals: 'Kelopak jatuh', rain: 'Hujan kode', pixels: 'Piksel berkedip', bubbles: 'Gelembung & ombak', snow: 'Salju turun', fireflies: 'Kunang-kunang', embers: 'Bara beterbangan', leaves: 'Daun gugur', sparkles: 'Kilau halus', dust: 'Debu halus', steam: 'Uap kopi', candy: 'Permen melayang', clouds: 'Awan berarak' };
  const PATH_TAG = { plain: 'Jalur tegas', glow: 'Jalur menyala', pixel: 'Jalur piksel', soft: 'Jalur lembut' };
  const SND_TAG = { chime: 'Denting lembut', bell: 'Lonceng kecil', wood: 'Ketukan kayu', chip: 'Bunyi chiptune', neon: 'Dengung neon', water: 'Tetes air' };
  const CF_TAG = { star: 'Konfeti bintang', petal: 'Konfeti kelopak', leaf: 'Konfeti daun', snow: 'Konfeti salju', bubble: 'Konfeti gelembung', pixel: 'Konfeti piksel', rect: 'Konfeti kertas' };
  function tagsOf(t) {
    if (t.still) return ['Tanpa animasi latar', t.cb ? 'Warna Okabe-Ito' : 'Kontras sangat tinggi', t.cb ? 'Titik bernomor' : 'Garis tebal', SND_TAG[t.snd]];
    const w = window.TemaHidup ? TemaHidup.worldFor(t) : {};
    return [FX_TAG[w.fx] || 'Latar bergerak', PATH_TAG[t.path], SND_TAG[t.snd], CF_TAG[w.cf] || 'Konfeti warna'];
  }

  PATH_TAG.plain = 'Mobil tegas'; PATH_TAG.glow = 'Mobil neon'; PATH_TAG.pixel = 'Mobil piksel'; PATH_TAG.soft = 'Mobil pastel bulat';
  const MINE_TAG = { bubbles: 'Perahu di dermaga', stars: 'Pesawat luar angkasa', snow: 'Kereta salju' };
  const _tags = tagsOf; tagsOf = function (t) { const a = _tags(t); if (!t.still && window.TemaHidup) { const fx = TemaHidup.worldFor(t).fx; if (MINE_TAG[fx]) a.splice(1, 0, MINE_TAG[fx]); } return a; };

  // Warna & ikon sel ikut tema
  const hx = (h) => { h = String(h).replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); };
  const toHex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const A = hx(a), B = hx(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
  let CELL = {}, VEH = [];
  const vehColor = (i) => (i === 0 ? CELL.red : VEH[(i - 1) % VEH.length]);
  function buildCells() {
    const t = theme();
    document.body.dataset.ts = t.path;
    let kind = 'car'; if (!t.still && window.TemaHidup) { const fx = TemaHidup.worldFor(t).fx; kind = fx === 'bubbles' ? 'boat' : fx === 'stars' ? 'ship' : fx === 'snow' ? 'sled' : 'car'; }
    document.body.dataset.veh = kind;
    const base = t.id === 'kontras' ? ['#FFE500', '#00E5FF', '#FFFFFF', '#A3FF00', '#FF9F00', '#C084FC'] : t.cb ? ['#0072B2', '#E69F00', '#56B4E9', '#009E73', '#F0E442', '#CC79A7', '#999999'] :
      ['#3B82F6', '#22C55E', '#F59E0B', '#8B5CF6', '#06B6D4', '#EC4899', '#84CC16', '#F97316', '#14B8A6', '#6366F1', '#EAB308', '#A855F7'];
    const conf = (t.conf || []).filter((c) => !/^#?f{6}$/i.test(c) && !/^#?(ef4444|dc2626|e11d48|ff3b5c|f43f5e)$/i.test(c));
    const pal = t.id === 'kontras' || t.cb ? base : [...conf.slice(0, 3), ...base];
    VEH = pal.map((c) => (t.path === 'soft' && !t.dark ? mix(c, '#FFFFFF', 0.3) : c));
    CELL = { red: t.id === 'kontras' ? '#FF2D55' : t.cb ? '#D55E00' : t.path === 'glow' ? '#FF3B5C' : '#E5383B', lane: t.id === 'kontras' ? '#111111' : mix(t.board, t.ink, t.dark ? 0.08 : 0.05) };
    const r = document.documentElement.style; r.setProperty('--lane', CELL.lane); r.setProperty('--red', CELL.red);
    if (typeof G !== 'undefined' && G && $('board')) $('board').querySelectorAll('.veh').forEach((el) => el.style.setProperty('--vc', vehColor(+el.dataset.i)));
  }

  // ---------- Suara & getar ----------
  let actx = null, lastStep = 0;
  function tone(f, d, type, vol, slide) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
      const t0 = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t0); if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t0 + d);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + d + 0.02);
    } catch (e) {}
  }
  const PACK = { chime: ['sine', 0.06, 1], bell: ['triangle', 0.07, 1], wood: ['triangle', 0.09, 0.5], chip: ['square', 0.03, 1], neon: ['sawtooth', 0.025, 1], water: ['sine', 0.07, 0.7] };
  const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  function sound(kind, x = 0) {
    if (!S.set.sound) return;
    const [type, vol, sl] = PACK[theme().snd] || PACK.chime, base = theme().snd === 'wood' ? 330 : 440;
    const nt = (i) => base * Math.pow(2, PENTA[Math.min(i, PENTA.length - 1)] / 12);
    if (kind === 'step') { const now = performance.now(); if (now - lastStep < 45) return; lastStep = now; tone(nt(x % 8), 0.07, type, vol * 0.7, sl < 1 ? sl : 0); }
    else if (kind === 'connect') { tone(nt(4), 0.12, type, vol, 0); setTimeout(() => tone(nt(7), 0.18, type, vol, 0), 80); }
    else if (kind === 'win') [0, 2, 4, 7].forEach((i, j) => setTimeout(() => tone(nt(i + 3), 0.3, type, vol, 0), j * 110));
    else if (kind === 'hint') tone(nt(5), 0.16, type, vol * 0.8, 0);
    else if (kind === 'tap') tone(nt(2), 0.05, type, vol * 0.5, 0);
    else if (kind === 'bad') tone(220, 0.18, type, vol * 0.7, 0.8);
  }
  const buzz = (ms) => { if (S.set.vib && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} };


  // ---------- Toast & dialog ----------
  let toastT;
  function toast(msg) { const el = $('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2400); }
  let dlgCancel = null;
  // buttons: [{label, kind, act, cancel, row}]  row: tombol berdampingan
  function dialog(title, body, buttons, top = '') {
    $('dlgT').textContent = title; $('dlgB').textContent = body; $('dlgB').hidden = !body; $('dlgX').innerHTML = top;
    const a = $('dlgA'); a.innerHTML = ''; let row = null;
    buttons.forEach((b) => {
      const el = document.createElement('button'); el.className = 'btn press ' + (b.kind || ''); el.innerHTML = b.label;
      el.onclick = () => { closeDialog(); b.act && b.act(); };
      if (b.row) { if (!row || b.brk) { row = document.createElement('div'); row.className = 'two'; a.appendChild(row); } row.appendChild(el); } else { row = null; a.appendChild(el); }
    });
    dlgCancel = (buttons.find((b) => b.cancel) || {}).act || (() => {});
    $('dialog').hidden = false;
  }
  function closeDialog() { $('dialog').hidden = true; dlgCancel = null; maybeReload(); }
  $('dialog').addEventListener('click', (e) => { if (e.target.id === 'dialog') { const c = dlgCancel; closeDialog(); c && c(); } });


  // ---------- Navigasi ----------
  let screen = 'home';
  function show(id, opt = {}) {
    if (screen === 'game' && id !== 'game') leaveGame();
    const prev = $(screen), next = $(id);
    if (screen !== id) { prev.classList.remove('active', 'enter'); next.classList.add('active'); if (!opt.noanim) { void next.offsetWidth; next.classList.add('enter'); } }
    else next.classList.add('active');
    screen = id;
    if (id !== 'themes' && previewId) cancelPreview();
    ({ home: renderHome, levels: renderLevels, stats: renderStats, themes: renderThemes, howto: renderHow, settings: renderSettings }[id] || (() => {}))();
    maybeReload();
  }
  function onBack() {
    if (!$('thbar').hidden) return cancelPreview();
    if (!$('dialog').hidden) { const c = dlgCancel; closeDialog(); c && c(); return; }
    if (screen === 'game') { if (G && G.hint) return closeHint(); if (G && G.sel >= 0) { G.sel = -1; draw(); return; } return askLeave(); }
    if (screen === 'home') {
      if (IN_ARENA) { try { parent.postMessage({ type: 'arena-exit' }, '*'); } catch (e) {} return; }
      return dialog('Keluar dari Rush Hour?', 'Progres kamu sudah tersimpan.', [{ label: 'Batal', cancel: true, row: true }, { label: 'Keluar', kind: 'pri', row: true, act: exitApp }]);
    }
    show('home');
  }
  function askLeave() {
    if (!G || G.done) return show(G && G.from || 'home');
    const wasPaused = G.paused; setPause(true);
    if (G.mode === 'replay') return show(G.from || 'home');
    const body = G.mode === 'tt' ? 'Ronde Lawan Waktu ini akan berakhir dan skornya tidak disimpan.' : 'Progres papan ini tersimpan, jadi bisa kamu lanjutkan nanti.';
    dialog('Keluar dari permainan?', body, [{ label: 'Batal', cancel: true, row: true, act: () => setPause(wasPaused) }, { label: 'Keluar', kind: 'pri', row: true, act: () => show(G.from || 'home') }]);
  }

  // ---------- Tombol kembali (wajib, dua lapis) ----------
  const BACK_ID = Math.random().toString(36).slice(2);
  let cw = null, exiting = false, guardActive = false;
  const STANDALONE = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
  const USE_HISTORY = !IN_ARENA && (!('CloseWatcher' in window) || !STANDALONE);
  const guardN = () => (history.state && history.state.guard === BACK_ID ? history.state.n : 0);
  function armWatcher() {
    if (IN_ARENA || exiting || cw || !('CloseWatcher' in window)) return;
    try { cw = new CloseWatcher(); cw.onclose = () => { cw = null; armWatcher(); onBack(); }; } catch (e) { cw = null; }
  }
  function armHistory(withAct) {
    if (exiting || !USE_HISTORY) return;
    if (!guardN()) { history.pushState({ guard: BACK_ID, n: 1 }, ''); guardActive = !!withAct; return; }
    if (withAct && !guardActive) { history.pushState({ guard: BACK_ID, n: guardN() + 1 }, ''); guardActive = true; }
  }
  function armBack(withAct) { armWatcher(); armHistory(withAct); }
  addEventListener('popstate', () => { if (exiting || IN_ARENA) return; guardActive = false; armBack(false); onBack(); });
  ['click', 'pointerup', 'touchend', 'keydown'].forEach((ev) => addEventListener(ev, () => { if (!exiting) armBack(true); }, true));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !('CloseWatcher' in window)) { e.preventDefault(); onBack(); } });
  if (IN_ARENA) addEventListener('message', (e) => { if (e.source === parent && e.data && e.data.type === 'arena-back') onBack(); });
  armBack(false);
  function exitApp() {
    exiting = true; save(true);
    if (cw) { try { cw.destroy(); } catch (e) {} cw = null; }
    const n = guardN();
    try { window.close(); } catch (e) {}
    setTimeout(() => { if (!document.hidden && n) history.go(-(n + 1)); }, 150);
    setTimeout(() => {
      if (document.hidden) return;
      if (guardN()) history.go(-guardN());
      toast('Tekan tombol kembali sekali lagi untuk keluar');
      setTimeout(() => { exiting = false; armBack(false); }, 4000);
    }, 700);
  }


  // ---------- Permainan ----------
  let G = null, tick = 0;
  function newGame(o) {
    const puz = o.puz, sv = o.saved;
    const pos = sv && Array.isArray(sv.pos) && sv.pos.length === puz.pos.length ? sv.pos.slice() : puz.pos.slice();
    G = Object.assign({ pos, hist: [], moves: sv ? sv.moves || 0 : 0, hints: sv ? sv.hints || 0 : 0, hintsLeft: 3 - (sv ? Math.min(3, sv.hints || 0) : 0), seen: new Set(), hint: null, sel: -1, drag: null,
      elapsed: sv ? sv.time || 0 : 0, paused: false, done: false, replay: null }, o);
    renderGame(); show('game');
    requestAnimationFrame(() => { sizeBoard(); draw(); });
    if (!S.seenHelp && G.mode === 'level') { S.seenHelp = true; save(); setTimeout(() => toast('Seret kendaraan maju-mundur. Keluarkan mobil merah lewat gerbang kanan.'), 500); }
  }
  function startLevel(lv) { const saved = S.cur['L' + lv]; S.last = { mode: 'level', lv }; S.lastLv = lv; save(); const { tier } = E.tierOf(lv); newGame({ mode: 'level', lv, puz: E.level(lv), saved, title: `Level ${lv + 1}`, sub: `${tier.name} · tersimpan otomatis`, from: 'levels' }); }
  function startDaily() { const k = todayKey(); const sv = S.cur.D && S.cur.D.date === k ? S.cur.D : null; S.last = { mode: 'daily' }; save(); newGame({ mode: 'daily', puz: E.daily(k), saved: sv, title: 'Tantangan Harian', sub: prettyDate(k), from: 'home' }); }
  function startTT() { const seed = 'tt-' + Date.now().toString(36); newGame({ mode: 'tt', puz: E.tt(seed, 0), seed, ttLeft: 180, ttCount: 0, title: 'Lawan Waktu', sub: '3 menit · makin lama makin sulit', from: 'home' }); }
  // Putar ulang solusi tercepat sebuah papan, dari posisi awalnya.
  function startReplay(puz, title, from) {
    S.watched = true; save();
    newGame({ mode: 'replay', puz, title: title || 'Putar Ulang', sub: `Solusi tercepat · ${puz.optimal} langkah`, from: from || 'home' });
    G.replay = { path: E.solve(puz.cars, puz.pos) || [], k: 0, t: 0, playing: true }; G.hintsLeft = 0;
    setTimeout(renderReplayBar, 0);
  }
  const prettyDate = (k) => { const [y, m, d] = k.split('-').map(Number); return `${d} ${['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][m - 1]} ${y}`; };

  function renderGame() {
    const tt = G.mode === 'tt', rp = G.mode === 'replay';
    $('game').innerHTML = `<div class="gwrap">
      <div class="ghead"><button class="ibtn press" id="gBack" aria-label="Kembali">${ic('back')}</button>
        <div class="t"><b class="ttl" id="gTitle">${esc(G.title)}</b><span id="gSub">${esc(G.sub)}</span></div>
        <span class="timer" id="gTimer" ${(S.set.timer || tt) && !rp ? '' : 'hidden'}>${ic('clock')}<span>00:00</span></span>
        <button class="ibtn press" id="gPause" aria-label="Jeda" ${rp ? 'hidden' : ''}>${ic('pause')}</button></div>
      <div class="barea" id="bArea"><div class="bcard rb" id="bCard"><div class="rgrid" id="board" role="group" aria-label="Papan Rush Hour 6×6"></div><span class="gate" aria-hidden="true">›</span><div class="pause" id="pauseOv" hidden><b>Dijeda</b><button class="btn pri press" id="pRes">${ic('play')}Lanjut main</button></div></div></div>
      <div class="side">
        <div class="gstats">${tt ? `<span class="gstat card"><b id="sTT">0</b><span>Papan</span></span>` : ''}<span class="gstat card"><b id="sMv">0</b><span>Langkah</span></span><span class="gstat card"><b id="sOpt">0</b><span>Optimal</span></span>${tt || rp ? '' : `<span class="gstat card"><b id="sHn">3</b><span>Petunjuk</span></span>`}</div>
        <div class="hintc" id="hintC" hidden role="status"><div class="row">${ic('bulb')}<span id="hintT"></span></div><div class="acts"><button class="btn press" id="hClose">Tutup</button><button class="btn pri press" id="hApply">Geser ini</button></div></div>
        <p class="swipe mut" id="ruleT">${rp ? 'Solusi diputar otomatis. Jeda atau maju satu langkah kapan saja.' : 'Seret kendaraan maju-mundur · bayangan putus-putus = posisi saat dilepas'}</p>
        <div class="tools" id="tools">${rp ? '' : `<button class="tool press" id="tUndo">${ic('undo')}Batal</button><button class="tool press" id="tReset">${ic('reset')}Ulang</button><button class="tool press" id="tHint" ${tt ? 'disabled' : ''}>${ic('bulb')}Petunjuk<span class="n" id="hN">${G.hintsLeft}</span></button>`}</div>
        <div class="rules card wide"><b>Cara main</b>Seret kendaraan sesuai arahnya: mendatar hanya ke kiri-kanan, tegak hanya ke atas-bawah. Keluarkan mobil merah lewat gerbang kanan. ★★★ kalau langkahmu sama dengan optimal. Satu geseran sejauh apa pun dihitung satu langkah.</div>
      </div></div>`;
    $('gBack').onclick = askLeave; $('gPause').onclick = () => setPause(!G.paused); $('pRes').onclick = () => setPause(false);
    if (!rp) { $('tUndo').onclick = undo; $('tReset').onclick = resetBoard; $('tHint').onclick = askHint; }
    $('hClose').onclick = closeHint; $('hApply').onclick = applyHint;
    bindBoard();
  }
  function renderReplayBar() {
    if (!G || !G.replay) return; const r = G.replay;
    $('tools').innerHTML = `<button class="tool press" id="rRestart">${ic('reset')}Dari awal</button><button class="tool press" id="rPlay">${ic(r.playing ? 'pause' : 'play')}${r.playing ? 'Jeda' : 'Putar'}</button><button class="tool press" id="rStep">${ic('next')}Langkah</button>`;
    $('rRestart').onclick = () => { G.pos = G.puz.pos.slice(); G.moves = 0; r.k = 0; r.playing = true; $('bCard').classList.remove('out'); draw(); renderReplayBar(); };
    $('rPlay').onclick = () => { if (r.k >= r.path.length) { $('rRestart').onclick(); return; } r.playing = !r.playing; renderReplayBar(); };
    $('rStep').onclick = () => { r.playing = false; replayStep(); renderReplayBar(); };
  }
  function replayStep() {
    const r = G.replay; if (!r || r.k >= r.path.length) return;
    const m = r.path[r.k++]; G.pos[m.i] = m.to; G.moves++; sound('step', Math.min(7, r.k)); draw();
    if (r.k >= r.path.length) { r.playing = false; setTimeout(() => { if (G && G.replay) { $('bCard').classList.add('out'); sound('win'); renderReplayBar(); } }, 350); }
  }

  let cellPx = 50, gapPx = 4;
  function sizeBoard() {
    if (!G) return; const a = $('bArea'); if (!a) return;
    const avail = Math.min(a.clientWidth - 22, a.clientHeight) - 16;
    cellPx = Math.max(36, Math.min(118, Math.floor(avail / 6)));
    gapPx = Math.max(3, Math.round(cellPx * 0.06));
    const b = $('board'); b.style.width = b.style.height = cellPx * 6 + 'px'; b.style.setProperty('--c', cellPx + 'px'); $('bCard').style.setProperty('--c', cellPx + 'px');
    if (b.querySelectorAll('.veh').length !== G.puz.cars.length) {
      b.innerHTML = `<span class="ghost" id="ghost" hidden></span><span class="harrow" id="hArrow" hidden></span>` + G.puz.cars.map((v, i) => `<button class="veh ${v.h ? 'h' : 'v'}${i === 0 ? ' red' : ''}" data-i="${i}" style="--vc:${vehColor(i)}" aria-label="${i === 0 ? 'Mobil merah' : `Kendaraan ${v.id}, ${v.h ? 'mendatar' : 'tegak'}`}"><i></i></button>`).join('');
    }
  }
  const at = (v, p) => ({ x: (v.h ? p : v.fixed) * cellPx, y: (v.h ? v.fixed : p) * cellPx, w: (v.h ? v.len : 1) * cellPx, hh: (v.h ? 1 : v.len) * cellPx });
  function place(el, v, p) { const q = at(v, p); el.style.transform = `translate(${q.x + gapPx}px,${q.y + gapPx}px)`; el.style.width = q.w - 2 * gapPx + 'px'; el.style.height = q.hh - 2 * gapPx + 'px'; }
  function draw() {
    if (!G || !$('board')) return; const b = $('board'), cars = G.puz.cars;
    b.querySelectorAll('.veh').forEach((el) => {
      const i = +el.dataset.i, v = cars[i];
      if (!(G.drag && G.drag.i === i)) place(el, v, G.pos[i]);
      el.classList.toggle('sel', G.sel === i); el.classList.toggle('hint', !!(G.hint && G.hint.i === i && !G.hint.ghost));
    });
    const gh = $('ghost'), ha = $('hArrow');
    const gi = G.drag ? G.drag.i : G.hint && !G.hint.ghost ? G.hint.i : -1, gp = G.drag ? G.drag.snap : G.hint ? G.hint.to : 0;
    if (gi >= 0 && (!G.drag || G.drag.snap !== G.drag.start)) { gh.hidden = false; gh.style.setProperty('--vc', vehColor(gi)); place(gh, cars[gi], gp); } else gh.hidden = true;
    if (G.hint && !G.hint.ghost) {
      const v = cars[G.hint.i], fw = G.hint.to > G.pos[G.hint.i], q = at(v, G.pos[G.hint.i]);
      ha.hidden = false; ha.textContent = v.h ? (fw ? '→' : '←') : (fw ? '↓' : '↑');
      const s = Math.round(cellPx * 0.5); ha.style.width = ha.style.height = s + 'px';
      const x = v.h ? (fw ? q.x + q.w - s / 2 : q.x - s / 2) : q.x + q.w / 2 - s / 2, y = v.h ? q.y + q.hh / 2 - s / 2 : (fw ? q.y + q.hh - s / 2 : q.y - s / 2);
      ha.style.transform = `translate(${x}px,${y}px)`;
    } else ha.hidden = true;
    $('sMv').textContent = G.moves; $('sOpt').textContent = G.puz.optimal;
    if ($('sTT')) $('sTT').textContent = G.ttCount; if ($('sHn')) $('sHn').textContent = G.hintsLeft;
    if ($('hN')) $('hN').textContent = G.hintsLeft; if ($('tUndo')) $('tUndo').disabled = !G.hist.length || G.done;
  }
  // Pindahkan kendaraan i ke posisi p sebagai satu langkah.
  function moveTo(i, p, fromHint) {
    if (!G || G.done || G.paused || G.pos[i] === p) return;
    const [lo, hi] = E.range(G.puz.cars, G.pos, i); if (p < lo || p > hi) return;
    G.hist.push({ pos: G.pos.slice(), moves: G.moves }); if (G.hist.length > 500) G.hist.shift();
    G.pos[i] = p; G.moves++; G.sel = -1; if (!fromHint) clearHint();
    sound('step', Math.min(7, G.moves % 8)); buzz(5); draw(); persist();
    if (E.won(G.pos)) solved();
  }
  function bindBoard() {
    const b = $('board');
    b.addEventListener('pointerdown', (e) => {
      if (!G || G.done || G.paused || G.mode === 'replay') return;
      const el = e.target.closest('.veh');
      if (!el) { // ketuk sel kosong: pindahkan kendaraan terpilih ke sana
        if (G.sel < 0) return; const r = b.getBoundingClientRect(), c = Math.floor((e.clientX - r.left) / cellPx), rr = Math.floor((e.clientY - r.top) / cellPx), v = G.puz.cars[G.sel];
        if ((v.h ? rr !== v.fixed : c !== v.fixed)) { G.sel = -1; draw(); return; }
        const cell = v.h ? c : rr, p = cell < G.pos[G.sel] ? cell : cell - v.len + 1, [lo, hi] = E.range(G.puz.cars, G.pos, G.sel);
        if (p >= lo && p <= hi) moveTo(G.sel, p); else { toast('Jalan itu terhalang kendaraan lain.'); G.sel = -1; draw(); }
        return;
      }
      e.preventDefault(); const i = +el.dataset.i, v = G.puz.cars[i];
      const [lo, hi] = E.range(G.puz.cars, G.pos, i);
      G.drag = { i, el, start: G.pos[i], snap: G.pos[i], lo, hi, x0: e.clientX, y0: e.clientY, moved: false };
      el.classList.add('drag'); try { el.setPointerCapture(e.pointerId); } catch (er) {}
    });
    b.addEventListener('pointermove', (e) => {
      const d = G && G.drag; if (!d) return; const v = G.puz.cars[d.i];
      const delta = (v.h ? e.clientX - d.x0 : e.clientY - d.y0) / cellPx; if (Math.abs(delta) > 0.15) d.moved = true;
      let f = Math.max(d.lo, Math.min(d.hi + (d.i === 0 && d.hi === 4 ? 0.6 : 0), d.start + delta));
      const snap = Math.max(d.lo, Math.min(d.hi, Math.round(f)));
      const q = at(v, f); d.el.style.transform = `translate(${q.x + gapPx}px,${q.y + gapPx}px)`;
      if (snap !== d.snap) { d.snap = snap; buzz(3); draw(); }
    });
    const end = (e, cancel) => {
      const d = G && G.drag; if (!d) return; G.drag = null; d.el.classList.remove('drag');
      if (!d.moved && !cancel) { G.sel = G.sel === d.i ? -1 : d.i; if (G.sel >= 0) sound('tap'); draw(); return; }
      if (cancel || d.snap === d.start) { draw(); return; }
      moveTo(d.i, d.snap);
    };
    b.addEventListener('pointerup', (e) => end(e)); b.addEventListener('pointercancel', (e) => end(e, true));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  function undo() { if (!G || !G.hist.length || G.done) return; const h = G.hist.pop(); G.pos = h.pos; G.moves = h.moves; G.sel = -1; clearHint(); draw(); persist(); sound('tap'); }
  function resetBoard() { if (!G || G.done || (G.pos.join() === G.puz.pos.join() && !G.moves)) return; G.hist.push({ pos: G.pos.slice(), moves: G.moves }); G.pos = G.puz.pos.slice(); G.moves = 0; G.sel = -1; clearHint(); draw(); persist(); sound('tap'); }
  function persist() {
    if (!G || G.done || G.mode === 'tt' || G.mode === 'replay') return; const d = { pos: G.pos, moves: G.moves, time: Math.round(G.elapsed), hints: G.hints };
    if (G.mode === 'level') S.cur['L' + G.lv] = d; else if (G.mode === 'daily') S.cur.D = Object.assign(d, { date: todayKey() });
    save();
  }
  function solved() {
    if (G.mode === 'tt') { $('bCard').classList.add('out'); setTimeout(ttNext, 420); return; }
    G.done = true; buzz([10, 40, 20]); $('bCard').classList.add('out'); setTimeout(finish, 520);
  }
  function ttNext() {
    if (!G || G.done) return;
    G.ttCount++; sound('connect'); buzz(15); toast(`Jalan bebas! Total ${G.ttCount}`);
    G.puz = E.tt(G.seed, G.ttCount); G.pos = G.puz.pos.slice(); G.hist = []; G.moves = 0; G.sel = -1;
    $('bCard').classList.remove('out'); $('gSub').textContent = `Papan ${G.ttCount + 1} · optimal ${G.puz.optimal}`; $('board').innerHTML = ''; sizeBoard(); draw();
  }
  function setPause(v) { if (!G || G.done) return; G.paused = !!v; $('pauseOv').hidden = !G.paused; $('gPause').setAttribute('aria-label', G.paused ? 'Lanjut' : 'Jeda'); $('gPause').innerHTML = ic(G.paused ? 'play' : 'pause'); }
  function leaveGame() { if (G && !G.done) persist(); G = null; save(true); }
  let lastTick = performance.now();
  setInterval(() => {
    const now = performance.now(), dt = (now - lastTick) / 1000; lastTick = now;
    if (!G || G.done || screen !== 'game' || document.hidden || !$('dialog').hidden) return;
    if (G.replay) { if (G.replay.playing) { G.replay.t += dt; if (G.replay.t >= 0.75) { G.replay.t = 0; replayStep(); if (!G.replay.playing) renderReplayBar(); } } return; }
    if (G.paused) return;
    G.elapsed += dt;
    if (G.mode === 'tt') { G.ttLeft -= dt; if (G.ttLeft <= 0) { G.ttLeft = 0; ttEnd(); } }
    const tm = $('gTimer'); if (tm) { tm.lastChild.textContent = fmt(G.mode === 'tt' ? G.ttLeft : G.elapsed); tm.classList.toggle('warn', G.mode === 'tt' && G.ttLeft < 20); }
    if (++tick % 20 === 0) persist();
  }, 250);
  function ttEnd() {
    if (!G || G.done) return; G.done = true; const sc = G.ttCount, rec = sc > S.tt.best; S.tt.plays++; if (rec) S.tt.best = sc; logDay(); save(true);
    sound('win'); if (sc && window.TemaHidup) TemaHidup.celebrate();
    dialog(rec && sc ? 'Rekor baru!' : 'Waktu habis!', `${sc} papan diselesaikan dalam 3 menit${rec && sc ? '' : ` · rekor kamu ${S.tt.best} papan`}.`, [
      { label: `${ic('reset')}Main lagi`, kind: 'pri', act: startTT }, { label: 'Kembali ke Beranda', cancel: true, act: () => show('home') }], `<div class="wbig">${sc}</div>`);
  }
  function logDay() { const d = todayKey(); S.log[d] = (S.log[d] || 0) + 1; S.played++; }
  function finish() {
    if (!G) return; clearHint();
    const opt = G.puz.optimal, t = theme(), puz = G.puz;
    const st = Math.max(1, (G.moves <= opt ? 3 : G.moves <= opt + 3 ? 2 : 1) - (G.hints > 1 ? 1 : 0));
    let extra = '', next = null; const before = badgeState();
    if (G.mode === 'level') {
      const prev = S.prog[G.lv]; S.prog[G.lv] = { stars: Math.max(st, prev ? prev.stars : 0), best: prev && prev.best ? Math.min(prev.best, G.moves) : G.moves, opt: G.moves <= opt || !!(prev && prev.opt) };
      delete S.cur['L' + G.lv]; S.lastWon = { mode: 'level', lv: G.lv };
      if (G.lv + 1 < E.TOTAL) { next = G.lv + 1; S.last = { mode: 'level', lv: next }; S.lastLv = next; }
    } else if (G.mode === 'daily') {
      const k = todayKey(); if (!S.daily.done[k]) { const y = new Date(); y.setDate(y.getDate() - 1); S.daily.streak = S.daily.last === todayKey(y) ? S.daily.streak + 1 : 1; S.daily.best = Math.max(S.daily.best, S.daily.streak); S.daily.last = k; S.daily.done[k] = G.moves; extra = ` · seri ${S.daily.streak} hari`; }
      delete S.cur.D; S.lastWon = { mode: 'daily', key: k };
    }
    logDay(); save(true);
    sound('win'); if (window.TemaHidup) TemaHidup.celebrate();
    const detail = `${G.moves} langkah · optimal ${opt} · ${fmt(G.elapsed)} · ${G.hints ? `${G.hints} petunjuk` : 'tanpa petunjuk'} · +${st} ${t.noun}${extra}`;
    const btns = [], title0 = G.title;
    if (G.mode === 'level') { const lv = G.lv; if (next !== null) btns.push({ label: `Level ${next + 1} ${'→'}`, kind: 'pri', act: () => startLevel(next) }); btns.push({ label: `${ic('film')}Putar ulang`, row: true, act: () => startReplay(puz, `Putar Ulang · ${title0}`, 'levels') }); btns.push({ label: `${ic('grid')}Daftar`, row: true, cancel: true, act: () => show('levels') }); }
    else { btns.push({ label: 'Kembali ke Beranda', kind: 'pri', cancel: true, act: () => show('home') }); btns.push({ label: `${ic('film')}Putar ulang solusi`, act: () => startReplay(puz, 'Putar Ulang · Harian', 'home') }); }
    const title = st === 3 ? ({ glow: 'Jalan bebas!', pixel: 'JALAN BEBAS!', soft: 'Lancar jaya!' }[t.path] || 'Jalan bebas!') : 'Mobil merah keluar!';
    setTimeout(() => {
      dialog(title, detail, btns, `<div class="wstars">${[0, 1, 2].map((i) => starSvg(i < st)).join('')}</div>`);
      const nb2 = newBadges(before); if (nb2.length) setTimeout(() => toast(`Lencana baru: ${nb2.join(', ')}`), 900);
    }, 150);
  }

  // ---------- Petunjuk ----------
  function askHint() {
    if (!G || G.done || G.mode !== 'level' && G.mode !== 'daily' || G.hint) return;
    if (G.paused) setPause(false);
    const path = E.solve(G.puz.cars, G.pos); if (!path || !path.length) return;
    const m = path[0], key = G.pos.join('') + ':' + m.i + '>' + m.to;
    if (!G.seen.has(key)) {
      if (G.hintsLeft <= 0) { toast('Petunjuk untuk papan ini sudah habis. Coba Batal atau Ulang.'); sound('bad'); return; }
      G.hintsLeft--; G.hints++; G.seen.add(key); persist();
    }
    G.hint = { i: m.i, to: m.to }; G.sel = -1;
    const v = G.puz.cars[m.i], d = Math.abs(m.to - G.pos[m.i]), dir = v.h ? (m.to > G.pos[m.i] ? 'ke kanan' : 'ke kiri') : (m.to > G.pos[m.i] ? 'ke bawah' : 'ke atas');
    const why = m.i === 0 ? (path.length === 1 ? 'Jalan keluar sudah terbuka!' : 'Ini memberi ruang untuk langkah berikutnya.') : 'Kendaraan ini perlu memberi jalan.';
    $('hintT').textContent = `Geser ${m.i === 0 ? 'mobil merah' : 'kendaraan bergaris kuning'} ${dir} ${d} petak. ${why} Dari posisi ini, jalan tercepat masih ${path.length} langkah lagi.`;
    $('hintC').hidden = false; sound('hint'); draw();
  }
  function clearHint() { if (!G) return; G.hint = null; const c = $('hintC'); if (c) c.hidden = true; }
  function closeHint() { clearHint(); draw(); }
  function applyHint() { if (!G || !G.hint) return; const { i, to } = G.hint; clearHint(); moveTo(i, to, true); }
  // ---------- Beranda ----------
  function greeting() { const h = new Date().getHours(); return h < 11 ? 'Selamat pagi!' : h < 15 ? 'Selamat siang!' : h < 18 ? 'Selamat sore!' : 'Selamat malam!'; }
  function streakNow() { const y = new Date(); y.setDate(y.getDate() - 1); return S.daily.last === todayKey() || S.daily.last === todayKey(y) ? S.daily.streak : 0; }
  function miniSvg(puz, pos, px) {
    pos = pos || puz.pos; const o = Math.max(2, px / 40), c = (px - 2 * o) / 6, g = Math.max(1, c * 0.07); let h = '';
    puz.cars.forEach((v, i) => { const x = o + (v.h ? pos[i] : v.fixed) * c + g, y = o + (v.h ? v.fixed : pos[i]) * c + g, w = (v.h ? v.len : 1) * c - 2 * g, hh = (v.h ? 1 : v.len) * c - 2 * g;
      h += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${hh.toFixed(1)}" rx="${(Math.min(w, hh) * 0.3).toFixed(1)}" fill="${vehColor(i)}"/>`; });
    h += `<rect x="${(px - o).toFixed(1)}" y="${(o + 2 * c + c * 0.2).toFixed(1)}" width="${o.toFixed(1)}" height="${(c * 0.6).toFixed(1)}" fill="${CELL.red}"/>`;
    return `<svg class="mini" viewBox="0 0 ${px} ${px}" role="img" aria-label="Pratinjau papan" style="background:var(--lane);border-radius:${Math.round(px / 12)}px">${h}</svg>`;
  }
  function contInfo() {
    const L = S.last, k = todayKey();
    if (L && L.mode === 'daily' && !S.daily.done[k]) { const puz = E.daily(k), c = S.cur.D && S.cur.D.date === k && Array.isArray(S.cur.D.pos) ? S.cur.D : null; return { ttl: 'Tantangan Harian', sm: c ? `${c.moves} langkah · optimal ${puz.optimal}` : `Papan hari ini · optimal ${puz.optimal}`, go: startDaily, puz, c: c ? c.pos : null }; }
    let lv = L && L.mode === 'level' ? L.lv : typeof S.lastLv === 'number' && S.cur['L' + S.lastLv] ? S.lastLv : -1; if (lv < 0) { lv = 0; while (S.prog[lv] && lv < E.TOTAL - 1) lv++; }
    const { tier } = E.tierOf(lv), puz = E.level(lv), c0 = S.cur['L' + lv], c = c0 && Array.isArray(c0.pos) && c0.pos.length === puz.pos.length ? c0 : null;
    return { ttl: `${tier.name} · Level ${lv + 1}`, sm: c ? `${c.moves} langkah · optimal ${puz.optimal}` : S.prog[lv] ? 'Main lagi untuk bintang lebih' : `Papan baru · optimal ${puz.optimal} langkah`, go: () => startLevel(lv), puz, c: c ? c.pos : null };
  }
  function replayLast() {
    const w = S.lastWon; if (!w) { toast('Selesaikan satu papan dulu, lalu putar ulang solusinya di sini.'); return; }
    S.watched = true; save();
    if (w.mode === 'level') return startReplay(E.level(w.lv), `Putar Ulang · Level ${w.lv + 1}`, 'home');
    return startReplay(E.daily(w.key), 'Putar Ulang · Harian', 'home');
  }
  function renderHome() {
    const t = theme(), ci = contInfo(), dk = todayKey(), dDone = S.daily.done[dk], sk = streakNow();
    const solved = Object.keys(S.prog).length + Object.keys(S.daily.done).length;
    const modes = [
      ['cal', 'Tantangan Harian', dDone ? `<span class="done">Selesai · ${dDone} langkah</span>` : sk ? `seri ${sk} hari` : 'baru tiap hari', 'daily'],
      ['clock', 'Lawan Waktu', S.tt.best ? `Rekor ${S.tt.best} papan` : '3 menit kilat', 'tt'],
      ['film', 'Putar Ulang', S.lastWon ? (S.lastWon.mode === 'level' ? `Level ${S.lastWon.lv + 1} · solusi tercepat` : 'Harian · solusi tercepat') : 'lihat solusi terbaik', 'replay'],
      ['chart', 'Statistik', `${solved} papan selesai`, 'stats']
    ];
    const COL = ['#22C55E', '#3B82F6', '#F97316', '#EF4444'];
    const packs = E.TIERS.map((tr, i) => { const d = tierDone(i); return `<button class="pack card press" data-tier="${i}"><span class="r"><b>${tr.name}</b><span>${tr.label}</span></span><span class="mut" style="font-size:12px;font-weight:600">${d.d}/${tr.count} · ${d.s} ★</span><span class="bar"><i style="width:${Math.round(d.d / tr.count * 100)}%;background:${COL[i]}"></i></span></button>`; }).join('');
    $('home').innerHTML = `<div class="wrap"><div class="hl">
      <header class="hhead"><span class="logo">${LOGO}</span><h1>Rush Hour</h1><span class="pts card" aria-label="${totalStars()} ${t.noun}">${starSvg(true)}${totalStars()} ${esc(t.noun)}</span></header>
      <p class="greet">${greeting()} ${esc(GREET[t.id] || t.greet)}</p>
      <button class="cont press" id="hCont"><span class="mbx">${miniSvg(ci.puz, ci.c, 52)}</span><span class="tx"><span class="cap">${ci.c ? 'LANJUTKAN' : 'MAIN'}</span><span class="ttl">${esc(ci.ttl)}</span><span class="sm">${esc(ci.sm)}</span></span>${ic('play')}</button>
      <div class="g2 modes">${modes.map(([i, a, b, go]) => `<button class="mode card press" data-go="${go}"><span class="mi">${ic(i)}</span><span class="mt"><b>${a}</b><span>${b}</span></span></button>`).join('')}</div>
      <div class="hsec">PAKET PAPAN · URUTAN BEBAS</div>
      <div class="g2 packs">${packs}</div>
      <nav class="navrow" aria-label="Menu"><button class="navb press" data-go="themes">${ic('pal')}Tema</button><button class="navb press" data-go="howto">${ic('help')}Cara main</button><button class="navb press" data-go="settings">${ic('gear')}Atur</button></nav>
      </div><div class="hprev card"><span class="cap">${ci.c ? 'PAPAN TERAKHIR' : 'PAPAN BERIKUTNYA'}</span>${miniSvg(ci.puz, ci.c, 340)}<button class="btn pri press" id="hCont2" style="width:100%">${ic('play')}${ci.c ? 'Lanjutkan' : 'Main'}</button></div></div>`;
    $('hCont').onclick = ci.go; $('hCont2').onclick = ci.go;
  }

  // ---------- Pilih papan ----------
  function renderLevels() {
    const ti = S.tier || 0, d = tierDone(ti), tr = d.t;
    let nextLv = -1; for (let i = d.from; i < d.from + tr.count; i++) if (S.cur['L' + i]) { nextLv = i; break; }
    if (nextLv < 0) for (let i = d.from; i < d.from + tr.count; i++) if (!S.prog[i]) { nextLv = i; break; }
    if (nextLv < 0) nextLv = d.from;
    const times = []; for (let i = d.from; i < d.from + tr.count; i++) if (S.prog[i] && S.prog[i].best) times.push(S.prog[i].best);
    const avg = times.length ? fmt(times.reduce((a, b) => a + b, 0) / times.length) : '–';
    let cells = '';
    for (let i = d.from; i < d.from + tr.count; i++) {
      const p = S.prog[i], cur = S.cur['L' + i];
      cells += `<button class="lv card press${cur ? ' cur' : ''}" data-lv="${i}" aria-label="Level ${i + 1}${p ? `, ${p.stars} bintang` : cur ? ', sedang dimainkan' : ''}">${i + 1}${cur ? '<small>LANJUT</small>' : p ? stars(p.stars) : '<small>bebas</small>'}<span class="lvo">${E.level(i).optimal} langkah</span></button>`;
    }
    $('levels').innerHTML = `<div class="wrap"><div class="shead"><button class="ibtn press" data-back aria-label="Kembali">${ic('back')}</button><h2>Pilih papan<span class="sub">Main dalam urutan bebas · ${Object.keys(S.prog).length} dari ${E.TOTAL} selesai</span></h2><button class="btn press" id="lvRand">${ic('shuffle')}Acak</button></div>
      <div class="seg" role="group" aria-label="Paket">${E.TIERS.map((x, i) => `<button class="press" data-seg="${i}" aria-pressed="${i === ti}">${x.name} ${x.label}</button>`).join('')}</div>
      <div class="sbody"><div class="lvgrid">${cells}</div></div>
      <div class="lvfoot card"><span class="t"><b>${tr.name} ${tr.label}</b> · ${d.d}/${tr.count} selesai · ${d.s} ★ · ${Object.keys(S.prog).filter((k) => +k >= d.from && +k < d.from + tr.count && S.prog[k].opt).length} optimal</span><button class="btn pri press" id="lvGo">${ic('play')}Level ${nextLv + 1}</button></div></div>`;
    $('lvGo').onclick = () => startLevel(nextLv);
    $('lvRand').onclick = () => { const free = []; for (let i = d.from; i < d.from + tr.count; i++) if (!S.prog[i]) free.push(i); const pool = free.length ? free : [...Array(tr.count)].map((_, j) => d.from + j); startLevel(pool[Math.floor(Math.random() * pool.length)]); };
  }


  // ---------- Statistik & lencana ----------
  const BADGES = [
    ['play', 'Jalan pertama', 'Selesaikan 1 papan', () => S.played >= 1],
    ['star', 'Sopir efisien', '10 papan dengan langkah optimal', () => Object.values(S.prog).filter((p) => p.opt).length >= 10],
    ['grid', 'Pemula tuntas', '30 papan Pemula', () => tierDone(0).d >= 30],
    ['grid', 'Sedang tuntas', '30 papan Sedang', () => tierDone(1).d >= 30],
    ['grid', 'Sulit tuntas', '30 papan Sulit', () => tierDone(2).d >= 30],
    ['trophy', 'Raja jalanan', '30 papan Ahli', () => tierDone(3).d >= 30],
    ['flame', 'Seri seminggu', 'Harian 7 hari beruntun', () => S.daily.best >= 7],
    ['zap', 'Kilat', '10 papan Lawan Waktu', () => S.tt.best >= 10],
    ['film', 'Penonton', 'Putar ulang satu solusi', () => !!S.watched],
    ['pal', 'Kolektor tema', 'Pakai 10 tema berbeda', () => S.tried.length >= 10]
  ];
  const badgeState = () => BADGES.map((b) => !!b[3]());
  const newBadges = (before) => BADGES.filter((b, i) => !before[i] && b[3]()).map((b) => b[1]);
  function renderStats() {
    const solved = Object.keys(S.prog).length, three = Object.values(S.prog).filter((p) => p.stars === 3).length;
    const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return { k: todayKey(d), l: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'][d.getDay()] }; });
    const mx = Math.max(1, ...days.map((d) => S.log[d.k] || 0));
    const tiers = E.TIERS.map((tr, i) => { const d = tierDone(i); return `<div class="kv"><span>${tr.name} ${tr.label}</span><b>${d.d}/${tr.count} · ${d.s} ★</b></div>`; }).join('');
    $('stats').innerHTML = `<div class="wrap"><div class="shead"><button class="ibtn press" data-back aria-label="Kembali">${ic('back')}</button><h2>Statistik</h2></div><div class="sbody">
      <div class="stgrid"><div class="stc card"><b>${solved + Object.keys(S.daily.done).length}</b><span>Papan selesai</span></div><div class="stc card"><b>${totalStars()}</b><span>Total ${esc(theme().noun)}</span></div><div class="stc card"><b>${streakNow()}</b><span>Seri harian (terbaik ${S.daily.best})</span></div><div class="stc card"><b>${S.tt.best}</b><span>Rekor Lawan Waktu</span></div></div>
      <div class="box card"><h3>Paket papan</h3>${tiers}<div class="kv"><span>Papan ★★★</span><b>${three}</b></div></div>
      <div class="box card"><h3>7 hari terakhir</h3><div class="week">${days.map((d) => `<div><i style="height:${Math.round((S.log[d.k] || 0) / mx * 64)}px"></i>${d.l}</div>`).join('')}</div></div>
      <div class="box card"><h3>Lencana</h3><div class="badges">${BADGES.map((b) => `<div class="bd${b[3]() ? '' : ' off'}"><span class="ic">${ic(b[0])}</span><span><b>${b[1]}</b><span>${b[2]}</span></span></div>`).join('')}</div></div>
    </div></div>`;
  }

  // ---------- Tema ----------
  function renderThemes() {
    const tot = totalStars(), open = THEMES.filter((t) => t.cost <= tot).length, cur = previewId;
    $('themes').innerHTML = `<div class="wrap"><div class="shead"><button class="ibtn press" data-back aria-label="Kembali">${ic('back')}</button><h2>Tema<span class="sub">${open} dari ${THEMES.length} terbuka · kendaraan, latar, suara, dan konfeti ikut tema</span></h2></div>
      <div class="sbody"><div class="thgrid">${THEMES.map((t) => {
        const locked = t.cost > tot, used = t.id === S.theme, sel = t.id === (previewId || S.theme);
        previewId = t.id; buildCells();
        const fx = t.still ? '' : t.conf.slice(0, 4).map((c, i) => `<i class="fx" style="background:${c};left:${8 + i * 26}%;top:${12 + (i % 2) * 64}%;animation-delay:-${i * 0.6}s"></i>`).join('');
        const rad = t.path === 'pixel' ? 0 : t.path === 'soft' ? 10 : 6;
        const cell = (inner, bg) => `<span class="mt" style="background:${bg};border-radius:${rad}px;color:${t.ink}">${inner}</span>`;
        const vk = document.body.dataset.veh;
        const tl = `<span class="tdemo" data-ts="${t.path}" data-veh="${vk}"><span class="veh h red" style="--vc:${CELL.red};left:4px;top:22px;width:56px;height:22px"><i></i></span><span class="veh v" style="--vc:${VEH[0]};left:66px;top:4px;width:22px;height:56px"><i></i></span><span class="veh h" style="--vc:${VEH[1]};left:10px;top:50px;width:50px;height:18px"><i></i></span></span>`;
        const status = used ? `<b style="color:var(--acc);padding:0;font-size:11px">Dipakai</b>` : locked ? `${ic('lock')}${t.cost} ★` : 'Terbuka';
        return `<button class="thc press${sel ? ' sel' : ''}${locked ? ' locked' : ''}" data-th="${t.id}" aria-pressed="${sel}" aria-label="Tema ${t.name}${locked ? `, terkunci, butuh ${t.cost} bintang` : ''}"><span class="pv tiles3" style="background:${t.bg}">${fx}${tl}</span><b>${t.name}</b><small>${esc(tagsOf(t)[1] || tagsOf(t)[0])}</small><small>${status}</small></button>`;
      }).join('')}</div></div></div>`;
    previewId = cur; buildCells();
  }
  function preview(id) {
    const t = byId(id), tot = totalStars(), locked = t.cost > tot;
    previewId = id === S.theme ? null : id; applyTheme();
    document.querySelectorAll('.thc').forEach((b) => { const s = b.dataset.th === id; b.classList.toggle('sel', s); b.setAttribute('aria-pressed', s); });
    const bar = $('thbar');
    bar.innerHTML = `<b>${esc(t.name)}${id === S.theme ? ' · sedang dipakai' : ''}</b><div class="tags">${tagsOf(t).map((x) => `<em>${esc(x)}</em>`).join('')}</div><div class="acts"><button class="btn press" id="thCancel">Batal</button><button class="btn pri press" id="thUse" ${locked ? 'disabled' : ''}>${locked ? `${ic('lock')}Butuh ${t.cost} ★` : id === S.theme ? 'Tutup' : 'Pakai tema'}</button></div>`;
    bar.hidden = false;
    $('thCancel').onclick = cancelPreview;
    $('thUse').onclick = () => { if (locked) return; S.theme = id; if (!S.tried.includes(id)) S.tried.push(id); previewId = null; save(); bar.hidden = true; applyTheme(); renderThemes(); sound('connect'); };
    sound('tap');
  }
  function cancelPreview() { const had = previewId; previewId = null; $('thbar').hidden = true; if (had) applyTheme(); if (screen === 'themes') renderThemes(); }


  // ---------- Cara main ----------
  function renderHow() {
    const steps = [
      ['Seret kendaraan', 'Kendaraan mendatar hanya bisa digeser ke kiri-kanan, yang tegak hanya ke atas-bawah. Bayangan putus-putus menunjukkan posisinya saat jari dilepas.'],
      ['Keluarkan mobil merah', 'Papan selesai saat mobil merah keluar lewat gerbang di sisi kanan. Geser kendaraan lain untuk membuka jalannya.'],
      ['Tanpa menyeret', 'Ketuk kendaraan untuk memilihnya, lalu ketuk petak kosong di jalurnya. Lepas di posisi awal atau ketuk lagi untuk batal.'],
      ['Bintang', 'Satu geseran sejauh apa pun = 1 langkah. ★★★ kalau jumlah langkah sama dengan optimal · ★★ sampai optimal + 3 · ★ selesai. Memakai lebih dari 1 petunjuk mengurangi 1 bintang.'],
      ['Petunjuk & Putar Ulang', 'Petunjuk menunjukkan kendaraan dan arah langkah tercepat berikutnya (3 per papan). Setelah menang, putar ulang solusi tercepat.'],
      ['Mode lain', 'Tantangan Harian: satu papan per hari, kumpulkan seri. Lawan Waktu: selesaikan papan sebanyak mungkin dalam 3 menit, makin lama makin sulit.']
    ];
    $('howto').innerHTML = `<div class="wrap"><div class="shead"><button class="ibtn press" data-back aria-label="Kembali">${ic('back')}</button><h2>Cara main</h2></div><div class="sbody">${steps.map(([a, b], i) => `<div class="how card"><span class="n">${i + 1}</span><div><b>${a}</b><p>${b}</p></div></div>`).join('')}</div></div>`;
  }

  // ---------- Pengaturan ----------
  function renderSettings() {
    const sw = (k, a, b) => `<button class="setrow" role="switch" aria-checked="${!!S.set[k]}" data-sw="${k}"><span class="l"><b>${a}</b><span>${b}</span></span><span class="sw"></span></button>`;
    $('settings').innerHTML = `<div class="wrap"><div class="shead"><button class="ibtn press" data-back aria-label="Kembali">${ic('back')}</button><h2>Pengaturan</h2></div><div class="sbody">
      <div class="card">${sw('sound', 'Suara', 'Bunyi mesin saat kendaraan bergeser, ikut tema')}${sw('vib', 'Getar halus', 'Getaran kecil saat kendaraan berpindah petak')}${sw('timer', 'Tampilkan waktu', 'Jam di pojok layar saat bermain')}${sw('motion', 'Kurangi gerakan', 'Matikan animasi latar dan transisi')}</div>
      <div class="box card"><h3>Data</h3><p class="mut" style="margin:0;font-size:13px;font-weight:600">Progres tersimpan otomatis di perangkat ini.</p><button class="btn press" id="btnReset" style="color:#DC2626">${ic('trash')}Hapus semua progres</button></div>
      <div class="ver">Rush Hour · versi ${VER}</div></div></div>`;
    $('btnReset').onclick = () => dialog('Hapus semua progres?', 'Bintang, waktu terbaik, seri harian, dan rekor akan dihapus.', [{ label: 'Batal', cancel: true, row: true }, { label: 'Lanjut', kind: 'pri', row: true, act: () => dialog('Yakin? Ini tidak bisa dibatalkan.', 'Tekan Hapus untuk benar-benar menghapus progres.', [{ label: 'Batal', cancel: true, row: true }, { label: 'Hapus', kind: 'pri', row: true, act: () => { const keep = { theme: S.theme, tried: S.tried, set: S.set, imported: true, seenHelp: true }; S = Object.assign(defaults(), keep); save(true); applyTheme(); renderSettings(); toast('Progres sudah dihapus.'); } }]) }]);
  }

  // ---------- Klik global ----------
  document.addEventListener('click', (e) => {
    let b;
    if ((b = e.target.closest('[data-back]'))) return onBack();
    if ((b = e.target.closest('[data-go]'))) { const g = b.dataset.go; sound('tap'); if (g === 'daily') return startDaily(); if (g === 'tt') return startTT(); if (g === 'replay') return replayLast(); return show(g); }
    if ((b = e.target.closest('[data-tier]'))) { S.tier = +b.dataset.tier; save(); sound('tap'); return show('levels'); }
    if ((b = e.target.closest('[data-seg]'))) { S.tier = +b.dataset.seg; save(); sound('tap'); renderLevels(); return; }
    if ((b = e.target.closest('[data-lv]'))) { sound('tap'); return startLevel(+b.dataset.lv); }
    if ((b = e.target.closest('[data-th]'))) return preview(b.dataset.th);
    if ((b = e.target.closest('[data-sw]'))) { const k = b.dataset.sw; S.set[k] = !S.set[k]; save(); b.setAttribute('aria-checked', String(!!S.set[k])); applyTheme(); sound('tap'); }
  });

  // ---------- Tanpa zoom ----------
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((t) => document.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
  document.addEventListener('touchstart', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });

  // ---------- PWA & update ----------
  let pendingReload = false;
  function maybeReload() { if (pendingReload && screen === 'home' && $('dialog').hidden) location.reload(); }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    let had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      reg.update().catch(() => {}); setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had) { had = true; return; } pendingReload = true; maybeReload(); });
  }
  addEventListener('pagehide', () => { if (G && !G.done) persist(); save(true); });
  let rsT; addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { if (screen === 'game') { sizeBoard(); draw(); } else if (screen === 'home') renderHome(); }, 120); });


  // ---------- Mulai ----------
  applyTheme();
  show('home', { noanim: true });
  window.__rh = { get G() { return G; }, get S() { return S; }, startLevel, startDaily, startTT, startReplay, moveTo, show, onBack, E, get screen() { return screen; } };
})();
