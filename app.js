/* Bei jeder Änderung hier und in sw.js erhöhen */
const VERSION = '1.4';
/* Ablauf der App: Speicherung, Navigation, Bogen, Übersicht, Kompendium */
const $ = (s, w = document) => w.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const heute = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
const dat = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') ? s.split('-').reverse().join('.') : (s || '');
const zahl = x => x === '' || x == null || isNaN(+x) ? null : +x;

/* ---------- Speicher (IndexedDB auf dem Gerät) ---------- */
const DB = {
  db: null, mem: {},
  auf() { return new Promise(r => { try { const q = indexedDB.open('systempruefung', 1); q.onupgradeneeded = () => q.result.createObjectStore('d'); q.onsuccess = () => { this.db = q.result; r(true); }; q.onerror = q.onblocked = () => r(false); } catch { r(false); } }); },
  tx(m, f) { return new Promise((r, x) => { const t = this.db.transaction('d', m), q = f(t.objectStore('d')); t.oncomplete = () => r(q.result); t.onerror = t.onabort = () => x(t.error); }); },
  async get(k) { return this.db ? this.tx('readonly', s => s.get(k)) : this.mem[k]; },
  async set(k, v) { if (!this.db) { this.mem[k] = v; throw Error('kein Speicher'); } return this.tx('readwrite', s => s.put(v, k)); },
  async del(k) { if (!this.db) { delete this.mem[k]; return; } return this.tx('readwrite', s => s.delete(k)); },
};

const S = { liste: [], p: null, kb: { e: {}, l: {} }, sicht: 'start', sec: 'allg', offen: new Set(), such: '' };
const c = { get f() { return S.p.f; }, get an() { return zahl(S.p.f.an); }, get u18() { return zahl(S.p.f.u18); }, v: id => wert(id) };
const IDX = {}, WO = {};
for (const s of ABSCHNITTE) for (const g of s.gruppen) for (const it of g.punkte || []) { IDX[it.id] = it; WO[it.id] = s; }
/* Alles, was sich mit Rechtstexten verknüpfen lässt: Prüfpunkte, Listen, Arbeitsmittel (mi_) und Merkliste der Begehung (be_) */
const LP = {}, LG = [];
for (const s of ABSCHNITTE) { const P = []; const dazu = (id, t, r) => { LP[id] = { t, recht: r || [] }; P.push(id); };
  for (const g of s.gruppen) { for (const it of g.punkte || []) { if (it.recht?.length || it.typ) dazu(it.id, it.t, it.recht); else LP[it.id] = { t: it.t, recht: [] }; } if (g.liste?.bad) dazu('li_' + g.liste.id, g.liste.titel + ' fehlt', g.liste.recht); if (g.mittel) for (const m of MITTEL) dazu('mi_' + m[0], 'Arbeitsmittel: ' + m[1], m[4]); }
  LG.push([s.titel, P]); }
LG.push(['Betriebsbegehung', MERKLISTE.map(m => { LP['be_' + m[3]] = { t: m[0], recht: m[2] }; return 'be_' + m[3]; })]);
const linksVon = id => S.kb.l[id] || LP[id]?.recht || [];
const kategorien = () => [...new Set(KATEGORIEN.map(k => k[1]))].sort((a, b) => a.localeCompare(b, 'de'));

/* ---------- Kompendium ---------- */
const kat = k => (KATEGORIEN.find(([a]) => k.startsWith(a)) || [, 'Eigene Texte'])[1];
const recht = k => { const e = S.kb.e[k]; if (e && !e.x) return e; const r = RECHT[k]; return r ? { n: r[0], t: r[1], k: kat(k) } : null; };
const alleRechte = () => [...new Set([...Object.keys(RECHT), ...Object.keys(S.kb.e)])].map(k => [k, recht(k)]).filter(x => x[1]);
const rechtVon = it => (S.p?.a[it.id]?.r || linksVon(it.id)).filter(recht);

/* ---------- Auswertung ---------- */
function wert(id) { const a = S.p.a[id]; if (a && a.v !== undefined && a.v !== null) return a.v; return IDX[id]?.auto?.(c); }
const sichtbar = (s, g, it) => (!s.wenn || s.wenn(c)) && (!g.wenn || g.wenn(c)) && (!it?.wenn || it.wenn(c));
const schlecht = it => { const v = wert(it.id); return it.typ === 'multi' ? (it.badOpt || []).some(b => (v || []).includes(b)) : (it.bad || []).includes(v); };
const istMangel = it => { const a = S.p.a[it.id]; return a?.m !== undefined && a?.m !== null ? a.m : schlecht(it) && !it.hin; };
const beantwortet = it => { const v = wert(it.id); return Array.isArray(v) ? v.length > 0 : v !== undefined && v !== ''; };
const optionen = it => it.bereiche ? S.p.f.ber.filter(b => b.n).map(b => b.n) : it.opt;
function jeder(f) { for (const s of ABSCHNITTE) for (const g of s.gruppen) for (const it of g.punkte || []) if (sichtbar(s, g, it)) f(it, s, g); }
const zeilen = L => (S.p.l[L.id] ||= Array.from({ length: L.start }, () => ({ id: uid() })));
const berName = id => S.p.f.ber.find(b => b.id === id)?.n || '';
const ueberfaellig = (m, d) => { if (!m[2] || !/^\d{4}-\d{2}/.test(d || '')) return false; const [y, mo] = d.split('-').map(Number), n = new Date(); return (n.getFullYear() - y) * 12 + n.getMonth() + 1 - mo > m[2]; };

const kurzT = it => it.mt || it.t.replace(/\?$/, '').replace(/ (vorhanden|durchgeführt)$/, '');
/* Alle Mängel in Reihenfolge des Bogens */
function maengel() {
  const r = [];
  jeder((it, s, g) => { if (!istMangel(it)) return; const v = wert(it.id); let d = '';
    if (it.typ === 'multi') { const nein = optionen(it).filter(o => !(v || []).includes(o) && !(it.badOpt || []).includes(o)); d = it.badOpt || it.bereiche ? (v || []).join(', ') : nein.length ? 'nicht angekreuzt: ' + nein.join(', ') : ''; } else if (v && v !== 'nein') d = v;
    r.push({ id: it.id, titel: it.mt || (g.titel && g.punkte.length > 1 ? g.titel + ': ' : '') + kurzT(it), detail: d && 'Angabe: ' + d, ink: ['n_' + it.id], recht: rechtVon(it), sec: s.id, ziel: S.p.a[it.id] ||= {} }); });
  for (const s of ABSCHNITTE) for (const g of s.gruppen) { if (!sichtbar(s, g)) continue;
    if (g.liste?.bad) for (const z of zeilen(g.liste)) if (z.wahl === g.liste.bad) r.push({ id: z.id, titel: `${g.liste.titel} fehlt: ${z.name || 'ohne Bezeichnung'}`, detail: berName(z.ber) && 'Arbeitsbereich: ' + berName(z.ber), ink: ['z_' + z.id], recht: (z.r || linksVon('li_' + g.liste.id)).filter(recht), sec: s.id, ziel: z });
    if (g.mittel) for (const m of MITTEL) { const x = S.p.m[m[0]]; if (x?.da && x.m) r.push({ id: m[0], titel: 'Prüfung: ' + m[1], detail: [x.d ? 'Letzte Prüfung ' + x.d.split('-').reverse().join('/') : '', x.nw === 'nein' ? 'kein Nachweis gesehen' : '', x.fr === 'länger, nicht begründet' ? 'längere Prüffrist nicht begründet' : x.fr === 'nicht festgelegt' ? 'Prüffrist nicht festgelegt' : ''].filter(Boolean).join(', '), ink: ['m_' + m[0]], recht: (x.r || linksVon('mi_' + m[0])).filter(recht), sec: s.id, ziel: x }); } }
  for (const b of S.p.f.ber.filter(b => b.beg)) { const g = S.p.beg[b.id] || {};
    MERKLISTE.forEach((m, i) => { const x = g[i]; if (x?.v === 'Mangel') r.push({ id: b.id + i, titel: `${b.n || 'Bereich'}: ${m[0]}`, detail: '', ink: [`b_${b.id}_${i}`], recht: (x.r || linksVon('be_' + m[3])).filter(recht), sec: 'beg', ziel: x }); });
    for (const x of g.x || []) r.push({ id: x.id, titel: `${b.n || 'Bereich'}: weiterer Mangel`, detail: x.t || '', ink: ['x_' + x.id], recht: (x.r || []).filter(recht), sec: 'beg', ziel: x }); }
  return r;
}
const nachreichen = () => { const r = []; jeder(it => { if (S.p.a[it.id]?.n) r.push(kurzT(it)); }); for (const s of ABSCHNITTE) for (const g of s.gruppen) if (g.liste && sichtbar(s, g)) for (const z of zeilen(g.liste)) if (z.n) r.push(`${g.liste.titel || 'Gefährdungsbeurteilung'}: ${z.name || ''}`); return r; };

