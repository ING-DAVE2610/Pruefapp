/* Zeichenfelder. Striche werden als Punkte gespeichert (x, y in 1/1000 der Feldbreite, Druck 0-100). */
const Ink = {
  werkzeug: 'stift', finger: false, hist: {}, daten: null, geaendert: () => {},
  holen(k) { return this.daten()[k]; },
  leer(k) { const d = this.holen(k); return !d || !d.s.length; },
  html(k, h = 84, name = 'Notiz') {
    return `<div class="ink" data-ink="${k}" data-h="${h}"><canvas aria-label="${name}, Zeichenfeld"></canvas><div class="w"><button type="button" data-inkundo title="Letzten Schritt zurücknehmen" aria-label="Letzten Schritt zurücknehmen"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button><button type="button" data-inkgross title="Feld vergrößern" aria-label="Feld vergrößern"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div></div>`;
  },
  mal(g, s, f, farbe) {
    g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = farbe;
    if (s.length < 6) { g.beginPath(); g.arc(s[0] * f, s[1] * f, 1.4, 0, 7); g.fill(); return; }
    for (let i = 3; i < s.length; i += 3) this.stueck(g, s, i, f);
  },
  stueck(g, s, i, f) {
    const mx = j => (s[j] + s[j - 3]) / 2 * f, my = j => (s[j + 1] + s[j - 2]) / 2 * f;
    g.lineWidth = 1.2 + s[i + 2] / 100 * 2;
    g.beginPath();
    if (i === 3) g.moveTo(s[0] * f, s[1] * f); else g.moveTo(mx(i - 3), my(i - 3));
    g.quadraticCurveTo(s[i - 3] * f, s[i - 2] * f, i + 3 >= s.length ? s[i] * f : mx(i), i + 3 >= s.length ? s[i + 1] * f : my(i));
    g.stroke();
  },
  /* Vorzeichnen: eine gemeinsame Ebene zeigt die vom Browser geschätzten nächsten Punkte. Gespeichert werden nur echte Punkte. */
  vor: null,
  vorAn(el, cv) { const v = this.vor ||= Object.assign(document.createElement('canvas'), { className: 'vor' }); if (v.parentNode !== el) el.insertBefore(v, cv.nextSibling); if (v.width !== cv.width || v.height !== cv.height) { v.width = cv.width; v.height = cv.height; } v.style.height = cv.style.height; v._r = null; },
  vorWeg() { const v = this.vor; if (v?._r) { const g = v.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(...v._r); v._r = null; } },
  vorMal(s, P, f, r) {
    this.vorWeg(); const l = s.length, x0 = s[l - 3] * f, y0 = s[l - 2] * f, Q = [];
    for (const p of P.slice(0, 3)) { const x = p[0] * f, y = p[1] * f; if (Math.hypot(x - x0, y - y0) > 20) break; Q.push([x, y]); }
    if (!Q.length) return; const g = this.vor.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.strokeStyle = '#12294d'; g.lineCap = g.lineJoin = 'round'; g.lineWidth = 1.2 + s[l - 1] / 100 * 2;
    g.beginPath(); g.moveTo(x0, y0); for (const q of Q) g.lineTo(...q); g.stroke();
    const X = [x0, ...Q.map(q => q[0])], Y = [y0, ...Q.map(q => q[1])], a = Math.min(...X) - 4, b = Math.min(...Y) - 4; this.vor._r = [Math.floor(a * r), Math.floor(b * r), Math.ceil((Math.max(...X) + 4 - a) * r) + 2, Math.ceil((Math.max(...Y) + 4 - b) * r) + 2];
  },
  einbauen(wurzel) { wurzel.querySelectorAll('.ink').forEach(el => this.feld(el)); },
  feld(el) {
    const k = el.dataset.ink, cv = el.querySelector('canvas'), g = cv.getContext('2d'), ich = this;
    let W = 0, akt = null, raus = false;
    const hoehe = () => { const d = ich.holen(k), min = +el.dataset.h; if (!d) return min; let m = 0; for (const s of d.s) for (let i = 1; i < s.length; i += 3) if (s[i] > m) m = s[i]; return Math.max(min, d.h || 0, Math.ceil(m * W / 1000) + (d.s.length ? 26 : 0)); };
    const zeichne = () => {
      W = el.clientWidth; if (!W) return;
      const H = hoehe(), r = Math.min(2, devicePixelRatio || 1);
      if (cv.width !== Math.round(W * r) || cv.height !== Math.round(H * r)) { cv.width = Math.round(W * r); cv.height = Math.round(H * r); cv.style.height = H + 'px'; }
      g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
      g.strokeStyle = '#d9e3ee'; g.lineWidth = 1; for (let y = 34.5; y < H; y += 32) { g.beginPath(); g.moveTo(10, y); g.lineTo(W - 10, y); g.stroke(); }
      for (const s of ich.holen(k)?.s || []) ich.mal(g, s, W / 1000, '#12294d');
    };
    el._zeichne = zeichne; zeichne();
    let R = null; const pos = e => { const b = R || cv.getBoundingClientRect(); return [Math.round((e.clientX - b.left) / W * 1000), Math.round((e.clientY - b.top) / W * 1000), Math.round((e.pressure || .5) * 100)]; };
    const darf = e => e.pointerType !== 'touch' || ich.finger;
    const merke = () => { (ich.hist[k] ||= []).push((ich.holen(k)?.s || []).slice()); if (ich.hist[k].length > 40) ich.hist[k].shift(); };
    const radiere = e => { const d = ich.holen(k); if (!d) return; const [x, y] = pos(e), t = 16 / W * 1000, n = d.s.filter(s => { for (let i = 0; i < s.length; i += 3) if (Math.abs(s[i] - x) < t && Math.abs(s[i + 1] - y) < t) return false; return true; }); if (n.length !== d.s.length) { if (!raus) { merke(); raus = true; } d.s = n; zeichne(); } };
    /* Safari: Stift soll schreiben, Finger soll scrollen */
    const halt = e => { const t = e.changedTouches[0]; if (ich.finger || t?.touchType === 'stylus') e.preventDefault(); };
    cv.addEventListener('touchstart', halt, { passive: false }); cv.addEventListener('touchmove', halt, { passive: false });
    cv.addEventListener('pointerdown', e => {
      if (!darf(e) || akt || e.button > 0) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch { }
      akt = { id: e.pointerId, weg: ich.werkzeug === 'radierer' || e.buttons === 32, s: null }; raus = false; R = cv.getBoundingClientRect();
      if (akt.weg) radiere(e); else { akt.s = pos(e); ich.vorAn(el, cv); }
    });
    cv.addEventListener('pointermove', e => {
      if (!akt || e.pointerId !== akt.id) return; if (akt.weg) return radiere(e);
      const ev = e.getCoalescedEvents?.() || []; for (const c of ev.length ? ev : [e]) { const q = pos(c), s = akt.s, l = s.length; if (Math.abs(q[0] - s[l - 3]) + Math.abs(q[1] - s[l - 2]) < 3) continue; s.push(...q); g.strokeStyle = '#12294d'; g.lineCap = 'round'; ich.stueck(g, s, s.length - 3, W / 1000); }
      ich.vorMal(akt.s, (e.getPredictedEvents?.() || []).map(pos), W / 1000, cv.width / W);
    });
    const ende = e => {
      if (!akt || e.pointerId !== akt.id) return; const a = akt; akt = null; R = null; ich.vorWeg();
      if (!a.weg) { merke(); const all = ich.daten(), d = all[k] ||= { s: [], w: Math.round(W) }; d.s.push(a.s); d.w ||= Math.round(W); let m = 0; for (let i = 1; i < a.s.length; i += 3) m = Math.max(m, a.s[i]); const H = parseFloat(cv.style.height); if (m * W / 1000 > H - 30) { d.h = H + 64; zeichne(); } else if (a.s.length < 6) ich.mal(g, a.s, W / 1000, '#12294d'); }
      if (!a.weg || raus) ich.geaendert(k);
    };
    cv.addEventListener('pointerup', ende); cv.addEventListener('pointercancel', ende);
    el.querySelector('[data-inkundo]').onclick = () => { const h = ich.hist[k]; const d = ich.holen(k); if (h?.length) (ich.daten()[k] ||= { s: [], w: W }).s = h.pop(); else if (d?.s.length) d.s.pop(); zeichne(); ich.geaendert(k); };
    el.querySelector('[data-inkgross]').onclick = () => { const d = ich.daten()[k] ||= { s: [], w: Math.round(W) }; d.h = parseFloat(cv.style.height) + 100; zeichne(); ich.geaendert(k); };
  },
  neu() { document.querySelectorAll('.ink').forEach(e => e._zeichne?.()); },
  bild(k) {
    const d = this.holen(k); if (!d || !d.s.length) return null;
    let a = 1e9, b = 1e9, c = 0, e = 0; for (const s of d.s) for (let i = 0; i < s.length; i += 3) { a = Math.min(a, s[i]); b = Math.min(b, s[i + 1]); c = Math.max(c, s[i]); e = Math.max(e, s[i + 1]); }
    const f = (d.w || 450) / 1000, w = Math.ceil((c - a) * f) + 12, h = Math.ceil((e - b) * f) + 12, cv = document.createElement('canvas'), r = Math.min(2.5, 4000 / Math.max(w, h)); cv.width = w * r; cv.height = h * r;
    const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.setTransform(r, 0, 0, r, (6 - a * f) * r, (6 - b * f) * r);
    for (const s of d.s) this.mal(g, s, f, '#12294d');
    const z = Math.min(1, 590 / w, 820 / h); return { url: cv.toDataURL('image/png'), w: Math.round(w * z), h: Math.round(h * z) };
  },
};
addEventListener('resize', () => { clearTimeout(Ink._t); Ink._t = setTimeout(() => Ink.neu(), 120); });
