/* Inhalt des Bogens: Rechtsgrundlagen, Abschnitte, Prüfpunkte.
   Neue Teile (z. B. Umweltschutz) werden als weitere Einträge in ABSCHNITTE ergänzt.
   Die ids der Prüfpunkte nicht ändern, sonst passen gespeicherte Prüfungen nicht mehr. */

const RECHT = {
  as3_1: ['§ 3 Abs. 1 ArbSchG', 'Nach § 3 Abs. 1 ArbSchG hat der Arbeitgeber die erforderlichen Maßnahmen des Arbeitsschutzes zu treffen, sie auf ihre Wirksamkeit zu überprüfen und erforderlichenfalls an geänderte Gegebenheiten anzupassen.'],
  as3_2: ['§ 3 Abs. 2 ArbSchG', 'Nach § 3 Abs. 2 ArbSchG hat der Arbeitgeber für eine geeignete Organisation des Arbeitsschutzes zu sorgen und die erforderlichen Mittel bereitzustellen. Die Maßnahmen müssen in die betrieblichen Führungsstrukturen eingebunden sein.'],
  as4: ['§ 4 ArbSchG', 'Nach § 4 ArbSchG sind Gefahren an ihrer Quelle zu bekämpfen. Individuelle Schutzmaßnahmen sind nachrangig zu anderen Maßnahmen.'],
  as4_7: ['§ 4 Nr. 7 ArbSchG', 'Nach § 4 Nr. 7 ArbSchG sind den Beschäftigten geeignete Anweisungen zu erteilen.'],
  as5: ['§ 5 ArbSchG', 'Nach § 5 ArbSchG hat der Arbeitgeber die mit der Arbeit verbundenen Gefährdungen je nach Art der Tätigkeiten zu beurteilen und daraus die erforderlichen Maßnahmen des Arbeitsschutzes abzuleiten.'],
  as5_psy: ['§ 5 Abs. 3 Nr. 6 ArbSchG', 'Nach § 5 Abs. 3 Nr. 6 ArbSchG gehören auch psychische Belastungen bei der Arbeit zu den Gefährdungen, die der Arbeitgeber zu beurteilen hat.'],
  as6: ['§ 6 Abs. 1 ArbSchG', 'Nach § 6 Abs. 1 ArbSchG muss der Arbeitgeber über Unterlagen verfügen, aus denen das Ergebnis der Gefährdungsbeurteilung, die festgelegten Maßnahmen und das Ergebnis ihrer Überprüfung ersichtlich sind.'],
  as6_2: ['§ 6 Abs. 2 ArbSchG', 'Nach § 6 Abs. 2 ArbSchG hat der Arbeitgeber tödliche Unfälle sowie Unfälle mit mehr als drei Tagen Arbeitsunfähigkeit zu erfassen.'],
  as8_1: ['§ 8 Abs. 1 ArbSchG', 'Nach § 8 Abs. 1 ArbSchG haben Arbeitgeber zusammenzuarbeiten, deren Beschäftigte an einem Arbeitsplatz tätig werden. Sie haben sich gegenseitig über Gefahren zu unterrichten und Schutzmaßnahmen abzustimmen.'],
  as8_2: ['§ 8 Abs. 2 ArbSchG', 'Nach § 8 Abs. 2 ArbSchG muss sich der Arbeitgeber je nach Art der Tätigkeit vergewissern, dass Beschäftigte anderer Arbeitgeber in seinem Betrieb angemessene Anweisungen zu den dortigen Gefahren erhalten haben.'],
  as10_1: ['§ 10 Abs. 1 ArbSchG', 'Nach § 10 Abs. 1 ArbSchG hat der Arbeitgeber die Maßnahmen zu treffen, die zur Ersten Hilfe, Brandbekämpfung und Evakuierung der Beschäftigten erforderlich sind.'],
  as10_2: ['§ 10 Abs. 2 ArbSchG', 'Nach § 10 Abs. 2 ArbSchG hat der Arbeitgeber die Beschäftigten zu benennen, die Aufgaben der Ersten Hilfe, Brandbekämpfung und Evakuierung übernehmen. Anzahl, Ausbildung und Ausrüstung müssen angemessen sein.'],
  as12_1: ['§ 12 Abs. 1 ArbSchG', 'Nach § 12 Abs. 1 ArbSchG hat der Arbeitgeber die Beschäftigten ausreichend und angemessen zu unterweisen, insbesondere bei der Einstellung, bei Veränderungen im Aufgabenbereich und bei neuen Arbeitsmitteln, jeweils vor Aufnahme der Tätigkeit. Die Unterweisung ist erforderlichenfalls regelmäßig zu wiederholen.'],
  as12_2: ['§ 12 Abs. 2 ArbSchG', 'Nach § 12 Abs. 2 ArbSchG trifft die Pflicht zur Unterweisung bei einer Arbeitnehmerüberlassung den Entleiher.'],
  as13_2: ['§ 13 Abs. 2 ArbSchG', 'Nach § 13 Abs. 2 ArbSchG kann der Arbeitgeber zuverlässige und fachkundige Personen schriftlich damit beauftragen, ihm obliegende Aufgaben des Arbeitsschutzes in eigener Verantwortung wahrzunehmen.'],
  as16: ['§§ 16, 17 ArbSchG', 'Nach § 16 ArbSchG haben Beschäftigte festgestellte erhebliche Gefahren und Defekte an Schutzsystemen unverzüglich zu melden. Nach § 17 ArbSchG können sie Vorschläge zum Arbeitsschutz machen. Dafür müssen die Meldewege im Betrieb bekannt sein.'],
  si2: ['§ 2 ASiG', 'Nach § 2 ASiG hat der Arbeitgeber Betriebsärzte schriftlich zu bestellen und dafür zu sorgen, dass sie ihre Aufgaben erfüllen.'],
  si5: ['§ 5 ASiG', 'Nach § 5 ASiG hat der Arbeitgeber Fachkräfte für Arbeitssicherheit schriftlich zu bestellen und dafür zu sorgen, dass sie ihre Aufgaben erfüllen.'],
  si4: ['§ 4 ASiG', 'Nach § 4 ASiG darf der Arbeitgeber als Betriebsarzt nur Personen bestellen, die den ärztlichen Beruf ausüben dürfen und über die erforderliche arbeitsmedizinische Fachkunde verfügen.'],
  si7: ['§ 7 ASiG', 'Nach § 7 ASiG darf der Arbeitgeber als Fachkraft für Arbeitssicherheit nur Personen bestellen, die über die erforderliche sicherheitstechnische Fachkunde verfügen.'],
  si10: ['§ 10 ASiG', 'Nach § 10 ASiG haben Betriebsärzte und Fachkräfte für Arbeitssicherheit bei der Erfüllung ihrer Aufgaben zusammenzuarbeiten.'],
  si11: ['§ 11 ASiG', 'Nach § 11 ASiG hat der Arbeitgeber in Betrieben mit mehr als zwanzig Beschäftigten einen Arbeitsschutzausschuss zu bilden. Dieser tritt mindestens einmal vierteljährlich zusammen.'],
  dv2: ['Hinweis: DGUV Vorschrift 2', 'Hinweis: Art und Umfang der betriebsärztlichen und sicherheitstechnischen Betreuung sowie die Berichte dazu sind in der DGUV Vorschrift 2 Ihrer Berufsgenossenschaft näher geregelt.'],
  sg22: ['§ 22 SGB VII', 'Nach § 22 Abs. 1 SGB VII hat der Unternehmer in Unternehmen mit regelmäßig 50 oder mehr Beschäftigten Sicherheitsbeauftragte zu bestellen. Bei mehr als 20 und weniger als 50 Beschäftigten gilt dies, wenn nach der Gefährdungsbeurteilung eine besondere Gefährdung für Leben und Gesundheit besteht. Betriebsrat oder Personalrat sind zu beteiligen.'],
  dv1_20: ['Hinweis: § 20 DGUV Vorschrift 1', 'Hinweis: Kriterien für die Anzahl sowie die Aus- und Fortbildung der Sicherheitsbeauftragten enthält § 20 DGUV Vorschrift 1.'],
  st6: ['§ 6 ArbStättV', 'Nach § 6 ArbStättV hat der Arbeitgeber die Beschäftigten vor Aufnahme der Tätigkeit und danach mindestens jährlich in verständlicher Form und Sprache zu unterweisen.'],
  st6_3: ['§ 6 Abs. 3 ArbStättV', 'Nach § 6 Abs. 3 ArbStättV muss sich die Unterweisung auf Maßnahmen der Brandverhütung und das Verhalten im Brandfall erstrecken, insbesondere auf die Nutzung der Fluchtwege und Notausgänge.'],
  st4_4: ['§ 4 Abs. 4 ArbStättV', 'Nach § 4 Abs. 4 ArbStättV hat der Arbeitgeber einen Flucht- und Rettungsplan aufzustellen, wenn Lage, Ausdehnung und Art der Benutzung der Arbeitsstätte dies erfordern. Entsprechend diesem Plan ist in angemessenen Zeitabständen zu üben.'],
  a22: ['ASR A2.2', 'Nach ASR A2.2 ist in der Regel ein Anteil von 5 % der Beschäftigten als Brandschutzhelfer ausreichend. Schichtbetrieb und Abwesenheiten sind zu berücksichtigen. Zur fachkundigen Unterweisung gehören praktische Löschübungen.'],
  a23: ['ASR A2.3', 'Nach ASR A2.3 sind regelmäßig Evakuierungsübungen durchzuführen, wenn ein Flucht- und Rettungsplan erforderlich ist.'],
  a17: ['ASR A1.7', 'Nach ASR A1.7 sind kraftbetätigte Türen und Tore vor der ersten Inbetriebnahme, nach wesentlichen Änderungen und wiederkehrend auf ihren sicheren Zustand zu prüfen. Die wiederkehrende Prüfung sollte mindestens einmal jährlich erfolgen.'],
  a22f: ['ASR A2.2', 'Nach ASR A2.2 sind Feuerlöscher grundsätzlich mindestens alle zwei Jahre durch Fachkundige zu warten.'],
  bs2_6: ['§ 2 Abs. 6 BetrSichV', 'Nach § 2 Abs. 6 BetrSichV muss eine zur Prüfung befähigte Person durch Berufsausbildung, Berufserfahrung und zeitnahe berufliche Tätigkeit über die erforderlichen Kenntnisse zur Prüfung von Arbeitsmitteln verfügen.'],
  bs3_6: ['§ 3 Abs. 6 BetrSichV', 'Nach § 3 Abs. 6 BetrSichV hat der Arbeitgeber Art und Umfang erforderlicher Prüfungen von Arbeitsmitteln sowie die Fristen von wiederkehrenden Prüfungen zu ermitteln und festzulegen. Die Fristen sind so festzulegen, dass die Arbeitsmittel bis zur nächsten Prüfung sicher verwendet werden können.'],
  bs12_1: ['§ 12 Abs. 1 BetrSichV', 'Nach § 12 Abs. 1 BetrSichV hat der Arbeitgeber die Beschäftigten vor Aufnahme der Verwendung von Arbeitsmitteln tätigkeitsbezogen und danach mindestens einmal jährlich zu unterweisen. Datum und Namen der Unterwiesenen sind schriftlich festzuhalten.'],
  bs12_2: ['§ 12 Abs. 2 BetrSichV', 'Nach § 12 Abs. 2 BetrSichV hat der Arbeitgeber den Beschäftigten vor der erstmaligen Verwendung eines Arbeitsmittels eine schriftliche Betriebsanweisung in verständlicher Form und Sprache zur Verfügung zu stellen. Eine gleichwertige Anleitung des Herstellers kann ausreichen.'],
  bs13: ['§ 13 BetrSichV', 'Nach § 13 BetrSichV haben die beteiligten Arbeitgeber bei ihren Gefährdungsbeurteilungen zusammenzuwirken, wenn eine Gefährdung von Beschäftigten anderer Arbeitgeber nicht ausgeschlossen werden kann. Bei erhöhter Gefährdung ist ein Koordinator schriftlich zu bestellen.'],
  bs14: ['§ 14 BetrSichV', 'Nach § 14 BetrSichV hat der Arbeitgeber Arbeitsmittel, die Schäden verursachenden Einflüssen ausgesetzt sind, wiederkehrend von einer zur Prüfung befähigten Person prüfen zu lassen. Das Ergebnis der Prüfung ist aufzuzeichnen.'],
  bs16: ['§ 16 BetrSichV', 'Nach § 16 BetrSichV in Verbindung mit Anhang 2 sind überwachungsbedürftige Anlagen wiederkehrend auf ihren sicheren Zustand zu prüfen.'],
  bsan3: ['Anhang 3 BetrSichV', 'Nach § 14 Abs. 4 BetrSichV in Verbindung mit Anhang 3 sind Krane mindestens jährlich durch eine zur Prüfung befähigte Person zu prüfen. Für bestimmte Krane gelten weitergehende Anforderungen.'],
  t1201: ['TRBS 1201 Anhang 4', 'TRBS 1201 Anhang 4 nennt hierfür als Beispiel eine bewährte Prüffrist von einem Jahr. Eine andere Frist ist möglich, wenn der Arbeitgeber sie in der Gefährdungsbeurteilung begründet.'],
  t2121: ['TRBS 2121 Teil 2', 'Anforderungen an die sichere Verwendung von Leitern konkretisiert TRBS 2121 Teil 2. Eine feste Prüffrist nennt sie nicht. Die Zeitabstände richten sich nach den Betriebsverhältnissen, insbesondere nach Nutzungshäufigkeit und Beanspruchung.'],
  dv68: ['Hinweis: DGUV Vorschrift 68', 'Hinweis: Nach § 37 DGUV Vorschrift 68 sind Flurförderzeuge mindestens jährlich zu prüfen.'],
  dv54: ['Hinweis: DGUV Vorschrift 54', 'Hinweis: Nach § 23 Abs. 2 DGUV Vorschrift 54 sind Winden, Hub- und Zuggeräte mindestens einmal jährlich zu prüfen.'],
  dr198: ['Hinweis: DGUV Regel 112-198', 'Hinweis: Nach DGUV Regel 112-198 ist PSA gegen Absturz nach Bedarf, mindestens jedoch alle zwölf Monate zu prüfen.'],
  dv3: ['Hinweis: DGUV Vorschrift 3', 'Hinweis: Richtwerte für die Prüffristen elektrischer Anlagen und Betriebsmittel enthält die Durchführungsanweisung zu § 5 DGUV Vorschrift 3.'],
  gs6_1: ['§§ 6, 7 GefStoffV', 'Nach § 6 Abs. 1 GefStoffV hat der Arbeitgeber die Möglichkeiten einer Substitution zu ermitteln. Nach § 7 Abs. 3 GefStoffV ist vorrangig zu substituieren. Das Ergebnis ist zu dokumentieren.'],
  gs6_9: ['§ 6 Abs. 9 GefStoffV', 'Nach § 6 Abs. 9 GefStoffV hat der Arbeitgeber die Gefährdungen durch gefährliche explosionsfähige Gemische in einem Explosionsschutzdokument besonders auszuweisen.'],
  gs6_12: ['§ 6 Abs. 12 GefStoffV', 'Nach § 6 Abs. 12 GefStoffV hat der Arbeitgeber ein Verzeichnis der im Betrieb verwendeten Gefahrstoffe zu führen. Es muss mindestens Bezeichnung, Einstufung oder gefährliche Eigenschaften, Mengenbereiche, Arbeitsbereiche und einen Verweis auf die Sicherheitsdatenblätter enthalten.'],
  gs7_7: ['§ 7 Abs. 7 GefStoffV', 'Nach § 7 Abs. 7 GefStoffV hat der Arbeitgeber Funktion und Wirksamkeit technischer Schutzmaßnahmen regelmäßig, mindestens jedoch jedes dritte Jahr, zu überprüfen und das Ergebnis aufzuzeichnen. Einrichtungen zum Abscheiden, Erfassen und Niederschlagen von Stäuben sind nach Anhang I mindestens jährlich zu prüfen.'],
  gs8_5: ['§ 8 GefStoffV', 'Nach § 8 Abs. 5 GefStoffV sind Gefahrstoffe so aufzubewahren oder zu lagern, dass sie weder die menschliche Gesundheit noch die Umwelt gefährden. Dabei sind Vorkehrungen gegen Missbrauch oder Fehlgebrauch zu treffen.'],
  gs10a: ['§ 10a GefStoffV', 'Nach § 10a GefStoffV hat der Arbeitgeber ein Verzeichnis der Beschäftigten zu führen, die Tätigkeiten mit krebserzeugenden, keimzellmutagenen oder reproduktionstoxischen Gefahrstoffen der Kategorie 1A oder 1B ausüben und bei denen eine Gefährdung besteht. Es ist nach Ende der Exposition 40 Jahre, bei reproduktionstoxischen Stoffen fünf Jahre aufzubewahren.'],
  gs14_1: ['§ 14 Abs. 1 GefStoffV', 'Nach § 14 Abs. 1 GefStoffV hat der Arbeitgeber eine schriftliche Betriebsanweisung in verständlicher Form und Sprache zugänglich zu machen und bei maßgeblichen Änderungen zu aktualisieren. Die Beschäftigten müssen Zugang zu den Sicherheitsdatenblättern haben.'],
  gs14_2: ['§ 14 Abs. 2 GefStoffV', 'Nach § 14 Abs. 2 GefStoffV sind die Beschäftigten anhand der Betriebsanweisung vor Aufnahme der Beschäftigung und danach mindestens jährlich mündlich zu unterweisen. Teil der Unterweisung ist eine arbeitsmedizinisch-toxikologische Beratung. Inhalt und Zeitpunkt sind schriftlich festzuhalten und von den Unterwiesenen durch Unterschrift zu bestätigen.'],
  gs15: ['§ 15 GefStoffV', 'Nach § 15 Abs. 4 GefStoffV ist ein Koordinator zu bestellen, wenn eine erhöhte Gefährdung von Beschäftigten anderer Arbeitgeber durch Gefahrstoffe besteht.'],
  am3: ['§ 3 ArbMedVV', 'Nach § 3 Abs. 1 ArbMedVV hat der Arbeitgeber auf der Grundlage der Gefährdungsbeurteilung für eine angemessene arbeitsmedizinische Vorsorge zu sorgen.'],
  am3_4: ['§ 3 Abs. 4 ArbMedVV', 'Nach § 3 Abs. 4 ArbMedVV hat der Arbeitgeber eine Vorsorgekartei zu führen mit Angaben darüber, dass, wann und aus welchen Anlässen arbeitsmedizinische Vorsorge stattgefunden hat.'],
  am4: ['§ 4 ArbMedVV', 'Nach § 4 ArbMedVV hat der Arbeitgeber Pflichtvorsorge vor Aufnahme der Tätigkeit und anschließend in regelmäßigen Abständen zu veranlassen.'],
  am5: ['§ 5 ArbMedVV', 'Nach § 5 ArbMedVV hat der Arbeitgeber Angebotsvorsorge vor Aufnahme der Tätigkeit und anschließend in regelmäßigen Abständen anzubieten. Dies gilt auch, wenn Beschäftigte ein Angebot ausgeschlagen haben.'],
  am5a: ['§ 5a ArbMedVV', 'Nach § 5a ArbMedVV hat der Arbeitgeber den Beschäftigten auf ihren Wunsch regelmäßig arbeitsmedizinische Vorsorge zu ermöglichen, sofern ein Gesundheitsschaden nicht ausgeschlossen werden kann.'],
  am3_4b: ['§ 3 Abs. 4 ArbMedVV', 'Nach § 3 Abs. 4 ArbMedVV enthält die Vorsorgekartei des Arbeitgebers Angaben darüber, dass, wann und aus welchen Anlässen arbeitsmedizinische Vorsorge stattgefunden hat. Medizinische Befunde und Untersuchungsergebnisse gehören nicht dazu.'],
  am6: ['§ 6 Abs. 3 Nr. 3 ArbMedVV', 'Nach § 6 Abs. 3 Nr. 3 ArbMedVV stellt der Arzt oder die Ärztin der beschäftigten Person und dem Arbeitgeber eine Vorsorgebescheinigung aus. Sie enthält Angaben, dass, wann und aus welchem Anlass ein Vorsorgetermin stattgefunden hat und wann eine weitere Vorsorge angezeigt ist.'],
  amr: ['AMR 2.1', 'Die Fristen für arbeitsmedizinische Vorsorge konkretisiert die AMR 2.1. Die zweite Vorsorge ist in der Regel spätestens nach 12 Monaten zu veranlassen oder anzubieten, jede weitere spätestens nach 36 Monaten.'],
  sg193: ['§ 193 SGB VII', 'Nach § 193 SGB VII sind Unfälle mit mehr als drei Tagen Arbeitsunfähigkeit und tödliche Unfälle binnen drei Tagen dem Unfallversicherungsträger anzuzeigen. Eine Durchschrift der Anzeige ist der für den Arbeitsschutz zuständigen Behörde zu übersenden.'],
  dv1_24: ['Hinweis: § 24 DGUV Vorschrift 1', 'Hinweis: Jede Erste-Hilfe-Leistung ist nach § 24 Abs. 6 DGUV Vorschrift 1 zu dokumentieren.'],
  dv1_26: ['Hinweis: § 26 DGUV Vorschrift 1', 'Hinweis: Nach § 26 DGUV Vorschrift 1 muss bei 2 bis 20 anwesenden Versicherten ein Ersthelfer zur Verfügung stehen, bei mehr als 20 in Verwaltungs- und Handelsbetrieben 5 % und in sonstigen Betrieben 10 %. Ersthelfer sind in der Regel alle zwei Jahre fortzubilden.'],
  ju22: ['§ 22 JArbSchG', 'Nach § 22 JArbSchG dürfen Jugendliche mit bestimmten gefährlichen Arbeiten nicht beschäftigt werden. Ausnahmen gelten nur, soweit die Arbeiten zum Erreichen des Ausbildungsziels erforderlich sind und der Schutz durch die Aufsicht eines Fachkundigen gewährleistet ist.'],
  ju28: ['§ 28a JArbSchG', 'Nach § 28a JArbSchG hat der Arbeitgeber vor Beginn der Beschäftigung Jugendlicher und bei wesentlicher Änderung der Arbeitsbedingungen die damit verbundenen Gefährdungen zu beurteilen.'],
  ju29: ['§ 29 JArbSchG', 'Nach § 29 JArbSchG hat der Arbeitgeber Jugendliche vor Beginn der Beschäftigung zu unterweisen und die Unterweisung mindestens halbjährlich zu wiederholen.'],
  ju32: ['§§ 32, 33 JArbSchG', 'Nach § 32 JArbSchG darf ein Jugendlicher beim Eintritt in das Berufsleben nur beschäftigt werden, wenn eine ärztliche Bescheinigung über eine Untersuchung innerhalb der letzten 14 Monate vorliegt. Ein Jahr nach Aufnahme der ersten Beschäftigung ist nach § 33 JArbSchG eine Bescheinigung über die erste Nachuntersuchung vorzulegen.'],
  ju49: ['§ 49 JArbSchG', 'Nach § 49 JArbSchG hat der Arbeitgeber ein Verzeichnis der bei ihm beschäftigten Jugendlichen mit Name, Geburtsdatum, Wohnanschrift und Beginn der Beschäftigung zu führen.'],
  mu10: ['§ 10 MuSchG', 'Nach § 10 Abs. 1 MuSchG hat der Arbeitgeber im Rahmen der Gefährdungsbeurteilung für jede Tätigkeit die Gefährdungen zu beurteilen, denen eine schwangere oder stillende Frau oder ihr Kind ausgesetzt ist oder sein kann.'],
  au11: ['§ 11 Abs. 6 AÜG', 'Nach § 11 Abs. 6 AÜG gelten für die Tätigkeit von Leiharbeitskräften die öffentlich-rechtlichen Arbeitsschutzvorschriften, die für den Betrieb des Entleihers gelten. Die daraus folgenden Arbeitgeberpflichten hat der Entleiher zu erfüllen. Die Pflichten des Verleihers bleiben bestehen.'],
  ex4: ['Anhang 2 Abschnitt 3 Nr. 4.1 BetrSichV', 'Nach § 15 BetrSichV in Verbindung mit Anhang 2 Abschnitt 3 Nr. 4.1 sind Anlagen in explosionsgefährdeten Bereichen vor der erstmaligen Inbetriebnahme und nach prüfpflichtigen Änderungen auf Explosionssicherheit zu prüfen.'],
  ex51: ['Anhang 2 Abschnitt 3 Nr. 5.1 BetrSichV', 'Nach § 16 BetrSichV in Verbindung mit Anhang 2 Abschnitt 3 Nr. 5.1 sind Anlagen in explosionsgefährdeten Bereichen mindestens alle sechs Jahre auf Explosionssicherheit zu prüfen.'],
  ex52: ['Anhang 2 Abschnitt 3 Nr. 5.2 BetrSichV', 'Nach § 16 BetrSichV in Verbindung mit Anhang 2 Abschnitt 3 Nr. 5.2 sind Geräte, Schutzsysteme sowie Sicherheits-, Kontroll- und Regelvorrichtungen in explosionsgefährdeten Bereichen mindestens alle drei Jahre zu prüfen.'],
  ex53: ['Anhang 2 Abschnitt 3 Nr. 5.3 BetrSichV', 'Nach § 16 BetrSichV in Verbindung mit Anhang 2 Abschnitt 3 Nr. 5.3 sind Lüftungsanlagen, Gaswarneinrichtungen und Inertisierungseinrichtungen in explosionsgefährdeten Bereichen jährlich zu prüfen.'],
  ex3: ['Anhang 2 Abschnitt 3 Nr. 3 BetrSichV', 'Für Prüfungen in explosionsgefährdeten Bereichen gelten besondere Anforderungen an die zur Prüfung befähigte Person nach Anhang 2 Abschnitt 3 Nr. 3 BetrSichV.'],
};

