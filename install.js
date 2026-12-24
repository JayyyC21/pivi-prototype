/* Hướng dẫn cài demo thành app toàn màn hình (24/12, anh Thành).
   Mở link/QR trên điện thoại → hiện đúng hướng dẫn cho iOS (Safari) hoặc Android (Chrome).
   Đã mở dạng app (standalone) hoặc trên máy tính thì không hiện.
   Xem thử trên máy tính: thêm ?guide=ios | ?guide=ios-other | ?guide=android | ?guide=android-other vào link. */
(function () {
  var ua = navigator.userAgent || '';
  var q = new URLSearchParams(location.search).get('guide');
  var standalone = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || (window.matchMedia && matchMedia('(display-mode: fullscreen)').matches);
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|Line\/|Zalo|Messenger|MicroMessenger|TikTok|musical_ly|Telegram|LinkedInApp|Snapchat/i.test(ua);
  var iosSafari = isIOS && !inApp && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|YaBrowser|DuckDuckGo/.test(ua);
  var androidChrome = isAndroid && !inApp && /Chrome\/\d+/.test(ua) && !/; wv\)|SamsungBrowser|EdgA|OPR\/|Firefox|MiuiBrowser|coc_coc|CocCoc|UCBrowser|HuaweiBrowser|HeyTapBrowser|YaBrowser/.test(ua);

  var detected = isIOS ? (iosSafari ? 'ios' : 'ios-other') : isAndroid ? (androidChrome ? 'android' : 'android-other') : '';
  var mode = q || (standalone ? '' : detected);
  var framed = false; try { framed = window.top !== window.self; } catch (e) { framed = true; }
  var auto = !!mode && !(framed && !q); /* trong khung artifact claude.ai thì không tự hiện */
  try { var until = +localStorage.getItem('pvGuideSkip') || 0; if (!q && Date.now() < until) auto = false; } catch (e) {}
  /* nút "Tải về" ở Tổng quan (24/12): mở lại hướng dẫn bất cứ lúc nào; máy tính thì cho chọn iPhone / Android */
  window.pvGuide = function () { if (!document.getElementById('pvGuide')) show(detected || 'pick'); };
  window.pvStandalone = standalone;

  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; var b = document.getElementById('pgInstall'); if (b) b.hidden = false; var s = document.getElementById('pgSteps'); if (s && mode === 'android') s.classList.add('alt'); });
  window.addEventListener('appinstalled', function () { var c = document.querySelector('#pvGuide .pg-card'); if (c) c.innerHTML = '<div class="pg-ok">' + CHECK + '<b>Đã cài xong</b><p>Mở <b>Pivi demo</b> từ màn hình chính để xem toàn màn hình.</p></div>'; });

  var ICON = '<img class="pg-app" src="assets/app-icon.png" alt="">';
  var SHARE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#0346B0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  var DOTS = '<svg viewBox="0 0 24 24" width="20" height="20" fill="#0346B0"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
  var KEBAB = '<svg viewBox="0 0 24 24" width="20" height="20" fill="#0346B0"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
  var PLUS = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#0346B0" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#111113" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" fill="#FFC709" stroke="none"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>';
  var MENU = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#0346B0" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>';
  var CHEV = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#0346B0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  var k = function (ic, t) { return '<span class="pg-k">' + ic + (t ? '<span>' + t + '</span>' : '') + '</span>'; };
  var step = function (n, html) { return '<li><i>' + n + '</i><div>' + html + '</div></li>'; };

  function build(mode) {
  var title = 'Xem demo toàn màn hình', body = '', arrow = '';
  if (mode === 'ios') {
    body = '<ol class="pg-steps">' +
      step(1, 'Chạm ' + k(MENU) + ' trong ô địa chỉ ở dưới, chọn ' + k(SHARE, 'Chia sẻ') + '<small>Nếu thấy ' + k(SHARE) + ' ngay trên thanh dưới thì chạm luôn.</small>') +
      step(2, 'Trong bảng chia sẻ, chạm ' + k(CHEV, 'Xem thêm') + '<small>Máy tiếng Anh: View More.</small>') +
      step(3, 'Chạm ' + k(PLUS, 'Thêm vào MH chính') + ' rồi <b>Thêm</b>.<small>Máy tiếng Anh: Add to Home Screen → Add.</small>') + '</ol>';
    arrow = '<div class="pg-arrow bl" aria-hidden="true"></div>';
  } else if (mode === 'android') {
    body = '<button id="pgInstall" class="pg-cta" hidden>Cài Pivi demo</button>' +
      '<ol class="pg-steps" id="pgSteps">' +
      step(1, 'Chạm ' + k(KEBAB) + ' ở góc trên bên phải.') +
      step(2, 'Chọn ' + k(PLUS, 'Thêm vào màn hình chính') + '<small>Hoặc “Cài đặt ứng dụng”.</small>') +
      step(3, 'Chạm <b>Cài đặt</b>, rồi mở <b>Pivi demo</b> trên màn hình chính.') + '</ol>';
    arrow = '<div class="pg-arrow tr" aria-hidden="true"></div>';
  } else {
    var ios = mode === 'ios-other';
    title = ios ? 'Mở bằng Safari để xem tốt nhất' : 'Mở bằng Chrome để xem tốt nhất';
    var intent = 'intent://' + location.host + location.pathname + location.search + '#Intent;scheme=https;package=com.android.chrome;end';
    body = (ios ? '' : '<a class="pg-cta" href="' + intent + '">Mở bằng Chrome</a>') +
      '<ol class="pg-steps">' +
      step(1, '<button class="pg-copy" id="pgCopy">Sao chép link</button>') +
      step(2, 'Mở <b>' + (ios ? 'Safari' : 'Chrome') + '</b>, dán link vào ô địa chỉ.') +
      step(3, 'Trang sẽ hướng dẫn cài thành app trong vài giây.') + '</ol>';
  }
  return { title: title, body: body, arrow: arrow };
  }
  var css = '#pvGuide{position:fixed;inset:0;z-index:2147483000;background:rgba(17,17,19,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;font:15px/21px "Be Vietnam Pro",Inter,-apple-system,system-ui,sans-serif;color:#111113;animation:pgIn .3s ease both}' +
    '#pvGuide.top{align-items:flex-start}' +
    '#pvGuide.mid{align-items:center;padding:16px}#pvGuide.mid .pg-card{border-radius:28px;padding-bottom:20px}' +
    '.pg-card{position:relative;width:100%;max-width:440px;background:#fff;border-radius:28px 28px 0 0;padding:24px 20px calc(env(safe-area-inset-bottom,0px) + 20px);box-shadow:0 -8px 32px rgba(17,17,19,.12);animation:pgUp .4s cubic-bezier(.2,.8,.2,1) both}' +
    '#pvGuide.top .pg-card{border-radius:0 0 28px 28px;padding-top:calc(env(safe-area-inset-top,0px) + 24px);animation-name:pgDown}' +
    '.pg-hd{display:flex;align-items:center;gap:12px}.pg-app{width:52px;height:52px;border-radius:12px;flex:none;box-shadow:0 0 0 1px rgba(17,17,19,.08)}' +
    '.pg-hd b{display:block;font-size:19px;line-height:24px;font-weight:700}.pg-hd small{display:block;font-size:13px;line-height:18px;color:#56565E;margin-top:2px}' +
    '.pg-steps{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:14px}.pg-steps li{display:flex;gap:12px;align-items:flex-start}' +
    '.pg-steps.alt{display:none}' +
    '.pg-steps i{flex:none;width:28px;height:28px;border-radius:50%;background:#EDF3FD;color:#0346B0;font-style:normal;font-weight:700;font-size:14px;display:grid;place-items:center;margin-top:1px}' +
    '.pg-steps small{display:block;font-size:13px;line-height:18px;color:#56565E;margin-top:4px}' +
    '.pg-k{display:inline-flex;align-items:center;gap:4px;vertical-align:middle;height:28px;padding:0 8px;border-radius:8px;background:#EDF3FD;color:#0346B0;font-weight:600;font-size:14px;margin:0 2px}.pg-k svg{flex:none}' +
    '.pg-cta{display:flex;align-items:center;justify-content:center;width:100%;height:52px;border:0;border-radius:26px;background:radial-gradient(92% 175% at 14% 21%,#FCF1CF 0%,rgba(255,219,98,.9) 59%,#FDCE2D 100%);color:#111113;font:inherit;font-weight:700;font-size:16px;margin-top:18px;text-decoration:none}' +
    '.pg-copy{height:36px;padding:0 16px;border:0;border-radius:18px;background:#EDF3FD;color:#0346B0;font:inherit;font-weight:600}' +
    '.pg-seg{display:flex;gap:4px;padding:4px;border-radius:14px;background:#EDF3FD;margin-top:16px}.pg-seg button{flex:1;height:36px;border:0;border-radius:10px;background:none;font:inherit;font-weight:600;color:#0346B0}.pg-seg button.on{background:#fff;box-shadow:0 1px 4px rgba(17,17,19,.08);color:#111113}' +
    '.pg-skip{display:block;width:auto;margin:16px 0 0 auto;text-align:right;border:0;background:none;color:#56565E;font:inherit;font-size:14px;padding:8px}' +
    '.pg-ok{text-align:center;padding:8px 0}.pg-ok b{display:block;font-size:19px;margin-top:10px}.pg-ok p{margin:6px 0 0;color:#56565E}' +
    '.pg-arrow{position:fixed;width:44px;height:44px;border-radius:50%;background:#FFC709;box-shadow:0 4px 14px rgba(17,17,19,.25);z-index:2147483001}' +
    '.pg-arrow::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:12px;border-right:2.5px solid #111113;border-bottom:2.5px solid #111113;transform:translate(-50%,-70%) rotate(45deg)}' +
    '.pg-arrow.bl{left:calc(26% - 22px);bottom:calc(env(safe-area-inset-bottom,0px) + 8px);animation:pgNudgeD 1.6s ease-in-out infinite}' +
    '.pg-arrow.br{right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);animation:pgNudgeD 1.6s ease-in-out infinite}' +
    '.pg-arrow.tr{right:10px;top:calc(env(safe-area-inset-top,0px) + 6px);animation:pgNudgeU 1.6s ease-in-out infinite}.pg-arrow.tr::after{transform:translate(-50%,-30%) rotate(-135deg)}' +
    '@keyframes pgIn{from{opacity:0}}@keyframes pgUp{from{transform:translateY(100%)}}@keyframes pgDown{from{transform:translateY(-100%)}}' +
    '@keyframes pgNudgeD{50%{transform:translateY(6px)}}@keyframes pgNudgeU{50%{transform:translateY(-6px)}}' +
    '@media (prefers-reduced-motion:reduce){#pvGuide,.pg-card,.pg-arrow{animation:none!important}}';

  function show(mode) {
    var pick = mode === 'pick'; if (pick) mode = 'ios';
    var g = build(mode), title = g.title, body = g.body, arrow = pick ? '' : g.arrow;
    if (pick) body = '<div class="pg-seg"><button class="on" data-m="ios">iPhone</button><button data-m="android">Android</button></div><div id="pgBody">' + body + '</div>';
    if (!document.getElementById('pgCss')) { var st = document.createElement('style'); st.id = 'pgCss'; st.textContent = css; document.head.appendChild(st); }
    var w = document.createElement('div'); w.id = 'pvGuide'; if (mode === 'android' && !pick) w.className = 'top'; if (pick) w.className = 'mid';
    w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', title);
    w.innerHTML = '<div class="pg-card"><div class="pg-hd">' + ICON + '<div><b>' + title + '</b><small>Cài nhanh trong 30 giây, mở như app thật.</small></div></div>' + body +
      '<button class="pg-skip" id="pgSkip">' + (pick ? 'Đóng' : 'Để sau, xem trên trình duyệt') + '</button></div>' + arrow;
    document.body.appendChild(w);
    if (deferred && mode === 'android') { document.getElementById('pgInstall').hidden = false; document.getElementById('pgSteps').classList.add('alt'); }
    var close = function () { try { localStorage.setItem('pvGuideSkip', String(Date.now() + 12 * 3600e3)); } catch (e) {} w.remove(); };
    document.getElementById('pgSkip').onclick = close;
    w.addEventListener('click', function (e) { if (e.target === w) w.remove(); });
    if (pick) w.querySelectorAll('.pg-seg button').forEach(function (b) { b.onclick = function () { w.querySelectorAll('.pg-seg button').forEach(function (x) { x.classList.toggle('on', x === b); }); document.getElementById('pgBody').innerHTML = build(b.dataset.m).body; var ib2 = document.getElementById('pgInstall'); if (ib2) ib2.remove(); }; });
    var ib = document.getElementById('pgInstall');
    if (ib) ib.onclick = function () { if (!deferred) return; deferred.prompt(); deferred.userChoice.then(function (r) { deferred = null; if (r.outcome !== 'accepted') { ib.hidden = true; document.getElementById('pgSteps').classList.remove('alt'); } }); };
    var cp = document.getElementById('pgCopy');
    if (cp) cp.onclick = function () {
      var url = location.origin + location.pathname;
      var ok = function () { cp.textContent = 'Đã sao chép ✓'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, function () { prompt('Sao chép link này:', url); });
      else prompt('Sao chép link này:', url);
    };
  }
  var go = function () { var d = document.getElementById('dlBtn'); if (d) { if (standalone) d.hidden = true; d.onclick = window.pvGuide; } if (auto) show(mode); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
