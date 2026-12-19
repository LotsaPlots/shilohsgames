// Visitor counter for Shiloh's Games. Every page loads this one file.
// It uses GoatCounter (goatcounter.com): no cookies, no ads.
//
// The code below is the site's GoatCounter account name. It is
// the first part of the stats page address: CODE.goatcounter.com
// Leave it empty ('') to turn the counter off.
const GOATCOUNTER_CODE = 'shilohsgames';

if (GOATCOUNTER_CODE) {
  window.goatcounter = {
    // Count /games/x/, /games/x/index.html and /games/x/?anything as the same page.
    path: () => location.pathname.replace(/index\.html$/, '')
  };
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.head.appendChild(s);
}