/* Berufsgenossenschaften: alt = Obergrenze alternative Betreuung, kpz = Kompetenzzentrum (Anlage 4) */
const BGEN = {
  'BGHM': { alt: 50, kpz: false }, 'BGHW': { alt: 50, kpz: true }, 'BG ETEM': { alt: 50, kpz: false },
  'BG BAU': { alt: 50, kpz: false, ab: '2027-01-01' }, 'BG RCI': { alt: 50, kpz: null }, 'BG Verkehr': { alt: 30, kpz: null },
  'BGN': { alt: 50, kpz: true }, 'BGW': { alt: 50, kpz: false }, 'VBG': { alt: 50, kpz: true, note: 'In einzelnen VBG-Branchen endet die alternative Betreuung bei 30 Beschäftigten.' },
};

const JN = ['ja', 'nein'], JNE = ['ja', 'nein', 'entfällt'];
const jn = (id, t, recht, o) => ({ id, t, typ: 'wahl', opt: JN, bad: ['nein'], recht: [].concat(recht || []), ...o });
const jne = (id, t, recht, o) => jn(id, t, recht, { opt: JNE, ...o });
const mc = (id, t, opt, recht, o) => ({ id, t, typ: 'multi', opt, recht: [].concat(recht || []), ...o });
const wahl = (id, t, opt, recht, o) => ({ id, t, typ: 'wahl', opt, bad: [], recht: [].concat(recht || []), ...o });
const txt = (id, t, recht, o) => ({ id, t, typ: 'text', recht: [].concat(recht || []), ...o });

