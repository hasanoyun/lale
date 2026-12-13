// Smart store link for social bios: /lale/tt/, /lale/ig/, /lale/yt/ (TR)
// and /lale/tt-en/, /lale/ig-en/, /lale/yt-en/ (global).
// iOS → App Store with a campaign token, Android → Google Play with a
// referrer, anything else → a page with both buttons. Nothing is stored.
var LALE = {
  iosId: '6844725983',
  androidId: 'com.lalegame.puzzle',
  // App Store Connect → App Analytics → Sources → Campaigns → "Generate link":
  // copy the pt= value here. Without it Apple does not attribute ct= campaigns.
  providerToken: ''
};

function laleLinks(source, market) {
  var ct = source + '_' + market;
  var ios = 'https://apps.apple.com/app/id' + LALE.iosId + '?mt=8&ct=' + ct +
    (LALE.providerToken ? '&pt=' + LALE.providerToken : '');
  var ref = encodeURIComponent('utm_source=' + source + '&utm_medium=social&utm_campaign=' + market);
  var android = 'https://play.google.com/store/apps/details?id=' + LALE.androidId + '&referrer=' + ref;
  return { ios: ios, android: android };
}

function laleGo(source, market) {
  var l = laleLinks(source, market);
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  document.getElementById('ios').href = l.ios;
  document.getElementById('android').href = l.android;
  if (isIOS) location.replace(l.ios);
  else if (isAndroid) location.replace(l.android);
}