/* ---------- Hinweise mit Berechnung ---------- */
const INFO = {
  betreuung() { const bg = BGEN[c.f.bg], n = c.an; if (n == null) return '<p>Mit Beschäftigtenzahl und Berufsgenossenschaft zeigt die App hier die zulässigen Modelle.</p>';
    const alt = bg?.ab && (c.f.datum || heute()) < bg.ab, g = alt ? 10 : 20, z = [n <= g ? `Regelbetreuung nach Anlage 1 (bis ${g})` : `Regelbetreuung nach Anlage 2 (über ${g})`];
    if (n <= (bg?.alt || 50)) z.push('Unternehmermodell (Anlage 3)'); if (n <= g && (alt || bg?.kpz !== false)) z.push('Kompetenzzentrum (Anlage 4)' + (bg?.kpz ? '' : ', nur wenn die BG es anbietet'));
    let w = ''; for (const p of ['si', 'ba']) { const v = wert(p + '_mod') || ''; if ((/Anlage 1/.test(v) && n > g) || (/Anlage 2/.test(v) && n <= g) || (/Anlage 3/.test(v) && n > (bg?.alt || 50)) || (/Anlage 4/.test(v) && (n > g || (bg?.kpz === false && !alt)))) w = `<p><b>Das gewählte Modell passt nicht zu ${n} Beschäftigten${bg ? ' bei der ' + c.f.bg : ''}.</b> Bitte prüfen.</p>`; }
    return `<p>Bei ${n} Beschäftigten möglich: ${z.join(', ')}.</p>${alt ? '<p>Bei der BG BAU gilt bis 31.12.2026 noch die alte Fassung mit der Grenze von 10 Beschäftigten.</p>' : ''}${bg?.note ? `<p>${bg.note}</p>` : ''}${w}`; },
  asa() { const n = c.an; return n == null ? '' : n <= 20 ? '<p>Bis 20 Beschäftigte ist kein ASA erforderlich.</p>' : `<p>Bei ${n} Beschäftigten ist ein ASA Pflicht, mindestens vier Sitzungen im Jahr.</p>${n <= 40 ? '<p>Bei vielen Teilzeitkräften kann der Schwellenwert von 20 unterschritten sein.</p>' : ''}`; },
  sibe() { const n = c.an; return n == null ? '' : `<p>${n <= 20 ? 'Bis 20 Beschäftigte besteht keine allgemeine Pflicht.' : n < 50 ? 'Bei 21 bis 49 Beschäftigten ist ein Sicherheitsbeauftragter nur bei besonderer Gefährdung Pflicht.' : n < 250 ? 'Ab 50 Beschäftigten Pflicht. Ohne besondere Gefährdung genügt einer.' : 'Ab 250 Beschäftigten Pflicht, Anzahl nach Gefahren und Beschäftigtenzahl.'}</p>`; },
  ersthelfer() { const n = c.an; if (n == null) return ''; const q = wert('e_art') === 'Verwaltung/Handel' ? .05 : .1, r = n < 2 ? 0 : n <= 20 ? 1 : Math.ceil(n * q - 1e-9), h = zahl(wert('e_anz')); return `<p>Richtwert: ${r} Ersthelfer bei ${n} Beschäftigten${n > 20 ? ` (${q * 100} %)` : ''}.${h != null ? h < r ? ` <b>Vorhanden: ${h}, also weniger.</b>` : ` Vorhanden: ${h}.` : ''} Rechtlich zählen die Anwesenden.</p>`; },
  brand() { const n = c.an; if (!n) return ''; const r = Math.max(1, Math.ceil(n * .05 - 1e-9)), h = zahl(S.p.a.b_help?.z); return `<p>Richtwert: ${r} Brandschutzhelfer (5 %).${h != null ? h < r ? ` <b>Vorhanden: ${h}, also weniger.</b>` : ` Vorhanden: ${h}.` : ''} Bei erhöhter Brandgefährdung können mehr nötig sein.</p>`; },
  vorsorge() { const T = { 'Lärm': 'Pflicht ab 85 dB(A), Angebot ab 80 dB(A)', 'Bildschirmarbeit': 'Angebot', 'Atemschutz': 'Pflicht bei Gruppe 2 und 3, Angebot bei Gruppe 1', 'Feuchtarbeit': 'Pflicht ab 4 Stunden täglich, Angebot bei mehr als 2 Stunden', 'Gefahrstoffe': 'je nach Stoff und Belastung', 'Schweißrauch': 'Pflicht bei mehr als 3 mg/m³, darunter Angebot' }; return (wert('m_anl') || []).filter(x => T[x]).map(x => `<p><b>${x}:</b> ${T[x]}</p>`).join('') || '<p>Bildschirmarbeit gibt es fast überall. Tippe die Anlässe an, dann erscheint die Vorsorgeart.</p>'; },
  gbu() { return `<p>Vorschlag: <b>${gbuStufe()}</b>. Schon ein nicht erfülltes Kriterium führt nach LV 59 zu „nicht angemessen“. Die Bewertung triffst du.</p>`; },
};
function gbuStufe() { if (wert('gb_da') === 'nein') return 'nicht durchgeführt'; let off = 0, bad = 0; const s = ABSCHNITTE.find(s => s.id === 'gbu'); for (const g of s.gruppen) for (const it of g.punkte || []) if (it.id !== 'gb_erg' && sichtbar(s, g, it)) { if (istMangel(it)) bad++; else if (!beantwortet(it)) off++; } return bad ? 'nicht angemessen' : off ? 'noch offen' : 'angemessen'; }

/* ---------- Darstellung ---------- */
const symbol = p => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const SYM = { stift: symbol('<path d="M4 20l1.2-4.6L16.4 4.2a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M14 6.6l3.4 3.4"/>'), radierer: symbol('<path d="M8.6 19.5L3.9 14.8a1.8 1.8 0 0 1 0-2.6l7.9-7.9a1.8 1.8 0 0 1 2.6 0l5.3 5.3a1.8 1.8 0 0 1 0 2.6l-7.3 7.3z"/><path d="M8 8.1l7.9 7.9"/><path d="M8.6 19.5H20.5"/>') };
const bt = (akt, txt, o = {}) => `<button type="button" data-t="${akt}" ${o.d || ''} class="${o.c || ''}" ${o.an !== undefined ? `aria-pressed="${!!o.an}"` : ''} ${o.x || ''}>${txt}</button>`;
const berWahl = (v, attr) => `<select ${attr} aria-label="Arbeitsbereich"><option value="">Bereich</option>${S.p.f.ber.filter(b => b.n).map(b => `<option value="${b.id}" ${v === b.id ? 'selected' : ''}>${esc(b.n)}</option>`).join('')}</select>`;