const fernUebertragen = c => (c.v('v_wer') || []).some(x => x !== 'Arbeitgeber selbst');
const nurSelbst = c => (c.v('v_wer') || []).length && !fernUebertragen(c) ? 'entfällt' : undefined;
const ohneAsa = c => c.an != null && c.an <= 20;
const regel = p => c => /Regel/.test(c.v(p + '_mod') || 'Regel');

const betreuung = (p, name, r, fk) => ({
  titel: name, punkte: [
    wahl(p + '_mod', 'Betreuungsmodell', ['Regelbetreuung bis 20 (Anlage 1)', 'Regelbetreuung über 20 (Anlage 2)', 'Unternehmermodell (Anlage 3)', 'Kompetenzzentrum (Anlage 4)', 'keine Betreuung'], [r, 'dv2'], { bad: ['keine Betreuung'], info: 'betreuung' }),
    wahl(p + '_ie', 'Intern oder extern', ['intern', 'extern'], [], { feld: 'Name, Dienst', wenn: c => c.v(p + '_mod') !== 'keine Betreuung' }),
    jn(p + '_best', 'Schriftliche Bestellung', r, { wenn: c => regel(p)(c) }),
    jn(p + '_ez', 'Einsatzzeit festgelegt', [r, 'dv2'], { wenn: c => /Anlage 2/.test(c.v(p + '_mod') || '') }),
    jn(p + '_ber', 'Tätigkeitsbericht mit Fortbildungsnachweis', [r, 'dv2'], { wenn: c => regel(p)(c) }),
    jn(p + '_fk', 'Fachkundenachweis', fk, { wenn: c => regel(p)(c) }),
    txt(p + '_um', 'Schulung des Unternehmers und letzte Fortbildung', 'dv2', { ph: 'z. B. 2023', wenn: c => /Anlage 3/.test(c.v(p + '_mod') || ''), tipp: 'Die Fortbildung darf höchstens 5 Jahre zurückliegen, je nach BG kürzer.' }),
    jn(p + '_anl', 'Beteiligung bei Anlässen', r, { wenn: c => c.v(p + '_mod') !== 'keine Betreuung', leit: 'Wann haben Sie das letzte Mal gefragt, bevor Sie etwas Neues angeschafft haben?' }),
  ]
});

