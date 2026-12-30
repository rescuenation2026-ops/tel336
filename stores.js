// Sobald die Apps freigegeben sind: hier die Store-Adressen eintragen. Dann werden aus den Hinweisen echte Knöpfe.
const STORES = { apple: '', google: '' };
for (const f of document.querySelectorAll('[data-store]')) {
  const url = STORES[f.dataset.store]; if (!url) continue;
  const en = f.parentElement.dataset.sprache === 'en', a = document.createElement('a'), k = document.createElement('small');
  a.className = 'store'; a.href = url; a.rel = 'noopener';
  k.textContent = f.dataset.store === 'apple' ? (en ? 'Download on the' : 'Laden im') : (en ? 'Get it on' : 'Jetzt bei');
  a.append(k, f.dataset.store === 'apple' ? 'App Store' : 'Google Play'); f.replaceWith(a);
}
