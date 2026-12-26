/* Only in the website version: keeps the app on the device for use with no internet, and offers to install it. */
{
  const app = matchMedia('(display-mode:standalone)').matches || navigator.standalone, ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1), spots = [...document.querySelectorAll('.install')]; let ask = null;
  const show = on => spots.forEach(s => { s.hidden = !on; }), say = t => spots.forEach(s => { s.querySelector('p').textContent = t; });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; show(true); });
  addEventListener('appinstalled', () => { ask = null; show(true); spots.forEach(s => { s.querySelector('button').hidden = true; }); say('Installed. Open it from your home screen.'); });
  spots.forEach(s => { s.querySelector('button').onclick = async () => {
    if (!ask) return say('Tap the Share button of the browser, then choose "Add to Home Screen".');
    const e = ask; ask = null; e.prompt(); if ((await e.userChoice).outcome !== 'accepted') show(false);
  }; });
  if (ios && !app) show(true);
  navigator.serviceWorker?.register('sw.js').catch(() => {});
  navigator.serviceWorker?.ready.then(() => { const p = document.getElementById('offline'); if (p) p.textContent = 'This app is saved on this device and also works with no internet.'; });
}