const ABSCHNITTE = [
  { id: 'jug', nr: 'J', titel: 'Jugendarbeitsschutz', wenn: c => c.u18 > 0, gruppen: [{ punkte: [
    jn('j_arzt', 'Ärztliche Bescheinigungen vorhanden (Erst- und Nachuntersuchung)', 'ju32', { tipp: 'Erstuntersuchung innerhalb der letzten 14 Monate vor Beginn, erste Nachuntersuchung ein Jahr nach Beginn.' }),
    jn('j_verb', 'Beschäftigungsverbote bei gefährlichen Arbeiten beachtet', 'ju22', { tipp: 'Ausnahmen gelten für das Ausbildungsziel unter fachkundiger Aufsicht.' }),
    jn('j_verz', 'Verzeichnis der Jugendlichen vorhanden', 'ju49'),
  ] }] },

  { id: 'ver', nr: '1', titel: 'Verantwortung und Aufgabenübertragung', kurz: 'Verantwortung', gruppen: [
    { punkte: [mc('v_wer', 'Wer ist für den Arbeitsschutz verantwortlich?', ['Arbeitgeber selbst', 'schriftlich übertragen', 'übertragen, nicht schriftlich'], 'as13_2', { mt: 'Übertragung von Aufgaben des Arbeitsschutzes', badOpt: ['übertragen, nicht schriftlich'], nach: 'Organigramm, schriftliche Bestellung, Arbeitsvertrag' })] },
    { titel: 'Arbeitgeber und Führungskräfte', punkte: [
      jn('v_kenn', 'kennen Aufgaben und Verantwortung', 'as3_2'), jn('v_qual', 'sind qualifiziert und fortgebildet', 'as3_2'),
      jn('v_weis', 'haben Weisungs- und Entscheidungsbefugnisse', 'as3_2'), jn('v_mittel', 'haben Zeit, Personal und Sachmittel', 'as3_2')] },
    { titel: 'Bei Übertragung', punkte: [
      jne('v_konk', 'Aufgabenbereich und Befugnisse sind konkret benannt', 'as13_2', { auto: nurSelbst }),
      jne('v_wahr', 'Arbeitgeber überwacht die Wahrnehmung', 'as3_1', { auto: nurSelbst, leit: 'Woran merken Sie, dass Ihre Führungskräfte sich um den Arbeitsschutz kümmern?' }),
      jne('v_erl', 'Arbeitgeber kontrolliert die Erledigung', 'as3_1', { auto: nurSelbst, leit: 'Wie prüfen Sie, ob festgelegte Maßnahmen umgesetzt wurden?' }),
      jne('v_korr', 'Arbeitgeber leitet Korrekturmaßnahmen ein', 'as3_1', { auto: nurSelbst })] }] },

  { id: 'asi', nr: '2', titel: 'Organisationspflichten nach ASiG', kurz: 'ASiG und ASA', gruppen: [
    betreuung('si', 'Sicherheitstechnische Betreuung', 'si5', 'si7'),
    betreuung('ba', 'Betriebsärztliche Betreuung', 'si2', 'si4'),
    { titel: 'Arbeitsschutzausschuss (ASA)', info: 'asa', punkte: [
      wahl('asa_anz', 'Sitzungen in den letzten 12 Monaten', ['0', '1', '2', '3', '4 oder mehr', 'entfällt'], 'si11', { mt: 'Arbeitsschutzausschuss: Anzahl der Sitzungen in den letzten 12 Monaten', bad: ['0', '1', '2', '3'], auto: c => ohneAsa(c) ? 'entfällt' : undefined }),
      mc('asa_teil', 'Teilnehmer', ['Arbeitgeber', 'Betriebsrat', 'Betriebsarzt', 'Sifa', 'Sicherheitsbeauftragte (falls bestellt)'], 'si11', { wenn: c => c.v('asa_anz') !== 'entfällt' }),
      jn('asa_prot', 'Protokolle liegen vor', 'si11', { hin: true, wenn: c => c.v('asa_anz') !== 'entfällt' }),
      jn('asa_zus', 'Zusammenarbeit von Sifa und Betriebsarzt', 'si10')] }] },

  { id: 'sib', nr: '3', titel: 'Sicherheitsbeauftragte und Kommunikation', kurz: 'Sicherheitsbeauftragte', gruppen: [
    { titel: 'Sicherheitsbeauftragte', info: 'sibe', punkte: [
      wahl('sb_gef', 'Ergibt die Gefährdungsbeurteilung eine besondere Gefährdung?', ['ja', 'nein', 'nicht beurteilt'], 'sg22', { wenn: c => c.an > 20 }),
      jne('sb_best', 'Sicherheitsbeauftragte bestellt', 'sg22', { feld: 'Anzahl', auto: c => c.an != null && (c.an <= 20 || (c.an < 50 && c.v('sb_gef') === 'nein')) ? 'entfällt' : undefined, tipp: 'Kann im Revisionsschreiben angesprochen, vom GAA aber nicht angeordnet werden.' }),
      jne('sb_br', 'BR/PR bei der Bestellung beteiligt', 'sg22', { auto: c => c.f.br === 'nein' || c.v('sb_best') === 'entfällt' ? 'entfällt' : undefined }),
      jne('sb_bed', 'Bedarf ermittelt', ['sg22', 'dv1_20'], { wenn: c => c.an >= 250 || (c.an > 20 && c.v('sb_gef') === 'ja'), tipp: 'Kriterien: Unfall- und Gesundheitsgefahren, räumliche, zeitliche und fachliche Nähe, Anzahl der Beschäftigten.' }),
      txt('sb_fort', 'Letzte Aus- oder Fortbildung', 'dv1_20', { ph: 'Jahr', wenn: c => c.v('sb_best') === 'ja', tipp: 'Richtwert 3 bis 5 Jahre, keine gesetzliche Frist.' })] },
    { titel: 'Kommunikation', punkte: [
      jn('k_weg', 'Beschäftigte wissen, wem sie Mängel melden', 'as16'),
      jn('k_nach', 'Gemeldete Mängel werden nachverfolgt und abgestellt', 'as3_1')] }] },

  { id: 'unt', nr: '4', titel: 'Unterweisung und Betriebsanweisungen', kurz: 'Unterweisung', gruppen: [
    { titel: 'Unterweisung', punkte: [
      txt('u_letzt', 'Letzte Unterweisung', 'as12_1', { ph: 'Datum oder Zeitraum' }),
      jn('u_vor', 'Vor Arbeitsaufnahme', ['as12_1', 'st6']),
      jn('u_jahr', 'Mindestens 1x jährlich', ['st6', 'bs12_1'], { tipp: '§ 12 ArbSchG nennt keine Jahresfrist. Sie folgt aus ArbStättV, BetrSichV und GefStoffV.' }),
      jn('u_jug', 'Jugendliche mindestens halbjährlich', 'ju29', { wenn: c => c.u18 > 0 }),
      jn('u_neu', 'Bei neuen Arbeitsmitteln oder geänderten Aufgaben', 'as12_1'),
      jn('u_spr', 'In verständlicher Sprache', 'st6'),
      jn('u_brand', 'Brandschutz enthalten', 'st6_3', { tipp: 'Brandverhütung, Verhalten im Brandfall, Fluchtwege und Notausgänge.' }),
      mc('u_dok', 'Dokumentation enthält', ['Thema', 'Teilnehmer', 'Datum', 'Unterweisender', 'tätigkeitsbezogen', 'Unterschrift'], 'bs12_1', { nach: 'Unterweisungsnachweis' })] },
    { titel: 'Betriebsanweisungen für Arbeitsmittel (Stichprobe)', liste: { id: 'l_ba', start: 3, felder: [['name', 'Arbeitsmittel'], ['bereich', 'Bereich'], ['wahl', ['vorhanden', 'fehlt', 'Herstelleranleitung']]], bad: 'fehlt', titel: 'Betriebsanweisung', recht: ['bs12_2'] } }] },

  { id: 'gef', nr: '5', titel: 'Gefahrstoffe', gruppen: [
    { punkte: [wahl('g_da', 'Werden Gefahrstoffe verwendet?', ['ja', 'nein', 'nur geringe Gefährdung'], [], { leit: 'Womit reinigen, entfetten, kleben oder lackieren Sie? Wer benutzt das, wie oft und wie lange?', tipp: 'Geringe Gefährdung nur, wenn alles zusammenkommt: Stoff nicht besonders gefährlich, geringe Menge, kurze und niedrige Exposition (auch über die Haut), unkritische Arbeitsbedingungen. Zusätzlich müssen die Maßnahmen nach § 8 GefStoffV ausreichen (§ 6 Abs. 13 GefStoffV, TRGS 400 Nr. 6.2). Bei CMR-Stoffen der Kategorie 1A oder 1B nicht als gering ansehen.' })] },
    { titel: 'Verzeichnis und Unterlagen', wenn: c => c.v('g_da') !== 'nein', punkte: [
      jne('g_verz', 'Gefahrstoffverzeichnis vorhanden', 'gs6_12', { feld: 'Stand', auto: c => c.v('g_da') === 'nur geringe Gefährdung' ? 'entfällt' : undefined }),
      mc('g_ang', 'Pflichtangaben im Verzeichnis', ['Bezeichnung', 'Einstufung (H-Sätze)', 'Mengenbereiche', 'Arbeitsbereiche', 'Verweis auf SDB'], 'gs6_12', { wenn: c => c.v('g_verz') === 'ja' }),
      mc('g_sdb', 'Sicherheitsdatenblätter', ['vorhanden', 'aktuell', 'für Beschäftigte zugänglich'], 'gs14_1'),
      jn('g_sub', 'Ersatzstoffprüfung durchgeführt', 'gs6_1', { leit: 'Haben Sie geprüft, ob es weniger gefährliche Stoffe gibt?' }),
      jn('g_lag', 'Lagerung geregelt', 'gs8_5', { tipp: 'Gefahrstoffschrank, Auffangwanne, Zusammenlagerung, keine Lebensmittelbehälter.' })] },
    { titel: 'Betriebsanweisung und Unterweisung', wenn: c => !/^(nein|nur geringe)/.test(c.v('g_da') || ''), punkte: [
      mc('g_ba', 'Betriebsanweisungen', ['vorhanden', 'aktuelle Symbole'], 'gs14_1', { feld: 'Stand', tipp: 'Muster sind bei der BG erhältlich.' }),
      mc('g_unt', 'Unterweisung', ['vor Arbeitsaufnahme', '1x jährlich', 'mündlich', 'anhand der Betriebsanweisung'], 'gs14_2'),
      jn('g_tox', 'Arbeitsmedizinisch-toxikologische Beratung enthalten', 'gs14_2'),
      mc('g_dok', 'Unterweisung dokumentiert', ['Inhalt', 'Zeitpunkt', 'Unterschrift'], 'gs14_2', { feld: 'Stand' })] },
    { titel: 'CMR-Stoffe', wenn: c => c.v('g_da') !== 'nein', punkte: [
      wahl('g_cmr', 'CMR-Stoffe der Kategorie 1A oder 1B vorhanden?', ['ja', 'nein', 'unbekannt'], [], { tipp: ['Zählt hier (Kategorie 1A/1B): H350 und H350i krebserzeugend, H340 keimzellmutagen, H360 (auch mit F, D) reproduktionstoxisch. Kategorie 2 (H351, H341, H361) zählt hier nicht.',
        'Häufige Beispiele 1A/1B: Benzin (Werkstatt, Tankstelle, Gartengeräte), Chrom(VI)-Verbindungen (Galvanik, alte Korrosionsschutzanstriche), Cobalt (Hartmetall, Werkzeugschleiferei), Formaldehyd (Labor, Desinfektion), Asbest (Abbruch, Sanierung), Blei (Lötzinn, Batterien, alte Anstriche), NMP (Abbeizer, Beschichtungen), Borsäure und Borate (Galvanik, Flussmittel).',
        'Nur Kategorie 2, also hier „nein“: Diesel, MDI (Bauschaum, PU-Kleber), Dichlormethan, Toluol (Verdünner, Lacke), n-Hexan (Klebstoffe, Entfetter), Styrol (Polyesterharz, Spachtelmasse).',
        'Bei Gemischen entscheidet der Gehalt. Maßgeblich ist das aktuelle Sicherheitsdatenblatt, Abschnitt 2.'] }),
      jne('g_exp', 'Expositionsverzeichnis bei gefährdender Exposition', 'gs10a', { wenn: c => c.v('g_cmr') === 'ja' }),
      jne('g_40', 'Aufbewahrung 40 Jahre (krebserzeugend, keimzellmutagen)', 'gs10a', { wenn: c => c.v('g_cmr') === 'ja' }),
      jne('g_5', 'Aufbewahrung 5 Jahre (reproduktionstoxisch)', 'gs10a', { wenn: c => c.v('g_cmr') === 'ja' })] },
    { titel: 'Gefahrstoffe für die Begehung (Stichprobe)', wenn: c => !/^(nein|nur geringe)/.test(c.v('g_da') || ''), liste: { id: 'l_gs', start: 1, felder: [['name', 'Gefahrstoff'], ['bereich', 'Bereich'], ['wahl', ['Betriebsanweisung vorhanden', 'fehlt']]], bad: 'fehlt', titel: 'Betriebsanweisung für Gefahrstoff', recht: ['gs14_1'] } }] },

  { id: 'med', nr: '6', titel: 'Arbeitsmedizinische Vorsorge', kurz: 'Vorsorge', gruppen: [
    { punkte: [mc('m_anl', 'Vorsorgeanlässe im Betrieb', ['Lärm', 'Bildschirmarbeit', 'Atemschutz', 'Feuchtarbeit', 'Gefahrstoffe', 'Schweißrauch', 'weitere'], 'am3', { info: 'vorsorge' })] },
    { titel: 'Ermittlung', punkte: [
      jn('m_gbu', 'Bedarf auf Grundlage der Gefährdungsbeurteilung ermittelt', 'am3'),
      jn('m_ba', 'Betriebsarzt beteiligt', 'am3'),
      jn('m_ap', 'Arbeitsplatzbezogen: Vorsorge passt zur Tätigkeit der einzelnen Person', 'am3', { leit: 'Woher wissen Sie, welche Vorsorge ein bestimmter Mitarbeiter braucht?', tipp: 'Zwei Personen mit unterschiedlichen Tätigkeiten in der Kartei vergleichen.' })] },
    { titel: 'Umsetzung', punkte: [
      jne('m_pf', 'Pflichtvorsorge vor Aufnahme der Tätigkeit veranlasst', 'am4'),
      jne('m_an', 'Angebotsvorsorge regelmäßig angeboten, auch nach Ablehnung', 'am5'),
      jn('m_wu', 'Beschäftigte kennen die Wunschvorsorge', 'am5a'),
      jne('m_fr', 'Fristen eingehalten', 'amr', { tipp: 'Zweite Vorsorge spätestens nach 12 Monaten, bei Feuchtarbeit und sensibilisierenden Stoffen nach 6, danach höchstens alle 36 Monate.' })] },
    { titel: 'Vorsorgekartei und Bescheinigungen', punkte: [
      jn('m_kart', 'Vorsorgekartei vorhanden', 'am3_4'),
      mc('m_kang', 'Angaben in der Kartei', ['Datum', 'Art', 'Anlass'], 'am3_4', { wenn: c => c.v('m_kart') !== 'nein' }),
      jn('m_bef', 'Kartei enthält keine Befunde', 'am3_4b', { wenn: c => c.v('m_kart') !== 'nein', tipp: 'Vorsorge ist keine Eignungsuntersuchung. „G25 für Staplerfahrer“ ist eine typische Verwechslung.' }),
      wahl('m_besch', 'Vorsorgebescheinigungen', ['eingesehen', 'vorhanden, nicht eingesehen', 'nicht vorhanden', 'entfällt'], 'am6', { leit: 'Können Sie mir für zwei, drei Personen die Bescheinigung zeigen?', tipp: ['Der Arzt stellt die Bescheinigung dem Beschäftigten und dem Arbeitgeber aus. Sie enthält Datum, Anlass und nächsten Termin, aber keine Befunde.', 'Pflicht des Arbeitgebers ist die Vorsorgekartei. Fehlen nur die Bescheinigungen, wird das deshalb nicht automatisch als Mangel geführt. Fehlt beides, ist nicht belegt, dass die Vorsorge stattgefunden hat.', 'Stichprobe: Datum und Anlass mit der Kartei vergleichen.'] })] }] },

  { id: 'eh', nr: '7', titel: 'Erste Hilfe und Unfälle', kurz: 'Erste Hilfe', gruppen: [
    { titel: 'Erste Hilfe', info: 'ersthelfer', punkte: [
      jn('e_zust', 'Zuständigkeiten und Vorgehen im Notfall festgelegt', 'as10_1'),
      mc('e_not', 'Notfallmaßnahmen', ['geplant', 'bekannt', 'geübt'], 'as10_1'),
      wahl('e_art', 'Betriebsart', ['Verwaltung/Handel', 'sonstiger Betrieb'], []),
      txt('e_anz', 'Anzahl Ersthelfer', ['as10_2', 'dv1_26'], { num: true, ph: 'Anzahl' }),
      jn('e_immer', 'Betrieb sorgt dafür, dass immer genug Ersthelfer anwesend sind', ['as10_2', 'dv1_26'], { leit: 'Wie stellen Sie sicher, dass auch in der Spätschicht oder Urlaubszeit ein Ersthelfer da ist?' }),
      jn('e_fort', 'Fortbildung in der Regel alle 2 Jahre', ['as10_2', 'dv1_26'])] },
    { titel: 'Unfälle', punkte: [
      txt('f_letzt', 'Letzter meldepflichtiger Unfall', 'sg193', { ph: 'Datum oder „keiner bekannt“', tipp: 'Meldepflichtig bei mehr als 3 Tagen Arbeitsunfähigkeit.' }),
      mc('f_anz', 'Innerhalb von 3 Tagen angezeigt bei', ['BG', 'GAA (Durchschrift)', 'entfällt'], 'sg193'),
      jn('f_erf', 'Unfälle werden erfasst', 'as6_2'),
      jn('f_eh', 'Erste-Hilfe-Leistungen dokumentiert', 'dv1_24', { nach: 'Meldeblock, Verbandbuch' }),
      jne('f_gbu', 'Gefährdungsbeurteilung nach dem Unfall überprüft', 'as3_1'),
      jn('f_bei', 'Beinahe-Unfälle werden erfasst und ausgewertet', [], { hin: true })] }] },

  { id: 'bra', nr: '8', titel: 'Brandschutz und Räumung', kurz: 'Brandschutz', gruppen: [{ info: 'brand', punkte: [
    jn('b_help', 'Brandschutzhelfer benannt', ['as10_2', 'a22'], { feld: 'Anzahl', feldNum: true }),
    jn('b_ausb', 'Ausbildung mit praktischer Löschübung', 'a22', { feld: 'Jahr', tipp: 'Abstände von 2 bis 5 Jahren gelten bei normaler Brandgefährdung als bewährt.' }),
    jn('b_immer', 'Betrieb sorgt dafür, dass immer genug anwesend sind', 'a22'),
    jn('b_evak', 'Beschäftigte für die Evakuierung benannt', 'as10_2'),
    wahl('b_plan', 'Flucht- und Rettungsplan vorhanden', ['ja', 'nein', 'nicht erforderlich'], ['st4_4', 'a23'], { bad: ['nein'] }),
    wahl('b_ueb', 'Räumungsübung durchgeführt', ['ja', 'nein', 'nicht erforderlich'], ['st4_4', 'a23'], { bad: ['nein'], feld: 'Jahr', auto: c => c.v('b_plan') === 'nicht erforderlich' ? 'nicht erforderlich' : undefined })] }] },

  { id: 'fre', nr: '9', titel: 'Fremdfirmen und Leiharbeit', kurz: 'Fremdfirmen', gruppen: [
    { titel: 'Fremdfirmen', punkte: [
      wahl('ff_da', 'Fremdfirmen im Betrieb?', JN, [], { leit: 'Morgen kommt ein Elektriker zu Ihnen. Was passiert, bevor er anfängt?' }),
      ...[jn('ff_ver', 'Betrieb vergewissert sich, dass Fremdfirmen die Gefahren vor Ort kennen', 'as8_2', { nach: 'Einweisung, Flyer, Anmeldung' }),
        jn('ff_inf', 'Gegenseitig über Gefahren informiert', 'as8_1'),
        jn('ff_abs', 'Schutzmaßnahmen abgestimmt, auch in den Gefährdungsbeurteilungen', ['as8_1', 'bs13']),
        jne('ff_koo', 'Koordinator bei erhöhter Gefährdung bestellt', ['bs13', 'gs15']),
        jn('ff_ans', 'Ansprechperson im Betrieb bekannt', [], { hin: true })].map(p => ({ ...p, wenn: c => c.v('ff_da') === 'ja' }))] },
    { titel: 'Leiharbeit', punkte: [
      wahl('la_da', 'Leiharbeit im Betrieb?', JN, []),
      ...[jn('la_unt', 'Unterweisung durch den Einsatzbetrieb', 'as12_2', { nach: 'Unterweisungsnachweis' }),
        jn('la_gbu', 'Einsatz in der eigenen Gefährdungsbeurteilung berücksichtigt', ['as5', 'au11']),
        jne('la_psa', 'PSA vorhanden', 'au11'), jne('la_vor', 'Arbeitsmedizinische Vorsorge geregelt', ['am3', 'au11']),
        jn('la_ver', 'Arbeitsschutzvereinbarung mit dem Verleiher', [], { hin: true })].map(p => ({ ...p, wenn: c => c.v('la_da') === 'ja' }))] }] },

  { id: 'pru', nr: '10', titel: 'Prüfung der Arbeitsmittel', kurz: 'Arbeitsmittel', gruppen: [
    { titel: 'Allgemein', punkte: [
      jn('p_sys', 'System zur Überwachung der Prüffristen', 'bs3_6', { nach: 'Prüfliste, Excel' }),
      jn('p_fri', 'Prüffristen in der Gefährdungsbeurteilung festgelegt', 'bs3_6'),
      jn('p_bef', 'Prüfer sind befähigte Personen', 'bs2_6', { leit: 'Wer prüft bei Ihnen die Leitern, und warum gerade diese Person?', tipp: 'Berufsausbildung, Berufserfahrung und zeitnahe Tätigkeit müssen zusammen vorliegen.' }),
      jn('p_dok', 'Prüfungen dokumentiert', 'bs14')] },
    { titel: 'Arbeitsmittel im Betrieb', mittel: true }] },

  { id: 'gbu', nr: '11', titel: 'Gefährdungsbeurteilung', gruppen: (() => {
    const da = c => c.v('gb_da') !== 'nein';
    return [
      { punkte: [wahl('gb_da', 'Liegt eine Gefährdungsbeurteilung vor?', ['ja', 'teilweise', 'nein'], ['as5', 'as6'], { mt: 'Gefährdungsbeurteilung', bad: ['teilweise', 'nein'] }),
        { id: 'gb_fehl', t: 'Für welche Bereiche fehlt sie?', typ: 'multi', bereiche: true, opt: [], recht: ['as5'], wenn: c => c.v('gb_da') === 'teilweise' }] },
      { titel: 'Eingesehene Gefährdungsbeurteilungen', wenn: da, liste: { id: 'l_gb', start: 2, felder: [['name', 'Bezeichnung'], ['bereich', 'Bereich'], ['datum', 'Datum']] } },
      { titel: 'Prozess', wenn: da, punkte: [jn('gb_sys', 'Gefährdungen systematisch ermittelt', 'as5'), mc('gb_bet', 'Beteiligt', ['Betriebsarzt', 'Sifa', 'BR/PR', 'Beschäftigte'], 'as5'), jn('gb_zus', 'Zuständigkeiten festgelegt', 'as3_2')] },
      { titel: 'Ermittlung', wenn: da, punkte: [jn('gb_alle', 'Alle Arbeitsbereiche und Tätigkeiten erfasst', 'as5'), jn('gb_zust', 'Alle Betriebszustände erfasst (Störung, Wartung, Reinigung)', 'as5'), jn('gb_psy', 'Psychische Belastung berücksichtigt', 'as5_psy'), jn('gb_ris', 'Risiko bewertet', 'as5')] },
      { titel: 'Maßnahmen', wenn: da, punkte: [jn('gb_gee', 'Geeignet', 'as3_1', { leit: 'Zeigen Sie mir bitte an einem Beispiel, wie aus einer Gefährdung eine Maßnahme geworden ist und ob sie gewirkt hat.' }), jn('gb_top', 'Rangfolge eingehalten (TOP-Prinzip)', 'as4'), jn('gb_ver', 'Fristen und Verantwortliche festgelegt', 'as3_2'), jn('gb_ums', 'Umgesetzt', 'as3_1'), jn('gb_wir', 'Wirksamkeit geprüft', 'as3_1')] },
      { titel: 'Dokumentation und Fortschreibung', wenn: da, punkte: [mc('gb_dok', 'Dokumentation enthält', ['Ergebnis der Beurteilung', 'Maßnahmen', 'Ergebnis der Überprüfung'], 'as6'), jn('gb_pla', 'Dokumentation plausibel', 'as6'), jn('gb_reg', 'Regelmäßig aktualisiert', 'as3_1'), jn('gb_anl', 'Anlassbezogen aktualisiert (Unfälle, neue Maschinen, neue Verfahren)', 'as3_1')] },
      { titel: 'Besondere Personengruppen', wenn: da, punkte: [
        jn('gb_mu', 'Mutterschutz für jede Tätigkeit beurteilt', 'mu10', { tipp: 'Auch ohne schwangere Beschäftigte und ohne Frauen im Betrieb erforderlich.' }),
        jne('gb_jug', 'Jugendliche berücksichtigt', 'ju28', { auto: c => c.u18 === 0 ? 'entfällt' : undefined }),
        jne('gb_ffa', 'Fremdfirmen, Leiharbeit, Praktikanten berücksichtigt', 'as5', { auto: c => c.v('ff_da') === 'nein' && c.v('la_da') === 'nein' ? 'entfällt' : undefined })] },
      { titel: 'Gesamtergebnis', info: 'gbu', punkte: [wahl('gb_erg', 'Bewertung nach LV 59', ['angemessen', 'nicht angemessen', 'nicht durchgeführt'], [], { ohneNotiz: false })] },
    ];
  })() },

  { id: 'exs', nr: '12', titel: 'Explosionsschutz', gruppen: [
    { punkte: [wahl('x_da', 'Kann explosionsfähige Atmosphäre entstehen?', ['ja', 'nein', 'unklar'], [], { tipp: 'Typisch: Lackiererei, Schreinerei (Holzstaub), Bäckerei (Mehlstaub), Tanklager, Ladestation für Stapler je nach Batterietyp und Lüftung.' })] },
    { titel: 'Explosionsschutzdokument', wenn: c => c.v('x_da') !== 'nein', punkte: [
      jn('x_dok', 'Explosionsschutzdokument vorhanden', 'gs6_9'),
      mc('x_inh', 'Inhalt', ['Gefährdungen bewertet', 'Schutzmaßnahmen festgelegt', 'Zonen eingeteilt und dokumentiert'], 'gs6_9', { wenn: c => c.v('x_dok') !== 'nein' }),
      { id: 'x_ber', t: 'Betrachtete Bereiche', typ: 'multi', bereiche: true, opt: [], recht: ['gs6_9'] }] },
    { titel: 'Prüfungen', wenn: c => c.v('x_da') !== 'nein', punkte: [
      jne('x_vor', 'Vor Inbetriebnahme und nach prüfpflichtigen Änderungen', 'ex4'),
      jne('x_6', 'Gesamte Anlage alle 6 Jahre', 'ex51'),
      wahl('x_konz', 'Instandhaltungskonzept statt der 1- und 3-jährlichen Prüfungen', JN, [], { tipp: 'Nach Anhang 2 Abschnitt 3 Nr. 5.4 BetrSichV zulässig.' }),
      jne('x_3', 'Geräte, Schutzsysteme und Sicherheitseinrichtungen alle 3 Jahre', 'ex52', { auto: c => c.v('x_konz') === 'ja' ? 'entfällt' : undefined }),
      jne('x_1', 'Lüftung, Gaswarnung und Inertisierung jährlich', 'ex53', { auto: c => c.v('x_konz') === 'ja' ? 'entfällt' : undefined }),
      jne('x_bef', 'Prüfer erfüllen die besonderen Anforderungen', 'ex3')] }] },
];