function punkt(it) {
  const a = S.p.a[it.id] || {}, v = wert(it.id), auto = a.v == null && v !== undefined, m = istMangel(it), d = `data-id="${it.id}"`, offen = !beantwortet(it), zeig = S.offen.has(it.id), R = rechtVon(it);
  let e;
  if (it.typ === 'text') e = `<input data-id="${it.id}" data-feld="v" ${it.num ? 'inputmode="numeric" type="number" min="0"' : ''} placeholder="${esc(it.ph || '')}" value="${esc(v)}" aria-label="${esc(it.t)}">`;
  else { const O = optionen(it); e = O.length ? `<div class="opt" role="group" aria-label="${esc(it.t)}">${O.map(o => bt(it.typ === 'multi' ? 'multi' : 'wahl', esc(o), { d: `${d} data-o="${esc(o)}"`, an: it.typ === 'multi' ? (v || []).includes(o) : v === o, c: (it.bad || it.badOpt || []).includes(o) ? 'b' : '' })).join('')}</div>` : '<p class="leise">Lege zuerst Arbeitsbereiche in den allgemeinen Angaben an.</p>'; }
  const mehr = [it.leit && `<p><b>Leitfrage:</b> „${esc(it.leit)}“</p>`, it.tipp && [].concat(it.tipp).map(x => `<p>${esc(x)}</p>`).join(''), it.nach && `<p><b>Nachweise:</b> ${esc(it.nach)}</p>`, it.hin && '<p>Empfehlung ohne ausdrückliche gesetzliche Pflicht. Wird deshalb nicht automatisch als Mangel geführt.</p>', ...R.map(k => `<p><b>${esc(recht(k).n)}:</b> ${esc(recht(k).t)}</p>`)].filter(Boolean).join('');
  return `<section class="punkt ${offen ? 'offen' : ''} ${m ? 'mangel' : ''}"><div><div class="frage">${esc(it.t)}</div>${e}${auto ? '<div class="auto">automatisch gesetzt, änderbar</div>' : ''}
  ${it.feld ? `<input class="zus" data-id="${it.id}" data-feld="z" placeholder="${it.feld}" aria-label="${it.feld}" ${it.feldNum ? 'inputmode="numeric" type="number" min="0"' : ''} value="${esc(a.z)}">` : ''}
  <div class="neben">${bt('mangel', m ? 'Mangel' : schlecht(it) ? 'nur Notiz' : 'Mangel?', { d, an: m, c: 'klein mk' })}${bt('nach', 'nachreichen', { d, an: a.n, c: 'klein' })}${mehr ? bt('mehr', zeig ? 'Hilfe schließen' : 'Hilfe', { d, an: zeig, c: 'klein' }) : ''}</div>
  ${zeig && mehr ? `<div class="mehr">${mehr}</div>` : ''}</div>${Ink.html('n_' + it.id, m ? 116 : 84, 'Notiz zu ' + it.t.replace(/"/g, ''))}</section>`;
}
function liste(L) {
  return zeilen(L).map((z, i) => { const d = `data-l="${L.id}" data-i="${i}"`; return `<div class="zeile ${L.bad && z.wahl === L.bad ? 'mangel' : ''}"><div><div class="f">${L.felder.map(([f, n]) => f === 'bereich' ? berWahl(z.ber, `${d} data-lf="ber"`) : f === 'wahl' ? '' : `<input ${d} data-lf="${f}" ${f === 'datum' ? 'type="date"' : ''} placeholder="${n}" aria-label="${n}" value="${esc(z[f])}">`).join('')}</div>${L.felder.filter(f => f[0] === 'wahl').map(f => `<div class="opt">${f[1].map(o => bt('lwahl', o, { d: `${d} data-o="${o}"`, an: z.wahl === o, c: o === L.bad ? 'b' : '' })).join('')}</div>`).join('')}<div class="neben">${bt('lnach', 'nachreichen', { d, an: z.n, c: 'klein' })}${bt('lweg', 'Zeile entfernen', { d, c: 'klein' })}</div></div>${Ink.html('z_' + z.id, 84, 'Notiz')}</div>`; }).join('') + `<p>${bt('lneu', '＋ weitere Zeile', { d: `data-l="${L.id}"` })}</p>`;
}
function mittel() {
  return `<p class="leise">Tippe an, was der Betrieb hat.</p><div class="opt">${MITTEL.map(m => bt('mda', m[1], { d: `data-k="${m[0]}"`, an: S.p.m[m[0]]?.da })).join('')}</div><div style="margin-top:16px">${MITTEL.filter(m => S.p.m[m[0]]?.da).map(m => { const x = S.p.m[m[0]], u = ueberfaellig(m, x.d), d = `data-k="${m[0]}"`; return `<section class="punkt ${x.m ? 'mangel' : ''}"><div><div class="frage">${m[1]}</div><p><b>Frist:</b> ${m[3]}</p><p class="leise"><b>${STUFEN[m[5]][0]}:</b> ${m[6]}. ${STUFEN[m[5]][1]}</p><div class="reihe"><label>Letzte Prüfung<input type="month" ${d} data-mf="d" value="${esc(x.d)}" placeholder="JJJJ-MM"></label></div>${m[5] === 'h' ? '' : `<div class="leise" style="margin-top:9px">Frist des Betriebs</div><div class="opt">${(m[2] ? FRISTWAHL : ['festgelegt und begründet', 'nicht festgelegt']).map(o => bt('mfr', o, { d: `${d} data-o="${o}"`, an: x.fr === o })).join('')}</div>`}${u && x.fr !== 'länger, begründet' ? `<div class="info warn" style="margin-top:9px"><p>${m[5] === 'h' ? '<b>Höchstfrist überschritten.</b>' : '<b>Übliche Frist überschritten.</b> Zulässig nur, wenn der Betrieb eine längere Frist begründet hat.' + (m[5] === 'd' ? ' Gegenüber der BG gilt die DGUV Vorschrift trotzdem.' : '')} Ob ein Mangel vorliegt, entscheidest du.</p></div>` : ''}<div class="neben"><span>Nachweis gesehen</span>${JN.map(o => bt('mnw', o, { d: `${d} data-o="${o}"`, an: x.nw === o })).join('')}${bt('mm', x.m ? 'Mangel' : 'Mangel?', { d, an: x.m, c: 'klein mk' })}</div></div>${Ink.html('m_' + m[0], 100, 'Notiz')}</section>`; }).join('')}</div>`;
}
const feld = (k, n, o = '') => `<label>${n}<input data-f="${k}" value="${esc(S.p.f[k])}" ${o}></label>`;
const fwahl = (k, n, O) => `<div><label>${n}</label><div class="opt" style="margin-top:4px">${O.map(o => bt('fwahl', o, { d: `data-f2="${k}" data-o="${o}"`, an: S.p.f[k] === o })).join('')}</div></div>`;
function geschlecht() { const f = S.p.f, n = c.an, p = zahl(f.mp); if (n == null || (p == null && !f.mz && !f.wz)) return ''; if (f.mz || f.wz) { const s = (zahl(f.mz) || 0) + (zahl(f.wz) || 0); return `${f.mz || 0} Männer, ${f.wz || 0} Frauen${s !== n ? ` (Summe ${s}, Beschäftigte gesamt ${n})` : ''}`; } const m = Math.round(n * Math.min(100, p) / 100); return `ca. ${m} Männer, ca. ${n - m} Frauen`; }
function allg() {
  const f = S.p.f;
  return `<h1>Allgemeine Angaben</h1><h2>Betrieb</h2><div class="form">${feld('firma', 'Firma')}${feld('adresse', 'Adresse')}${feld('datum', 'Datum', 'type="date"')}${feld('zeit', 'Beginn', 'type="time"')}${feld('ende', 'Ende', 'type="time"')}</div>
  <h2>Gesprächspartner</h2>${f.gp.map((g, i) => `<div class="ber"><div class="reihe" style="flex-wrap:nowrap"><input data-gp="${i}" data-g="n" placeholder="Name" aria-label="Name" value="${esc(g.n)}"><input data-gp="${i}" data-g="r" placeholder="Funktion" aria-label="Funktion" value="${esc(g.r)}"></div>${bt('gpweg', '✕', { d: `data-i="${i}"`, x: 'aria-label="Entfernen"' })}</div>`).join('')}${bt('gpneu', '＋ Person')}
  <h2>Tätigkeit am Standort</h2>${Ink.html('taetig', 130, 'Tätigkeit am Standort')}
  <h2>Arbeitsbereiche und Abteilungen</h2><p class="leise">„Begehung“ antippen, wenn du dir den Bereich ansehen willst.</p>${f.ber.map((b, i) => `<div class="ber"><input data-ber="${i}" placeholder="z. B. Werkstatt" aria-label="Arbeitsbereich" value="${esc(b.n)}">${bt('beg', 'Begehung', { d: `data-i="${i}"`, an: b.beg })}${bt('berweg', '✕', { d: `data-i="${i}"`, x: 'aria-label="Bereich entfernen"' })}</div>`).join('')}${bt('berneu', '＋ Bereich')}
  <h2>Beschäftigte</h2><div class="form">${feld('an', 'Beschäftigte gesamt', 'type="number" min="0" inputmode="numeric"')}${feld('u18', 'Davon unter 18 Jahre', 'type="number" min="0" inputmode="numeric"')}${feld('mp', 'Männer in Prozent', 'type="number" min="0" max="100" inputmode="numeric"')}${feld('wp', 'Frauen in Prozent', 'type="number" min="0" max="100" inputmode="numeric"')}</div><p style="margin-top:10px"><b id="ges">${esc(geschlecht())}</b></p>
  <details ${f.mz || f.wz ? 'open' : ''}><summary>Genaue Zahlen bekannt?</summary><div class="form">${feld('mz', 'Männer genau', 'type="number" min="0" inputmode="numeric"')}${feld('wz', 'Frauen genau', 'type="number" min="0" inputmode="numeric"')}</div></details>
  <h2>Organisation</h2><div class="form">${fwahl('br', 'BR/PR vorhanden?', JN)}${fwahl('bri', 'BR/PR informiert?', JNE)}${fwahl('anlass', 'Anlass', ['statistisch (20-99 AN)', 'risikoorientiert'])}
  <label>Berufsgenossenschaft<select data-f="bg"><option value="">auswählen</option>${[...Object.keys(BGEN), 'andere'].map(b => `<option ${f.bg === b ? 'selected' : ''}>${b}</option>`).join('')}</select></label>${f.bg === 'andere' ? feld('bgx', 'Name der BG oder Unfallkasse') : ''}${feld('bgbesuch', 'Letzter Besuch der BG', 'placeholder="z. B. ca. 2023 oder unbekannt"')}</div>
  ${/^stat/.test(f.anlass || '') && c.an != null && (c.an < 20 || c.an > 99) ? `<div class="info warn" style="margin-top:12px"><p>„Statistisch“ gilt für 20 bis 99 Beschäftigte, angegeben sind ${c.an}.</p></div>` : ''}`;
}
function begehung() {
  const B = S.p.f.ber.filter(b => b.beg);
  if (!B.length) return `<h1>Betriebsbegehung</h1><p style="margin-top:14px">Noch kein Bereich ausgewählt. Tippe in den allgemeinen Angaben bei den Arbeitsbereichen auf „Begehung“.</p>${bt('gehe', 'Zu den Arbeitsbereichen', { d: 'data-s="allg"', c: 'haupt' })}`;
  const b = B.find(b => b.id === S.bb) || B[0]; S.bb = b.id; const g = S.p.beg[b.id] ||= {};
  const st = ['l_ba', 'l_gs', 'l_gb'].flatMap(l => (S.p.l[l] || []).filter(z => z.ber === b.id && z.name).map(z => [z, { l_ba: 'Betriebsanweisung', l_gs: 'Gefahrstoff', l_gb: 'Gefährdungsbeurteilung' }[l]]));
  return `<h1>Betriebsbegehung</h1><div class="opt" style="margin:14px 0">${B.map(x => bt('bb', esc(x.n || 'ohne Namen'), { d: `data-i="${x.id}"`, an: x.id === b.id })).join('')}</div>
  <h2>Notizen zu ${esc(b.n || 'diesem Bereich')}</h2><p class="leise">Nur für den Aktenvermerk. Mängel bitte unten erfassen, damit sie ins Revisionsschreiben kommen.</p>${Ink.html('bg_' + b.id, 300, 'Notizen zum Bereich')}
  ${st.length ? `<h2>Stichproben aus dem Gespräch</h2>${st.map(([z, n]) => `<div class="eintrag"><div><b>${esc(z.name)}</b><div class="leise">${n}${z.wahl ? ', ' + esc(z.wahl) : ''}</div></div><div class="opt">${bt('zz', 'vor Ort zugänglich', { d: `data-z="${z.id}" data-o="zug"`, an: z.zug })}${bt('zz', 'passt zur Praxis', { d: `data-z="${z.id}" data-o="prax"`, an: z.prax })}</div></div>`).join('')}` : ''}
  <h2>Weitere Mängel</h2>${(g.x || []).map((x, i) => `<div class="zeile mangel"><div><input data-xt="${i}" placeholder="Stichwort (optional)" aria-label="Stichwort" value="${esc(x.t)}"><div class="neben">${bt('rechtx', 'Rechtsgrundlage wählen' + (x.r?.length ? ` (${x.r.length})` : ''), { d: `data-i="${i}"`, c: 'klein' })}${bt('xweg', 'Entfernen', { d: `data-i="${i}"`, c: 'klein' })}</div></div>${Ink.html('x_' + x.id, 116, 'Mangel')}</div>`).join('')}${bt('xneu', '＋ Mangel')}
  <h2>Merkliste</h2><p class="leise">Nur eine Gedächtnisstütze. Punkte ohne Eingabe gelten nicht als Mangel.</p>${MERKLISTE.map((m, i) => { const v = g[i]?.v; return `<section class="punkt ${v === 'Mangel' ? 'mangel' : ''}" ${v === 'Mangel' ? '' : 'style="grid-template-columns:minmax(0,1fr)"'}><div><div class="frage" style="margin-bottom:2px">${m[0]}</div><p class="leise">${m[1]}</p><div class="opt">${['in Ordnung', 'Mangel', 'nicht relevant'].map(o => bt('merk', o, { d: `data-i="${i}" data-o="${o}"`, an: v === o, c: o === 'Mangel' ? 'b' : '' })).join('')}</div></div>${v === 'Mangel' ? Ink.html(`b_${b.id}_${i}`, 116, 'Mangel ' + m[0]) : ''}</section>`; }).join('')}`;
}
function uebersicht() {
  const M = maengel(), N = nachreichen(), O = ABSCHNITTE.filter(s => !s.wenn || s.wenn(c)).map(s => [s, zaehle(s)]).filter(x => x[1].off);
  return `<h1>Übersicht und Export</h1><p class="leise" style="margin-top:8px">${M.length} ${M.length === 1 ? 'Mangel' : 'Mängel'}, ${N.length} nachzureichende Unterlagen</p>
  <div class="reihe" style="margin:14px 0">${bt('export', 'Als Word oder PDF exportieren', { c: 'haupt' })}${bt('sichern', 'Datensicherung')}${bt('fertig', S.p.fertig ? 'Prüfung wieder öffnen' : 'Prüfung beenden')}</div>
  <p><b>Vor Ort:</b> ${S.p.f.ende ? esc(vorOrt(S.p.f)) + (S.p.f.zeit > S.p.f.ende ? ' <b>Das Ende liegt vor dem Beginn, bitte prüfen.</b>' : '') : (S.p.f.zeit ? 'seit ' + esc(S.p.f.zeit) + ' Uhr. ' : '') + 'Das Ende wird eingetragen, wenn du die Prüfung beendest.'} ${bt('gehe', 'Zeiten ändern', { d: 'data-s="allg"', c: 'klein' })}</p>
  ${O.length ? `<h2>Noch nicht angesprochen</h2><div class="opt">${O.map(([s, z]) => bt('gehe', `${s.nr}. ${s.kurz || s.titel}: ${z.off}`.replace('J. ', ''), { d: `data-s="${s.id}"` })).join('')}</div>` : ''}
  <h2>Mängel</h2><div class="liste">${M.map((m, i) => { const b = m.ink.map(k => Ink.bild(k)).find(Boolean); return `<div class="m2"><h3>${esc(m.titel)}</h3>${m.detail ? `<p class="leise">${esc(m.detail)}</p>` : ''}${b ? `<img src="${b.url}" width="${b.w}" height="${b.h}" style="height:auto" alt="Handschriftliche Notiz">` : '<p class="leise">Keine Notiz geschrieben.</p>'}<p>${m.recht.map(k => esc(recht(k).n)).join(', ') || 'Keine Rechtsgrundlage zugeordnet'}</p><div class="reihe">${bt('rechtm', 'Rechtsgrundlage ändern', { d: `data-i="${i}"`, c: 'klein' })}${bt('gehe', 'Zum Punkt', { d: `data-s="${m.sec}"`, c: 'klein' })}</div></div>`; }).join('') || '<p style="padding:14px 0">Bisher keine Mängel.</p>'}</div>
  ${N.length ? `<h2>Nachzureichende Unterlagen</h2><ul>${N.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
}
function zaehle(s) { let off = 0, m = 0; for (const g of s.gruppen) { if (!sichtbar(s, g)) continue; for (const it of g.punkte || []) if (sichtbar(s, g, it)) { if (!beantwortet(it)) off++; if (istMangel(it)) m++; } if (g.liste?.bad) m += zeilen(g.liste).filter(z => z.wahl === g.liste.bad).length; if (g.mittel) m += MITTEL.filter(x => S.p.m[x[0]]?.da && S.p.m[x[0]].m).length; } return { off, m }; }
const abschnitt = s => `<h1>${s.titel}</h1>` + s.gruppen.filter(g => sichtbar(s, g)).map(g => `${g.titel ? `<h2>${g.titel}</h2>` : '<div style="height:16px"></div>'}${g.info && INFO[g.info]?.() ? `<div class="info">${INFO[g.info]()}</div>` : ''}${(g.punkte || []).filter(it => sichtbar(s, g, it)).map(it => { const i = it.info && INFO[it.info]?.(); return (i ? `<div class="info">${i}</div>` : '') + punkt(it); }).join('')}${g.liste ? liste(g.liste) : ''}${g.mittel ? mittel() : ''}`).join('') + `<p style="margin-top:26px">${bt('weiter', 'Weiter', { c: 'haupt' })}</p>`;

function start() {
  return `<h1>Systemprüfung Arbeitsschutz</h1><p class="leise" style="margin-top:8px">${window === top ? 'Alle Prüfungen bleiben auf diesem Gerät. Sichere sie regelmäßig unter „Übersicht und Export“.' : 'Testseite: bitte nur mit erfundenen Betrieben testen.'}</p><div class="reihe" style="margin:16px 0 22px">${bt('neu', '＋ Neue Prüfung', { c: 'haupt' })}${bt('kompendium', 'Kompendium')}${bt('einlesen', 'Sicherung laden')}</div>
  <div class="liste">${S.liste.slice().sort((a, b) => (b.g || 0) - (a.g || 0)).map(p => `<div class="eintrag"><div><strong>${esc(p.firma || 'Ohne Namen')}</strong><div class="leise">${dat(p.datum)}, ${p.fertig ? 'abgeschlossen' : 'offen'}</div></div><div class="reihe">${bt('auf', 'Öffnen', { d: `data-p="${p.id}"`, c: 'haupt' })}${bt('weg', 'Löschen', { d: `data-p="${p.id}"` })}</div></div>`).join('') || '<p style="padding:18px 0">Noch keine Prüfung angelegt.</p>'}</div>`;
}
function kompendium() {
  const q = S.such.toLowerCase(), G = {}; for (const [k, r] of alleRechte()) if (!q || (r.n + r.t + r.k).toLowerCase().includes(q)) (G[r.k] ||= []).push([k, r]);
  return `<h1>Kompendium</h1><p class="leise" style="margin-top:8px">Rechtsgrundlagen zum Nachschlagen. Die Texte sind Zusammenfassungen und landen bei Mängeln im Revisionsschreiben.</p><div class="reihe" style="margin:14px 0"><input id="such" type="search" placeholder="Suchen, z. B. Leiter oder § 14" value="${esc(S.such)}" style="flex:1 1 240px" aria-label="Kompendium durchsuchen">${bt('kneu', '＋ Eigener Text', { c: 'haupt' })}${zentralAn ? bt('zentral', 'Für alle Geräte speichern') : ''}</div>${zentralAn ? `<p class="leise" id="zst" role="status">${esc(zText())}</p>` : ''}<div id="kliste">${Object.entries(G).sort((a, b) => a[0].localeCompare(b[0], 'de')).map(([n, L]) => `<h2>${esc(n)}</h2><div class="liste">${L.map(([k, r]) => `<div class="eintrag"><div><b>${esc(r.n)}</b>${S.kb.e[k] && !S.kb.e[k].x ? ' <span class="leise">(eigener Text)</span>' : ''}<p style="margin:3px 0 0">${esc(r.t)}</p></div>${bt('kedit', 'Ändern', { d: `data-k="${k}"`, c: 'klein' })}</div>`).join('')}</div>`).join('') || '<p>Nichts gefunden.</p>'}</div>`;
}

function kopf() {
  const imBogen = S.sicht === 'p';
  $('#kopf').innerHTML = `${bt('navauf', 'Abschnitte', { x: 'id="navauf"' })}${S.sicht !== 'start' ? bt('start', S.sicht === 'kb' && S.p ? 'Zurück' : 'Alle Prüfungen') : ''}<b id="ktitel">${imBogen ? esc(S.p.f.firma || 'Neue Prüfung') : 'Systemprüfung'}</b>${imBogen ? ['stift', 'radierer'].map(w => bt(w, SYM[w], { an: Ink.werkzeug === w, c: 'sym', x: `aria-label="${w === 'stift' ? 'Stift' : 'Radierer'}" title="${w === 'stift' ? 'Stift' : 'Radierer'}"` })).join('') + '<span id="stand" role="status">gespeichert</span>' : ''}<span id="version" ${imBogen ? 'class="imbogen"' : ''} title="Version ${VERSION}">v ${VERSION}</span>`;
}
function nav() {
  if (S.sicht !== 'p') { $('#nav').innerHTML = ''; return; }
  const z = (id, nr, n, r = '') => `<button type="button" data-t="gehe" data-s="${id}" ${S.sec === id ? 'aria-current="true"' : ''}><span class="n">${nr}</span><span>${n}</span><small>${r}</small></button>`;
  $('#nav').innerHTML = z('allg', 'A', 'Allgemeine Angaben') + ABSCHNITTE.filter(s => !s.wenn || s.wenn(c)).map(s => { const x = zaehle(s); return z(s.id, s.nr, s.kurz || s.titel, (x.m ? `<span class="rot" title="Mängel">${x.m} M</span> ` : '') + (x.off ? '' : '<span class="ok" title="alles besprochen">✓</span>')); }).join('') + '<hr>' + z('beg', 'B', 'Betriebsbegehung') + z('frei', 'N', 'Freie Notizen') + z('ueb', 'Ü', 'Übersicht und Export') + '<hr>' + `<button type="button" data-t="kompendium"><span class="n">§</span><span>Kompendium</span><small></small></button>`;
}
function zeig(oben) {
  clearTimeout(zeig.t); $('#app').className = S.sicht === 'p' ? '' : 'start'; const h = $('#inhalt'), y = h.scrollTop; let x;
  if (S.sicht === 'start') x = start(); else if (S.sicht === 'kb') x = kompendium();
  else { const s = ABSCHNITTE.find(s => s.id === S.sec); if (s && s.wenn && !s.wenn(c)) S.sec = 'allg'; x = S.sec === 'allg' ? allg() : S.sec === 'beg' ? begehung() : S.sec === 'frei' ? `<h1>Freie Notizen</h1><p class="leise" style="margin:8px 0 12px">Für Skizzen und Stichworte. Erscheint am Ende des Aktenvermerks.</p>${Ink.html('frei', 760, 'Freie Notizen')}` : S.sec === 'ueb' ? uebersicht() : abschnitt(s); }
  h.innerHTML = `<div>${x}</div>`; kopf(); nav(); Ink.einbauen(h); h.scrollTop = oben ? 0 : y;
}
const spaeter = () => { clearTimeout(zeig.t); zeig.t = setTimeout(() => zeig(), 300); };

/* ---------- Speichern ---------- */
let st, schmutz = false;
function geaendert() { schmutz = true; S.p.g = Date.now(); const e = $('#stand'); if (e) e.textContent = 'speichert …'; clearTimeout(st); st = setTimeout(speichere, 350); }
async function speichere() {
  if (!schmutz || !S.p) return; clearTimeout(st); schmutz = false; const p = S.p, k = { id: p.id, firma: p.f.firma, datum: p.f.datum, fertig: p.fertig, g: p.g }, i = S.liste.findIndex(x => x.id === p.id); if (i < 0) S.liste.push(k); else S.liste[i] = k;
  try { await DB.set('p_' + p.id, p); await DB.set('liste', S.liste); const e = $('#stand'); if (e && !schmutz) e.textContent = 'gespeichert'; } catch (x) { const e = $('#stand'); if (e) e.textContent = 'NICHT gespeichert'; if (DB.db) schmutz = true; }
}
addEventListener('pagehide', speichere); document.addEventListener('visibilitychange', () => { if (document.hidden) speichere(); });
Ink.daten = () => S.p.i; Ink.geaendert = () => { geaendert(); };
const uhr = () => { const n = new Date(); return String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0'); };
/* Zeit vor Ort: „10:05 bis 12:40 Uhr (2 Std. 35 Min.)“, ohne Ende nur der Beginn */
const vorOrt = f => { const m = z => /^\d\d:\d\d/.test(z || '') ? +z.slice(0, 2) * 60 + +z.slice(3, 5) : null, a = m(f.zeit), b = m(f.ende); if (a === null) return b === null ? '' : 'bis ' + f.ende + ' Uhr'; if (b === null) return f.zeit + ' Uhr'; const d = b - a, h = Math.floor(d / 60); return `${f.zeit} bis ${f.ende} Uhr` + (d >= 0 ? ` (${[h && h + ' Std.', (d % 60 || !h) && d % 60 + ' Min.'].filter(Boolean).join(' ')})` : ''); };
const neuP = () => { return { id: uid(), v: 1, g: Date.now(), f: { datum: heute(), zeit: uhr(), gp: [{}], ber: [{ id: uid() }] }, a: {}, l: {}, m: {}, beg: {}, i: {} }; };
/* ---------- Zentrale Rechtstexte ----------
   Die Datei rechtstexte.json liegt neben der App. e = Texte, l = Verknüpfungen je Prüfpunkt, g/lg = Zeit der letzten Änderung, x = gelöscht oder zurückgesetzt,
   zg = Zeiten im zuletzt geladenen zentralen Stand. Bei gleichem Text gilt die neuere Fassung. */
const ZDATEI = 'rechtstexte.json', zentralAn = window === top && location.protocol.startsWith('http');
const kbForm = b => { b.e ||= {}; b.l ||= {}; b.lg ||= {}; b.zg ||= { e: {}, l: {} }; for (const k in b.e) b.e[k].g ||= 1; for (const p in b.l) b.lg[p] ||= 1; return b; };
const kbOffen = () => ({ e: Object.keys(S.kb.e).filter(k => S.kb.e[k].g > (S.kb.zg.e[k] || 0)), l: Object.keys(S.kb.l).filter(p => S.kb.lg[p] > (S.kb.zg.l[p] || 0)) });
function kbMischen(c) {
  const ok = k => /^[a-z]\w*$/i.test(k), zg = { e: {}, l: {} }; let neu = 0;
  for (const [k, v] of Object.entries(c.e || {})) { const g = +v?.g || 0; if (!ok(k) || !g || !(v.x || (typeof v.t === 'string' && v.n))) continue; zg.e[k] = g; if (g > (S.kb.e[k]?.g || 0)) { S.kb.e[k] = v.x ? { x: 1, g } : { n: String(v.n), t: v.t, k: String(v.k || 'Eigene Texte'), g }; neu++; } }
  for (const [p, v] of Object.entries(c.l || {})) { const g = +c.lg?.[p] || 0; if (!LP[p] || !g || !Array.isArray(v)) continue; zg.l[p] = g; if (g > (S.kb.lg[p] || 0)) { S.kb.l[p] = v.filter(k => typeof k === 'string'); S.kb.lg[p] = g; neu++; } }
  S.kb.zg = zg; S.kb.stand = +c.stand || 0; return neu;
}
/* Löschung merken, damit andere Geräte sie übernehmen */
const kbWeg = k => { if (S.kb.zg.e[k]) S.kb.e[k] = { x: 1, g: Date.now() }; else delete S.kb.e[k]; };
let zLetzte = 0;
async function kbHolen(sofort) {
  if (!zentralAn || (!sofort && Date.now() - zLetzte < 30000)) return false; zLetzte = Date.now();
  let r; try { r = await fetch(ZDATEI + '?z=' + Date.now(), { cache: 'no-store' }); } catch { return false; }
  if (r.status === 404) { S.kb.zg = { e: {}, l: {} }; S.kb.stand = 0; await kbSichern(); return true; }
  if (!r.ok) return false;
  let c; try { c = await r.json(); } catch { S.zfehler = true; zStand(); return false; }
  if (c?.typ !== 'rechtstexte') { S.zfehler = true; zStand(); return false; }
  S.zfehler = false; const n = kbMischen(c); await kbSichern();
  if (S.sicht === 'kb' && !dlg.open) { if (n && document.activeElement?.id !== 'such') zeig(); else zStand(); } return true;
}
const zText = () => { if (!zentralAn) return ''; const o = kbOffen(), n = o.e.length + (o.e.length ? 0 : o.l.length); return S.zfehler ? 'Die zentrale Datei ist nicht lesbar. Es gelten die Texte auf diesem Gerät. Speichere sie neu für alle Geräte.' : (S.kb.stand ? 'Zentraler Stand vom ' + new Date(S.kb.stand).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' }) + ' Uhr. ' : 'Noch keine zentrale Datei gefunden. ') + (n ? `${n} ${n === 1 ? 'Änderung ist' : 'Änderungen sind'} nur auf diesem Gerät.` : S.kb.stand ? 'Alle Änderungen sind zentral gespeichert.' : ''); };
const zStand = () => { const e = $('#zst'); if (e) e.textContent = zText(); };
/* Upload-Seite aus der Adresse der App ableiten: name.github.io/ordner/ */
const ghSeite = l => { const m = /^([\w-]+)\.github\.io$/.exec(l.hostname), o = l.pathname.split('/')[1]; return m && o ? `https://github.com/${m[1]}/${o}/upload/main` : ''; };
const kbSichern = () => DB.set('kb', S.kb).catch(() => melde('Das Kompendium konnte nicht gespeichert werden.'));

/* ---------- Dialoge ---------- */
const dlg = $('#dlg'); const zu = () => dlg.close(); dlg.addEventListener('click', e => { if (e.target === dlg) zu(); });
const auf = h => { dlg.innerHTML = h; if (!dlg.open) dlg.showModal(); };
const melde = t => auf(`<p>${esc(t)}</p><div class="reihe">${bt('zu', 'In Ordnung', { c: 'haupt' })}</div>`);
function frage(t, ja, f) { S.ja = f; auf(`<p>${esc(t)}</p><div class="reihe">${bt('ja', ja, { c: 'rot' })}${bt('zu', 'Abbrechen')}</div>`); }
function rechtWahl(da, fertig) { S.rw = fertig; auf(`<h2>Rechtsgrundlage wählen</h2><input type="search" id="rsuch" placeholder="Suchen" aria-label="Suchen"><div id="rl" style="margin:12px 0;max-height:50vh;overflow:auto">${alleRechte().sort((a, b) => da.includes(b[0]) - da.includes(a[0])).map(([k, r]) => `<label class="wahlz"><input type="checkbox" value="${k}" ${da.includes(k) ? 'checked' : ''}><span><b>${esc(r.n)}</b><br>${esc(r.t)}</span></label>`).join('')}</div><div class="reihe">${bt('rok', 'Übernehmen', { c: 'haupt' })}${bt('zu', 'Abbrechen')}</div>`); $('#rsuch').oninput = e => { const q = e.target.value.toLowerCase(); $('#rl').querySelectorAll('.wahlz').forEach(l => l.hidden = !l.textContent.toLowerCase().includes(q)); $('#rl').querySelectorAll('[hidden]').forEach(l => l.style.display = 'none'); $('#rl').querySelectorAll('.wahlz:not([hidden])').forEach(l => l.style.display = ''); }; }
function kEdit(k) {
  const r = recht(k) || { n: '', t: '', k: '' }, P = Object.keys(LP).filter(p => linksVon(p).includes(k)), K = kategorien(); if (r.k && !K.includes(r.k)) K.push(r.k);
  auf(`<h2>${k ? 'Text ändern' : 'Eigener Text'}</h2><div style="display:grid;gap:12px"><label>Norm oder Titel<input id="kn" value="${esc(r.n)}"></label><label>Kategorie<select id="kk"><option value="">Bitte wählen</option>${K.map(x => `<option ${x === r.k ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label><label>Text<textarea id="kt">${esc(r.t)}</textarea></label></div>
  <details open><summary>Verknüpfte Prüfpunkte (<span id="kz">${P.length}</span>)</summary><p class="leise">Bei einem Mangel an einem angekreuzten Punkt steht der Text automatisch im Revisionsschreiben.</p><div id="kp" style="max-height:34vh;overflow:auto">${LG.map(([t, L]) => L.length ? `<p style="margin:10px 0 0"><b>${t}</b></p>` + L.map(p => `<label class="wahlz"><input type="checkbox" value="${p}" ${P.includes(p) ? 'checked' : ''}><span>${esc(LP[p].t)}</span></label>`).join('') : '').join('')}</div></details>
  <p id="kfehl" role="alert" style="margin:10px 0 0;font-weight:600"></p><div class="reihe" style="margin-top:14px">${bt('ksave', 'Speichern', { c: 'haupt', d: `data-k="${k || ''}"` })}${bt('zu', 'Abbrechen')}${k && S.kb.e[k] && !S.kb.e[k].x && RECHT[k] ? bt('kreset', 'Ursprünglichen Text wiederherstellen', { d: `data-k="${k}"` }) : ''}${k && !RECHT[k] ? bt('kweg', 'Löschen', { d: `data-k="${k}"`, c: 'rot' }) : ''}</div>`);
  dlg.querySelectorAll('#kn,#kk,#kt').forEach(x => x.oninput = () => { x.removeAttribute('aria-invalid'); $('#kfehl').textContent = ''; });
  $('#kp').onchange = () => $('#kz').textContent = $('#kp').querySelectorAll(':checked').length;
}
async function einlesen(file) {
  let d; try { d = JSON.parse(await file.text()); } catch { return melde('Diese Datei ist keine lesbare Sicherung.'); }
  if (d?.typ === 'pruefung' && d.p?.id && d.p.f && d.p.a) { const da = S.liste.some(x => x.id === d.p.id); const tu = async () => { zu(); await speichere(); const p = { ...neuP(), ...d.p }; S.p = p; schmutz = true; await speichere(); S.p = null; S.sicht = 'start'; zeig(true); }; return da ? frage('Diese Prüfung gibt es auf dem Gerät schon. Mit der Sicherung überschreiben?', 'Überschreiben', tu) : tu(); }
  if (d?.typ === 'rechtstexte') { const zg = S.kb.zg, st = S.kb.stand, n = kbMischen(d); S.kb.zg = zg; S.kb.stand = st; await kbSichern(); S.sicht = 'kb'; zeig(true); return melde(n ? `${n} Änderungen übernommen.` : 'Alles war schon auf dem neuesten Stand.'); }
  if (d?.typ === 'kompendium' && Array.isArray(d.eintraege)) { let n = 0; for (const x of d.eintraege) { if (typeof x?.text !== 'string' || !x.norm) continue; const k = /^[\w-]+$/.test(x.id || '') ? x.id : 'eig_' + uid(); S.kb.e[k] = { n: String(x.norm), t: x.text, k: String(x.kat || 'Eigene Texte'), g: Date.now() }; for (const p of x.punkte || []) if (LP[p]) { const l = S.kb.l[p] ||= [...LP[p].recht]; if (!l.includes(k)) { l.push(k); S.kb.lg[p] = Date.now(); } S.kb.lg[p] ||= Date.now(); } n++; } await kbSichern(); S.sicht = 'kb'; zeig(true); return melde(`${n} Texte übernommen.`); }
  melde('Diese Datei passt nicht zur App.');
}
const dateiName = (a, e) => `${a}_${(S.p?.f.firma || 'Betrieb').normalize('NFC').replace(/[^\p{L}\d]+/gu, '_').replace(/^_|_$/g, '').slice(0, 40)}_${S.p?.f.datum || heute()}.${e}`;

/* ---------- Tippen ---------- */
const T = {
  zu, ja() { const f = S.ja; zu(); f?.(); },
  neu() { S.p = neuP(); S.sicht = 'p'; S.sec = 'allg'; geaendert(); zeig(true); },
  async auf(d) { const p = await DB.get('p_' + d.p); if (!p) return melde('Die Prüfung wurde nicht gefunden.'); S.p = p; S.sicht = 'p'; S.sec = 'allg'; Ink.hist = {}; zeig(true); },
  weg(d) { const p = S.liste.find(x => x.id === d.p); frage(`„${p.firma || 'Ohne Namen'}“ endgültig löschen? Das lässt sich nicht rückgängig machen.`, 'Löschen', async () => { S.liste = S.liste.filter(x => x.id !== d.p); await DB.del('p_' + d.p); await DB.set('liste', S.liste).catch(() => { }); zeig(); }); },
  async start() { await speichere(); if (S.sicht === 'kb' && S.p) S.sicht = 'p'; else { S.sicht = 'start'; S.p = null; } zeig(true); },
  async kompendium() { await speichere(); S.sicht = 'kb'; zeig(true); kbHolen(); },
  navauf() { $('#app').classList.toggle('navauf'); },
  gehe(d) { S.sec = d.s; zeig(true); },
  weiter() { const L = ['allg', ...ABSCHNITTE.filter(s => !s.wenn || s.wenn(c)).map(s => s.id), 'beg']; S.sec = L[L.indexOf(S.sec) + 1] || 'ueb'; zeig(true); },
  stift() { Ink.werkzeug = 'stift'; kopf(); }, radierer() { Ink.werkzeug = 'radierer'; kopf(); },
  wahl(d) { const a = S.p.a[d.id] ||= {}; const alt = a.v; a.v = alt === d.o ? null : d.o; a.m = null; geaendert(); zeig(); },
  multi(d) { const a = S.p.a[d.id] ||= {}, v = a.v || []; a.v = v.includes(d.o) ? v.filter(x => x !== d.o) : [...v, d.o]; geaendert(); zeig(); },
  mangel(d) { const a = S.p.a[d.id] ||= {}; a.m = !istMangel(IDX[d.id]); geaendert(); zeig(); },
  nach(d) { const a = S.p.a[d.id] ||= {}; a.n = !a.n; geaendert(); zeig(); },
  mehr(d) { S.offen.has(d.id) ? S.offen.delete(d.id) : S.offen.add(d.id); zeig(); },
  lwahl(d) { const z = S.p.l[d.l][d.i]; z.wahl = z.wahl === d.o ? null : d.o; geaendert(); zeig(); }, lnach(d) { const z = S.p.l[d.l][d.i]; z.n = !z.n; geaendert(); zeig(); },
  lneu(d) { S.p.l[d.l].push({ id: uid() }); geaendert(); zeig(); },
  lweg(d) { const z = S.p.l[d.l][d.i], tu = () => { S.p.l[d.l].splice(d.i, 1); geaendert(); zeig(); }; z.name || !Ink.leer('z_' + z.id) ? frage(`Zeile „${z.name || 'mit Notiz'}“ entfernen?`, 'Entfernen', tu) : tu(); },
  mfr(d) { const x = S.p.m[d.k]; x.fr = x.fr === d.o ? null : d.o; geaendert(); zeig(); },
  mda(d) { const x = S.p.m[d.k] ||= {}; x.da = !x.da; geaendert(); zeig(); }, mnw(d) { const x = S.p.m[d.k]; x.nw = x.nw === d.o ? null : d.o; geaendert(); zeig(); }, mm(d) { const x = S.p.m[d.k]; x.m = !x.m; geaendert(); zeig(); },
  fwahl(d) { const f = S.p.f; f[d.f2] = f[d.f2] === d.o ? null : d.o; if (d.f2 === 'br') f.bri = f.br === 'nein' ? 'entfällt' : f.bri === 'entfällt' ? null : f.bri; geaendert(); zeig(); },
  gpneu() { S.p.f.gp.push({}); geaendert(); zeig(); }, gpweg(d) { S.p.f.gp.splice(d.i, 1); geaendert(); zeig(); },
  berneu() { S.p.f.ber.push({ id: uid() }); geaendert(); zeig(); const L = document.querySelectorAll('[data-ber]'); L[L.length - 1]?.focus(); },
  berweg(d) { const b = S.p.f.ber[d.i], tu = () => { S.p.f.ber.splice(d.i, 1); geaendert(); zeig(); }; b.n ? frage(`Bereich „${b.n}“ mit seinen Begehungsnotizen entfernen?`, 'Entfernen', tu) : tu(); },
  beg(d) { const b = S.p.f.ber[d.i]; b.beg = !b.beg; geaendert(); zeig(); }, bb(d) { S.bb = d.i; zeig(true); },
  merk(d) { const g = S.p.beg[S.bb], x = g[d.i] ||= {}; x.v = x.v === d.o ? null : d.o; geaendert(); zeig(); },
  xneu() { (S.p.beg[S.bb].x ||= []).push({ id: uid() }); geaendert(); zeig(); }, xweg(d) { frage('Diesen Mangel entfernen?', 'Entfernen', () => { S.p.beg[S.bb].x.splice(d.i, 1); geaendert(); zeig(); }); },
  zz(d) { for (const L of Object.values(S.p.l)) for (const z of L) if (z.id === d.z) z[d.o] = !z[d.o]; geaendert(); zeig(); },
  rechtx(d) { const x = S.p.beg[S.bb].x[d.i]; rechtWahl(x.r || [], r => { x.r = r; geaendert(); zeig(); }); },
  rechtm(d) { const m = maengel()[d.i]; rechtWahl(m.recht, r => { m.ziel.r = r; geaendert(); zeig(); }); },
  rok() { const r = [...$('#rl').querySelectorAll(':checked')].map(x => x.value); zu(); S.rw(r); },
  fertig() { const p = S.p, f = p.f; p.fertig = !p.fertig; let t = ''; if (p.fertig && !f.ende) { if (f.datum === heute()) f.ende = uhr(); else t = 'Die Prüfung ist beendet. Sie war nicht heute, deshalb wurde keine Endzeit eingetragen. Bitte trage sie in den allgemeinen Angaben nach.'; } geaendert(); zeig(); if (t) melde(t); },
  async sichern() { await speichere(); fertigDlg([{ n: dateiName('Sicherung', 'json'), b: new Blob([JSON.stringify({ typ: 'pruefung', p: S.p })], { type: 'application/json' }) }], 'Datensicherung', 'Die Prüfung bleibt in der App, die Datei ist nur eine Kopie für den Notfall. Antippen in der Dateien-App zeigt nur Text. Zum Öffnen: „Alle Prüfungen“, dann „Sicherung laden“ und die Datei auswählen.'); },
  einlesen() { const i = document.createElement('input'); i.type = 'file'; i.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0'; document.querySelectorAll('[data-einlesen]').forEach(x => x.remove()); i.dataset.einlesen = ''; i.setAttribute('aria-hidden', 'true'); i.tabIndex = -1; i.onchange = () => { const f = i.files[0]; i.remove(); if (f) einlesen(f); }; document.body.append(i); i.click(); },
  async zentral() {
    auf('<p role="status">Der zentrale Stand wird abgeglichen …</p>'); const ok = await kbHolen(true); if (!ok && !S.zfehler) return melde('Dafür braucht die App Internet. Deine Änderungen bleiben auf diesem Gerät gespeichert.');
    zeig(); const o = kbOffen(), N = o.e.map(k => { const r = recht(k); return S.kb.e[k].x ? (r ? r.n + ' (zurück zum ursprünglichen Text)' : 'Ein gelöschter Text') : r.n; }); if (!N.length && !o.l.length && !S.zfehler) return melde('Alle Änderungen sind schon zentral gespeichert.');
    const { e, l, lg } = S.kb, u = ghSeite(location);
    fertigDlg([{ n: ZDATEI, b: new Blob([JSON.stringify({ typ: 'rechtstexte', stand: Date.now(), e, l, lg }, null, 1)], { type: 'application/json' }) }], 'Für alle Geräte speichern', `<b>Neu in der Datei:</b> ${N.length ? N.map(esc).join('; ') : 'geänderte Verknüpfungen'}</p><p><b>Die Datei ist öffentlich.</b> Es dürfen keine Betriebe, Namen oder Fälle darin stehen.</p><ol style="margin:0 0 12px;padding-left:22px"><li>Datei sichern. Sie muss genau <b>${ZDATEI}</b> heißen, ohne Zusatz wie „(1)“ oder „2“.</li><li>${u ? `<a href="${u}" target="_blank" rel="noopener">Upload-Seite bei GitHub öffnen</a>` : 'Den Ordner der App bei GitHub öffnen'} und die Datei dort hochladen.</li><li>„Commit changes“ antippen. Nach einigen Minuten holen sich alle Geräte den neuen Stand.</li></ol><p>`);
  },
  kneu() { kEdit(''); }, kedit(d) { kEdit(d.k); },
  async ksave(d) { const n = $('#kn').value.trim(), t = $('#kt').value.trim(); const kk = $('#kk').value; if (!n || !t || !kk) { const x = $(!n ? '#kn' : !kk ? '#kk' : '#kt'); x.setAttribute('aria-invalid', 'true'); x.focus(); $('#kfehl').textContent = !n ? 'Bitte Norm oder Titel eintragen.' : !kk ? 'Bitte eine Kategorie wählen.' : 'Bitte den Text eintragen.'; return; } const k = d.k || 'eig_' + uid(), an = new Set([...$('#kp').querySelectorAll(':checked')].map(x => x.value)); const r = recht(k); if (!r || r.n !== n || r.t !== t || r.k !== kk) S.kb.e[k] = { n, t, k: kk, g: Date.now() };
    for (const p in LP) { const l = linksVon(p), hat = l.includes(k); if (hat !== an.has(p)) { S.kb.l[p] = hat ? l.filter(x => x !== k) : [k, ...l]; S.kb.lg[p] = Date.now(); } } await kbSichern(); zu(); zeig(); },
  async kreset(d) { kbWeg(d.k); await kbSichern(); zu(); zeig(); },
  kweg(d) { frage('Diesen Text löschen?', 'Löschen', async () => { kbWeg(d.k); for (const p in S.kb.l) if (S.kb.l[p].includes(d.k)) { S.kb.l[p] = S.kb.l[p].filter(x => x !== d.k); S.kb.lg[p] = Date.now(); } await kbSichern(); zeig(); }); },
  async export() { await speichere(); auf(`<h2>Exportieren</h2><p>Du bekommst den Aktenvermerk und den Entwurf des Revisionsschreibens. Word kannst du am Rechner weiterbearbeiten, PDF eignet sich zum Ansehen und Ablegen.</p><div style="display:grid;gap:9px">${bt('expo', 'Word (.docx)', { c: 'haupt', d: 'data-o="docx"' })}${bt('expo', 'PDF', { c: 'haupt', d: 'data-o="pdf"' })}</div><p></p>${bt('zu', 'Abbrechen')}`); },
  async expo(d) { const n = d.o === 'pdf' ? 'PDF-Dateien' : 'Word-Dateien'; auf(`<h2>${n}</h2><p role="status">Dateien werden erstellt …</p>`); try { fertigDlg(await Export.alles(d.o), n + ' fertig', 'Die Handschrift steht als Bild im Dokument. ' + (d.o === 'pdf' ? 'Zum Ergänzen von Fristen und Forderungen nimm die Word-Dateien.' : 'Fristen und Forderungen ergänzt du am Rechner.')); } catch (e) { console.error(e); melde(`Die ${n} konnten nicht erstellt werden: ` + e.message); } },
  async teilen() { try { await navigator.share({ files: S.dateien.map(d => new File([d.b], d.n, { type: d.b.type })) }); } catch (e) { if (e.name !== 'AbortError') $('#dm').textContent = 'Teilen ging nicht. Bitte einzeln sichern.'; } },
  async laden(d) { const x = S.dateien[d.i]; $('#dm').textContent = ''; const dl = await S.dl; if (dl) { try { await dl.save({ filename: x.n, data: x.b }); } catch { $('#dm').textContent = 'Nicht gesichert.'; } return; } const a = document.createElement('a'); a.href = URL.createObjectURL(x.b); a.download = x.n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); },
};
function fertigDlg(D, t, h) { S.dateien = D; let kann = false; try { kann = window === top && navigator.canShare?.({ files: D.map(d => new File([d.b], d.n, { type: d.b.type })) }); } catch { } auf(`<h2>${t}</h2><p>${h}</p><div style="display:grid;gap:9px">${kann ? bt('teilen', 'Teilen oder per Mail senden', { c: 'haupt' }) : ''}${D.map((d, i) => bt('laden', 'Sichern: ' + esc(d.n), { d: `data-i="${i}"` })).join('')}</div><p id="dm" role="status" style="margin-top:10px"></p>${bt('zu', 'Schließen')}`); }

document.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) T[b.dataset.t]?.(b.dataset, b); });
document.addEventListener('input', e => {
  const t = e.target, d = t.dataset, v = t.value; if (t.id === 'such') { S.such = v; const n = document.createElement('div'); n.innerHTML = kompendium(); $('#kliste').innerHTML = n.querySelector('#kliste').innerHTML; return; } if (!S.p || dlg.contains(t)) return;
  if (d.f) { S.p.f[d.f] = v; if (d.f === 'firma') $('#ktitel').textContent = v || 'Neue Prüfung'; if (d.f === 'mp' || d.f === 'wp') { const a = d.f === 'mp' ? 'wp' : 'mp', n = zahl(v), g = n == null ? '' : 100 - Math.min(100, Math.max(0, n)); S.p.f[a] = g; const o = $(`[data-f=${a}]`); if (o) o.value = g; } if ($('#ges')) $('#ges').textContent = geschlecht(); }
  else if (d.gp) S.p.f.gp[d.gp][d.g] = v; else if (d.ber) S.p.f.ber[d.ber].n = v;
  else if (d.feld) { const a = S.p.a[d.id] ||= {}; a[d.feld] = v; } else if (d.lf) S.p.l[d.l][d.i][d.lf] = v; else if (d.mf) S.p.m[d.k][d.mf] = v; else if (d.xt) S.p.beg[S.bb].x[d.xt].t = v; else return;
  geaendert();
});
document.addEventListener('change', e => { const d = e.target.dataset; if (S.p && S.sicht === 'p' && (d.f || d.feld || d.mf || d.ber) && !['firma', 'adresse', 'zeit', 'ende'].includes(d.f)) spaeter(); });
/* Während getippt wird, nicht neu aufbauen */
document.addEventListener('focusin', e => { if (e.target.matches('#inhalt input,#inhalt select')) clearTimeout(zeig.t); });

(async () => {
  const ok = await DB.auf(); S.kb = (ok && await DB.get('kb').catch(() => 0)) || S.kb; kbForm(S.kb); S.liste = (ok && await DB.get('liste').catch(() => 0)) || [];
  Ink.finger = innerWidth < 700; S.dl = window.claude?.use ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null);
  zeig(true); if (!ok) melde('Dieser Browser erlaubt kein Speichern. Eingaben gehen beim Schließen verloren.'); navigator.storage?.persist?.().catch(() => { });
  kbHolen(); document.addEventListener('visibilitychange', () => { if (!document.hidden) kbHolen(); }); addEventListener('online', () => kbHolen());
  if (window === top && 'serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => { });
})();
