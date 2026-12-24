/* Export als Word oder PDF: Aktenvermerk (ohne Rechtsgrundlagen) und Entwurf des Revisionsschreibens */
const Export = {
  hol(n) { return (this._h ||= {})[n] ||= new Promise((r, x) => { const s = document.createElement('script'); s.src = n; s.onload = r; s.onerror = () => { delete this._h[n]; s.remove(); x(Error('Baustein nicht geladen')); }; document.head.append(s); }); },
  async alles(art) {
    const out = [], pdf = art === 'pdf';
    if (pdf) { await this.hol('pdfmake.js'); await this.hol('pdffonts.js'); } else await this.hol('docx.js');
    const D = pdf ? this.P : window.docx;
    for (const [n, k] of [['Aktenvermerk', this.vermerk(D)], ['Entwurf_Revisionsschreiben', this.schreiben(D)]]) {
      const t = n.replace(/_/g, ' '), b = pdf ? await this.pdf(k, t) : await D.Packer.toBlob(this.dok(D, k, t));
      out.push({ n: dateiName(n, pdf ? 'pdf' : 'docx'), b: new Blob([b], { type: pdf ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }) });
    }
    return out;
  },
  /* Ersatz für die Word-Bausteine, damit Inhalt und Reihenfolge in beiden Formaten aus derselben Quelle kommen */
  P: {
    pdf: true, HeadingLevel: { HEADING_1: 1, HEADING_2: 2, HEADING_3: 3 },
    TextRun: function (o) { if (typeof o === 'string') o = { text: o }; const r = { text: o.text }; if (o.bold) r.bold = true; if (o.highlight) r.background = '#fff200'; return r; },
    Paragraph: function (o) { const n = { text: o.children.length ? o.children : ' ', margin: [0, 0, 0, 6] }; if (n.text.every?.(r => !r.text)) n.text = ' '; if (o.heading) { n.style = 'h' + o.heading; n.headlineLevel = o.heading; delete n.margin; } if (o.keepNext) n.headlineLevel = 9; return o.bullet ? { ul: [{ text: n.text }], margin: [0, 0, 0, 3] } : n; },
  },
  /* Überschriften bleiben mit dem nächsten Inhalt auf einer Seite, bei Tabellen mit der ersten Zeile */
  halten(K) {
    const out = [];
    for (let i = 0; i < K.length; i++) { if (!K[i].headlineLevel) { out.push(K[i]); continue; }
      const st = []; while (K[i]?.headlineLevel) st.push(K[i++]); const n = K[i]; let rest = null;
      if (n?.table?.body.length > 1) { const T = b => ({ ...n, table: { ...n.table, body: b } }); st.push({ ...T(n.table.body.slice(0, 1)), margin: [0, 0, 0, 0] }); rest = { ...T(n.table.body.slice(1)), margin: [0, -.5, 0, 6] }; } else if (n) st.push(n);
      out.push({ stack: st, unbreakable: true }); if (rest) out.push(rest); }
    return out;
  },
  pdf(content, title) {
    return new Promise((r, x) => { setTimeout(() => x(Error('Zeitüberschreitung')), 60000); try {
      pdfMake.createPdf({ info: { title }, pageSize: 'A4', pageMargins: [65, 60, 57, 56], content: this.halten(content), defaultStyle: { font: 'Roboto', fontSize: 10.5, lineHeight: 1.15 },
        styles: { h1: { fontSize: 16, bold: true, margin: [0, 0, 0, 10] }, h2: { fontSize: 12.5, bold: true, margin: [0, 14, 0, 5] }, h3: { fontSize: 11, bold: true, margin: [0, 8, 0, 4] } },
        footer: (a, b) => ({ text: `Seite ${a} von ${b}`, alignment: 'right', fontSize: 9, margin: [0, 18, 57, 0] }),
      }, null, { Roboto: { normal: 'Roboto-Regular.ttf', bold: 'Roboto-Medium.ttf', italics: 'Roboto-Regular.ttf', bolditalics: 'Roboto-Medium.ttf' } }, window.pdfMake.vfs || window.vfs).getBlob(r);
    } catch (e) { x(e); } });
  },
  pdfTab(Z, w) {
    const ges = 473, b1 = Math.round(w[0] / (w[0] + w[1]) * ges) - 11, b2 = ges - b1 - 22, body = [], T = (t, i) => ({ text: String(t ?? ''), bold: w[0] < 4000 && !i });
    for (let i = 0; i < Z.length; i++) { const z = Z[i]; if (z.voll) { body.push([{ stack: z.voll, colSpan: 2 }, {}]); continue; } const v = Z[i + 1]?.voll; if (v) { body.push([{ stack: [{ columns: [{ ...T(z[0], 0), width: b1 }, { ...T(z[1], 1), width: '*' }], columnGap: 11 }, ...v], colSpan: 2 }, {}]); i++; } else body.push([T(z[0], 0), T(z[1], 1)]); }
    const l = () => .5, f = () => '#bfc8d2'; return { table: { widths: [b1, b2], body, dontBreakRows: true }, layout: { hLineWidth: l, vLineWidth: l, hLineColor: f, vLineColor: f, paddingLeft: () => 5, paddingRight: () => 5, paddingTop: () => 3, paddingBottom: () => 3 }, margin: [0, 0, 0, 6] };
  },
  dok: (D, children, title) => new D.Document({ title, styles: { default: { document: { run: { font: 'Arial', size: 22 }, paragraph: { spacing: { after: 120, line: 264, lineRule: 'auto' } } }, heading1: { run: { size: 32, bold: true, color: '000000' }, paragraph: { spacing: { after: 200 } } }, heading2: { run: { size: 24, bold: true, color: '000000' }, paragraph: { spacing: { before: 280, after: 100 }, keepNext: true } }, heading3: { run: { size: 22, bold: true, color: '000000' }, paragraph: { spacing: { before: 160, after: 80 }, keepNext: true } } } },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1304, bottom: 1134, left: 1304, right: 1134 } } }, footers: { default: new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.RIGHT, children: [new D.TextRun({ size: 18, children: ['Seite ', D.PageNumber.CURRENT, ' von ', D.PageNumber.TOTAL_PAGES] })] })] }) }, children }] }),
  bild(D, k) { const b = Ink.bild(k); if (!b) return null; if (D.pdf) return { image: b.url, width: b.w * .75, margin: [0, 4, 0, 4] }; const s = atob(b.url.split(',')[1]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new D.Paragraph({ spacing: { before: 60, after: 60, line: 240, lineRule: 'auto' }, children: [new D.ImageRun({ type: 'png', data: u, transformation: { width: b.w, height: b.h }, altText: { name: 'Notiz', title: 'Notiz', description: 'Handschriftliche Notiz' } })] }); },
  tab(D, Z, w = [5200, 4268]) { if (D.pdf) return this.pdfTab(Z, w); const r = { style: D.BorderStyle.SINGLE, size: 4, color: 'BFC8D2' }; return new D.Table({ width: { size: w[0] + w[1], type: D.WidthType.DXA }, columnWidths: w, borders: { top: r, bottom: r, left: r, right: r, insideHorizontal: r, insideVertical: r }, rows: Z.map((z, n) => new D.TableRow({ cantSplit: true, children: z.voll ? [new D.TableCell({ columnSpan: 2, width: { size: w[0] + w[1], type: D.WidthType.DXA }, margins: { top: 60, bottom: 60, left: 100, right: 100 }, children: z.voll })] : z.map((t, i) => new D.TableCell({ width: { size: w[i], type: D.WidthType.DXA }, margins: { top: 60, bottom: 60, left: 100, right: 100 }, children: [new D.Paragraph({ keepNext: !!Z[n + 1]?.voll, spacing: { after: 0 }, children: [new D.TextRun({ text: String(t ?? ''), bold: w[0] < 4000 && !i })] })] })) })) }); },
  vermerk(D) {
    const P = (t, o) => new D.Paragraph({ children: [new D.TextRun({ text: t, ...o })] }), H = (t, n = 2) => new D.Paragraph({ heading: D.HeadingLevel['HEADING_' + n], children: [new D.TextRun(t)] }), f = S.p.f, k = [H('Aktenvermerk', 1)], nz = x => x && String(x).trim();
    const ein = [['Betrieb', f.firma], ['Adresse', f.adresse], ['Datum, Uhrzeit', [dat(f.datum), f.zeit && f.zeit + ' Uhr'].filter(Boolean).join(', ')], ['Anlass', nz(f.anlass) && 'Systemprüfung, ' + f.anlass.replace('AN', 'Beschäftigte')], ['Gesprächspartner', f.gp.filter(g => g.n).map(g => g.n + (g.r ? ` (${g.r})` : '')).join(', ')], ['Beschäftigte', [nz(f.an), geschlecht(), nz(f.u18) && f.u18 + ' unter 18 Jahre'].filter(Boolean).join(', ')], ['Betriebs-/Personalrat', nz(f.br) && (f.br === 'ja' ? 'vorhanden' : 'nicht vorhanden') + (f.br === 'ja' && f.bri ? ', informiert: ' + f.bri : '')], ['Berufsgenossenschaft', [f.bg === 'andere' ? f.bgx : f.bg, nz(f.bgbesuch) && 'letzter Besuch: ' + f.bgbesuch].filter(Boolean).join(', ')], ['Arbeitsbereiche', f.ber.filter(b => b.n).map(b => b.n).join(', ')]].filter(z => nz(z[1]));
    k.push(this.tab(D, ein, [2700, 6768])); const t = this.bild(D, 'taetig'); if (t) k.push(H('Tätigkeit am Standort'), t);
    for (const s of ABSCHNITTE) { if (s.wenn && !s.wenn(c)) continue; const teil = [];
      for (const g of s.gruppen) { if (!sichtbar(s, g)) continue; const Z = [];
        for (const it of g.punkte || []) { if (!sichtbar(s, g, it)) continue; const a = S.p.a[it.id] || {}, v = a.v, b = this.bild(D, 'n_' + it.id), w = [Array.isArray(v) ? v.join(', ') : v, nz(a.z) && (it.feld.split(',')[0] + ': ' + a.z), a.n && 'wird nachgereicht'].filter(Boolean).join(', '); if (!w && !b) continue; Z.push([it.t, w || (b ? 'siehe Notiz' : '')]); if (b) Z.push({ voll: [b] }); }
        if (g.liste) for (const z of S.p.l[g.liste.id] || []) { const b = this.bild(D, 'z_' + z.id); if (!z.name && !z.wahl && !b) continue; Z.push([[z.name || 'ohne Bezeichnung', berName(z.ber)].filter(Boolean).join(', '), [z.wahl, dat(z.datum), z.zug && 'vor Ort zugänglich', z.prax && 'passt zur Praxis', z.n && 'wird nachgereicht'].filter(Boolean).join(', ')]); if (b) Z.push({ voll: [b] }); }
        if (g.mittel) for (const m of MITTEL) { const x = S.p.m[m[0]]; if (!x?.da) continue; const b = this.bild(D, 'm_' + m[0]); Z.push([m[1], ['letzte Prüfung: ' + (x.d ? x.d.split('-').reverse().join('/') : 'nicht angegeben'), x.fr && 'Frist des Betriebs: ' + x.fr, x.nw && 'Nachweis gesehen: ' + x.nw].filter(Boolean).join(', ')]); if (b) Z.push({ voll: [b] }); }
        if (Z.length) { if (g.titel) teil.push(H(g.titel, 3)); teil.push(this.tab(D, Z)); } }
      if (teil.length) k.push(H((s.nr === 'J' ? '' : s.nr + '. ') + s.titel), ...teil); }
    const B = f.ber.filter(b => b.beg); if (B.length) { k.push(H('Betriebsbegehung')); for (const b of B) { const g = S.p.beg[b.id] || {}, n = this.bild(D, 'bg_' + b.id); k.push(H(b.n || 'Bereich', 3)); if (n) k.push(n); const Z = []; MERKLISTE.forEach((m, i) => { const x = g[i]; if (!x?.v) return; Z.push([m[0], x.v === 'Mangel' ? 'siehe Notiz' : x.v]); const q = x.v === 'Mangel' && this.bild(D, `b_${b.id}_${i}`); if (q) Z.push({ voll: [q] }); }); for (const x of g.x || []) { Z.push(['Weitere Feststellung', x.t || 'siehe Notiz']); const q = this.bild(D, 'x_' + x.id); if (q) Z.push({ voll: [q] }); } if (Z.length) k.push(this.tab(D, Z)); else if (!n) k.push(P('Keine Feststellungen notiert.')); } }
    const N = nachreichen(); if (N.length) k.push(H('Nachzureichende Unterlagen'), ...N.map(x => new D.Paragraph({ bullet: { level: 0 }, children: [new D.TextRun(x)] })));
    const fr = this.bild(D, 'frei'); if (fr) k.push(H('Weitere Notizen'), fr); return k;
  },
  schreiben(D) {
    const R = (t, o) => new D.TextRun({ text: t, ...o }), P = (...r) => new D.Paragraph({ children: r.map(x => typeof x === 'string' ? R(x) : x) }), PK = (...r) => new D.Paragraph({ keepNext: true, children: r }), L = t => R(t, { highlight: 'yellow' }), H = (t, n) => new D.Paragraph({ heading: D.HeadingLevel['HEADING_' + n], children: [R(t)] }), f = S.p.f, M = maengel(), N = nachreichen(), k = [];
    k.push(P(L('[Entwurf, vor Versand bearbeiten]')), P(f.firma || L('[Firma]')), P(f.adresse || L('[Adresse]')), P(''), P(L('[Ort, Datum]')), P(R('Durchführung des Arbeitsschutzgesetzes', { bold: true })), P(R(`Systemprüfung am ${dat(f.datum) || '[Datum]'}`, { bold: true })), P(''), P('Sehr geehrte ', L('[Anrede]'), ','), P(`bei der Systemprüfung am ${dat(f.datum) || '[Datum]'} in Ihrem Betrieb wurden die folgenden Punkte festgestellt. Ich bitte Sie, diese innerhalb der genannten Fristen zu bearbeiten.`));
    M.forEach((m, i) => { k.push(H(`${i + 1}. ${m.titel}`, 2)); k.push(P(R('Ist-Zustand: ', { bold: true }), L('[ausformulieren]'))); if (m.detail) k.push(P(m.detail)); for (const q of m.ink) { const b = this.bild(D, q); if (b) k.push(b); } k.push(PK(R('Rechtsgrundlage: ', { bold: true }), ...(m.recht.length ? [] : [L('[ergänzen]')]))); for (const r of m.recht) k.push(P(recht(r).t)); k.push(P(R('Forderung: ', { bold: true }), L('[ausformulieren]')), P(R('Frist: ', { bold: true }), L('[Frist]'))); });
    if (!M.length) k.push(P('In der App wurden keine Mängel erfasst.'));
    if (N.length) k.push(H('Nachzureichende Unterlagen', 2), P('Bitte reichen Sie mir folgende Unterlagen bis zum ', L('[Frist]'), ' nach:'), ...N.map(x => new D.Paragraph({ bullet: { level: 0 }, children: [R(x)] })));
    k.push(P(''), P('Bitte teilen Sie mir mit, wann und wie Sie die Punkte erledigt haben. Bei Fragen können Sie sich gern an mich wenden.'), P('Mit freundlichen Grüßen'), P(''), P(L('[Name]'))); return k;
  },
};