/* [Schlüssel, Name, Monate für die Markierung (0 = keine), Frist, Rechtsgrundlagen, Stufe, Quelle] */
const STUFEN = {
  h: ['Gesetzliche Höchstfrist', 'Kürzer ist möglich, länger ist nicht zulässig, auch nicht mit Begründung.'],
  d: ['DGUV Vorschrift', 'Für Mitgliedsbetriebe der BG bindend, durchgesetzt wird sie von der BG. Staatlich gelten § 3 Abs. 6 und § 14 BetrSichV.'],
  t: ['Technische Regel', 'Wer sie einhält, erfüllt insoweit die Verordnung. Eine andere Frist ist möglich, wenn sie genauso sicher und begründet ist.'],
  r: ['Richtwert', 'Orientierung. Der Betrieb legt die Frist selbst fest und begründet Abweichungen.'],
  k: ['Keine feste Frist', 'Der Betrieb muss die Frist selbst festlegen und begründen.'],
};
const FRISTWAHL = ['wie angegeben oder kürzer', 'länger, begründet', 'länger, nicht begründet', 'nicht festgelegt'];
const MITTEL = [
  ['elf', 'Elektrische Anlagen, ortsfest', 48, 'alle 4 Jahre', ['bs3_6', 'bs14', 'dv3'], 'r', 'Durchführungsanweisung zu § 5 DGUV Vorschrift 3, Tabelle 1A'],
  ['elv', 'Elektrische Betriebsmittel, ortsveränderlich', 6, 'alle 6 Monate, Baustelle 3. Bei unter 2 % Fehlerquote bis 1 Jahr, im Büro bis 2 Jahre. Darüber hinaus nur mit besonderer Begründung', ['bs3_6', 'bs14', 'dv3'], 'r', 'Durchführungsanweisung zu § 5 DGUV Vorschrift 3, Tabelle 1B'],
  ['lei', 'Leitern und Tritte', 12, 'nach Nutzung und Beanspruchung, üblich ist jährlich', ['bs3_6', 'bs14', 't2121'], 'k', 'TRBS 2121 Teil 2 und DGUV Information 208-016 nennen keinen Zeitraum'],
  ['reg', 'Regale', 12, 'jährlich', ['bs3_6', 'bs14', 't1201'], 't', 'TRBS 1201 Anhang 4 (Beispiel für bewährte Frist), ebenso DIN EN 15635'],
  ['sta', 'Gabelstapler, Flurförderzeuge', 12, 'mindestens jährlich', ['bs3_6', 'bs14', 't1201', 'dv68'], 'd', '§ 37 DGUV Vorschrift 68, ebenso TRBS 1201 Anhang 4 (bewährte Frist)'],
  ['ans', 'Anschlag- und Lastaufnahmemittel', 12, 'jährlich, Rundstahlketten und Hebebänder mit vulkanisierter Umhüllung zusätzlich alle 3 Jahre', ['bs3_6', 'bs14', 't1201'], 't', 'TRBS 1201 Anhang 4 (Beispiel für bewährte Frist)'],
  ['win', 'Winden, Hebezeuge, Kettenzüge', 12, 'mindestens jährlich', ['bs3_6', 'bs14', 'dv54'], 'd', '§ 23 Abs. 2 DGUV Vorschrift 54'],
  ['heb', 'Hebebühnen, Hubarbeitsbühnen', 12, 'jährlich', ['bs3_6', 'bs14', 't1201'], 't', 'TRBS 1201 Anhang 4 (Beispiel für bewährte Frist)'],
  ['tor', 'Kraftbetätigte Türen und Tore', 12, 'vor Inbetriebnahme und mindestens jährlich', ['a17'], 't', 'ASR A1.7 Abschnitt 10.2'],
  ['feu', 'Feuerlöscher', 24, 'mindestens alle 2 Jahre', ['a22f'], 't', 'ASR A2.2 Abschnitt 7.5.2'],
  ['psa', 'PSA gegen Absturz', 12, 'nach Bedarf, mindestens alle 12 Monate', ['as3_1', 'dr198'], 'r', 'DGUV Regel 112-198'],
  ['abs', 'Absauganlagen', 36, 'mindestens alle 3 Jahre, bei Stäuben jährlich', ['gs7_7'], 'h', '§ 7 Abs. 7 und Anhang I GefStoffV'],
  ['kra', 'Krane', 12, 'mindestens jährlich, bestimmte Krane zusätzlich durch Prüfsachverständige', ['bsan3'], 'h', 'Anhang 3 Abschnitt 1 BetrSichV'],
  ['auf', 'Aufzüge', 12, 'Hauptprüfung höchstens 2 Jahre, dazwischen Zwischenprüfung, beides ZÜS', ['bs16'], 'h', 'Anhang 2 Abschnitt 2 BetrSichV'],
  ['dru', 'Druckbehälter', 60, 'ZÜS bei mehr als 1.000 bar × Liter: innen 5, Festigkeit 10 Jahre, je nach Behälter außen 2 Jahre', ['bs16'], 'h', 'Anhang 2 Abschnitt 4 BetrSichV'],
  ['mas', 'Maschinen allgemein, z. B. Pressen', 0, 'nach Gefährdungsbeurteilung und Hersteller. Für Pressen mit Eingriff in den Gefahrenbereich hat sich jährlich bewährt', ['bs3_6', 'bs14'], 'k', '§ 3 Abs. 6 BetrSichV, für Pressen TRBS 1201 Anhang 4'],
];

