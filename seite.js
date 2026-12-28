{ const g = i => document.getElementById(i), e = n => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  // Jeder vierte Anrufer wird zum Auftrag; 52 Wochen im Jahr.
  const r = () => { const w = +g('w').value, n = +g('n').value; g('wo').textContent = e(w); g('no').textContent = n; g('s').textContent = e(w * n * 52 / 4); };
  for (const i of ['w', 'n']) g(i).addEventListener('input', r); r(); }
{ const g = i => document.getElementById(i), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = { sanitaer: ['Muster Sanitär', 'Bei uns läuft Wasser unter der Spüle raus!', 'Das ist dringend. Können Sie den Haupthahn zudrehen? Und wie ist Ihre Adresse?', 'Hahn ist zu. Birkenweg 4, Lindner.', 'Danke, Frau Lindner. Ich melde das sofort. Sie bekommen schnell einen Rückruf.', 'Dringend: Rohrbruch, Lindner, Birkenweg 4'],
    auto: ['Muster Automobile', 'Ist der blaue Kombi noch da?', 'Das klärt mein Chef sicher mit Ihnen. Möchten Sie gleich einen Termin zur Probefahrt?', 'Ja, am Samstag, wenn das geht.', 'Samstag um 10 Uhr ist frei. Ich trage Sie ein. Wie ist Ihr Name?', 'Probefahrt Samstag 10 Uhr, blauer Kombi'],
    maler: ['Muster Malerbetrieb', 'Ich brauche ein Angebot für drei Zimmer.', 'Gern. Wie groß sind die Zimmer ungefähr, und wo ist die Wohnung?', 'Etwa 60 Quadratmeter, Am Anger 11.', 'Donnerstag um 14 Uhr wäre frei für das Aufmaß. Passt das?', 'Aufmaß Donnerstag 14 Uhr, 3 Zimmer, Am Anger 11'],
    friseur: ['Muster Friseur', 'Haben Sie morgen noch was frei? Waschen und schneiden.', 'Morgen um 11 oder um 15 Uhr. Was passt Ihnen besser?', 'Um 15 Uhr.', 'Ist eingetragen. Auf welchen Namen?', 'Morgen 15 Uhr, waschen und schneiden'] };
  let lauf = 0, zeilen = [], warte;
  const zeile = (k, t) => { const p = document.createElement('p'); p.className = k; p.textContent = t; g('verlauf').append(p); g('verlauf').scrollTop = 1e5; };
  const spiel = async sofort => { const n = ++lauf, d = G[g('art').value], name = g('betrieb').value.trim() || d[0]; self.speechSynthesis?.cancel(); g('kopfname').textContent = name; g('verlauf').replaceChildren();
    zeilen = [['ki', `Guten Tag, hier ist der KI-Assistent von ${name}. Worum geht es?`], ['er', d[1]], ['ki', d[2]], ['er', d[3]], ['ki', d[4]], ['zettel', 'In der App: ' + d[5]]];
    for (const [k, t] of zeilen) { if (n !== lauf) return; zeile(k, t); if (!sofort && !ruhig) await new Promise(r => setTimeout(r, 900)); } if (sofort) g('verlauf').scrollTop = 0; };
  g('probeform').addEventListener('submit', e => { e.preventDefault(); spiel(); });
  g('art').addEventListener('change', () => spiel());
  g('betrieb').addEventListener('input', () => { clearTimeout(warte); warte = setTimeout(() => spiel(true), 500); });
  if (!self.speechSynthesis) g('hoeren').hidden = true;
  g('hoeren').addEventListener('click', () => { const s = speechSynthesis; if (s.speaking) { s.cancel(); return; } for (const [k, t] of zeilen.slice(0, 5)) { const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.pitch = k === 'ki' ? 1.05 : .8; u.rate = 1.05; const v = s.getVoices().find(x => x.lang.startsWith('de')); if (v) u.voice = v; s.speak(u); } });
  spiel(true); }
// Am Handy bleibt der Knopf unten stehen, sobald kein großer Knopf mehr zu sehen ist.
{ const l = document.getElementById('leiste'), sicht = new Set();
  if (l && 'IntersectionObserver' in self) { const b = new IntersectionObserver(es => { for (const x of es) x.isIntersecting ? sicht.add(x.target) : sicht.delete(x.target); l.hidden = sicht.size > 0; });
    for (const k of document.querySelectorAll('main .btn.gross')) b.observe(k); } }