/* Vierter Wert: fester Schlüssel für Verknüpfungen, nicht ändern */
const MERKLISTE = [
  ['Verkehrs- und Fluchtwege', 'frei, gekennzeichnet, Notausgänge leicht zu öffnen', ['as3_1', 'st4_4'], 'weg'],
  ['Brandschutz', 'Feuerlöscher zugänglich, gekennzeichnet, geprüft', ['as10_1', 'a22f'], 'bra'],
  ['Maschinen', 'Schutzeinrichtungen vorhanden und wirksam, Prüfnachweise', ['bs14'], 'mas'],
  ['Gefahrstoffe', 'Kennzeichnung, Lagerung, Auffangwannen', ['gs8_5'], 'gef'],
  ['Ex-Bereiche', 'Warnzeichen, Zündquellen, geeignete Geräte', ['gs6_9'], 'exs'],
  ['PSA', 'vorhanden, geeignet, wird getragen', ['as3_1'], 'psa'],
  ['Lager und Regale', 'Belastungsangaben, Schäden, Prüfung', ['bs14', 't1201'], 'lag'],
  ['Leitern und Tritte', 'Zustand, Prüfung', ['bs14', 't2121'], 'lei'],
  ['Erste Hilfe', 'Verbandkasten vollständig, Aushang', ['as10_1'], 'eh'],
  ['Arbeitsumgebung', 'Beleuchtung, Lärm, Lüftung, Ordnung', ['as3_1'], 'umg'],
];

/* Kategorien des Kompendiums, nach Anfang des Schlüssels */
const KATEGORIEN = [['as', 'Arbeitsschutzgesetz'], ['si', 'Betreuung und ASA'], ['dv2', 'Betreuung und ASA'], ['sg22', 'Sicherheitsbeauftragte'], ['dv1_20', 'Sicherheitsbeauftragte'], ['sg193', 'Erste Hilfe und Unfälle'], ['dv1', 'Erste Hilfe und Unfälle'], ['st', 'Arbeitsstätte und Brandschutz'], ['a17', 'Arbeitsmittel'], ['a2', 'Arbeitsstätte und Brandschutz'], ['bs', 'Arbeitsmittel'], ['t', 'Arbeitsmittel'], ['dv3', 'Arbeitsmittel'], ['dv68', 'Arbeitsmittel'], ['dv54', 'Arbeitsmittel'], ['dr198', 'Arbeitsmittel'], ['gs', 'Gefahrstoffe'], ['am', 'Arbeitsmedizinische Vorsorge'], ['ju', 'Besondere Personengruppen'], ['mu', 'Besondere Personengruppen'], ['au', 'Besondere Personengruppen'], ['ex', 'Explosionsschutz']];
