{
const $ = s => document.querySelector(s);
const S = { flow: null, i: 0, scr: null, seg: 'eb', ok: true, c5: 'a', t1done: false, sheet: null, timers: [], typed: '', free: false, drawer: false };
const scrEl = $('#screen');

const sb = (w) => `<div class="sb ${w ? 'w' : ''}"><span>9:41</span><span class="ic"><svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1.5 4.5a9.5 9.5 0 0 1 13 0M4 7.3a5.6 5.6 0 0 1 8 0"/><circle cx="8" cy="10" r=".9" fill="currentColor"/></svg><svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".5" y=".5" width="22" height="12" rx="3.5" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="19" height="9" rx="2" fill="currentColor"/><path d="M24.5 4.5v4" stroke="currentColor" stroke-linecap="round" opacity=".5"/></svg></span></div>`;
/* ---------- small parts (khớp component trên page UX Flow) ---------- */
const hi = w => `<div class="home-ind ${w ? 'w' : ''}"></div>`;
/* pvcb-icons/eye-open, eye-splash (Type=outline, Corporation Design System) */
const EYE_ON = '<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12 14.08C13.1516 14.08 14.08 13.1516 14.08 12C14.08 10.8484 13.1516 9.91998 12 9.91998C10.8484 9.91998 9.92001 10.8484 9.92001 12C9.92001 13.1516 10.8484 14.08 12 14.08ZM12 15.58C13.98 15.58 15.58 13.98 15.58 12C15.58 10.02 13.98 8.41998 12 8.41998C10.02 8.41998 8.42001 10.02 8.42001 12C8.42001 13.98 10.02 15.58 12 15.58Z"/><path fill-rule="evenodd" d="M20.0654 13.6717L20.0667 13.6698C20.3216 13.2921 20.5 12.6902 20.5 12C20.5 11.3098 20.3216 10.7079 20.0667 10.3302L20.0654 10.3283C17.9443 7.17393 15.0103 5.5 12 5.5C8.98971 5.5 6.05566 7.17393 3.93458 10.3283L3.93325 10.3302C3.67839 10.7079 3.5 11.3098 3.5 12C3.5 12.6902 3.67839 13.2921 3.93325 13.6698L3.93458 13.6717C6.05566 16.8261 8.98971 18.5 12 18.5C15.0103 18.5 17.9443 16.8261 20.0654 13.6717ZM21.3102 14.5088C18.9699 17.9891 15.6076 20 12 20C8.39244 20 5.03015 17.9891 2.68983 14.5088C1.77006 13.1456 1.77006 10.8544 2.68983 9.49124C5.03015 6.01088 8.39244 4 12 4C15.6076 4 18.9699 6.01088 21.3102 9.49124C22.2299 10.8544 22.2299 13.1456 21.3102 14.5088Z"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M21.515 4.29526C21.8161 4.01085 21.8297 3.53617 21.5453 3.23503C21.2609 2.9339 20.7862 2.92033 20.485 3.20474L17.7084 5.82711C15.985 4.64283 14.041 4 12.0327 4C8.41333 4 5.04005 6.07407 2.69209 9.66382C1.7693 11.0698 1.7693 13.433 2.69209 14.839C3.41184 15.9377 4.23685 16.9026 5.13113 17.7057L2.48503 20.2047C2.1839 20.4892 2.17033 20.9638 2.45474 21.265C2.73915 21.5661 3.21383 21.5797 3.51497 21.2953L21.515 4.29526ZM6.22584 16.6718L8.61648 14.4139C8.59343 14.3669 8.57066 14.3207 8.54822 14.2753L8.54811 14.275L8.54808 14.275C8.24267 13.6561 8 13.1644 8 12.245C8 9.8977 9.78611 8 11.9953 8C12.9248 8 13.7761 8.33645 14.4539 8.90085L16.589 6.8843C15.1656 5.97333 13.6109 5.5 12.0327 5.5C9.02987 5.5 6.08467 7.21729 3.94741 10.4849L3.94612 10.4869C3.68264 10.8883 3.5 11.5249 3.5 12.2514C3.5 12.9779 3.68264 13.6145 3.94611 14.016L3.94683 14.0171C4.62555 15.0531 5.39948 15.9457 6.22584 16.6718ZM13.5086 9.79356C13.0738 9.48846 12.5557 9.31247 11.9953 9.31247C10.4683 9.31247 9.23529 10.6226 9.23529 12.245C9.23529 12.7897 9.32603 13.0106 9.57 13.5134L13.5086 9.79356ZM9.67969 18.2443C9.40992 18.1775 9.12187 18.2416 8.91793 18.4304C8.49344 18.8235 8.62925 19.5209 9.18897 19.6672C10.0225 19.8851 10.8815 20 11.7501 20C15.4478 20 18.8941 17.9773 21.2929 14.4765C22.2357 13.1053 22.2357 10.8006 21.2929 9.4295C21.0969 9.14271 20.8907 8.8653 20.6783 8.59728C20.4146 8.2646 19.9245 8.23898 19.613 8.5274C19.3163 8.80211 19.2923 9.26094 19.5421 9.57888C19.7207 9.80624 19.8923 10.0386 20.0546 10.276L20.0569 10.2793C20.3184 10.6596 20.5 11.2627 20.5 11.953C20.5 12.6433 20.3184 13.2464 20.0569 13.6266L20.0555 13.6286C17.8816 16.8013 14.8634 18.5 11.7501 18.5C11.0526 18.5 10.3586 18.4126 9.67969 18.2443ZM15.4541 12.0112C15.8162 12.0779 16.0556 12.4256 15.9888 12.7876C15.6929 14.3927 14.3927 15.6929 12.7876 15.9888C12.4256 16.0556 12.0779 15.8162 12.0112 15.4541C11.9444 15.0921 12.1838 14.7444 12.5459 14.6777C13.6073 14.482 14.482 13.6073 14.6777 12.5459C14.7444 12.1838 15.0921 11.9444 15.4541 12.0112Z"/></svg>';
const spk = (s = 14) => `<svg width="${s}" height="${s}" viewBox="0 0 14 14"><path d="M7 1.17L8.28 5.72L12.83 7L8.28 8.28L7 12.83L5.72 8.28L1.17 7L5.72 5.72Z" fill="currentColor"/></svg>`;
const chev = (s = 16, c = '#6B6B72') => `<span class="chv" style="color:${c}">${IL('chev', s)}</span>`;
const greet = () => { const h = new Date().getHours(); return `Chào buổi ${h >= 4 && h < 11 ? 'sáng' : h >= 11 && h < 13 ? 'trưa' : h >= 13 && h < 18 ? 'chiều' : 'tối'}, anh Minh`; };
/* Số dư chỉ hiện khi cần (chuyển tiền, thanh toán): mặc định ẩn */
const hdr = (back = 'BACK', dot = false, nobal = true) => `<div class="hd"><button class="gl" data-act="${back}" aria-label="Quay lại">${ICON.back}</button>${nobal ? '' : `<button class="pill" data-act="bal"><img src="assets/logo.png" alt=""><span>Số dư</span><b class="bv">••••••</b><i class="eye">${EYE_OFF}</i></button>`}<span class="sp"></span><button class="gl" data-act="menu" aria-label="Menu hội thoại">${ICON.more}${dot ? '<i class="dot"></i>' : ''}</button></div>`;
const hdrT = (t, s, back = 'BACK') => `<div class="hd pv"><button class="gl" data-act="${back}" aria-label="Quay lại">${ICON.back}</button><div class="tt"><b>${t}</b><small>${s}</small></div></div>`;
const hdrPivi = (back = 'BACK') => hdrT('Pivi', 'Trợ lý tài chính của anh', back);
const eb = (t, small) => `<div class="eb ${small ? 's' : ''} a">${spk(small ? 12 : 14)}<span>${t}</span></div>`;
const t36 = (t, st = true) => `<div class="t36 ${st ? 'st' : 'a'}">${t}</div>`;
const srcp = t => `<div class="srcp a">${IL('info', 14, '#6B6B72')}${t}</div>`;
const inp = (ph = 'Nhắn cho Pivi', to = 'WA') => `<button class="in" data-act="input" data-to="${to}"><img src="assets/pivi-mascot.png" alt=""><span class="t">${ph}</span><span class="mic" data-act="mic" role="button" aria-label="Nói">${ICON.wave}</span></button>`;
const chips = (a, cls = '') => a.length ? `<div class="chips">${a.map(c => c[1] === 'chipmsg' || !c[1] ? `<span class="chip off ${cls}">${c[0]}</span>` : `<button class="chip ${cls}" data-act="${c[1] || 'noop'}" ${c[2] ? `data-to="${c[2]}"` : ''} ${c[3] ? `data-msg="${c[3]}"` : ''}>${c[0]}</button>`).join('')}</div>` : '';
/* 25/12 0h45 (anh, ảnh app Claude): ô nhập khi voice = khung mở rộng, chữ đang nghe ở trên (từ mới mờ), hàng dưới: đóng · sóng chấm · dừng · gửi */
const VBARS = [3,6,10,6,3,8,14,18,12,6,3,3,10,16,20,14,8,4,3,6,12,18,10,5,3,3,8,14,9,4,3,3,6,10,16,8];
const vdock = (wb = S.scr === 'WB', said = 'Chuyển cho mẹ 2 triệu') => {
  const tx = wb ? said.split(' ').map(w => `<span class="w">${w} </span>`).join('') : 'Anh cứ nói, <span>Pivi đang nghe…</span>';
  return `<div class="in vdock${wb ? ' live' : ''}"><p class="vtx">${tx}</p><div class="vrow"><img class="vlogo" src="assets/pivi-mascot.png" alt=""><button class="vk vcl" data-act="vend" aria-label="Huỷ"><svg viewBox="0 0 22 22" fill="none" stroke="#56565E" stroke-width="1.6" stroke-linecap="round"><path d="M6.5 6.5l9 9M15.5 6.5l-9 9"/></svg></button><span class="vmid" aria-hidden="true"><span class="vw">${VBARS.map((h, i) => `<i style="--h:${h}px;animation-delay:${(i * .07) % 1.1}s"></i>`).join('')}</span></span><button class="vk vst" data-act="${wb ? 'vstop' : 'vend'}" aria-label="Dừng nghe"><i></i><span class="vmic">${ICON.wave}</span></button><button class="vgo" data-act="vsend" aria-label="Chạm để gửi"><svg viewBox="0 0 20 20" fill="none" stroke="#111113" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15.5V4.5M5.5 9l4.5-4.5L14.5 9"/></svg></button></div></div>`; };
const foot = (ph, ch = [], chcls) => `<div class="ft">${chips(ch, chcls)}${S.voice ? vdock() : inp(ph)}</div>`;
const note = t => `<div class="nt a">${IL('info', 16, '#6B6B73')}${t}</div>`;
const arrowR = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#111113" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10h13M11.5 5l5 5-5 5"/></svg>';
const spin = '<i class="spn"></i>';
const busySl = lab => `<div class="sl fid"><span class="lab">${lab}</span><div class="knob">${spin}</div></div>`;
const slider = (label, act, fid) => fid
  ? busySl(fid === true ? 'Đang xác thực Face ID' : fid)
  : `<div class="sl" data-slide="${act}"><div class="fill"></div><span class="lab">${label}</span><span class="arr">›››</span><div class="knob">${arrowR}</div></div>`;
const rows = r => r.map(x => `<div class="rw"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');
const mascot = (size, mood = 'Mặc định', blink = true) => `<span class="masc" style="width:${size}px;height:${size * 153 / 176}px"><img src="assets/pivi-body.png" alt="Pivi"><svg viewBox="0 0 176 153"><g class="${blink && mood === 'Mặc định' ? 'blink' : ''}">${EYES[mood]}</g></svg></span>`;
const ck = (c = '#111113', s = 16) => `<span style="width:${s}px;height:${s}px;display:inline-grid;color:${c}">${ICON.ok.replace('width="18" height="18"', `width="${s}" height="${s}"`)}</span>`;
/* màn chat: nền trường màu vàng, header, thân cuộn, chân (chip + ô nhập) */
/* dock: khối xác nhận. 23/12 23h anh bỏ ghim đáy: khối nằm trong nội dung chat, cuộn cùng tin nhắn */
const chat = ({ top = hdr(), body = '', ft = foot(), extra = '', dock = '' }) => `<div class="scr chat"><div class="chatwrap chat">${sb()}${top}<div class="bd${dock ? ' bdk' : ''}">${body}${dock ? `<div class="dock">${dock}</div>` : ''}</div>${ft}<div class="dim" data-act="closedrawer"></div></div>${extra}${hi()}</div>`;
/* 22/12 (comment anh): Face ID giống hệt iOS: ô vật liệu sáng giữa màn, không phủ tối, glyph Face ID tự vẽ, quét → khung co thành vòng tròn + dấu check, nhãn chỉ "Face ID" */
const FIDG = '<svg class="fidg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g class="brk"><path d="M4 20V13a9 9 0 0 1 9-9h7"/><path d="M44 4h7a9 9 0 0 1 9 9v7"/><path d="M60 44v7a9 9 0 0 1-9 9h-7"/><path d="M20 60h-7a9 9 0 0 1-9-9v-7"/></g><g class="fc"><path d="M22 23v5M42 23v5"/><path d="M33 23v12h-3"/><path d="M23 44c5 4 13 4 18 0"/></g><circle class="ring" cx="32" cy="32" r="28"/><path class="chk" d="M20 33l8 8 16-18"/></svg>';
const faceid = () => `<div class="fid-ov"><div class="fid-box"><div class="ic">${FIDG}</div><span>Face ID</span></div></div>`;

/* ---------- screens ---------- */
const SC = {};

/* Widget ngoài app (W1, W1b, W1c) */
const WPG = [['HỎI PIVI', 'Anh cần Pivi giúp gì hôm nay?', 'Hỏi Pivi', 'WA'], ['PIVI GỢI Ý', 'Gửi góp 2 tr cho quỹ học?', 'Xem', 'C5b'], ['PIVI NHẮC', 'Hoá đơn điện 1,24 tr, hạn 20/12', 'Thanh toán', 'HD-1']];
const widget = () => `<div class="wg a">
  <div class="nc"><div class="pages" id="wpages">${WPG.map((p, i) => `<div class="pg"><small>${spk(9)}${p[0]}</small><div class="q">${p[1]}</div><button class="b32 ${i ? '' : 'hot'}" data-act="go" data-to="${p[3]}">${p[2]}</button></div>`).join('')}</div>
  <div class="vd"><i class="on"></i><i></i><i></i></div></div>
  <div class="tiles"><button class="tile" data-act="go" data-to="TR"><span>${ICON.send}</span>Chuyển tiền</button><button class="tile" data-act="toast" data-msg="Quét QR nằm ngoài phạm vi bản demo này."><span>${ICON.qr}</span>Quét QR</button></div>
</div>`;
/* 28/12 (anh): màn hình máy có thêm icon app PVConnect, chạm là vào thẳng Trang chủ */
SC.HS = () => `<div class="scr wall">${sb(1)}${widget()}<div class="wgl">PVConnect</div><div class="apps a"><button class="appic" data-act="appopen" data-to="HOME" aria-label="Mở app PVConnect"><img src="assets/pvconnect-app.png" alt=""><span>PVConnect</span></button></div>${hi()}</div>`;
SC.W1 = SC.HS;

const lock = (time, title, text, btns, day = 'Thứ Hai, 25 tháng 11', open = false) => `<div class="scr wall">${sb(1)}<div class="lock"><p>${day}</p><h2>${time}</h2></div>
   <div class="ntf col${open ? ' opn' : ''}" data-act="ntfopen" ${btns.length === 1 && btns[0][2] ? `data-to="${btns[0][2]}"` : ''}><div class="h"><img src="assets/logo.png" alt="">PVConnect · ${title}<span>bây giờ</span></div><p>${text}</p><div class="act">${btns.map(b => `<button class="${b[4] ? 'y' : ''}" data-act="${b[1]}" ${b[2] ? `data-to="${b[2]}"` : ''} ${b[3] ? `data-msg="${b[3]}"` : ''}>${b[0]}</button>`).join('')}</div></div>${hi()}</div>`;
SC.TB1 = () => lock('09:12', 'Pivi đã xong', 'Pivi đã so sánh xong các cách gửi tiết kiệm cho con. Anh xem rồi chọn nhé.', [['Xem kết quả', 'go', 'T1-3', '', 1]]);
SC['T2-0'] = () => lock('09:05', 'Pivi', 'Thẻ tín dụng sắp đến hạn. Mở PVConnect để xem chi tiết.', [['Xem chi tiết', 'go', 'T2-1', '', 1]], 'Thứ Năm, 22 tháng 4', true);
SC['T3-8'] = () => lock('09:05', 'Pivi', 'Tỷ giá AUD thấp hơn 2 tuần trước. Mở PVConnect để xem chi tiết.', [['Xem tỷ giá', 'go', 'T3-9', '', 1]], 'Thứ Bảy, 18 tháng 9', true);
SC.TB2 = () => lock('09:15', 'Cần anh duyệt', 'Mở sổ Cố Định 24 tháng cho con, 50.000.000 ₫. Anh duyệt là Pivi mở ngay.', [['Để sau', 'toast', '', 'Pivi giữ nguyên thông tin đã điền và nhắc lại sau.'], ['Xem và duyệt', 'go', 'T1-5', '', 1]]);

/* Trang chủ (Homepage concept / T1-7) */
/* 29/12 (anh): bỏ chấm sáng (cả lớp chấm trong ảnh Figma), thay bằng ánh sáng lướt rất nhẹ trên khối kính + quầng sáng thở chậm */
const SPARK = `<div class="glow" aria-hidden="true"></div><div class="sheen" aria-hidden="true"></div>`;
/* 30/12 (comment anh): section Dịch vụ nổi hơn. Tiêu đề + "Tất cả" bên phải, 4 ô icon lớn, ô Hoá đơn có trạng thái theo ngữ cảnh (Pivi biết hoá đơn sắp đến hạn) */
const OOS = 'Mục này nằm ngoài phạm vi bản demo này.';
/* Icon hai lớp kính: khối cát nhạt phía sau, tấm kính mờ phía trước */
const GI = (() => { let n = 0; return (back, front, mark) => { const k = 'gi' + (++n);
  return `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true"><defs><linearGradient id="${k}a" x1="6" y1="3" x2="28" y2="31" gradientUnits="userSpaceOnUse"><stop stop-color="#EFE9DC"/><stop offset="1" stop-color="#CFC5AF"/></linearGradient><linearGradient id="${k}b" x1="10" y1="10" x2="30" y2="33" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity=".78"/><stop offset="1" stop-color="#EDE8DC" stop-opacity=".62"/></linearGradient><linearGradient id="${k}s" x1="10" y1="10" x2="30" y2="33" gradientUnits="userSpaceOnUse"><stop stop-color="#fff"/><stop offset="1" stop-color="#E2DBCB"/></linearGradient><filter id="${k}f" x="-10" y="-10" width="56" height="56" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="2.2"/></filter><clipPath id="${k}c">${front}</clipPath></defs><g fill="url(#${k}a)">${back}</g><g clip-path="url(#${k}c)"><rect width="36" height="36" fill="#F6F3EC"/><g fill="url(#${k}a)" filter="url(#${k}f)">${back}</g></g><g fill="url(#${k}b)" stroke="url(#${k}s)">${front}</g><g stroke="#3B3831" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${mark}</g></svg>`; }; })();
const GIC = {
  bill: () => GI('<rect x="5" y="3" width="19" height="24" rx="5"/>', '<rect x="12" y="10" width="19" height="23" rx="5"/>', '<path d="M17 18h9M17 22.5h9M17 27h5"/>'),
  phone: () => GI('<rect x="6" y="3" width="17" height="28" rx="5"/>', '<circle cx="23" cy="23" r="9.5"/>', '<path d="M23 18.8v8.4M18.8 23h8.4"/>'),
  save: () => GI('<circle cx="14" cy="14" r="11"/>', '<rect x="11" y="13" width="21" height="19" rx="6"/>', '<path d="M16.5 26l3.6-4 2.8 2.4 4-4.9"/>'),
  card: () => GI('<rect x="3" y="6" width="25" height="18" rx="5"/>', '<rect x="8" y="13" width="25" height="18" rx="5"/>', '<path d="M8.8 19h23.4M13 26h4.5"/>'),
  all: () => GI('<rect x="4" y="4" width="20" height="20" rx="6"/>', '<rect x="11" y="11" width="21" height="21" rx="6"/>', '<path d="M18 18h.01M25 18h.01M18 25h.01M25 25h.01" stroke-width="3.6"/>')
};
const svcs = lan => `<div class="svg4 a" role="group" aria-label="Dịch vụ">${[['bill', 'Hoá đơn', lan ? 0 : 'HD-1'], ['phone', 'Nạp ĐT'], ['save', 'Tiết kiệm'], ['card', 'Thẻ'], ['all', 'Tất cả']].map(x => `<button class="svt" ${x[2] ? `data-act="go" data-to="${x[2]}"` : `data-act="toast" data-msg="${OOS}"`}>${GIC[x[0]]()}<b>${x[1]}</b></button>`).join('')}</div>`;

SC.HOME = (lan) => `<div class="scr hm"><div class="sky"><img src="assets/hero.png" alt="">${SPARK}</div>${sb()}
  <div class="hh"><div class="row"><button class="gl" data-act="toast" data-msg="Trang cá nhân nằm ngoài phạm vi bản demo này."><img src="assets/avatar.png" alt="Anh Minh"></button><button class="gl" data-act="toast" data-msg="Thông báo nằm ngoài phạm vi bản demo này.">${ICON.bell}</button></div>
  <h1 class="a">${greet().split(',')[0]}, ${lan ? 'chị Lan' : 'anh Minh'}!</h1>
  ${lan ? `<button class="vx vxw a" data-act="toast" data-msg="Chạm mic ở ô Pivi để hỏi về 3 sổ này.">${ck('#111113')}3 sổ của chị đáo hạn trong tháng 5 <b>${IL('chev', 18, '#0346B0')}</b></button>` : S.t1done ? `<button class="vx vxw a" data-act="go" data-to="C4">${ck('#111113')}Vừa mở sổ Học phí lớp 1 cho con <b>${IL('chev', 18, '#0346B0')}</b></button>` : ''}
  <div class="a hin ${S.t1done || lan ? 'after' : ''}">${lan ? inp('Nhắn cho Pivi', 'T3-0').replace('data-act="mic"', 'data-act="go" data-to="T3-0"') : inp('Nhắn cho Pivi', 'C0')}</div></div>
  <div class="paper"><div class="bal a${S.balLock ? ' lk' : ''}"><small>Tổng số dư ${ICON.eye}</small><div><span class="num">${lan ? '420.000.000' : '128.450.000'} <span class="vnd">₫</span></span><span class="msk" aria-label="Số dư đang ẩn">${'<i></i>'.repeat(7)}</span></div></div>
  <div class="acts a"><button class="y" data-act="go" data-to="TR">${ICON.send}Chuyển tiền</button><button data-act="toast" data-msg="Quét QR nằm ngoài phạm vi bản demo này.">${ICON.qr}QR</button></div>
  ${svcs(lan)}
  <div class="svh a"><b>Dành cho bạn</b></div><div class="promo a"><i class="p3"></i><i class="p2"></i><button class="p1" data-act="toast" data-msg="Ưu đãi nằm ngoài phạm vi bản demo này."><small>PV OIL · ưu đãi</small><b>Hoàn 5% khi đổ xăng bằng thẻ PVConnect</b><span>Đến 31/12/2026</span></button></div></div>
  <div class="tfade"></div>
  <div class="tabbar"><div class="home">${ICON.tabhome}Trang chủ</div><span class="t">${ICON.tabcard}</span><span class="t"><img src="assets/tab-history.png" alt="" width="22" height="22"></span><span class="t">${ICON.tabset}</span></div>${hi()}</div>`;
SC['T1-7'] = () => { S.t1done = true; return SC.HOME(); };
SC['T3-H'] = () => SC.HOME(true);

/* Vào chat bằng bàn phím (WA) và voice (WB) */
const WA_TXT = 'Có 50 triệu tiền thưởng, gửi tiết kiệm sao cho lợi?';
/* 30/12 (comment anh): mỗi màn có câu riêng. Chạm chip là gửi luôn; mở bàn phím hoặc voice thì chính câu đó tự chạy trong ô nhập, gửi xong đi tiếp như chọn chip */
const SAY = () => ({
  WA: [WA_TXT, 'T1-2'], 'T1-3': ['Để đóng học phí lớp 1 cho con, tháng 9 năm sau', 'T1-4'], 'T1-4': ['Mở sổ 50 triệu', 'T1-5'],
  'T2-1': ['Ứng 9 triệu', 'T2-2'], 'T2-why': ['Ứng 9 triệu', 'T2-2'],
  C0: [AN.q1, 'AN-1'], C1: [AN.q1, 'AN-1', 1], C3: [AN.q1, 'AN-1', 1], C5a: [AN.q1, 'AN-1', 1], C5c: ['Duyệt hoá đơn điện tháng 12', 'HD-1'], C5s: ['Duyệt hoá đơn điện tháng 12', 'HD-1'], 'AN-1': [AN.q2, 'AN-2'],
  'T3-9': [FXQ, 'T3-9b'],
  TR: ['Chuyển cho mẹ 2 triệu', 'W5'], TR2: ['2 triệu', 'W5'], SP: ['Tháng này anh tiêu bao nhiêu?', 'SP-b']
});
const sayOf = (id = S.scr) => { const x = SAY()[id === 'C5' ? 'C5' + S.c5 : id]; if (!x || (guided() && !FLOWS[S.flow].steps.some(s => s.s === x[1]))) return null; return { txt: x[0], to: x[1], ask: x[2] }; };
const TRYQ = [['Gửi tiết kiệm 50 triệu', 'Có 50 triệu tiền thưởng, gửi tiết kiệm sao cho lợi?'], ['Chuyển cho mẹ 2 triệu', 'Chuyển cho mẹ 2 triệu'], ['Tháng này tiêu vào đâu?', 'Tháng này tiêu vào đâu?']];
const keyOf = c => c === ' ' ? ' ' : norm(c).replace(/[^a-z]/g, '');
function pressKey(c) { const k = keyOf(c); if (!k) return; const b = scrEl.querySelector(`.scr:not(.leaving) .kb button[data-key="${k}"]`); if (!b) return; b.classList.add('kp'); setTimeout(() => b.classList.remove('kp'), 110); }
/* Bàn phím demo: chạm một phím bất kỳ là câu mẫu tự gõ ra với nhịp vừa phải (phím sáng theo từng chữ); gõ xong nút Gửi sáng lên */
function typeStep(del) {
  const q = scrEl.querySelector('.scr:not(.leaving) #q'); if (!q) return;
  const T = sayOf()?.txt || WA_TXT;
  if (S.typing) return;
  if (del) { q.value = ''; fitQ(q); S.waDone = false; scrEl.querySelector('.scr:not(.leaving) .in .qgo')?.classList.remove('hint'); if (guided()) guide(); return; }
  if (q.value === T) { const g = scrEl.querySelector('.scr:not(.leaving) .in .qgo'); g && g.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' }); return; }
  S.typing = true; q.value = ''; let t = 0;
  [...T].forEach((c, i) => { t += c === ' ' ? 80 : 45 + (i % 3) * 6; later(() => { if (!q.isConnected || !S.typing) return; q.value += c; fitQ(q); pressKey(c); }, t); });
  later(() => { S.typing = false; if (!q.isConnected) return; S.waDone = true; scrEl.querySelector('.scr:not(.leaving) .in .qgo')?.classList.toggle('hint', !guided()); if (guided()) guide(); }, t + 120);
}
/* Câu dài xuống dòng, ô nhập cao theo nội dung (comment anh: text dài bị cắt) */
/* 24/12 (anh): gõ dài thì chữ lên hàng trên, mascot + nút xuống hàng dưới như Claude */
const fitQ = q => { const box = q.closest('.in'); box?.classList.remove('multi'); box?.classList.toggle('has', !!q.value.trim()); q.style.height = 'auto';
  if (box && q.value && q.scrollHeight > 30) { box.classList.add('multi'); q.style.height = 'auto'; }
  q.style.height = q.scrollHeight + 'px'; };
/* chữ voice chạy từng từ trong ô (từ mới mờ rồi đậm dần) */
function playVoice(d, t0 = 500) { if (!d) return; const ws = [...d.querySelectorAll('.vtx .w')]; ws.forEach((w, i) => later(() => { if (d.classList.contains('stopped')) return; w.classList.add('on'); if (ws[i - 1]) ws[i - 1].classList.add('ok'); }, t0 + i * 420)); later(() => { ws.forEach(w => w.classList.add('on', 'ok')); if (d.isConnected && S.inp === 'voice') { S.waDone = true; if (guided()) guide(); } }, t0 + ws.length * 420 + 300); }
const clearTyping = () => { S.typing = false; };
function sendNow(txt) { const q = scrEl.querySelector('.scr:not(.leaving) #q'); if (!q) return; q.value = txt; fitQ(q); buzz(6); later(() => S.scr === 'WA' && sendQ(), 220); }
/* 25/12 (anh): bàn phím kiểu iOS 27; phím cuối là xuống dòng (⏎), nút gửi nằm trong ô nhập */
const KBI = { shift: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111113" stroke-width="1.7" stroke-linejoin="round"><path d="M12 4l8 8.5h-4.5V20h-7v-7.5H4z"/></svg>', del: '<svg viewBox="0 0 26 20" width="25" height="19" fill="none" stroke="#111113" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M8.5 2.5H23v15H8.5L2 10z"/><path d="M12.5 6.5l6 7M18.5 6.5l-6 7"/></svg>', ret: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111113" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5v6.5a2 2 0 0 1-2 2H5"/><path d="M9 9.5l-4 4 4 4"/></svg>', emo: '<svg viewBox="0 0 24 24" width="24" height="24" fill="#111113"><circle cx="12" cy="12" r="9.5"/><circle cx="8.8" cy="10" r="1.3" fill="#fff"/><circle cx="15.2" cy="10" r="1.3" fill="#fff"/><path d="M7.5 13.6c1 2 2.6 3 4.5 3s3.5-1 4.5-3z" fill="#fff"/></svg>', globe: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#111113" stroke-width="1.5"><circle cx="12" cy="12" r="9.3"/><path d="M2.7 12h18.6M12 2.7c-3.2 3.4-3.2 15.2 0 18.6M12 2.7c3.2 3.4 3.2 15.2 0 18.6M4.5 6.8h15M4.5 17.2h15"/></svg>', mic: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111113" stroke-width="1.6" stroke-linecap="round"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.5M8.5 21.5h7"/></svg>' };
const kb = () => `<div class="kb k27">${['qwertyuiop', 'asdfghjkl'].map(r => `<div class="r">${[...r].map(k => `<button data-key="${k}">${k}</button>`).join('')}</div>`).join('')}
  <div class="r r3"><button class="fn" data-key="shift" aria-label="Shift">${KBI.shift}</button><span class="mid">${[...'zxcvbnm'].map(k => `<button data-key="${k}">${k}</button>`).join('')}</span><button class="fn" data-key="del" aria-label="Xoá">${KBI.del}</button></div>
  <div class="r r4"><button class="fn n123">123</button><button class="fn emo" data-key="emo" aria-label="Emoji">${KBI.emo}</button><button class="sp" data-key=" " aria-label="Dấu cách"><i>VI</i></button><button class="fn ret" data-key="enter" aria-label="Xuống dòng">${KBI.ret}</button></div>
  <div class="kbar"><span>${KBI.globe}</span><span>${KBI.mic}</span></div></div>`;
const qbox = ph => `<div class="in focus"><img src="assets/pivi-mascot.png" alt=""><textarea id="q" rows="1" autocomplete="off" inputmode="none" enterkeyhint="send" placeholder="${ph}" aria-label="Nhập câu hỏi"></textarea><button class="mic" data-act="mic" aria-label="Nói">${ICON.wave}</button><button class="qgo" data-act="send" aria-label="Gửi"><svg viewBox="0 0 20 20" fill="none" stroke="#111113" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15.5V4.5M5.5 9l4.5-4.5L14.5 9"/></svg></button></div>`;
SC.WA = () => `<div class="scr chat"><div class="chatwrap chat">${sb()}${hdr()}<div class="bd">${eb(greet(), 1)}${t36('Anh cần Pivi giúp gì hôm nay?', false)}<div class="grow"></div></div>
  <div class="ft" style="padding-bottom:12px">${S.flow === 'free' ? `<div class="chips tryq">${TRYQ.map(([l, q]) => `<button class="chip" data-act="qtry" data-q="${q}">${l}</button>`).join('')}</div>` : ''}${qbox('Anh cần Pivi giúp gì?')}</div>${kb()}</div>${hi()}</div>`;
SC.WB = () => { S.voice = true; return chat({ body: `${eb(greet(), 1)}${t36('Anh cần Pivi giúp gì hôm nay?', false)}<div class="grow"></div>` }); }; /* 25/12 (anh): khi voice, chữ chạy trong ô nhập; chỉ khi gửi mới thành bong bóng (W5) */

/* C1 · vào từ lối chung */
const SUG = [['send', 'Gửi góp 2 triệu cho quỹ học', 'Lương tháng 12 đã về', 'C5b'], ['paper', 'Hoá đơn điện tháng 12', '1.240.000 đ · hạn 20/12', 'C5c'], ['chart', 'Chi tiêu tuần này', 'Ăn uống tăng 18% so với tuần trước', 'T3-2']];
SC.C1 = () => chat({ top: hdr('BACK', true).replace('<span class="sp"></span>', '<span class="sp c1sp"><button class="c1up" aria-label="Cuộn lên hội thoại trước">↑ Hội thoại trước</button></span>'), extra: `<button class="c1n" data-act="c1new" aria-label="Về tin mới nhất"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111113" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button>`, body: `<div class="c1t">${C1H()}<div class="c1m">${eb(greet(), 1)}${t36('Anh cần Pivi giúp gì hôm nay?', false)}<div class="grow"></div><div style="margin-bottom:8px">${bento(DAYB, DUYET)}</div></div></div>` });
SC.C3 = SC.C1;
/* Lịch sử hội thoại nằm phía trên big title: cuộn lên để xem, nút "Mới nhất" đưa về big title */
const C1H = () => `<div class="c1h"><div class="c1hs">${[
  ['dtl', 'Thứ Bảy 20/12 · 08:10'], ['k', 'Tháng này tôi tiêu ăn uống bao nhiêu rồi?'], ['p', 'Đến hôm nay anh chi 3.240.000 ₫ cho ăn uống, cao hơn tháng trước 18%. Nhiều nhất là cà phê và đặt đồ ăn tối.'], ['k', 'Nhắc tôi nếu vượt 4 triệu nhé'], ['p', 'Pivi sẽ nhắc khi ăn uống chạm 4.000.000 ₫ trong tháng.'],
  ['dtl', 'Chủ Nhật 21/12 · 19:30'], ['k', 'Hoá đơn điện tháng này bao nhiêu?'], ['p', '1.240.000 ₫, hạn 20/12. Anh đã thanh toán lúc 19:32.'],
  ['dtl', 'Hôm qua · 20:05'], ['k', 'Chuyển cho mẹ 2 triệu'], ['p', 'Đã chuyển 2.000.000 ₫ cho Mẹ.'],
  ['dtl', 'Hôm nay · 14:20'], ['k', 'Gửi tiết kiệm cho con thế nào cho lợi?'], ['p', 'Có 2 cách hợp với tiền để dành cho con: Tích Lũy góp dần từ 10.000 ₫, hoặc Cố Định lãi đến 6,5%/năm.'], ['k', 'Để dành học phí, con tôi 5 tuổi'], ['p', 'Mục tiêu dài thì Cố Định lợi hơn. Pivi gợi ý kỳ hạn 24 tháng.'], ['k', 'Mở sổ 50 triệu'], ['p', 'Đã mở sổ Cố Định 24 tháng cho con, 50.000.000 ₫.']
].map(([k, t]) => k === 'dtl' ? `<div class="dtl">${t}</div>` : k === 'k' ? qK(t) : qP(t)).join('')}<div class="c1end">Tin mới nhất · cuộn tiếp để về màn chính</div></div></div>`;

/* T1 */
SC['T1-2a'] = () => chat({ top: hdrPivi(), body: `<div class="a" style="margin-top:20px">${mascot(96)}</div><div class="a" style="text-align:center;font-size:20px;line-height:24px;font-weight:700;margin-top:25px">Chào anh Minh, em là Pivi</div><p class="a" style="text-align:center;color:#6B6B72;margin:8px auto 0;font-size:14px;line-height:20px;max-width:310px">Anh xác nhận giao dịch mới. Pivi chỉ tự thực hiện theo lịch anh đã duyệt.</p>
  <div class="lst a" style="margin-top:12px">${[['search', 'Em hỗ trợ', 'Tra số dư, lịch sử giao dịch, nhắc việc, tóm tắt chi tiêu'], ['card', 'Cần anh duyệt bằng Face ID', 'Chuyển tiền, mở sổ, đặt lịch, đổi hạn mức'], ['profile', 'Chuyên viên hỗ trợ', 'Vay, đầu tư, khiếu nại và việc cần tư vấn riêng']].map(x => `<div class="lr" style="align-items:flex-start;padding:18px 0 16px"><span class="ic36" style="margin-top:2px">${IL(x[0], 20)}</span><span class="tx"><b style="font-weight:600">${x[1]}</b><small>${x[2]}</small></span></div>`).join('')}</div>
  <button class="ybtn a" style="margin-top:20px;background:#FFC709;font-weight:600;border-radius:24px" data-act="go" data-to="T1-2">Bắt đầu</button><button class="lnk a" style="margin-top:14px" data-act="go" data-to="C8">Cài đặt tự động</button>`, ft: '' });

const statusLine = () => `<button class="status a" data-act="go:T1-2b"><i class="sdot"></i><span class="shim">Đang xem lãi suất hôm nay</span>${chev(16)}</button>`;
const WORK = (anim) => `<div class="cd ${anim ? 'xpand' : 'a'}" style="margin-bottom:4px"><div class="whd"><b>Pivi đang làm</b><button data-act="go:T1-2">Thu gọn</button></div>
  ${[['Đọc câu hỏi của anh', 'ok'], ['Xem lãi suất hôm nay', 'ok'], ['So 3 kỳ hạn cho 50 triệu', 'run'], ['Soạn gợi ý, nói rõ lãi từng kỳ hạn', 'todo']].map(x => `<div class="wl ${x[1]}"><i class="${x[1]}">${x[1] === 'ok' ? ICON.ok : ''}</i>${x[0]}</div>`).join('')}</div>`;
const hdrNB = (back = 'BACK') => hdr(back, false, true);
const qK = t => `<div class="bk a">${t}</div>`, qP = t => `<div class="bp a">${t}</div>`;
SC['T1-2'] = () => chat({ top: hdrNB(), body: `<div class="msgs">${qK('Có 50 triệu tiền thưởng, gửi tiết kiệm sao cho lợi?')}</div>${statusLine()}<div class="grow"></div>` });
SC['T1-2e'] = () => chat({ top: hdrNB(), body: `<div class="msgs">${qK('Có 50 triệu tiền thưởng, gửi tiết kiệm sao cho lợi?')}<div class="bp a err">Mạng đang chập chờn nên Pivi chưa trả lời được. Chưa có giao dịch nào được thực hiện.<button class="rty" data-act="go" data-to="T1-2">Thử lại</button></div></div><div class="grow"></div>` });
SC['T1-2b'] = () => chat({ top: hdrNB(), body: `<div class="msgs">${qK('Có 50 triệu tiền thưởng, gửi tiết kiệm sao cho lợi?')}</div>${WORK(true)}<div class="grow"></div>` });
/* T1-3 thẻ so sánh xếp dọc theo Figma the/so-sanh-dong */
const cmpSec = (name, tag, r) => `<div class="lc"><div class="lct"><b>${name}</b><span>${tag}</span></div>${r.map(x => `<div class="dg"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>`;
const cmpCol = (name, tag, r) => `<div class="cc"><div class="cch"><b>${name}</b><span>${tag}</span></div>${r.map(x => `<div class="ccr"><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}</div>`;
SC['T1-3'] = () => chat({ top: hdrNB(), body: `<div class="msgs">${qK('Có 50 triệu tiền thưởng, gửi tiết kiệm sao cho lợi?')}${qP('Trong các kỳ hạn này, 12 tháng có lãi suất cao nhất.')}</div>
  <div class="cd a kh ssd">${cmpSec('Kỳ hạn ngắn', '3 hoặc 6 tháng', [['3 tháng · 4,0%', 'lãi 500 nghìn'], ['6 tháng · 4,8%', 'lãi 1,2 triệu']])}<i class="ke"></i>${cmpSec('Kỳ hạn dài', 'Lãi cao hơn', [['12 tháng · 5,5%', 'lãi 2,75 triệu']])}</div><div class="msgs">${qP('Anh định dùng khoản này vào việc gì, khi nào cần đến?')}</div><div class="grow"></div>`, ft: foot('Nhắn cho Pivi', [['Để dành cho con đi học', 'go', 'T1-4'], ['Chưa biết khi nào cần', 'chipmsg']]) });
SC['T1-4'] = () => chat({ top: hdrNB(), body: `<div class="msgs">${qK('Để đóng học phí lớp 1 cho con, tháng 9 năm sau')}${qP('Kỳ hạn 8 tháng đáo hạn ngày 24/8/2027, trước kỳ nhập học.')}</div>
  <div class="cd a kh"><div class="kho">${[['6 tháng', '4,8%'], ['8 tháng', 'Kịp nhập học', 1], ['12 tháng', '5,5%']].map(x => `<span class="${x[2] ? 'on' : ''}"><b>${x[0]}</b><small>${x[1]}</small></span>`).join('')}</div><i class="ke"></i>
  <div class="dg"><span>Gửi 50 triệu, lãi 5,0%/năm</span><b>≈ 51,67 triệu</b></div><div class="dg"><span>Đáo hạn</span><b>24/8/2027 · về tài khoản</b></div></div><div class="grow"></div>`, ft: foot('Nhắn cho Pivi', [['Tiếp tục mở sổ', 'go', 'T1-5'], ['Gửi 40 triệu thôi', 'chipmsg']]) });
SC['T1-5'] = () => chat({ top: hdrNB(), body: `<div class="msgs">${qK('Mở sổ 50 triệu')}${qP('Để chọn tài khoản trích tiền, em cần anh xác thực.')}</div><div class="grow"></div>`, extra: faceid() });
/* Tài khoản nguồn nằm TRONG khối xác nhận: chọn sẵn, bấm Đổi để chọn tài khoản khác (anh chốt 23/12, thay viên số dư trên header) */
const SWAPI = '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="#111113" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7h12.5M12.5 3.5 16 7l-3.5 3.5M16.5 13H4M7.5 9.5 4 13l3.5 3.5"/></svg>';
const ACCS = [['Tài khoản thanh toán', '1204 2222 6688', 82450000, 'Số dư', 'w'], ['Tài khoản thấu chi', '1204 2222 9031', 30000000, 'Hạn mức còn', 'o']];
/* Icon theo loại tài khoản (không dùng logo bank), nét 1.5 như bộ Iconly */
const ACCI = { w: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#111113" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.4h-3.9a2.4 2.4 0 0 1 0-4.8h3.9"/><path d="M17 12h-.3"/><path d="M7.5 3.8h8.8a4.2 4.2 0 0 1 4.2 4.2v8a4.2 4.2 0 0 1-4.2 4.2H7.7A4.2 4.2 0 0 1 3.5 16V8a4.2 4.2 0 0 1 4-4.2Z"/><path d="M7.6 8.4h5.4"/></svg>', o: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#111113" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3.5"/><path d="M3 9.5h18"/><path d="M7 15h3"/><path d="M16.5 13v4M14.5 15h4"/></svg>' };
const vnd = n => n.toLocaleString('vi-VN').replace(/,/g, '.') + ' ₫';
/* Hiển thị tài khoản nguồn theo pattern phổ biến (Apple Pay/Wallet, Revolut, Wise): thẻ thu nhỏ nhận diện + tên/số + số dư, cả hàng là vùng chạm 64px, icon hoán đổi ở cuối */
const accRow = (i, amt, aft) => { const a = ACCS[i]; return `<span class="alg">${ACCI[a[4]]}</span><span class="ak">Số tài khoản</span><b class="avl">${a[1]}</b><i class="asw">${SWAPI}</i><span class="ak">${aft && !i ? aft[0] : a[3]}</span><b class="avl">${aft && !i ? aft[1] : vnd(a[2])}</b>${amt && a[2] < amt ? `<em class="bad">Không đủ ${a[4] === 'o' ? 'hạn mức' : 'số dư'}, anh chọn tài khoản khác nhé</em>` : ''}`; };
/* Số dư và số tài khoản luôn hiện. Bấm Đổi: bottom sheet glass trượt lên để chọn tài khoản */
const acc = ({ label = 'Tài khoản nguồn', amt = 0, sel = 0, aft } = {}) => `<div class="acc" data-amt="${amt}" data-sel="${sel}" ${aft ? `data-aft="${aft.join('|')}"` : ''}><div class="ah"><small>${label}</small></div><button class="av" data-act="accchg" aria-label="Đổi tài khoản">${accRow(sel, amt, aft)}</button></div>`;
function accSheet(b) { const host = scrEl.querySelector(':scope > .scr:not(.leaving)'); host.querySelector('.acsh')?.remove(); const sel = +b.dataset.sel, amt = +b.dataset.amt;
  const sh = document.createElement('div'); sh.className = 'acsh'; sh.innerHTML = `<div class="acd" data-act="acclose"></div><div class="acp"><i class="grab"></i><b class="act">Chọn tài khoản nguồn</b>${ACCS.map((a, i) => `<button data-act="accpick" data-i="${i}" class="${i === sel ? 'on' : ''}"><span class="alg">${ACCI[a[4]]}</span><span><b>${a[0]}</b><small>${a[1]}</small><small>${a[3]} <b class="sm">${vnd(a[2])}</b>${amt && a[2] < amt ? `</small><small class="bad">Không đủ ${a[4] === 'o' ? 'hạn mức' : 'số dư'} cho giao dịch này` : ''}</small></span><i></i></button>`).join('')}</div>`;
  host.appendChild(sh); S.accB = b; requestAnimationFrame(() => sh.classList.add('on')); buzz(6); }
function accClose() { const sh = scrEl.querySelector('.acsh'); if (!sh) return; sh.classList.remove('on'); setTimeout(() => sh.remove(), 320); }
/* Thẻ xác nhận mở sổ theo Figma the/xac-nhan */
const saveCard = (done) => `<div class="cd a kh sv2"><h4>Học phí lớp 1 cho con · 8 tháng</h4><div class="svn">50.000.000 ₫</div><i class="ke"></i>
  <div class="dg"><span>Lãi</span><b>5,0%/năm · cuối kỳ</b></div><div class="dg"><span>Đáo hạn</span><b>24/08/2027 · về tài khoản</b></div>
  ${acc({ amt: 50000000, aft: ['Số dư sau khi mở', '12.450.000 ₫'] })}
  ${done ? busySl('Đang mở sổ…') : slider('Trượt để mở sổ', 'go5c')}</div>`;
SC['T1-5b'] = () => chat({ top: hdrNB(), body: `<div class="msgs">${qK('Mở sổ 50 triệu')}${qP('Để chọn tài khoản trích tiền, em cần anh xác thực.')}${qP('Anh xem lại giúp em nhé.')}</div>`, dock: saveCard(false) });
SC['T1-5c'] = () => chat({ top: hdrNB(), body: `<div class="msgs">${qK('Mở sổ 50 triệu')}${qP('Để chọn tài khoản trích tiền, em cần anh xác thực.')}${qP('Anh xem lại giúp em nhé.')}</div>`, dock: saveCard(true) });

const WAITN = 'Chưa có kết quả. Không gửi lại yêu cầu.', WAITP = 'Pivi đang xác thực. Anh chưa cần thao tác lại.';
const confirmCard = (title, r, fid, src = '', lab = 'Trượt để xác nhận') => `<div class="cd a"><h4>${title}</h4>${rows(r)}${src}${slider(lab, 'fid', fid)}</div>`;
const confirmT1 = fid => chat({ body: `<div class="msgs">${qK('Ứng 9 triệu')}${qP('Em đề xuất 9 triệu, dư một ít cho chi tiêu tới ngày lương.')}</div>`,
  dock: confirmCard('Ứng lương', [['Số tiền', '9.000.000 ₫'], ['Trả ngày', '05/05 · tự trích khi lương về'], ['Tổng trả', '9.058.000 ₫']], fid, acc({ label: 'Nhận vào tài khoản', aft: ['Số dư sau khi nhận', '12.200.000 ₫'] }), 'Trượt để ứng lương'), ft: foot('Muốn sửa gì, anh nhắn cho Pivi'), extra: fid ? faceid() : '' });
SC['T2-2'] = () => confirmT1(false);
SC['T2-3'] = () => confirmT1(true);
const progressCard = () => `<div class="cd p20 sh a" style="margin-top:16px"><div class="ph"><b>Học phí lớp 1 cho con</b><span class="okb">Đang gửi</span></div>
  <div class="amt"><b>50 triệu</b><span>→ ≈ 51,67 triệu</span></div><div class="blocks">${Array.from({ length: 8 }, (_, i) => `<i class="${i < 1 ? 'f' : i === 1 ? 'h' : ''}" style="animation:rise .4s ${.3 + i * .03}s both"></i>`).join('')}</div>
  <div class="pf"><span>Tháng 1/8 · lãi 5,0%/năm</span><span>Đáo hạn 24/8/2027</span></div></div>`;
SC['T1-6'] = () => chat({ top: hdr('HOMEBACK', false, true), body: success({ l1: 'Mở sổ thành công', n: 50000000, l3: 'Học phí lớp 1 cho con · 8 tháng', card: `<div class="rows">${rows([['Nhận về khi đáo hạn', '≈ 51,67 triệu'], ['Tiền lãi', '≈ 1,67 triệu · 5,0%/năm'], ['Đáo hạn', '24/8/2027, trước kỳ nhập học']])}</div>`, sec: ['Xem sổ', 'Chi tiết sổ nằm ngoài phạm vi bản demo này.'] }) });

/* T2 · nhóm EB, thiếu tiền trước ngày lương → ứng lương (Figma 927:10667, anh duyệt 24/12) */
const T2 = { t: 'Anh cần chuẩn bị thêm khoảng 8,6 triệu cho các khoản đến hạn trước kỳ lương.', c: [['Ứng lương 9 triệu', 'Phí ≈ 58 nghìn', 'Trả một lần khi lương về 5/5, em tự trích.', 1], ['Trả góp sao kê thẻ', 'Phí ≈ 136 nghìn', 'Chia 6,8 triệu thành 3 kỳ.', 0]] };
const t2top = () => `${eb('Còn 13 ngày nữa tới lương 5/5')}${t36(T2.t)}<div class="grow"></div>`;
SC['T2-1'] = () => chat({ body: `${t2top()}
  <div class="car a" id="car">${T2.c.map(c => `<div class="cd"><div class="hrow"><h5>${c[0]}</h5><span class="tg">${c[1]}</span></div><p>${c[2]}</p>${c[3] ? `<button class="why" data-act="go:T2-why">Vì sao Pivi gợi ý</button><button class="ch38" data-act="go" data-to="T2-2">Chọn cách này</button>` : `<button class="ch38" data-act="toast" data-msg="Trong bản demo, anh chọn Ứng lương để đi tiếp.">Chọn cách này</button>`}</div>`).join('')}</div>
  <div class="cdots a" id="cdots" style="margin-bottom:6px"><span>1/${T2.c.length}</span>${T2.c.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` });
SC['T2-why'] = () => chat({ body: `${t2top()}<div class="whyc xpand"><div class="whd"><b>Vì sao Pivi gợi ý</b><button data-act="go:T2-1">Thu gọn</button></div>
  ${['Lương về đều ngày 5 qua PVcomBank, 18 tháng liền.', 'Chưa trễ hạn thẻ lần nào.', 'Khoản cần thêm dưới 40% lương. Ứng 9 triệu là vừa đủ, phí khoảng 58 nghìn.'].map(x => `<p>${x}</p>`).join('')}
  <small>Nguồn: sao kê thẻ, lịch chuyển tiền, tài khoản lương</small><button class="yb44" data-act="go" data-to="T2-2">Chọn phương án này</button></div>` });
SC['T2-4'] = () => chat({ top: hdr('HOMEBACK', false, true), body: success({ l1: 'Đã nhận tiền ứng lương', n: 9000000, l3: 'Trả 9.058.000 ₫ ngày 5/5', card: `<div class="rows">${rows([['25/4', 'Em tự trả thẻ 6,8 triệu'], ['5/5', 'Lương về, em tự trích'], ['Pivi báo anh', 'Khi trả xong']])}</div>`, sec: ['Xem khoản vay', 'Chi tiết khoản vay nằm ngoài phạm vi bản demo này.'] }) });

/* T3 · chị Lan, khách ưu tiên, nói bằng giọng xuyên suốt một mạch chat (Figma 927:11039, anh duyệt 24/12) */
const T3Q = 'Năm sau chị cho con đi du học Úc. Em giúp chị chuẩn bị tài chính nhé?';
const XI = '<svg viewBox="0 0 22 22" fill="none" stroke="#111113" stroke-width="1.5" stroke-linecap="round"><circle cx="11" cy="11" r="8.25"/><path d="M8.4 8.4l5.2 5.2M13.6 8.4l-5.2 5.2"/></svg>';
/* Quả cầu voice luôn vàng: nghe = quầng vàng nhạt nở/mờ bên dưới; Pivi nói = cầu đứng yên, chỉ sóng bên trong chạy */
const vorb = (st, to) => `<button class="vorb ${st}" data-st="${st}" ${to ? `data-act="go" data-to="${to}"` : 'data-act="vorb"'} aria-label="${to ? 'Chạm để gửi' : 'Nói với Pivi'}"><i class="h1"></i><i class="h2"></i><span class="vw">${[10, 18, 26, 18, 10].map((h, i) => `<i style="height:${h}px;animation-delay:${i * .12}s"></i>`).join('')}</span></button>`;
/* Chữ chạy theo giọng nói: từ mới mờ 35%, nghe chắc thì đậm; chạm cầu để gửi thì thành bong bóng vàng */
/* 25/12 1h05 (anh): T3 dùng chung ô voice kiểu Claude với luồng tự trải nghiệm (khung glass, chữ đang nghe ở trên, hàng huỷ · sóng · dừng · gửi) */
const vft = (st = 'idle', to, said) => { const tx = said ? said.split(' ').map(w => `<span class="w">${w} </span>`).join('') : st === 'listen' ? '<span>Đang nghe…</span>' : st === 'speak' ? '<span>Pivi đang trả lời…</span>' : '<span>Pivi đang tính…</span>';
  return `<div class="ft vft"><div class="in vdock ${st}" data-st="${st}"><p class="vtx${said ? ' said' : ''}">${tx}</p><div class="vrow"><button class="vk vcl" data-act="BACK" aria-label="Đóng"><svg viewBox="0 0 22 22" fill="none" stroke="#56565E" stroke-width="1.6" stroke-linecap="round"><path d="M6.5 6.5l9 9M15.5 6.5l-9 9"/></svg></button><span class="vmid" aria-hidden="true"><span class="vw">${VBARS.map((h, i) => `<i style="--h:${h}px;animation-delay:${(i * .07) % 1.1}s"></i>`).join('')}</span></span><button class="vk vst" data-act="vorb" aria-label="Dừng"><i></i></button><button class="vgo" ${to ? `data-act="go" data-to="${to}"` : 'data-act="vorb"'} aria-label="Chạm để gửi"><svg viewBox="0 0 20 20" fill="none" stroke="#111113" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15.5V4.5M5.5 9l4.5-4.5L14.5 9"/></svg></button></div></div></div>`; };
const tth = (t, tag) => `<div class="tth"><h4>${t}</h4><span>${tag}</span></div>`;
const dgs = r => r.map(x => `<div class="dg"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');
const T3C = {
  cost: `<div class="cd kh sv2 q">${tth('Chi phí năm đầu ở Úc', 'Ước tính')}<div class="svn">1,4 tỷ</div><i class="ke"></i>${dgs([['Học phí đại học', '45.000 AUD'], ['Sinh hoạt', '30.000 AUD'], ['Visa và bảo hiểm', '3.200 AUD']])}</div>`,
  so: `<div class="cd kh sv2 q">${tth('Sổ sắp đáo hạn', '3 sổ')}<div class="svn">1,8 tỷ</div><i class="ke"></i>${dgs([['Sổ 1 · đáo hạn 12/5', '600 triệu'], ['Sổ 2 · đáo hạn 20/5', '700 triệu'], ['Sổ 3 · đáo hạn 28/5', '500 triệu']])}</div>`,
  plan: `<div class="cd kh sv2 q">${tth('Sổ học phí du học cho con', 'Đề xuất')}<div class="svn">1,4 tỷ</div><i class="ke"></i>${dgs([['Nguồn', 'Gộp từ 3 sổ đáo hạn'], ['Mua ngoại tệ', 'Rút dần khi AUD rẻ'], ['Còn lại về tài khoản', '400 triệu']])}
    <button class="why3" data-act="why3">Vì sao em gợi ý${IL('chev', 14, '#0346B0')}</button><div class="why3b"><p>Sổ giữ lãi tới khi cần, tiền không nằm không.</p><p>AUD lên xuống theo tuần, mua dần khi rẻ thay vì đổi hết một lần.</p><p>400 triệu dư về tài khoản để chị chi tiêu linh hoạt.</p><small>Nguồn: tiền gửi tại PVcomBank, tỷ giá AUD 3 tháng gần nhất</small></div>
    ${slider('Trượt để mở sổ', 't3open')}</div>`,
  aud: `<div class="cd kh sv2 q">${tth('Mua AUD cho kỳ 1', 'Lệnh mua')}<div class="svn">40.000 AUD</div><div class="svq">≈ 710.000.000 ₫</div><i class="ke"></i>${dgs([['Rút từ', 'Sổ học phí du học'], ['Chuyển vào', 'Tài khoản ngoại tệ'], ['Tỷ giá', '17.750 ₫']])}
    ${slider('Trượt để mua AUD', 't3buy')}</div>`,
  fx: `<div class="cd kh sv2 q">${tth('Tỷ giá AUD hôm nay', 'Giảm 1,4%')}<div class="svn">17.750 ₫</div><i class="ke"></i>${dgs([['2 tuần trước', '18.000 ₫'], ['Trung bình 3 tháng', '17.920 ₫'], ['Mua 40.000 AUD lúc này', 'Bớt ≈ 10 triệu']])}</div>`
};
SC['T3-0'] = () => chat({ body: `<div class="grow"></div>`, ft: vft('listen') });
SC['T3-1'] = () => chat({ body: `<div class="grow"></div>`, ft: vft('listen', 'T3-2', T3Q) });
SC['T3-2'] = () => chat({ body: `<div class="msgs">${qK(T3Q)}${seqB('p', 'Em tìm chi phí du học Úc cho chị nhé.', 1)}</div>`, ft: vft('speak') });
SC['T3-3'] = () => chat({ body: `<div class="msgs">${seqB('p', 'Năm đầu đại học ở Úc cần khoảng 1,4 tỷ đồng:', 1)}${T3C.cost}${seqB('p', 'Con số này đã sát với dự tính của chị chưa? Chị có con số riêng thì nói em nhé.', 1)}</div>`, ft: vft('listen', 'T3-3b', 'Sát rồi em') });
SC['T3-3b'] = () => chat({ body: `<div class="msgs">${seqB('k', 'Sát rồi em')}${seqB('p', 'Để em xem tài sản của chị nhé.', 1)}</div>`, ft: vft('speak') });
SC['T3-4'] = () => chat({ body: `<div class="msgs">${seqB('p', 'Ba sổ đáo hạn tháng 5, đủ theo mức chi phí ước tính của năm đầu:', 1)}${T3C.so}</div>`, ft: vft('speak') });
SC['T3-4b'] = () => chat({ body: `<div class="msgs"><div class="status q"><i class="sdot"></i><span class="shim">Đang so lãi suất, kỳ hạn và tỷ giá AUD</span>${chev(16)}</div></div>`, ft: vft('idle') });
SC['T3-5'] = () => chat({ body: `<div class="msgs"><div class="dlw q">${dln('Đã so lãi suất, kỳ hạn và tỷ giá AUD · 4 giây', ['Xem 3 sổ đáo hạn tháng 5', 'So lãi suất các kỳ hạn tới 2/2028', 'Xem tỷ giá AUD 3 tháng gần nhất', 'Soạn sổ học phí du học'])}</div>${seqB('p', 'Em gộp 3 sổ thành sổ học phí du học, vừa giữ lãi, vừa mua AUD dần khi rẻ:', 1)}${T3C.plan}</div>`, ft: vft('idle') });
SC['T3-7'] = () => chat({ top: hdr('HOMEBACK', false, true), body: success({ l1: 'Đã mở sổ học phí du học', n: '1,4 tỷ', u: '', l3: '400 triệu còn lại đã về tài khoản', card: `<div class="rows">${rows([['Từ hôm nay', 'Sổ giữ lãi, em theo dõi AUD'], ['Khi AUD rẻ', 'Em báo chị mua kỳ 1'], ['2/2028', 'Đủ năm đầu cho con']])}</div>`, sec: ['Xem sổ', 'Chi tiết sổ nằm ngoài phạm vi bản demo này.'], xong: 'T3-8' }) });
/* 31/12 (comment Kiên): so sánh và phân tích trước; khách yêu cầu tạo lệnh mua thì mới sang phần xác nhận */
const FXA = 'Học phí kỳ 1 sắp tới hạn đóng, nên em nghiêng về mua phần này khi giá đang thấp. Phần kỳ 2 cứ giữ lãi trong sổ, chờ thêm.', FXQ = 'Tạo lệnh mua 40.000 AUD';
SC['T3-9'] = () => chat({ body: `<div class="msgs">${seqB('p', 'AUD đang thấp hơn 2 tuần trước. Em so nhanh để chị cân nhắc:', 1)}${T3C.fx}${seqB('p', FXA, 1)}</div><div class="grow"></div>`, ft: foot('Nhắn cho Pivi', [[FXQ, 'go', 'T3-9b']]) }); /* 24/12 (comment anh): vào từ thông báo nên mặc định là thanh chat, không phải điều khiển voice */
SC['T3-9b'] = () => chat({ body: `<div class="msgs">${qP(FXA)}${qK(FXQ)}${qP('Em đã soạn lệnh. Chị xem lại rồi trượt để mua nhé.')}</div>`, dock: T3C.aud.replace('sv2 q', 'sv2 a') });
SC['T3-10'] = () => chat({ top: hdr('HOMEBACK', false, true), body: success({ l1: 'Đã mua ngoại tệ cho kỳ 1', n: 40000, u: ' AUD', l3: 'Vào tài khoản ngoại tệ · rẻ hơn ~10 triệu', card: `<div class="rows">${rows([['Hôm nay', 'Rút từ sổ học phí du học'], ['Phần còn lại', 'Vẫn giữ lãi trong sổ'], ['Kỳ 2', 'Em báo chị khi AUD rẻ']])}</div>`, sec: ['Xem tài khoản', 'Tài khoản ngoại tệ nằm ngoài phạm vi bản demo này.'], xong: 'T3-H' }) });
/* Phân tích chi tiêu (bản cũ, giữ cho Tự trải nghiệm: "tháng này tiêu vào đâu") */
const seqB = (k, t, type) => `<div class="${k === 'k' ? 'bk' : 'bp'} q" ${type ? 'data-type="1"' : ''}>${t}</div>`;
SC['SP-a'] = () => chat({ top: hdrPivi(), body: `<div class="msgs">${seqB('k', 'Tháng này anh tiêu nhiều nhất vào đâu?')}${seqB('p', 'Để trả lời, em cần đọc giao dịch thẻ và tài khoản của anh. Anh cho phép nhé?', 1)}</div>
  <div class="cd r20 q" style="margin-top:10px"><h4 style="line-height:19.5px">Cho Pivi dùng dữ liệu chi tiêu?</h4>
  ${[['paper', 'Em dùng giao dịch 12 tháng gần nhất'], ['chart', 'Để phân loại chi tiêu và nhắc khi vượt mức'], ['info', 'Không chia sẻ ra ngoài PVcomBank'], ['setting', 'Tắt hoặc xoá bất cứ lúc nào trong "Pivi nhớ gì về anh"']].map((x, i) => `<div style="display:flex;gap:10px;align-items:flex-start;margin-top:${i ? 13 : 13}px;font-size:13px;line-height:18px">${IL(x[0], 18)}<span style="padding-top:1px">${x[1]}</span></div>`).join('')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:15px"><button style="height:44px;border-radius:22px;background:#FFF6D6;font-size:15px;font-weight:600" data-act="go" data-to="SP">Chỉ lần này</button><button style="height:44px;border-radius:22px;background:#FFC709;font-size:15px;font-weight:600" data-act="go" data-to="SP">Cho phép</button></div>
  <button class="lnk" style="width:100%;margin-top:12px" data-act="toast" data-msg="Không sao. Pivi chỉ trả lời dựa trên những gì anh nói.">Không cho phép</button></div><div class="grow"></div>` });
SC.SP = () => chat({ body: `${eb('Quản trị tài chính')}${t36('Tiền của anh đã đi đâu')}
  <button class="cd p20 sh hot big a" style="margin-top:16px;text-align:left;width:100%" data-act="go" data-to="SP-3"><div class="ph"><span style="font-size:13px;font-weight:500;color:#6B6B73">Tháng 11 · 16,3 triệu</span><span class="okb" style="background:#FFEBEB;color:#CC2626">Mua sắm +24%</span></div>
  <div style="font-size:17px;line-height:22px;font-weight:600;margin-top:14px">Mua sắm online tăng mạnh nhất</div>
  <div class="sbar"><i style="flex:110;background:#111113"></i><i style="flex:90;background:var(--rad)"></i><i style="flex:112;background:#DCE6F7"></i></div>
  <div class="lg"><span><i style="background:#111113"></i>Ăn uống</span><span><i style="background:var(--radc)"></i>Mua sắm</span><span><i style="background:#DCE6F7"></i>Hoá đơn</span></div>
  <div style="font-size:12px;line-height:16px;color:#6B6B73;margin-top:14px">Dựa trên: giao dịch thẻ và tài khoản tháng 11</div></button><div class="grow"></div>`, ft: foot(undefined, [['Hữu ích', 'chipmsg'], ['Chưa đúng', 'go', 'SP-b']]) });
SC['SP-b'] = () => chat({ top: hdrPivi(), body: `<div class="msgs">${seqB('k', 'Tháng này anh tiêu bao nhiêu?')}${seqB('p', 'Tháng 12 anh đã tiêu 18,4 triệu, nhiều hơn tháng 11 khoảng 2,1 triệu, chủ yếu do ăn uống.', 1)}
  ${seqB('k', 'Chưa đúng')}${seqB('p', 'Cảm ơn anh. Em sai ở đâu ạ?', 1)}${seqB('k', 'Phân loại')}${seqB('p', 'Em xếp nhầm 1,2 triệu học phí của con vào Ăn uống. Đã sửa lại: tháng 12 ăn uống là 6,1 triệu, học cho con 3,4 triệu.', 1)}</div><div class="grow"></div>`, ft: foot(undefined, [['Xem chi tiết ăn uống', 'chipmsg'], ['So với tháng 11', 'chipmsg']], 'y') });
SC['SP-3'] = () => chat({ body: `${eb('Pivi gợi ý riêng cho anh')}${t36('Mua sắm online tăng 3 tháng liền')}
  <div class="cd p20 a" style="margin-top:16px;padding-bottom:18px;position:relative"><div style="font-size:11px;line-height:13px;font-weight:600;color:#6B6B73">MUA SẮM ONLINE · 3 THÁNG LIỀN</div><div style="font-size:40px;line-height:48px;font-weight:700;color:#E5474D;margin-top:5px">+24%</div><div style="font-size:13px;line-height:18px;color:#6B6B73;margin-top:4px">so với trung bình 6 tháng trước</div><svg class="spark" viewBox="0 0 154 34" fill="none"><path d="M1 33L32 26L61 30L91 16L122 18L153 1" stroke="#E5474D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="grow"></div>
  <div class="cd a" style="margin-bottom:-4px"><h4>Nếu giảm 1 triệu mỗi tháng</h4><div style="font-size:13px;line-height:18px;color:#6B6B72;margin-top:8px">Quỹ học của bé đạt mục tiêu sớm hơn 4 tháng.</div>
  <button class="lnk" style="display:flex;align-items:center;gap:4px;margin-top:6px;line-height:16px" data-act="toast" data-msg="Mua sắm online tăng 3 tháng liền, trong khi quỹ học của bé là mục tiêu anh đặt ưu tiên.">Vì sao Pivi gợi ý${IL('chev', 14, '#0346B0')}</button>${slider('Trượt để áp dụng', 'apply')}</div>`, ft: foot('Để sau hoặc muốn sửa, anh nhắn Pivi') });


/* 29/12 (comment anh): "Ăn uống tăng 18%" không mở dashboard nữa. Pivi tự phân tích hành vi chi tiêu, nói rõ vì sao, rồi tư vấn một việc cụ thể, liền mạch trong một hội thoại */
const anTop = () => hdr('BACK', S.c5 === 'c');
const AN = {
  q1: 'Từ giờ tới lương anh còn tiêu được bao nhiêu?',
  p1: 'Trừ các khoản sắp đến hạn, anh còn 4,8 triệu cho 16 ngày, khoảng 300 nghìn mỗi ngày. Tuần này anh đang tiêu khoảng 420 nghìn mỗi ngày, nhanh hơn mức đó.',
  c1: `<div class="cd kh sv2">${tth('Tiêu được tới lương', 'Lương 5/1')}<div class="svn">4.800.000 ₫</div><i class="ke"></i>${dgs([['Mỗi ngày', '≈ 300.000 ₫'], ['Tuần này đang tiêu', '≈ 420.000 ₫/ngày'], ['Đã trừ sắp đến hạn', 'Internet, góp tiết kiệm']])}</div>`,
  q2: 'Nhắc anh giữ mức này',
  p2: 'Mỗi tối em báo anh còn tiêu được bao nhiêu. Ngày nào vượt 300 nghìn, em nhắc ngay.'
};
SC['AN-1'] = () => chat({ top: anTop(), body: `<div class="msgs">${qK(AN.q1)}${qP(AN.p1)}</div>${AN.c1}<div class="grow"></div>`, ft: foot(undefined, [[AN.q2, 'go', 'AN-2'], ['Để anh tự để ý', 'chipmsg']]) });
SC['AN-2'] = () => chat({ top: anTop(), body: `<div class="msgs">${qK(AN.q1)}<div class="bp a">${AN.p1}</div>${AN.c1.replace('class="cd kh sv2"', 'class="cd kh sv2 a"')}${qK(AN.q2)}${qP(AN.p2)}</div>`,
  dock: `<div class="cd kh sv2">${tth('Mức tiêu mỗi ngày', 'Đề xuất')}<div class="svn">300.000 ₫<small style="font-size:15px;color:#6B6B72"> /ngày</small></div><i class="ke"></i>${dgs([['Mỗi tối 21h', 'Báo số còn tiêu được'], ['Ngày vượt mức', 'Em nhắc ngay'], ['Đến lương 5/1', 'Em tự tính lại']])}${slider('Trượt để bật', 'apply')}</div>`,
  ft: foot('Muốn sửa gì, anh nhắn cho Pivi') });
SC['AN-3'] = () => chat({ top: hdr('BACK', false, true), body: success({ l1: 'Đã bật nhắc mức tiêu', n: '300.000', u: ' ₫/ngày', l3: 'Từ nay tới lương 5/1', card: `<div class="rows">${rows([['Mỗi tối 21h', 'Báo số còn tiêu được'], ['Ngày vượt mức', 'Em nhắc ngay'], ['Tắt lại', 'Trong Cài đặt Pivi']])}</div>`, sec: ['Cài đặt Pivi', 'Anh tắt hoặc chỉnh mức này trong Cài đặt Pivi.'] }) });



/* Widget flow */
/* Thẻ người nhận theo concept Transfer (932:11104): logo ngân hàng, tên, ngân hàng | số tài khoản */
const BANK = { vcb: 'Vietcombank', agribank: 'Agribank', tcb: 'Techcombank', bidv: 'BIDV', mb: 'MB Bank' };
const rcpt = (label, list, cls = 'a') => `<div class="cd rc ${cls}"><p class="rcl">${label}</p>${list.map(r => `<button class="rr${r.hot ? ' hot' : ''}" data-act="${r.to ? 'go' : 'toast'}" data-to="${r.to || ''}" data-msg="${r.msg || 'Trong bản demo, anh chọn Mẹ để đi tiếp.'}"><img src="assets/bank-${r.b}.png" alt="${BANK[r.b]}"><span><b>${r.n}</b><small>${BANK[r.b]}<i></i>${r.s}</small></span></button>`).join('')}</div>`;
/* 22/12 (comment anh): không làm nổi một người nhận; cho đủ lựa chọn nhanh: Thường chuyển / Đã lưu / Gần đây */
const RQ = {
  f: [{ n: 'Mẹ', b: 'vcb', a: '1204 2222 1234', s: 'Hằng tháng · lần trước 2.000.000 ₫', to: 'TR2' }, { n: 'Bố', b: 'agribank', a: '3301 8820 4417', s: '2 lần/tháng · lần trước 1.000.000 ₫' }, { n: 'Chị gái', b: 'bidv', a: '2150 0047 3362', s: 'Thỉnh thoảng · lần trước 500.000 ₫' }],
  s: [{ n: 'Mẹ', b: 'vcb', s: '1204 2222 1234', to: 'TR2' }, { n: 'Bố', b: 'agribank', s: '3301 8820 4417' }, { n: 'Anh trai', b: 'tcb', s: '1903 5521 0098' }, { n: 'Chị gái', b: 'bidv', s: '2150 0047 3362' }, { n: 'Bạn cùng phòng', b: 'mb', s: '0868 1234 567' }],
  r: [{ n: 'Bạn cùng phòng', b: 'mb', s: 'Hôm qua · 350.000 ₫' }, { n: 'Mẹ', b: 'vcb', s: '05/12 · 2.000.000 ₫', to: 'TR2' }, { n: 'Anh trai', b: 'tcb', s: '02/12 · 1.200.000 ₫' }]
};
const RQT = [['f', 'Thường chuyển'], ['s', 'Đã lưu'], ['r', 'Gần đây']];
const rrows = list => list.map(r => `<button class="rr" data-act="${r.to ? 'go' : 'toast'}" data-to="${r.to || ''}" data-msg="Trong bản demo, anh chọn Mẹ để đi tiếp."><img src="assets/bank-${r.b}.png" alt="${BANK[r.b]}"><span><b>${r.n}</b><small>${BANK[r.b]}<i></i>${r.a || r.s}</small>${r.a ? `<small class="rh">${r.s}</small>` : ''}</span></button>`).join('');
const rpick = (k = 'f') => `<div class="cd rc a rq"><div class="rqt" role="tablist">${RQT.map(([id, l]) => `<button role="tab" class="${id === k ? 'on' : ''}" data-act="rtab" data-k="${id}">${l}</button>`).join('')}</div><div class="rql">${rrows(RQ[k])}</div></div>`;
SC.TR = () => chat({ top: hdrNB(), body: `${eb('Chuyển tiền')}${t36('Anh muốn chuyển tiền tới đâu?')}
  ${rpick()}<div class="grow"></div>`, ft: foot('Gõ hoặc nói: chuyển cho ai, bao nhiêu') });
/* TR2 · đã chọn Mẹ, Pivi hỏi số tiền (chip gợi ý, không hiện số dư) */
const TRX = 'Trong bản demo, anh chọn 2 triệu để đi tiếp.';
SC.TR2 = () => chat({ top: hdrNB(), body: `<div class="msgs">${qP('Anh muốn chuyển tiền tới đâu?')}${qK('Mẹ')}${qP('Anh muốn chuyển bao nhiêu cho Mẹ?')}</div><div class="grow"></div>`, ft: foot('Hoặc nhập số tiền khác', [['2 triệu', 'go', 'W5'], ['1 triệu', 'toast', '', TRX]]) }); /* 29/12 (anh): chip chỉ là số theo thói quen, không ghi giải thích */
SC.W4b = () => chat({ top: hdrNB(), body: `<div class="msgs">${seqB('k', 'Chuyển cho mẹ 2 triệu')}${seqB('p', 'Anh có 2 người nhận tên "Mẹ". Anh muốn chuyển cho ai?', 1)}</div>
  ${rcpt('Có 2 người nhận tên Mẹ', [{ n: 'Mẹ · Vietcombank', b: 'vcb', s: '1204 2222 1234', to: 'W5' }, { n: 'Mẹ · Agribank', b: 'agribank', s: '1204 2222 5678', msg: 'Trong bản demo, anh chọn tài khoản Vietcombank để đi tiếp.' }], 'q tight')}
  <div class="q" style="font-size:12px;line-height:16px;color:#6B6B72;margin:10px 0 0 4px">Pivi chưa chuyển tiền cho tới khi anh chọn và xác nhận.</div><div class="grow"></div>`, ft: foot('Chuyển tới người khác?') });
/* Luồng chuyển tiền liền mạch trong một đoạn chat: chọn người nhận → Pivi trả lời bằng bong bóng + thẻ xác nhận (slider trong thẻ), như T1-5b */
const trCard = fid => `<div class="cd a kh sv2"><h4>Chuyển tiền cho Mẹ</h4><div class="svn">2.000.000 ₫</div><i class="ke"></i>
  <div class="dg"><span>Người nhận</span><b>Mẹ</b></div><div class="dg"><span>Số tài khoản</span><b>1204 2222 1234</b></div><div class="dg"><span>Ngân hàng</span><b>Vietcombank</b></div><div class="dg"><span>Phí</span><b>0 ₫</b></div>
  ${acc({ amt: 2000000 })}
  ${slider('Trượt để xác nhận', 'fid', fid)}</div>`;
/* W5: nối tiếp TR2 (bong bóng "2 triệu") hoặc vào thẳng khi khách gõ/nói đủ "chuyển cho mẹ 2 triệu" */
const confirmW = fid => { if (!fid) S.trQ = S.prev === 'TR2' ? '2 triệu' : S.prev === 'W6' && S.trQ ? S.trQ : 'Chuyển cho mẹ 2 triệu';
  return chat({ top: hdrNB(), body: `<div class="msgs">${qK(S.trQ || 'Chuyển cho mẹ 2 triệu')}${qP(fid ? WAITP : 'Pivi soạn sẵn rồi, anh xem lại rồi trượt để chuyển nhé.')}</div>`, dock: trCard(fid), ft: foot('Muốn sửa gì, anh nhắn cho Pivi'), extra: fid ? faceid() : '' }); };
SC.W5 = () => confirmW(false);
SC.W6 = () => confirmW(true);
/* Hoá đơn: từ Trang Pivi (việc cần duyệt) → xem lại, trượt → Face ID → thành công */
const billCard = fid => `<div class="cd a kh sv2"><h4>Hoá đơn điện tháng 12</h4><div class="svn">1.240.000 đ</div><i class="ke"></i>
  ${dgs([['Nhà cung cấp', 'EVN Hà Nội'], ['Mã khách hàng', 'PD13 •••• 482'], ['Kỳ', '11/2026 · hạn 20/12'], ['Phí', '0 ₫']])}
  ${acc({ amt: 1240000 })}${slider('Trượt để thanh toán', 'fid', fid)}</div>`;
const confirmHD = fid => chat({ top: hdrNB(), body: `<div class="msgs">${qK('Duyệt hoá đơn điện tháng 12')}${qP(fid ? WAITP : 'Pivi điền sẵn từ hoá đơn, anh xem lại rồi trượt để thanh toán nhé.')}</div>`, dock: billCard(fid), ft: foot('Muốn sửa gì, anh nhắn cho Pivi'), extra: fid ? faceid() : '' });
SC['HD-1'] = () => confirmHD(false);
SC['HD-2'] = () => confirmHD(true);
const RB = [[287, 95, '#0345B0', 10, 10, 40], [113, 113, '#FFC70A', 4, 7, -60], [97, 35, '#0345B0', 10, 6, 80], [209, 13, '#FFE080', 14, 10, -30], [308, 56, '#FFC70A', 7, 7, 120]];
/* Pattern màn thành công dùng chung: confetti + mascot Vui + thông báo + con số + thẻ nội dung tuỳ biến + 2 nút */
const SN = [[-150, -70, '#0345B0', 8, 4, 10, 12, 20], [-110, -120, '#FFC70A', 4, 8, 11, -10, -40], [-60, -140, '#FFE080', 10, 6, 9.5, 14, 70], [-20, -95, '#0345B0', 4, 7, 12, -12, 10], [30, -150, '#FFC70A', 9, 5, 10.5, 10, -60], [75, -110, '#FFE080', 5, 9, 11.5, -14, 30], [120, -135, '#0345B0', 8, 5, 9, 12, -20], [160, -60, '#FFC70A', 6, 6, 10, -10, 50], [-170, -20, '#FFE080', 6, 4, 11, 10, -30], [175, -15, '#0345B0', 4, 6, 12, -12, 80]];
/* Pattern màn thành công dùng chung: ruy băng bung từ mascot như pháo hoa rồi rơi chậm như tuyết + mascot Vui + thông báo + con số + thẻ nội dung tuỳ biến + 2 nút */
const success = ({ l1, n, u = ' ₫', l3, card, sec = ['Chia sẻ', 'Chia sẻ biên lai nằm ngoài phạm vi bản demo này.'], xong = 'C1' }) => `<div class="res"><div class="snow" aria-hidden="true">${SN.map((c, i) => `<b style="--bx:${c[0]}px;--by:${c[1]}px;--bd:${(.2 + i * .025).toFixed(3)}s"><i style="width:${c[3]}px;height:${c[4]}px;background:${c[2]};--d:${c[5]}s;--sx:${c[6]}px;--r0:${c[7]}deg"></i></b>`).join('')}</div>
  <div class="mw">${mascot(80, 'Vui')}<span class="badge2">${ck('#111113', 13)}</span></div>
  <div class="l1 a">${l1}</div><div class="l2 a" id="amt" ${typeof n === 'number' ? `data-n="${n}"` : ''} data-u="${u}">${typeof n === 'number' ? n.toLocaleString('vi-VN') : n}${u}</div><div class="l3 a">${l3}</div>
  <div class="cust a">${card}</div>
  <div class="two a"><button data-act="toast" data-msg="${sec[1]}">${sec[0]}</button><button class="y" data-act="go" data-to="${xong}">Xong</button></div></div><div class="grow"></div>`;
SC['HD-3'] = () => chat({ top: hdr('BACK', false, true), body: success({ l1: 'Thanh toán thành công', n: 1240000, u: ' đ', l3: 'Hoá đơn điện tháng 12 · EVN Hà Nội', card: `<div class="rows">${rows([['Mã khách hàng', 'PD13 •••• 482'], ['Thời gian', '19:32 · 20/12/2026'], ['Mã giao dịch', '81702']])}</div>` }) });
SC['SP-4'] = () => chat({ top: hdr('BACK', false, true), body: success({ l1: 'Đã áp dụng gợi ý', n: '1 triệu', u: '/tháng', l3: 'Giảm chi mua sắm online', card: `<div class="rows">${rows([['Quỹ học của bé', 'Đạt mục tiêu sớm hơn 4 tháng'], ['Pivi ghi vào', 'Việc Pivi đã làm'], ['Tắt lại', 'Trong Cài đặt Pivi']])}</div>`, sec: ['Cài đặt Pivi', 'Anh tắt hoặc chỉnh lại gợi ý này trong Cài đặt Pivi.'] }) });
SC.W7 = () => chat({ top: hdr('BACK', false, true), body: success({ l1: 'Chuyển tiền thành công', n: 2000000, u: ' đ', l3: 'cho Mẹ', card: `<div class="rows">${rows([['Tài khoản nhận', 'Vietcombank ··· 1234'], ['Thời gian', '20:15 · 20/12/2026'], ['Mã giao dịch', '81624']])}</div>` }) });

/* Điều hướng */
/* Việc Pivi đang làm: mở ngay trong menu, chạm một việc để làm tiếp đúng chỗ đang dở (giống thẻ việc dở B1) */
const WORKS = [['Mở sổ Học phí lớp 1 cho con · 3/4', 'Chờ anh xác nhận', 3, 'T1-5b']];
const DRAWER = () => `<div class="drw">
  <button class="pvc" data-act="go" data-to="C5">${mascot(56)}<span class="tx"><b>Pivi</b><small><i></i>1 việc cần duyệt</small></span>${chev(16, '#111113')}</button>
  <div class="srch gls2">${IL('search', 18, '#6B6B73')}Tìm hội thoại</div>
  <div class="grp gls2 wkg"><button class="lr" data-act="drawerwork"><span class="ic36 w">${IL('time', 20)}</span><b>Việc Pivi đang làm</b><span class="badge">1</span><i class="wkc">${chev(16)}</i></button><div class="wkl"><div>${WORKS.map(w => `<button class="wk" data-act="wkgo" data-to="${w[3]}"><small>${w[0]}</small><b>${w[1]}</b><span class="bar4">${[0, 1, 2, 3].map(i => `<i class="${i < w[2] ? 'f' : ''}"></i>`).join('')}</span></button>`).join('')}</div></div></div>
  <div class="dlbl">Đã xong</div>
  <div class="grp gls2 dx">${[['wallet', 'Tiết kiệm', '18/12', 'C4'], ['send', 'Chuyển tiền', '19/12'], ['paper', 'Hoá đơn', '15/12'], ['card', 'Thẻ', '02/12'], ['chart', 'Chi tiêu', '10/12'], ['profile', 'Hỗ trợ tài khoản', '28/11']].map(x => `<button class="lr" data-act="${x[3] ? 'go' : 'toast'}" data-to="${x[3] || ''}" data-msg="Trong bản demo, mở mục Tiết kiệm để xem mẫu lịch sử."><span class="ic36">${IL(x[0], 20)}</span><b>${x[1]}</b><span class="r">${x[2]}</span></button>`).join('')}</div>
  <div class="dfoot"><button class="gls2" data-act="toast" data-msg="Liên hệ hỗ trợ: tổng đài PVcomBank 1900 5555 92.">${ICON.call}Liên hệ hỗ trợ</button><button class="gls2 gear" data-act="go" data-to="C7" aria-label="Cài đặt">${IL('setting', 22)}</button></div></div>`;
const bento = (a, extra0 = '') => `<div class="bento a">${a.map((x, i) => `<button class="big${x[5] ? ' wi' : ''}" data-act="${x[2] || 'toast'}" data-to="${x[3] || ''}" data-msg="${x[4] || 'Mục này là gợi ý mẫu trong bản demo.'}">${x[5] ? `<span class="ic36">${IL(x[5], 20)}</span>` : ''}<b>${x[0]}</b><small>${x[1]}</small>${i === 0 ? extra0 : ''}</button>`).join('')}</div>`;
SC.C2 = () => chat({ top: hdr(), body: `<div class="a" style="display:flex;align-items:center;gap:8px;margin-top:8px"><span style="height:26px;padding:0 10px;border-radius:13px;background:#EDF3FD;color:#0346B0;font-size:13px;font-weight:600;display:flex;align-items:center"># Tiết kiệm</span><span style="font-size:12px;color:#6B6B72">Pivi đã xếp vào channel này</span></div>
  <div class="eb a" style="margin-top:10px">${spk(14)}<span>Pivi trả lời</span></div>${t36('Có hai cách hợp với mục tiêu dài hạn của anh')}<div class="grow"></div>
  <div style="margin-bottom:8px">${bento([['Gửi góp định kỳ', 'Được: lãi ổn định, đều đặn mỗi tháng. Mất: rút trước hạn thì giảm lãi.', 'go', 'T2-2'], ['Tiết kiệm linh hoạt', 'Rút lúc nào cũng được, lãi thấp hơn'], ['So sánh chi tiết', 'Theo số tiền và thời gian của anh', 'go', 'T1-3']])}</div>`, ft: foot('Hỏi thêm Pivi') });
SC.C4 = () => chat({ top: hdrT('Tiết kiệm', 'Việc đã xong, bấm để về đúng chỗ trong chat'), body: `<div class="lbl2 a">Lịch đang chạy</div>
  <div class="cd r20 a" style="padding:14px;display:flex;gap:12px"><span class="ic36">${IL('time', 20)}</span><div style="flex:1"><b style="font-size:15px;line-height:20px;font-weight:600">Gửi góp cho con</b><div style="font-size:12px;line-height:16px;color:#6B6B72;margin-top:3px">2.000.000 đ · ngày 5 hằng tháng · tới 05/01</div>
  <div style="display:flex;gap:8px;margin-top:10px"><button class="hbtn" style="height:32px;padding:0 17px;border-radius:16px;background:#FFF6D6;font-size:13px;font-weight:600" data-act="toast" data-msg="Pivi đã dừng lịch. Anh bật lại được bất cứ lúc nào.">Dừng lịch</button><button class="hbtn" style="height:32px;padding:0 13px;border-radius:16px;background:#FFC709;font-size:13px;font-weight:600" data-act="toast" data-msg="Muốn sửa gì, anh nhắn cho Pivi.">Sửa</button></div></div></div>
  <div class="lbl2 a" style="margin-top:26px">Tháng 12</div>
  ${[['wallet', 'Mở sổ 50.000.000 đ · 6 tháng', '18/12 · lãi 5,2%/năm · đáo hạn 18/06/2027'], ['send', 'Tất toán sổ 20.000.000 đ', '02/12 · tiền về tài khoản ··· 4821']].map((x, i) => `<button class="cd r20 a big" style="padding:14px;display:flex;gap:12px;text-align:left;margin-top:${i ? 10 : 0}px" data-act="go" data-to="T1-6"><span class="ic36">${IL(x[0], 20)}</span><span style="flex:1"><b style="display:block;font-size:15px;line-height:20px;font-weight:600">${x[1]}</b><span style="display:block;font-size:12px;line-height:16px;color:#6B6B72;margin-top:3px">${x[2]}</span></span></button>`).join('')}`, ft: '' });
SC.C5 = () => SC['C5' + S.c5]();
/* 24/12 21h (anh): màn mặc định từ Trang chủ (C5a) và từ menu (C1) đồng bộ bento có icon như C5c; hoá đơn điện là ô lớn nhất */
const DUYET = `<span style="margin-top:auto;margin-bottom:1px;height:32px;padding:0 16px;border-radius:16px;background:var(--rad);font-size:13px;font-weight:600;display:flex;align-items:center">Xem và duyệt</span>`;
const DAYB = [['Hoá đơn điện tháng 12', '1.240.000 đ · hạn 20/12', 'go', 'HD-1', '', 'paper'], ['Số dư các tài khoản', 'Xem nhanh tất cả tài khoản', 'toast', '', 'Xem số dư chi tiết nằm ngoài phạm vi bản demo này.', 'wallet'], ['Còn 4,8 triệu tới lương', '≈ 300 nghìn mỗi ngày', 'go', 'AN-1', '', 'chart']];
const c5 = (t1, t2, cards, extra0) => chat({ top: hdr('BACK', S.c5 === 'c').replace('••••••', '128.450.000 ₫'), body: `${eb(t1, 1)}${t36(t2)}<div class="grow"></div><div style="margin-bottom:8px">${bento(cards, extra0)}</div>` });
SC.D2 = () => `<div class="scr gap ld"><div class="gp">${mascot(96)}<b style="font-size:17px;line-height:22px;font-weight:500">Pivi đang chuẩn bị…</b><span class="dots"><i></i><i></i><i></i></span></div></div>`;
SC.D3 = () => chat({ top: hdrNB(), body: `${eb(greet().split(',')[0], 1)}${t36('Hôm nay anh muốn tìm hiểu điều gì?')}<div class="grow"></div><div style="margin-bottom:8px">${bento([['Gửi tiết kiệm sao cho lợi?', 'Pivi so sánh các cách gửi theo mục tiêu của anh', 'go', 'T1-2'], ['Pivi làm được gì?', 'Xem những việc Pivi hỗ trợ', 'go', 'T1-2a'], ['Lãi suất hôm nay', 'Theo từng kỳ hạn']])}</div>` });
const resume = () => `<button class="cd a rsm" data-act="go" data-to="B2"><small>Mở sổ Học phí lớp 1 cho con</small><b>50.000.000 ₫ · đã chọn xong, chỉ còn bước xác nhận</b><span class="bar4"><i class="f"></i><i class="f"></i><i class="f"></i><i></i></span><span class="rs">Bước 3/4 · Tiếp tục →</span></button>`;
SC.B1 = () => chat({ top: hdrNB(), body: `${eb('Việc đang dở · 10 phút trước', 1)}${t36('Anh làm tiếp việc mở sổ nhé?')}<div class="grow"></div><div style="margin:8px 0">${bento([['Mở sổ Cố Định 24 tháng', '50.000.000 ₫ · đã chọn xong, chỉ còn bước xác nhận', 'go', 'B2'], ['Pivi làm được gì?', 'Xem những việc Pivi hỗ trợ', 'go', 'T1-2a'], ['Lãi suất hôm nay', 'Theo từng kỳ hạn']], `<span class="bar4" style="margin-top:auto;width:100%"><i class="f"></i><i class="f"></i><i class="f"></i><i></i></span><span style="font-size:12px;font-weight:600;margin:8px 0 -1px">Bước 3/4 · Tiếp tục →</span>`)}</div>` });
SC.B2 = () => chat({ top: hdrNB(), body: `<div class="msgs"><div class="dtl a">Hôm nay 14:20</div>${qK('Có 50 triệu tiền thưởng, gửi tiết kiệm sao cho lợi?')}${qP('Có 2 cách hợp với tiền để dành cho con: Tích Lũy góp dần từ 10.000 ₫, hoặc Cố Định lãi đến 6,5%/năm.')}${qK('Để dành học phí, con tôi 5 tuổi')}${qP('Mục tiêu dài thì Cố Định lợi hơn. Pivi gợi ý kỳ hạn 24 tháng.')}${qK('Mở sổ 50 triệu')}</div><div class="grow"></div><button class="newest rnd a" data-act="go" data-to="T1-5b" aria-label="Về tin mới nhất"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111113" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button>` });
/* 31/12 (comment anh): chỉ lối vào ô "Nhắn cho Pivi" ở Trang chủ mở màn chào kiểu mở app Claude: mascot + một câu ở giữa, không gợi ý, không chip */
const HELLO = () => ['Anh Minh cần em', 'hỗ trợ việc gì ạ?'];
SC.C0 = () => { let n = 0; return chat({ top: hdr(), body: `<div class="hello"><div class="hlm"><i class="hls"></i><div class="hlf">${mascot(92)}</div></div><h2>${HELLO().map(l => `<span class="hll">${l.split(' ').map(w => `<span style="--i:${n++}">${w}</span>`).join(' ')}</span>`).join(' ')}</h2></div>` }); };
SC.C5a = () => c5(greet(), 'Anh cần Pivi giúp gì hôm nay?', DAYB, DUYET);
SC.C5b = () => c5('Lương tháng 12 đã về', 'Gửi góp 2 triệu cho quỹ học của bé nhé?', [['Gửi góp 2 triệu ngay', 'Quỹ học của bé đạt 64% mục tiêu sau lần này', 'go', 'T2-2'], ['Đổi số tiền', 'Anh nhắn, Pivi tính lại', 'toast', '', 'Anh nhắn số tiền mới, Pivi tính lại.'], ['Để sau', 'Pivi nhắc lại ngày 25/12', 'toast', '', 'Pivi sẽ nhắc lại ngày 25/12.']],
  `<span style="margin-top:auto;width:100%;height:8px;border-radius:4px;background:#FFF1C2;overflow:hidden;display:block"><i style="display:block;height:100%;width:64%;border-radius:4px;background:var(--rad);animation:grow64 1s .5s var(--ease) both"></i></span><span style="font-size:12px;font-weight:600;margin:8px 0 -1px">64% → 70%</span>`);
SC.C5c = () => c5('Pivi nhắc anh', 'Có 1 việc cần anh duyệt hôm nay', [['Duyệt hoá đơn điện', '1.240.000 đ · hạn hôm nay 20/12', 'go', 'HD-1', '', 'paper'], ['Hoá đơn Internet', 'Pivi tự trả ngày 25/12', '', '', 'Pivi tự trả khi đến hạn, anh không cần làm gì.', 'time'], ['Đã trả tháng này', '3 hoá đơn · 2,1 triệu', '', '', 'Lịch sử hoá đơn nằm ngoài phạm vi bản demo này.', 'paper']], DUYET);
/* 29/12 (anh): bước "Phân tích chi tiêu" mở thẳng màn có lối vào luồng này (giao diện như C5c, id riêng để danh sách bước sáng đúng) */
SC.C5s = () => SC.C5c();
SC.C6 = () => chat({ top: hdrT('Tất cả hội thoại', 'Mọi đoạn chat theo thời gian'), body: `<div class="msgs" style="margin-top:18px;gap:10px">
  <div class="day a" style="margin:0 0 -2px">Hôm qua</div><div class="bk a">Chuyển cho mẹ 2 triệu</div><div class="bp a">Đã chuyển 2.000.000 đ cho Mẹ.</div><button class="xc a" data-act="toast" data-msg="Trong bản demo, mở # Tiết kiệm để xem mẫu lịch sử.">↳ Đã xếp vào # Chuyển tiền</button>
  <div class="day a" style="margin:8px 0 -2px">Hôm nay</div><div class="bk a">Gửi tiết kiệm cho con thế nào cho lợi?</div><div class="bp a" style="margin-top:6px">Đã mở gửi góp cho con, 2.000.000 đ vào ngày lương mỗi tháng.</div><button class="xc a" data-act="go" data-to="C4">↳ Đã xếp vào # Tiết kiệm</button>
  <div class="bk a" style="margin-top:8px">Hoá đơn điện tháng này bao nhiêu?</div><div class="bp a">1.240.000 đ, hạn 20/12. Anh muốn thanh toán luôn không?</div><button class="xc a" data-act="toast" data-msg="Trong bản demo, mở # Tiết kiệm để xem mẫu lịch sử.">↳ Đã xếp vào # Hoá đơn</button></div><div class="grow"></div>` });
SC.C7 = () => chat({ top: hdrT('Pivi nhớ gì về anh', 'Xem, tắt hoặc xoá bất cứ lúc nào'), body: `<div class="lbl2 a">Dữ liệu Pivi được dùng</div>
  <div class="lst a">${[['paper', 'Giao dịch thẻ và tài khoản', 'Cho phép 18/12 · để phân loại chi tiêu', 1], ['profile', 'Danh sách người nhận', 'Dùng để hiểu "chuyển cho Mẹ"', 1], ['chart', 'Thói quen chi tiêu theo giờ', 'Dùng để nhắc đúng lúc', 0]].map(x => `<div class="lr" style="min-height:64px"><span class="ic36">${IL(x[0], 20)}</span><span class="tx"><b>${x[1]}</b><small>${x[2]}</small></span><button class="tgl ${x[3] ? '' : 'off'}" data-act="tgl" aria-label="Bật tắt"></button></div>`).join('')}</div>
  <div class="lbl2 a" style="margin-top:20px">Điều Pivi đã nhớ</div>
  <div class="lst a" style="padding:0 16px">${[['Hay chuyển cho Mẹ vào ngày 1', 'Nhớ từ 3 lần chuyển gần nhất'], ['Nhắc khi ăn uống vượt 3 triệu/tháng', 'Anh dặn ngày 02/12'], ['Anh không muốn nghe gợi ý vay', 'Anh dặn ngày 10/11']].map(x => `<div class="lr mem" style="min-height:62px"><span class="tx"><b style="font-size:14px;line-height:20px">${x[0]}</b><small>${x[1]}</small></span><button class="hbtn" style="height:30px;width:58px;border-radius:15px;background:#FFF6D6;font-size:13px;font-weight:600" data-act="del">Xoá</button></div>`).join('')}</div>
  <button class="lnk a" style="font-size:14px;font-weight:600;margin-top:22px" data-act="toast" data-msg="Bản demo không xoá dữ liệu thật.">Xoá toàn bộ điều Pivi đã nhớ</button>`, ft: '' });
const LV = [['Nhắc việc, báo chi tiêu', '', 2], ['Trả hoá đơn định kỳ', 'Dưới 2 triệu mỗi lần', 1], ['Gửi góp tiết kiệm', 'Theo lịch anh đã duyệt', 1], ['Chuyển tiền', 'Luôn cần Face ID', 1, 1], ['Gợi ý sản phẩm', 'Chỉ gợi ý, không tự mở', 0]];
SC.C8 = () => chat({ top: hdrT('Cài đặt Pivi', 'Việc em được tự làm'), body: `<div class="cd r20 a" style="margin-top:20px;padding:14px 16px 10px">${LV.map((x, k) => `<div style="${k ? 'border-top:1px solid #EFE9DA;margin-top:6px;padding-top:9px' : ''}"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:15px;line-height:20px;font-weight:500">${x[0]}</b>${x[3] ? IL('info', 16, '#6B6B72') : ''}</div>${x[1] ? `<div style="font-size:12px;line-height:16px;color:#6B6B72;margin-top:3px">${x[1]}</div>` : ''}
  <div class="seg3 ${x[3] ? 'lock' : ''}" style="margin-top:${x[1] ? 8 : 7}px"><i class="thumb" style="transform:translateX(${x[2] * 100}%)"></i>${['Chỉ gợi ý', 'Cần duyệt', 'Tự làm'].map((o, i) => `<button class="${i === x[2] ? 'on' : ''}" data-act="${x[3] ? 'toast' : 'lvl'}" data-i="${i}" data-msg="Chuyển tiền luôn cần anh duyệt bằng Face ID.">${o}</button>`).join('')}</div></div>`).join('')}</div>
  <button class="cd r20 a big" style="margin-top:12px;height:52px;padding:0 14px;display:flex;align-items:center;gap:12px;text-align:left" data-act="toast" data-msg="Chỉnh mức báo nằm ngoài phạm vi bản demo này."><span class="ic36">${IL('setting', 20)}</span><b style="flex:1;font-size:15px;font-weight:500">Chỉnh mức báo</b>${chev(16)}</button>`, ft: '' });

/* ---------- engine ---------- */
const clearT = () => { S.timers.forEach(clearTimeout); S.timers = []; };
const later = (fn, ms) => S.timers.push(setTimeout(fn, ms));
const hist = [];
/* Cùng một luồng chat: chuyển liền mạch (giữ nền, header, ô nhập; chỉ nội dung mới hiện lên). Trang khác hẳn (lịch sử, tất cả hội thoại, trang Pivi, cài đặt) mới trượt. */
const OTHER = /^C[4-8]/;
const isChat = id => !!id && !WALL.has(id) && id !== 'HOME' && id !== 'T1-7' && id !== 'T3-H' && !OTHER.test(id);
const TRANSIENT = new Set(['D2', 'T1-2', 'T1-2b', 'T1-5', 'T1-5c', 'T2-3', 'W6', 'HD-2', 'T3-0', 'T3-2', 'T3-3b', 'T3-4', 'T3-4b']);
const WALL = new Set(['HS', 'W1', 'TB1', 'TB2', 'T2-0', 'T3-8']);
const SAME = [['T1-5b', 'T1-5c'], ['T2-2', 'T2-3'], ['W5', 'W6'], ['HD-1', 'HD-2'], ['T3-0', 'T3-1'], ['T1-2', 'T1-2b'], ['T2-1', 'T2-why'], ['C1', 'C3']];
const buzz = (ms = 8) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { } };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function render(id, push = true, how) {
  clearT();
  if (!SC[id]) id = 'HS';
  const prev = S.scr;
  /* Lịch sử: bỏ qua màn tự chạy (đang xử lý, Face ID) để Back về đúng màn khách đã thấy; nhớ cả trạng thái menu đang mở */
  if (push && prev && prev !== id && !TRANSIENT.has(prev)) hist.push(S.navDrawer ? prev + '|d' : prev);
  S.navDrawer = false;
  if (!how) {
    if (!prev) how = 'fade';
    else if (SAME.some(p => p.includes(prev) && p.includes(id))) how = 'none';
    else if (WALL.has(prev) && !WALL.has(id)) how = 'zoom';
    else if (WALL.has(id)) how = 'fade';
    else if (isChat(prev) && isChat(id)) how = 'chat';
    else how = push ? 'push' : 'back';
  }
  S.inp = null; S.waDone = false; if (id !== 'WB' && prev !== 'WB') S.voice = false;
  S.prev = prev; S.scr = id; S.drawer = false; S.how = how; S.seqEnd = 0; S.vtrDone = false;
  S.busyUntil = 0;
  swap(SC[id](), how);
  syncStep();
  autoplay(id, prev);
  reply(id, { prev });
  guide();
  idleStart(id);
}
/* Một đoạn chat là một luồng liền mạch: sang bước kế trong cùng hội thoại thì giữ lại tin nhắn và thẻ cũ phía trên, chỉ thêm phần mới ở dưới */
/* 31/12 (comment anh: khối bị lặp): so cả tin nhắn lẫn thẻ, không chỉ tin nhắn. Phần đầu màn mới mà lịch sử đã có thì bỏ; thẻ còn thanh trượt thì giữ bản mới, bỏ bản trong lịch sử */
const blkT = x => { const c = x.cloneNode(true); c.querySelectorAll('.slider,.sl,.chips,.why3b').forEach(y => y.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };
function dropDup(h, nb) {
  const had = new Map(), flat = r => [...r.children].flatMap(c => c.matches('.msgs') ? [...c.children] : c.matches('.hist,.grow') ? [] : [c]);
  flat(h).forEach(x => { const t = blkT(x); t && had.set(t, x); });
  for (const b of flat(nb)) { const o = had.get(blkT(b)); if (!o) break; if (b.querySelector('.slider,.sl')) { o.remove(); break; } b.remove(); }
}
/* tin đang gõ dở thì đưa về đủ câu trước khi chuyển vào lịch sử */
const fillMsg = ob => ob.querySelectorAll('.bp').forEach(x => { if (x._full) x.innerHTML = x._full; });
function carryChat(old, nw) {
  const ob = old.querySelector('.bd'), nb = nw.querySelector('.bd');
  if (!ob || !nb || !nb.querySelector(':scope > .msgs') || !(ob.querySelector(':scope > .msgs') || ob.querySelector(':scope > .hist'))) return 0;
  const keep = [...ob.children].filter(c => !c.matches('.grow,.status,.eb,.t36') && !c.querySelector('.whd') && !c.matches('.cd.xpand'));
  if (!keep.length) return 0;
  fillMsg(ob);
  const h = document.createElement('div'); h.className = 'hist'; h.inert = true;
  keep.forEach(c => { const k = c.classList.contains('hist') ? [...c.children] : [c]; k.forEach(x => h.appendChild(x.cloneNode(true))); });
  h.querySelectorAll('.a').forEach(x => x.classList.remove('a'));
  h.querySelectorAll('.q').forEach(x => { x.classList.remove('q'); x.removeAttribute('data-type'); x.style.opacity = ''; x.style.display = ''; });
  h.querySelectorAll('.thk,.stp,.crt,.status,.why3b').forEach(x => x.remove()); h.querySelectorAll('[style*="display: none"]').forEach(x => x.style.display = '');
  h.querySelectorAll('.slider,.sl,.chips').forEach(x => x.remove());
  dropDup(h, nb);
  nb.insertBefore(h, nb.firstChild);
  return Math.max(0, (ob.scrollHeight - ob.clientHeight) || 1);
}
/* 30/12 (comment anh): bàn phím lên/xuống liền mạch. Chụp vị trí ô nhập trước khi đổi, rồi cho ô nhập + hội thoại trượt cùng nhịp với bàn phím; chip mờ dần tại chỗ */
const KBE = { duration: 420, easing: 'cubic-bezier(.3,.75,.25,1)' };
const kbSnap = h => { const w = h?.querySelector('.chatwrap.chat'), b = w?.querySelector(':scope>.ft .in'); if (!b) return null; const s = scrEl.getBoundingClientRect(), k = s.height / scrEl.offsetHeight || 1, c = w.querySelector(':scope>.ft .chips'), y = x => { const r = x.getBoundingClientRect(); return { t: (r.top - s.top) / k, b: (r.bottom - s.top) / k }; };
  return { in: y(b).b, kb: w.querySelector('.kb'), kh: w.querySelector('.kb')?.offsetHeight || 0, chips: c && c.offsetHeight && getComputedStyle(c).visibility !== 'hidden' ? c : null, ct: c ? y(c).t : 0, cl: c ? c.scrollLeft : 0, ch: [...w.querySelectorAll(':scope>.bd>*')].map(x => [x, x.getBoundingClientRect().top / k]) }; };
function kbFlow(h, a, keepChips) {
  if (!a || reduce) return; const z = kbSnap(h); if (!z) return; const w = h.querySelector('.chatwrap.chat'), f = w.querySelector(':scope>.ft'), bd = w.querySelector(':scope>.bd'), d = a.in - z.in;
  f.getAnimations().forEach(x => x.cancel());
  const mv = (x, v) => x.animate([{ transform: `translateY(${v}px)` }, { transform: 'none' }], KBE);
  if (Math.abs(d) > 1) { mv(f, d);
    if (!keepChips) mv(bd, d);
    else { /* cùng một màn: từng khối đi từ chỗ cũ sang chỗ mới; nới đáy vùng cuộn để tin cuối không bị cắt lúc bàn phím đang lên */
      const now = new Map(z.ch), ms = a.ch.filter(([x]) => now.has(x)).map(([x, y]) => [x, y - now.get(x)]);
      if (d > 0) { const c = getComputedStyle(bd); bd.style.marginBottom = parseFloat(c.marginBottom) - d + 'px'; bd.style.paddingBottom = parseFloat(c.paddingBottom) + d + 'px'; bd.scrollTop = bd.scrollHeight; setTimeout(() => { bd.style.marginBottom = ''; bd.style.paddingBottom = ''; bd.scrollTop = bd.scrollHeight; }, KBE.duration + 20); }
      ms.forEach(([x, v]) => Math.abs(v) > 1 && mv(x, v)); } }
  if (z.kb && !a.kb) { z.kb.style.animation = 'none'; z.kb.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], KBE); }
  const ghost = (el, css, fr) => { const g = el.cloneNode(true); g.classList.add('kbgh'); g.inert = true; g.style.cssText += css; w.appendChild(g); const x = g.animate(fr, KBE); x.onfinish = x.oncancel = () => g.remove(); return g; };
  if (a.kb && !z.kb) ghost(a.kb, `;position:absolute;left:0;right:0;bottom:0;margin:0;z-index:4;animation:none`, [{ transform: 'none' }, { transform: 'translateY(100%)' }]);
  if (a.chips && !keepChips) { const g = ghost(a.chips, `;position:absolute;left:0;right:0;top:${a.ct}px;margin:0;z-index:3`, [{ transform: 'none' }, { transform: `translateY(${Math.max(0, -d)}px)` }]); g.scrollLeft = a.cl; g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' }); }
}
function swap(html, how) {
  const old = scrEl.querySelector(':scope > .scr:not(.leaving)');
  const ks = how === 'chat' && old && old.querySelector('.kb,.vdock.live,.ft .chips') ? kbSnap(old) : null;
  const t = document.createElement('div'); t.innerHTML = html.trim();
  const nw = t.firstElementChild;
  if (how !== 'none') nw.classList.add('enter');
  const carried = how === 'chat' && old && carryChat(old, nw);
  /* 23/12 23h20 (comment anh): cặp màn cùng chỗ (W5→W6, T1-5b→5c…) đổi 'none' cũng phải giữ lịch sử chat đã mang theo */
  let keepTop = null;
  if (!carried && how === 'none' && old) { const oh = old.querySelector('.bd > .hist'), ob = old.querySelector('.bd'), nb = nw.querySelector('.bd');
    if (oh && nb && !nb.querySelector(':scope > .hist')) { const hc = oh.cloneNode(true); nb.insertBefore(hc, nb.firstChild); keepTop = 1e6;
      dropDup(hc, nb); } }
  scrEl.appendChild(nw);
  prep(nw, how !== 'none');
  if (keepTop !== null) nw.querySelector('.bd').scrollTop = keepTop;
  if (carried) { const b = nw.querySelector('.bd'); b.scrollTop = carried; requestAnimationFrame(() => b.scrollTo({ top: b.scrollHeight, behavior: 'smooth' })); }
  bindScreen(nw);
  if (!old) return;
  old.classList.add('leaving'); old.style.pointerEvents = 'none';
  if (how === 'none' || reduce) { old.remove(); return; }
  const D = 420, E = 'cubic-bezier(.2,.8,.2,1)';
  const kill = () => old.remove();
  if (how === 'push' || how === 'back') {
    const f = how === 'push' ? 1 : -1;
    nw.style.zIndex = how === 'push' ? 2 : 0; old.style.zIndex = how === 'push' ? 0 : 2;
    nw.animate([{ transform: `translateX(${f * 100}%)`, boxShadow: '0 0 40px rgba(0,0,0,.15)' }, { transform: 'translateX(0)', boxShadow: '0 0 0 rgba(0,0,0,0)' }], { duration: D, easing: E });
    old.animate([{ transform: 'translateX(0)', filter: 'brightness(1)' }, { transform: `translateX(${-f * 28}%)`, filter: 'brightness(.92)' }], { duration: D, easing: E }).onfinish = kill;
  } else if (how === 'chat') {
    nw.style.zIndex = 2;
    const oh = old.querySelector('.hd'), nh = nw.querySelector('.hd');
    if (oh && nh && oh.outerHTML !== nh.outerHTML) nh.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' });
    const of = old.querySelector('.ft'), nf = nw.querySelector('.ft');
    /* 23/12 23h45 (comment anh): tin nhắn đầu tiên trồi lên từ ô nhập, hội thoại neo đáy và đẩy dần lên */
    const bd = nw.querySelector('.bd'), fb = !carried && bd && bd.querySelector(':scope > .msgs > .bk');
    if (fb && nf) { const dy = nf.getBoundingClientRect().top - fb.getBoundingClientRect().top; const k = scrEl.getBoundingClientRect().height / scrEl.offsetHeight || 1;
      fb.animate([{ transform: `translateY(${Math.max(0, dy / k)}px) scale(.96)`, opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 460, easing: E });
      [...bd.children].forEach(c => { if (!c.contains(fb)) c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }); }); }
    else if (bd && !carried) bd.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: E });
    if (of && nf && of.innerHTML !== nf.innerHTML) nf.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' });
    if (ks) kbFlow(nw, ks);
    setTimeout(kill, 320);
  } else if (how === 'zoom') {
    nw.style.zIndex = 2;
    nw.animate([{ transform: 'scale(.88)', opacity: 0, borderRadius: '40px' }, { transform: 'scale(1)', opacity: 1, borderRadius: '0' }], { duration: 460, easing: 'cubic-bezier(.2,.9,.25,1)' });
    old.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.06)', opacity: 0 }], { duration: 380, easing: E }).onfinish = kill;
  } else {
    nw.style.zIndex = 2;
    nw.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: 'ease' }).onfinish = kill;
  }
}
/* stagger entrance, word-by-word title, typing bubbles */
function prep(el, enter) {
  el.querySelectorAll('.a').forEach((a, i) => a.style.setProperty('--i', i));
  el.querySelectorAll('.t36.st').forEach(t => {
    const words = t.textContent.split(' ');
    t.innerHTML = words.map((w, k) => `<span class="w" style="--k:${k}">${w}${k < words.length - 1 ? ' ' : ''}</span>`).join('');
    if (!enter) t.classList.remove('st');
  });
  const q = [...el.querySelectorAll('.q')];
  if (q.length && enter && !reduce) {
    /* 25/12 (anh: voice giật, nhảy chỗ): tin chưa tới lượt thì chưa chiếm chỗ, hiện tới đâu chat dâng lên tới đó */
    q.forEach(x => { x.style.opacity = 0; x.style.display = 'none'; });
    const bdOf = x => x.closest('.bd'), down = x => { const bd = bdOf(x); bd && bd.scrollTo({ top: bd.scrollHeight, behavior: 'smooth' }); };
    let t = 220;
    q.forEach(x => {
      const typing = x.dataset.type;
      later(() => {
        x.style.opacity = '';
        if (typing) { const html = x._full = x.innerHTML, plain = !x.children.length, w = x.textContent.trim().split(/\s+/); x.style.display = 'none'; x.insertAdjacentHTML('beforebegin', thk()); const tk = x.previousElementSibling; down(tk);
          later(() => { tk.remove(); x.style.display = ''; down(x); if (!plain) { x.innerHTML = html; x.animate([{ opacity: .3 }, { opacity: 1 }], { duration: 260 }); return; } let k = 0; const step = () => { k++; x.innerHTML = w.slice(0, k).join(' ') + (k < w.length ? '<i class="crt"></i>' : ''); if (k < w.length) later(step, 36); }; step(); }, 650); }
        else { x.style.display = ''; down(x); } if (!typing) x.animate([{ opacity: 0, transform: x.classList.contains('bk') ? 'scale(.7) translateY(8px)' : 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.34,1.4,.64,1)' });
      }, t);
      t += typing ? 900 + (x.textContent.trim().split(/\s+/).length * 36) : 260;
    });
    S.seqEnd = performance.now() + t;
  }
}
/* Toast "Pivi island": viên glass nổi từ đỉnh màn (kiểu Dynamic Island), icon tròn theo vibe concept (Pivi, gradient vàng), chữ ink */
const TOAST_IC = '<svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M10 8.23c.46 0 .83.37.83.83v4.69a.83.83 0 0 1-1.66 0V9.06c0-.46.37-.83.83-.83Z"/><path d="M10 4.96a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"/></svg>';
const toastKind = m => /^Một lúc sau|chờ chút/.test(m) ? 'neutral' : /^(Pivi đã|Đã )/.test(m) ? 'success' : /(chỗ đang sáng|cần anh xác nhận|luôn cần anh duyệt)/.test(m) ? 'warning' : 'info';
/* Có Dynamic Island: khung máy tính luôn có; điện thoại thì safe area đỉnh ≥ 51pt */
function hasIsland() {
  if (!document.body.classList.contains('m')) return true;
  const d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;height:var(--stop)'; scrEl.appendChild(d);
  const h = d.getBoundingClientRect().height; d.remove(); return h >= 51;
}
function toast(msg, then, kind) {
  const host = scrEl.querySelector(':scope > .scr:not(.leaving)'); if (!host) return;
  host.querySelector('.toast')?.remove();
  kind = kind || toastKind(msg);
  const m = msg.match(/^(.+?[.:])\s+(.+)$/s); const lab = (m ? m[1] : msg).replace(/\.$/, ''), desc = m ? m[2] : '';
  const ic = kind === 'success' ? ICON.ok.replace('width="18" height="18"', 'width="16" height="16"') : kind === 'warning' ? TOAST_IC : kind === 'neutral' ? '<em></em><em></em><em></em>' : '<img src="assets/pivi-mascot.png" alt="">';
  const t = document.createElement('div'); t.className = 'toast ' + kind + (hasIsland() ? ' di' : ''); t.setAttribute('role', 'status');
  t.innerHTML = `<i>${ic}</i><div class="tx"><b></b>${desc ? '<span></span>' : ''}</div>`;
  t.querySelector('b').textContent = lab; if (desc) t.querySelector('span').textContent = desc;
  host.appendChild(t); buzz(6);
  const tm = setTimeout(() => { t.classList.add('out'); setTimeout(() => { t.remove(); then && then(); }, 300); }, then ? 2000 : 2600);
  if (then) S.timers.push(tm);
}
/* Chặn chạm khi đang chạy animation (chuyển màn, tự gõ, Face ID, Pivi đang xử lý, con số chạy) */
S.busyUntil = 0; S.busyMsg = '';
/* Chỉ chặn đúng thao tác gây nhiễu: sel = các phần tử bị chặn trong lúc chạy */
const busy = (ms, msg, sel = '[data-act],[data-key],.n123,.knob') => { const u = performance.now() + ms; if (u > S.busyUntil) { S.busyUntil = u; S.busyMsg = msg; S.busySel = sel; } };
const isBusy = () => performance.now() < S.busyUntil;
function busyToast() { if (!scrEl.querySelector(':scope > .scr:not(.leaving) .toast.bz')) { toast(S.busyMsg, null, 'neutral'); scrEl.querySelector(':scope > .scr:not(.leaving) .toast')?.classList.add('bz'); } }
function autoplay(id, prev) {
  if (['T1-5', 'T1-5c', 'T2-3', 'W6', 'HD-2'].includes(id)) busy(1e7, id === 'T1-5c' ? 'Pivi đang mở sổ, anh chờ chút nhé.' : 'Face ID đang quét, anh chờ chút nhé.');
  const nx = { 'T1-5': 'T1-5b', W6: 'W7', 'HD-2': 'HD-3', 'T2-3': 'T2-4' }[id];
  if (nx) { later(() => { scrEl.querySelector('.fid-box')?.classList.add('done'); buzz(12); }, 1150); later(() => go(nx), 1800); }
  if (id === 'HOME' && S.balLock) { const h = scrEl.querySelector('.scr:not(.leaving)'); busy(3400, 'Face ID đang quét, anh chờ chút nhé.');
    later(() => S.scr === 'HOME' && h.insertAdjacentHTML('beforeend', faceid()), 1500); later(() => { h.querySelector('.fid-box')?.classList.add('done'); buzz(12); }, 2650);
    later(() => { S.balLock = false; h.querySelector('.fid-ov')?.classList.add('out'); h.querySelector('.bal')?.classList.remove('lk'); }, 3200); later(() => h.querySelector('.fid-ov')?.remove(), 3500); }
  if (id === 'D2') later(() => S.scr === 'D2' && go('D3'), 1600);
  if (id === 'T1-5c') later(() => S.scr === 'T1-5c' && go('T1-6'), 1600);
  t3play(id);
  if (id === 'T3-1f-old') { later(() => { scrEl.querySelector('.fid-box')?.classList.add('done'); buzz(12); }, 1150); later(() => { S.busyUntil = 0; S.scr === 'T3-1f' && toast('Đã đặt lịch. Lương tháng 1 về là Pivi trích kỳ đầu.', () => S.scr === 'T3-1f' && go('T3-gap')); }, 1800); }
  if (id === 'T1-2') later(() => S.scr === 'T1-2' && go('T1-3'), prev === 'T1-2b' ? 1800 : 4200);
  if (id === 'WB') playVoice(scrEl.querySelector('.scr:not(.leaving) .vdock'));
  if (id === 'WA') { S.waDone = false; S.typing = false; }
  if (id === 'C3') later(openDrawer, 380);
  if (id === 'T1-2b') { const L = [...scrEl.querySelectorAll('.scr:not(.leaving) .wl')]; const st = (n, c) => { const r = L[n]; if (!r) return; r.className = 'wl ' + c; r.querySelector('i').className = c; r.querySelector('i').innerHTML = c === 'ok' ? ICON.ok : ''; if (c === 'ok') r.querySelector('i').animate([{ transform: 'scale(.4)' }, { transform: 'scale(1)' }], { duration: 350, easing: 'cubic-bezier(.34,1.56,.64,1)' }); };
    later(() => { st(2, 'ok'); st(3, 'run'); }, 1600); later(() => st(3, 'ok'), 3000); later(() => S.scr === 'T1-2b' && go('T1-3'), 3900); }
  if (['W7', 'T1-6', 'T2-4', 'HD-3', 'T3-7', 'T3-10'].includes(id)) { buzz(20); const a = scrEl.querySelector('.scr:not(.leaving) #amt'); if (a && a.dataset.n && !reduce) { const N = +a.dataset.n, U = a.dataset.u, t0 = performance.now(); const tick = now => { const p = Math.min(1, (now - t0) / 700); a.textContent = Math.round(N * (1 - Math.pow(1 - p, 3))).toLocaleString('vi-VN') + U; if (p < 1 && a.isConnected) requestAnimationFrame(tick); }; a.textContent = '0' + U; later(() => requestAnimationFrame(tick), 350); } }
}
/* T3: quả cầu nói/nghe, chữ chạy theo giọng, các màn Pivi tự nói tiếp */
function t3play(id) {
  const host = scrEl.querySelector(':scope > .scr:not(.leaving)'); if (!host || !/^T3-/.test(id)) return;
  const left = () => Math.max(0, (S.seqEnd || 0) - performance.now());
  const o = host.querySelector('.vorb') || host.querySelector('.vft .vdock');
  if (o && left() > 0 && o.dataset.st !== 'speak') { o.classList.replace(o.dataset.st, 'speak'); later(() => o.classList.replace('speak', o.dataset.st), left()); }
  const vt = host.querySelector('.vtr') || host.querySelector('.vtx.said');
  if (vt) { const W = [...vt.querySelectorAll('span')], d0 = left() + (id === 'T3-1' ? 300 : 700), st = 300;
    W.forEach((w, i) => { later(() => w.classList.add('on'), d0 + i * st); later(() => w.classList.add('ok'), d0 + (i + 2) * st); });
    later(() => { W.forEach(w => w.classList.add('ok')); S.vtrDone = true; guide(); }, d0 + (W.length + 1) * st); }
  const auto = { 'T3-0': [1500, 'T3-1'], 'T3-2': [1100, 'T3-3'], 'T3-3b': [900, 'T3-4'], 'T3-4': [1700, 'T3-4b'], 'T3-4b': [2600, 'T3-5'] }[id];
  if (auto) { const ms = left() + auto[0]; busy(ms, id === 'T3-4b' ? 'Pivi đang tính, chị chờ chút nhé.' : 'Pivi đang nói, chị chờ chút nhé.', '.vorb,.vgo,.knob'); later(() => S.scr === id && go(auto[1]), ms); }

}
/* ---------- Trạng thái của Pivi khi đang xử lý (Figma 1100:13478, anh duyệt 23/12) ----------
   0–300ms chưa hiện gì · 300ms–1,5s Đang nghĩ (mascot + 3 chấm) · Đang trả lời: chữ hiện dần ~35ms/từ, chấm vàng cuối dòng, thẻ hiện khung mờ rồi đổ nội dung
   · Xong: (nếu trước đó có dòng trạng thái) gom thành 1 dòng nhỏ có thời gian, bấm mở lại · Suốt lúc chạy: mic đổi thành nút Dừng · Dừng: giữ phần đã trả lời + "Anh đã dừng" + chip Tiếp tục */
const STOPI = '<i class="sq"></i>'; /* 25/12 (anh): cùng icon với nút dừng của ô voice; demo chỉ hiển thị, không cho bấm */
const thk = () => `<div class="thk"><img src="assets/pivi-mascot.png" alt=""><span class="typing"><i></i><i></i><i></i></span></div>`;
const DONE = { 'AN-1': ['Đã tính số tiền tới lương · 3 giây', ['Xem số dư hiện tại', 'Trừ các khoản sắp đến hạn', 'Chia cho số ngày tới lương', 'So với mức tiêu tuần này']], 'T1-3': ['Đã xem lãi suất 3 kỳ hạn · 3 giây', ['Đọc câu hỏi của anh', 'Xem lãi suất hôm nay', 'So 3 kỳ hạn cho 50 triệu', 'Soạn gợi ý, nói rõ lãi từng kỳ hạn']] };
const dln = (t, steps) => `<button class="dln" data-act="dln"><span>${t}</span>${chev(14)}</button><div class="dll">${steps.map(x => `<div class="wl ok"><i class="ok">${ICON.ok}</i>${x}</div>`).join('')}</div>`;
function setStop(host, on) {
  const m = host.querySelector('.ft .mic'); if (!m) return;
  if (on) { if (!m.dataset.ic) m.dataset.ic = m.innerHTML; m.innerHTML = STOPI; m.classList.add('stop'); m.dataset.act = 'stoprep'; m.setAttribute('aria-label', 'Dừng'); }
  else if (m.dataset.ic) { m.innerHTML = m.dataset.ic; delete m.dataset.ic; m.classList.remove('stop'); m.dataset.act = 'mic'; m.setAttribute('aria-label', 'Nói'); }
}
function streamText(x, words, from, done) {
  const R = S.rep; let k = from;
  const tick = () => {
    if (!R || S.rep !== R) return;
    if (R.stopped) { R.k = k; return; }
    k++; x.innerHTML = words.slice(0, k).join(' ') + (k < words.length ? '<i class="crt"></i>' : '');
    if (k < words.length) R.tm = later(tick, 36); else done();
  };
  tick();
}
function reply(id, opt = {}) {
  S.rep = null;
  const dk = scrEl.querySelector(':scope > .scr:not(.leaving) .bd.dk'); if (dk && S.how !== 'chat') dk.scrollTop = 1e5;
  if (reduce || ['T1-5', 'W6', 'HD-2', 'T2-3', 'C1', 'C3'].includes(id)) return;
  if (opt.prev && SAME.some(p => p.includes(opt.prev) && p.includes(id))) return; /* màn đổi tại chỗ: không gõ lại tin nhắn, giữ nguyên khối xác nhận */
  const host = scrEl.querySelector(':scope > .scr:not(.leaving)'); if (!host) return;
  if (id === 'T1-2' || id === 'T1-2b') { setStop(host, true);
    if (id === 'T1-2' && opt.prev !== 'T1-2b') { const st = host.querySelector('.status'); if (st) { st.style.display = 'none'; later(() => S.scr === id && st.insertAdjacentHTML('beforebegin', thk()), 300); later(() => { if (S.scr !== id) return; host.querySelector('.thk')?.remove(); st.style.display = ''; st.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.9,.25,1)' }); }, 1500); } }
    return; }
  const bd = host.querySelector('.bd'), ms = bd && bd.querySelector(':scope > .msgs'); if (!ms) return;
  const x = ms.lastElementChild; if (!x || !x.matches('.bp') || x.matches('.q') || x.children.length) return;
  const after = []; for (let n = ms.nextElementSibling; n; n = n.nextElementSibling) if (!n.matches('.grow,.hist,.dock')) after.push(n);
  host.querySelectorAll('.dock > *').forEach(n => after.push(n));
  const chipsEl = host.querySelector('.ft .chips');
  const words = x.textContent.trim().split(/\s+/);
  const R = S.rep = { id, x, words, after, chipsEl, k: 0, stopped: false, t0: performance.now() };
  x._full = x.innerHTML; x.style.display = 'none'; after.forEach(n => n.style.display = 'none'); if (chipsEl) chipsEl.style.visibility = 'hidden';
  setStop(host, true);
  const D = DONE[id];
  const start = () => { if (S.rep !== R) return; host.querySelector('.thk')?.remove();
    if (D) x.insertAdjacentHTML('beforebegin', dln(D[0], D[1]));
    x.style.display = ''; x.classList.add('strm'); streamText(x, words, 0, () => finish(R, host)); };
  if (D || ['T1-5', 'T2-3', 'W6', 'HD-2'].includes(opt.prev)) start();
  else { later(() => S.rep === R && x.insertAdjacentHTML('beforebegin', thk()), 300); later(start, 1250); }
}
function finish(R, host) {
  const { x, after, chipsEl } = R; x.classList.remove('strm');
  let t = 0;
  /* 25/12 (anh: giật khi thẻ hiện): FLIP, hội thoại trượt lên mượt thay vì nhảy */
  const bd = host.querySelector('.bd'), m = bd && bd.querySelector(':scope > .msgs'), y0 = m ? m.getBoundingClientRect().top : 0;
  after.forEach(n => { n.style.display = ''; });
  if (bd) bd.scrollTop = 1e5;
  const dy = m ? y0 - m.getBoundingClientRect().top : 0;
  if (m && Math.abs(dy) > 2 && !reduce) { const ez = { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' }; m.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], ez); after.forEach(n => n.animate([{ transform: `translateY(${dy + 28}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], ez)); }
  after.forEach(n => { if (n.matches('.cd')) { n.classList.add('skel'); later(() => n.classList.remove('skel'), 420 + t); t += 120; } else n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 420 }); });
  later(() => { if (S.rep !== R) return; setStop(host, false); if (chipsEl) { chipsEl.style.visibility = ''; chipsEl.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.9,.25,1)' }); } S.rep = null; guide(); }, after.length ? 560 + t : 80);
}
function stopReply() {
  const R = S.rep; if (!R) return; const host = scrEl.querySelector(':scope > .scr:not(.leaving)');
  R.stopped = true; host.querySelector('.thk')?.remove();
  if (R.x.style.display === 'none') { R.x.style.display = ''; R.x.textContent = '…'; }
  R.x.querySelector('.crt')?.remove(); buzz(8);
  R.x.insertAdjacentHTML('afterend', `<div class="stp">Anh đã dừng</div>`);
  setStop(host, false);
  const ft = host.querySelector('.ft'); ft.insertAdjacentHTML('afterbegin', `<div class="chips cont"><button class="chip" data-act="contrep">Tiếp tục</button></div>`);
  if (R.chipsEl) R.chipsEl.style.display = 'none';
}
function contReply() {
  const R = S.rep; if (!R) return; const host = scrEl.querySelector(':scope > .scr:not(.leaving)');
  host.querySelector('.stp')?.remove(); host.querySelector('.chips.cont')?.remove(); if (R.chipsEl) R.chipsEl.style.display = '';
  R.stopped = false; setStop(host, true); if (R.x.textContent === '…') R.k = 0;
  streamText(R.x, R.words, R.k || 0, () => finish(R, host));
}
function go(id) { render(id); }
const _ap = autoplay;
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
/* mở bàn phím ngay trong màn đang xem, giữ nguyên hội thoại, câu của màn tự gõ ra */
function openKb(sc) {
  const h = scrEl.querySelector('.scr:not(.leaving)'), w = h.querySelector('.chatwrap.chat'), f = w.querySelector(':scope>.ft'), cur = f.querySelector('.in'), bd = w.querySelector(':scope>.bd');
  const a0 = kbSnap(h), t = document.createElement('div'); t.innerHTML = qbox(cur.querySelector('.t')?.textContent || 'Nhắn cho Pivi') + kb();
  const box = t.firstElementChild, k = t.lastElementChild; cur.replaceWith(box); f.after(k); f.dataset.pb = f.style.paddingBottom; f.style.paddingBottom = '12px'; h.classList.add('kbon');
  S.inp = 'kb'; S.waDone = false; S.typing = false; if (S.gt) S.gt.classList.remove('guide'); S.gt = null;
  bd.scrollTop = bd.scrollHeight; kbFlow(h, a0, true); buzz(6); later(() => S.inp === 'kb' && typeStep(), 620);
}
function closeInp() {
  S.voice = false; S.inp = null; S.waDone = false; S.typing = false; if (S.scr === 'WA') return render('WA', false, 'none');
  const h = scrEl.querySelector('.scr:not(.leaving)'), f = h.querySelector('.chatwrap.chat>.ft'); clearT(); const a0 = kbSnap(h); h.querySelector('.kb')?.remove(); h.classList.remove('kbon'); f.style.paddingBottom = '';
  const ph = f.querySelector('#q')?.placeholder || S.ph, t = document.createElement('div'); t.innerHTML = inp(ph || undefined); const n = t.firstElementChild; f.querySelector('.in').replaceWith(n);
  kbFlow(h, a0, true); guide();
}
function sendQ(said) {
  if (S.inp === 'kb') { if (S.typing || !S.waDone) return buzz(6); buzz(6); return go(sayOf().to); }
  const v = norm(said || scrEl.querySelector('.scr:not(.leaving) #q')?.value || '');
  buzz(6);
  if (!v.trim()) return toast(S.flow === 'free' ? 'Anh chạm bàn phím để gõ, hoặc chọn một câu gợi ý.' : 'Anh chạm bàn phím để gõ câu hỏi.');
  if (S.flow === 't1' || v === norm(WA_TXT)) return go('T1-2');
  if (/chuyen|cho me|\bme\b/.test(v)) return go('W5');
  if (/tieu|chi tieu|di dau/.test(v)) return go('SP-a');
  if (/ung luong|thieu tien/.test(v)) return go('T2-1');
  if (/tiet kiem|gui|con|lai/.test(v) || !v.trim()) return go('T1-2');
  toast('Bản demo trả lời theo kịch bản. Thử: "gửi tiết kiệm 50 triệu", "chuyển cho mẹ 2 triệu", "tháng này tiêu vào đâu".');
}

function c1Bind(root) {
  /* Màn mặc định: cuộn lên là trượt hẳn sang hội thoại đầy đủ (vào đúng tin mới nhất).
     Trong hội thoại: cuộn tự do; tới tin mới nhất mà cuộn tiếp thì trượt về màn mặc định. Nút mũi tên xuống cũng về. */
  const bd = root.querySelector('.bd'), t = root.querySelector('.c1t'), h = root.querySelector('.c1h'), nb = root.querySelector('.c1n');
  if (!t || !bd) return;
  bd.classList.add('c1p');
  let up = false, lock = 0, y0 = null, botAt = 0;
  const H = () => bd.clientHeight;
  const atBot = () => h.scrollTop + h.clientHeight >= h.scrollHeight - 2;
  const fit = () => { t.style.setProperty('--ph', H() + 'px'); t.style.transform = `translateY(${up ? 0 : -H()}px)`; };
  const set = v => { if (v === up || Date.now() < lock) return; up = v; lock = Date.now() + 700; if (v) { h.scrollTop = h.scrollHeight; botAt = Date.now() + 700; } fit(); nb.classList.toggle('on', up); root.querySelector('.c1up')?.classList.toggle('off', up); };
  root.querySelector('.c1up')?.addEventListener('click', e => { e.stopPropagation(); set(true); }); /* 29/12 (anh): chạm để tự cuộn lên */
  t.style.transition = 'none'; fit(); requestAnimationFrame(() => { fit(); h.scrollTop = h.scrollHeight; requestAnimationFrame(() => t.style.transition = ''); });
  h.addEventListener('scroll', () => { if (atBot()) { if (!botAt) botAt = Date.now(); } else botAt = 0; }, { passive: true });
  const leaveOk = () => atBot() && botAt && Date.now() - botAt > 350;
  bd.addEventListener('wheel', e => {
    if (!up) { e.preventDefault(); if (e.deltaY < -8) set(true); return; }
    if (e.deltaY > 8 && leaveOk()) { e.preventDefault(); set(false); }
  }, { passive: false });
  bd.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
  bd.addEventListener('touchmove', e => {
    if (y0 == null) return; const d = e.touches[0].clientY - y0;
    if (!up) { e.preventDefault(); if (d > 40) { set(true); y0 = null; } return; }
    if (d < -40 && leaveOk()) { e.preventDefault(); set(false); y0 = null; }
  }, { passive: false });
  bd.addEventListener('touchend', () => { y0 = null; });
  nb.onclick = e => { e.stopPropagation(); set(false); };
}
function bindScreen(root) {
  root.querySelectorAll('.sl[data-slide]').forEach(sl => {
    const k = sl.querySelector('.knob'), f = sl.querySelector('.fill'); let x0 = null, max = 0, dx = 0;
    const scale = () => sl.getBoundingClientRect().width / sl.offsetWidth || 1;
    const set = d => { k.style.transform = `translateX(${d}px)`; f.style.width = 56 + d + 'px'; sl.querySelector('.lab').style.opacity = Math.max(0, 1 - d / (max * .6)); };
    k.addEventListener('pointerdown', e => { if (isBusy() && k.matches(S.busySel)) return busyToast(); x0 = e.clientX; max = sl.offsetWidth - 56; dx = 0; k.classList.remove('back'); sl.classList.add('drag'); k.setPointerCapture(e.pointerId); buzz(4); });
    k.addEventListener('pointermove', e => { if (x0 === null) return; dx = Math.max(0, Math.min(max, (e.clientX - x0) / scale())); set(dx); });
    const end = () => {
      if (x0 === null) return; x0 = null;
      if (dx > max * .8) { k.classList.add('back'); set(max); sl.classList.add('okd'); buzz(15); later(() => done(sl.dataset.slide, sl), 260); }
      else { k.classList.add('back'); set(0); sl.querySelector('.lab').style.opacity = 1; sl.classList.remove('drag'); if (dx < 6) k.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(14px)' }, { transform: 'translateX(0)' }], { duration: 420, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }
    };
    k.addEventListener('pointerup', end); k.addEventListener('pointercancel', end);
  });
  c1Bind(root);
  const q = root.querySelector('#q');
  if (q) { q.addEventListener('input', () => fitQ(q)); q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); sendQ(); } }); later(() => q.focus({ preventScroll: true }), 300); }
  const pages = root.querySelector('#wpages');
  if (pages) pages.addEventListener('scroll', () => { const i = Math.round(pages.scrollTop / pages.clientHeight); root.querySelectorAll('.vd i').forEach((d, j) => d.classList.toggle('on', i === j)); }, { passive: true });
  const car = root.querySelector('#car');
  if (car) car.addEventListener('scroll', () => { const i = Math.round(car.scrollLeft / (car.firstElementChild.offsetWidth + 12)); const d = root.querySelector('#cdots'); d.firstChild.textContent = `${i + 1}/${car.children.length}`; d.querySelectorAll('i').forEach((x, j) => x.classList.toggle('on', i === j)); }, { passive: true });
}
function done(what, sl) {
  const next = { 'T2-2': 'T2-3', W5: 'W6', 'HD-1': 'HD-2', 'T1-5b': 'T1-5c' }[S.scr];
  if (what === 't3open' || what === 't3buy') { const lab = what === 't3open' ? 'Đang mở sổ…' : 'Đang mua AUD…', to = what === 't3open' ? 'T3-7' : 'T3-10', id = S.scr;
    /* 24/12 (comment anh): chị đã đăng nhập từ Trang chủ, Face ID chỉ hiện SAU bước trượt để duyệt giao dịch */
    const host = sl.closest('.scr'); sl.outerHTML = busySl('Đang xác thực Face ID'); busy(2600, 'Face ID đang quét, chị chờ chút nhé.');
    later(() => S.scr === id && host.insertAdjacentHTML('beforeend', faceid()), 300); later(() => { host.querySelector('.fid-box')?.classList.add('done'); buzz(12); }, 1450);
    later(() => { const f = host.querySelector('.sl.fid'); if (f) f.querySelector('.lab').textContent = lab; host.querySelector('.fid-ov')?.remove(); }, 2000); return later(() => S.scr === id && go(to), 2700); }
  /* 24/12 (comment anh: trượt xong ngõ cụt) → báo đang áp dụng rồi sang màn thành công */
  if (what === 'apply') { const id = S.scr; sl.outerHTML = busySl('Đang áp dụng…'); busy(1300, 'Pivi đang áp dụng, anh chờ chút nhé.'); return later(() => S.scr === id && go(id === 'AN-2' ? 'AN-3' : 'SP-4'), 1300); }
  if (next) go(next);
}
/* chip → thành tin nhắn của khách, Pivi trả lời */
function chipMsg(el) {
  const host = el.closest('.scr'); const bd = host.querySelector('.bd'); const txt = el.textContent.trim();
  el.closest('.chips').remove();
  const k = document.createElement('div'); k.className = 'bk'; k.textContent = txt; k.style.marginTop = '12px';
  bd.appendChild(k); k.animate([{ opacity: 0, transform: 'scale(.6) translateY(10px)', transformOrigin: 'right bottom' }, { opacity: 1, transform: 'none', transformOrigin: 'right bottom' }], { duration: 420, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  const reply = { 'Hữu ích': 'Cảm ơn anh. Em ghi nhận để gợi ý tốt hơn.', 'Chưa đúng': 'Cảm ơn anh. Em sai ở đâu ạ?', 'Xem chi tiết ăn uống': 'Tháng 12 ăn uống 6,1 triệu: nhà hàng 3,2 triệu, giao đồ ăn 1,9 triệu, cà phê 1 triệu.', 'So với tháng 11': 'Tháng 12 tiêu nhiều hơn tháng 11 khoảng 2,1 triệu, chủ yếu do ăn uống.' }[txt] || 'Em ghi nhận rồi ạ.';
  const p = document.createElement('div'); p.className = 'bp'; p.style.marginTop = '12px'; p.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
  later(() => { bd.appendChild(p); p.animate([{ opacity: 0, transform: 'scale(.8)' }, { opacity: 1, transform: 'none' }], { duration: 300 }); bd.scrollTo({ top: bd.scrollHeight, behavior: 'smooth' }); }, 350);
  later(() => { p.textContent = reply; bd.scrollTo({ top: bd.scrollHeight, behavior: 'smooth' }); }, 1100);
  bd.scrollTo({ top: bd.scrollHeight, behavior: 'smooth' }); buzz(6);
}
function openDrawer() {
  guideTip(null);
  const host = scrEl.querySelector(':scope > .scr:not(.leaving)'); if (!host || !host.querySelector('.chatwrap')) return;
  if (!host.querySelector('.drw')) host.insertAdjacentHTML('beforeend', DRAWER());
  prep(host.querySelector('.drw'), false);
  requestAnimationFrame(() => requestAnimationFrame(() => host.classList.add('pushed')));
  S.drawer = true; buzz(6); later(guide, 420); if (S.flow === 'free') syncTask(S.scr);
}
function closeDrawer() { guideTip(null); scrEl.querySelector(':scope > .scr:not(.leaving)')?.classList.remove('pushed'); S.drawer = false; if (S.flow === 'free') syncTask(S.scr === 'C3' ? 'C1' : S.scr); }

/* Chạm vào phần chưa làm: luôn báo bằng toast để khách biết bản demo không bị đơ */
const TAP = 'button,.srch,.pill,.lr,.rw,.cd,.chip,.tabbar>*,.svc>*,.ntf,.tile,.sg>*,.bento>*,.lst>*,.bal,.car>*,.vd,.xc,.srcp,.nc,.paper,.why,.ic36,.gl,.wg,.masc,.tl>*,.sbar,.status';
/* 31/12 (comment Kiên): đóng thẻ kết thúc thì không bị đứt luồng; chạm bất cứ đâu là thẻ sang luồng tiếp hiện lại, nút tiếp ở bảng bên cũng sang luồng kế */
const atEnd = () => guided() && S.i === FLOWS[S.flow].steps.length - 1 && S.scr === FLOWS[S.flow].steps[S.i].s;
function guideBlock() {
  if (atEnd()) return endCard();
  buzz(6);
  if (S.gt && S.gt.isConnected) { S.gt.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 360, easing: 'ease-out' }); S.gt.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return toast('Trong luồng này, anh chạm vào chỗ đang sáng nhé.'); }
  toast(AUTO.has(S.scr) || S.rep || (S.seqEnd || 0) > performance.now() ? 'Pivi đang làm, anh chờ chút nhé. Chỗ cần chạm sẽ sáng lên.' : 'Trong luồng này, anh chờ chút, chỗ cần chạm sẽ sáng lên.');
}
function noAct(e) {
  const t = e.target; if (t.closest('.sl,input,textarea,.kb,.toast')) return;
  if (guided() && t.closest(TAP)) return guideBlock();
  hesitate();
  const el = t.closest(TAP); if (!el || !scrEl.contains(el)) return;
  const card = el.closest('.cd');
  const msg = el.closest('.srch') ? 'Tìm hội thoại chưa có trong bản demo.'
    : el.closest('.tabbar') ? 'Tab này nằm ngoài phạm vi bản demo.'
    : el.closest('.svc') ? 'Dịch vụ này nằm ngoài phạm vi bản demo.'
    : el.closest('.srcp') ? 'Mở nguồn tham khảo chưa có trong bản demo.'
    : el.closest('.lr') && S.scr === 'T1-2a' ? 'Đây là ví dụ phạm vi của Pivi, bản demo chưa mở chi tiết.'
    : card && card.querySelector('.sl') ? 'Muốn sửa, anh nhắn Pivi. Đúng rồi thì trượt để xác nhận.'
    : 'Phần này chưa có trong bản demo.';
  el.animate([{ transform: 'scale(1)' }, { transform: 'scale(.97)' }, { transform: 'scale(1)' }], { duration: 220, easing: 'ease-out' });
  toast(msg);
}
scrEl.addEventListener('click', e => {
  if (isBusy() && e.target.closest(S.busySel) && !e.target.closest('[data-act=BACK],[data-act=bal],[data-act=HOMEBACK]')) { e.stopPropagation(); e.preventDefault(); return busyToast(); }
  const key = e.target.closest('[data-key]');
  if (key) { const k = key.dataset.key; if (k === 'shift') return toast('Bàn phím demo chỉ có chữ thường.'); if (k === 'enter' || k === 'emo') { buzz(3); key.classList.add('kp'); setTimeout(() => key.classList.remove('kp'), 110); return; } buzz(3); return typeStep(k === 'del'); }
  if (e.target.closest('.n123')) return toast('Bàn phím demo chỉ có chữ cái.');
  if (S.inp === 'kb' && e.target.closest('.bd') && !e.target.closest('[data-act]')) return closeInp();
  const el = e.target.closest('[data-act]'); if (!el) return noAct(e);
  S.navDrawer = !!el.closest('.drw');
  /* 24/12 (comment anh): Xem theo luồng chặn mọi chạm điều hướng khác (kể cả Back, menu), chỉ cho chạm đúng chỗ đang sáng; thao tác tại chỗ (mở/thu gọn, xem số dư) vẫn được */
  if (guided() && !(S.gt && (el.contains(S.gt) || S.gt.contains(el))) && !['bal', 'tgl', 'lvl', 'dln', 'why3', 'accchg', 'acclose', 'accpick', 'rtab'].includes(el.dataset.act) && !(sayOf() && ['mic', 'input', 'send', 'vsend', 'vstop', 'vresume', 'vend'].includes(el.dataset.act)) && !(sayOf() && el.matches('.chip') && el.dataset.to === sayOf().to)) { guideBlock(); return; }
  const a = el.dataset.act, to = el.dataset.to;
  if (a.startsWith('go:')) { e.stopPropagation(); return go(a.slice(3)); }
  /* 25/12 (anh): bấm voice thì màn giữ nguyên, chỉ ô nhập đổi thành ô voice; gửi xong mới sang màn mới như gửi tin nhắn thường */
  if (a === 'mic') { e.stopPropagation(); const h = scrEl.querySelector('.scr:not(.leaving)'); const f = h && h.querySelector('.chatwrap.chat>.ft'); const cur = f && f.querySelector('.in');
    if (f && cur && S.flow !== 'w') { const sc = sayOf(), live = !!sc || !h.querySelector('.bd .msgs'); S.ph = cur.querySelector('.t')?.textContent || cur.querySelector('#q')?.placeholder || ''; if (sc) clearT(); clearTyping(); S.inp = sc ? 'voice' : null; S.waDone = false; if (S.gt) S.gt.classList.remove('guide'); S.gt = null; S.voice = true; if (S.scr === 'WA') S.waVoice = true;
      const a0 = h.querySelector('.kb') ? kbSnap(h) : null; h.querySelector('.kb')?.remove(); h.classList.remove('kbon'); f.style.paddingBottom = '';
      const tmp = document.createElement('div'); tmp.innerHTML = vdock(live, sc?.txt); const d = tmp.firstElementChild; cur.replaceWith(d);
      kbFlow(h, a0, true); d.animate([{ opacity: .4, transform: 'scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
      if (live) playVoice(d, 350); buzz(6); return; }
    return go('WB'); }
  if (a === 'vkb') { S.voice = false; return go('WA'); }
  if (a === 'vend') { S.voice = false; if (S.inp) return closeInp(); if (S.scr === 'WA') return render('WA', false, 'none'); const d = el.closest('.vdock'); if (d) { const tmp = document.createElement('div'); tmp.innerHTML = inp(); const n = tmp.firstElementChild; d.replaceWith(n); n.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 220 }); } return; }
  if (a === 'vorb') { buzz(6); return toast(S.scr && /^T3-/.test(S.scr) ? 'Pivi đang nghe, chị cứ nói nhé.' : 'Pivi đang nghe, anh cứ nói nhé.'); }
  if (a === 'why3') { el.classList.toggle('open'); buzz(4); return; }
  /* 25/12 (anh): dừng thì nút dừng thành mic, chữ đã nói thành như vừa gõ xong; gửi luôn được, chạm mic để nói tiếp */
  if (a === 'vstop') { const d = el.closest('.vdock'); if (d) { d.classList.add('stopped'); d.querySelectorAll('.vtx .w').forEach(w => w.classList.add('on', 'ok')); if (S.inp) { S.waDone = true; if (guided()) guide(); } el.dataset.act = 'vresume'; el.setAttribute('aria-label', 'Nói tiếp'); } buzz(6); return; }
  if (a === 'vresume') { const d = el.closest('.vdock'); if (d) { d.classList.remove('stopped'); el.dataset.act = 'vstop'; el.setAttribute('aria-label', 'Dừng'); } buzz(6); return; }
  if (a === 'vsend') { if (S.inp === 'voice') { const sc = sayOf(); S.voice = false; buzz(6); return go(sc.to); } if (S.scr === 'WB' || el.closest('.vdock.live')) { S.voice = false; return go('W5'); } return toast('Pivi đang nghe. Anh cứ nói tiếp, hoặc chạm các thẻ để chọn.'); }
  switch (a) {
    case 'go': if (S.drawer && to === 'C5' && el.closest('.pvc')) { if (/^C([01]|5[a-z]?)$/.test(S.scr)) closeDrawer(); return; } /* ở màn khác: demo không cho chạm */
      if (S.drawer && to === 'C5' && /^C([01]|5[a-z]?)$/.test(S.scr)) return closeDrawer(); /* 25/12 (anh): đang ở màn Pivi mặc định thì chạm "Pivi · việc cần duyệt" chỉ đóng menu */
      if (S.drawer) closeDrawer(); if (S.scr === 'T1-6') S.t1done = true; return go(to);
    case 'input': { if (S.rep) return; const sc = sayOf(); if (sc && !sc.ask && el.closest('.chatwrap.chat>.ft')) return openKb(sc); return go(to || 'WA'); }
    case 'send': return sendQ();
    case 'qtry': if (!scrEl.querySelector('.scr:not(.leaving) #q')) { S.voice = false; return sendQ(el.dataset.q); } clearT(); S.typing = false; return sendNow(el.dataset.q);
    case 'nudgex': return idleStop(true);
    case 'BACK': {
      /* Trong chat: màn big title (header số dư) luôn về Trang chủ; màn hội thoại (header Pivi) về màn big title mặc định C1 */
      const host = scrEl.querySelector(':scope > .scr:not(.leaving)');
      if (isChat(S.scr)) {
        if (host && !host.querySelector('.hd.pv')) { hist.length = 0; return render(S.flow === 't1' && S.t1done ? 'T1-7' : S.flow === 't3' ? 'T3-H' : 'HOME', false, 'back'); }
        hist.length = 0; return render('C1', false, 'back');
      }
      const p = hist.pop(); if (!p) return render('HOME', false, 'back'); const [pid, d] = p.split('|'); render(pid, false); if (d) { if (S.flow === 'c' && pid === 'C1') syncStep('C3'); later(openDrawer, 260); } return; }
    case 'HOMEBACK': S.t1done = true; return render(S.flow === 't1' ? 'T1-7' : S.flow === 't3' ? 'T3-H' : 'HOME', false, 'back');
    case 'menu': openDrawer(); if (S.flow === 'c' && S.scr === 'C1') syncStep('C3'); return;
    case 'closedrawer': closeDrawer(); if (S.flow === 'c' && S.scr === 'C1') syncStep('C1'); return;
    case 'drawerwork': el.closest('.wkg').classList.toggle('open'); buzz(4); return;
    case 'wkgo': closeDrawer(); return later(() => go(to), 380);
    case 'toast': return toast(el.dataset.msg);
    case 'accchg': return accSheet(el.closest('.acc'));
    case 'acclose': return accClose();
    case 'accpick': { const b = S.accB, i = +el.dataset.i; if (b) { b.dataset.sel = i; b.querySelector('.av').innerHTML = accRow(i, +b.dataset.amt, b.dataset.aft && b.dataset.aft.split('|')) + ``; b.querySelector('.av').animate([{ opacity: .3 }, { opacity: 1 }], { duration: 260 }); } el.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === el)); buzz(6); setTimeout(accClose, 180); return; }
    /* 28/12 (anh): mở app từ icon → số dư ẩn, Face ID hiện ngay rồi mới lộ số */
    case 'appopen': S.balLock = true; go('HOME'); return;
    case 'stoprep': e.stopPropagation(); e.preventDefault(); return;
    case 'contrep': return contReply();
    case 'dln': el.classList.toggle('open'); return;
    case 'rtab': { const c = el.closest('.rq'); c.querySelectorAll('.rqt button').forEach(b => b.classList.toggle('on', b === el)); const l = c.querySelector('.rql'); l.innerHTML = rrows(RQ[el.dataset.k]); l.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); return buzz(4); }
    case 'ntfopen': /* 23/12 23h50 (anh): thông báo là push gọn, khách tự chạm mới mở. Một hành động → vào thẳng; nhiều lựa chọn → mở rộng ra nút */
      if (to) return go(to); el.classList.remove('col'); el.removeAttribute('data-act'); buzz(6); return later(guide, 120);
    case 'toastgo': return toast(el.dataset.msg, () => S.flow === 't3' ? go(to) : S.flow === 'free' && go(to === 'T3-gap2' ? 'C1' : to));
    case 'chipmsg': return chipMsg(el);
    case 'bal': { const b = el.querySelector('.bv'), show = b.textContent.startsWith('•'); b.textContent = show ? '128.450.000 ₫' : '••••••'; const i = el.querySelector('.eye'); if (i) i.innerHTML = show ? EYE_ON : EYE_OFF; buzz(4); return; }
    case 'tgl': el.classList.toggle('off'); buzz(5); return;
    case 'del': { const r = el.closest('.lr'); r.animate([{ opacity: 1, height: r.offsetHeight + 'px' }, { opacity: 0, height: '0px' }], { duration: 320, easing: 'ease' }).onfinish = () => r.remove(); return; }
    case 'lvl': { const s = el.parentElement; s.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); s.querySelector('.thumb').style.transform = `translateX(${el.dataset.i * 100}%)`; buzz(4); return; }
  }
});

/* ---------- Xem theo luồng: gợi ý chạm + thẻ kết thúc ---------- */
const AUTO = new Set(['D2', 'T1-2', 'T1-2b', 'T1-5', 'T1-5c', 'T2-3', 'W6', 'HD-2', 'T3-0', 'T3-2', 'T3-3b', 'T3-4', 'T3-4b']);
const SLIDE = { 'T1-5b': 1, 'T2-2': 1, W5: 1, 'HD-1': 1, 'T3-5': 1, 'T3-9b': 1 };
const guided = () => S.flow && S.flow !== 'free';
function guideTarget() {
  const f = FLOWS[S.flow], cur = S.scr, nx = f.steps[S.i + 1]?.s;
  const host = scrEl.querySelector(':scope > .scr:not(.leaving)'); if (!host || !nx || AUTO.has(cur)) return null;
  const nc = host.querySelector('.ntf.col'); if (nc) return nc;
  if (SLIDE[cur]) return host.querySelector('.sl');
  if (cur === 'T3-H') return host.querySelector('.hin .mic');
  if (S.inp) return S.waDone ? host.querySelector(S.inp === 'kb' ? '[data-act=send]' : '.vgo') : null;
  if (cur === 'WA') return host.querySelector(nx === 'WB' ? '[data-act=mic]' : S.waDone ? '[data-act=send]' : '.kb');
  if (cur === 'C1' && nx === 'C3') return host.querySelector('[data-act=menu]');
  if (cur === 'T1-6' && nx === 'T1-7') return host.querySelector('[data-to=C1]');
  if (cur === 'C1' && nx === 'T1-7') return host.querySelector('[data-act=BACK]');
  const scope = S.drawer ? host.querySelector('.drw') || host : host;
  const t = scope.querySelector(`.y[data-to="${nx}"]`) || scope.querySelector(`[data-to="${nx}"],[data-act="go:${nx}"]`);
  if (t) return t;
  if (!S.drawer && DRAWER().includes(`data-to="${nx}"`)) return host.querySelector('[data-act=menu]');
  return null;
}
function guideTip(t) {
  /* 23/12 anh: bỏ tooltip chữ, chỉ highlight chỗ chạm */
  let tip = $('#gtip'); if (tip) tip.remove(); return;
  const f = FLOWS[S.flow], nx = f.steps[S.i + 1];
  let h = f.steps[S.i].h || 'Chạm vào chỗ đang sáng';
  if (S.scr === 'C1' && nx && nx.s === 'T1-7') h = 'Bấm back để về Trang chủ';
  if (S.scr === 'WA' && S.waDone) h = 'Bấm Gửi';
  h = h.replace(/\.$/, '');
  if (!tip) { tip = document.createElement('div'); tip.id = 'gtip'; scrEl.appendChild(tip); }
  tip.innerHTML = `<b>${h}</b>${nx ? `<span>Tiếp theo: ${nx.t}</span>` : ''}`;
  const sr = scrEl.getBoundingClientRect(), k = sr.width / scrEl.offsetWidth || 1, r = t.getBoundingClientRect();
  const top = (r.top - sr.top) / k, bot = (r.bottom - sr.top) / k, cx = (r.left + r.width / 2 - sr.left) / k;
  const W = Math.min(260, scrEl.offsetWidth - 32); tip.style.width = W + 'px';
  tip.style.left = Math.max(16, Math.min(scrEl.offsetWidth - W - 16, cx - W / 2)) + 'px';
  tip.style.setProperty('--ax', (cx - parseFloat(tip.style.left)) + 'px');
  const above = top > 140 && !t.closest('.ntf'); tip.classList.toggle('below', !above);
  if (above) { tip.style.top = ''; tip.style.bottom = (scrEl.offsetHeight - top + 12) + 'px'; } else { tip.style.bottom = ''; tip.style.top = (bot + 12) + 'px'; }
}
function guide() {
  scrEl.querySelectorAll('.guide').forEach(e => e.classList.remove('guide'));
  guideTip(null);
  S.gt = null; if (!guided()) return;
  const f = FLOWS[S.flow], id = S.scr, last = f.steps[f.steps.length - 1].s;
  const isEnd = id === last || (S.flow === 't2' && id === 'T2-4');
  if (isEnd) return later(endCard, ['W7', 'T2-4', 'T3-10'].includes(id) ? 3200 : 2200);
  const wait = Math.max(S.waDone ? 0 : 650, (S.seqEnd || 0) - performance.now() + 250);
  later(() => {
    if (S.scr !== id || S.rep) return;
    if (scrEl.querySelector(':scope > .scr:not(.leaving) .vtr, :scope > .scr:not(.leaving) .vtx.said') && !S.vtrDone) return;
    const t = guideTarget();
    if (t) { t.classList.add('guide'); S.gt = t; guideTip(t); return; }
    if (S.inp) return;
    if (!AUTO.has(id) && !(id === 'C3' && !S.drawer)) later(() => { if (S.scr === id && !S.drawer) { toast('Một lúc sau…', () => S.scr === id && step(1)); } }, 2600);
  }, wait);
}
function endCard() {
  if (!guided() || !$('#mSheet').hidden) return;
  const n = TOUR.indexOf(S.flow), nx = TOUR[n + 1];
  const m = $('#mSheet'); m.hidden = false; m.classList.add('ctr'); buzz([20, 30, 20]);
  m.innerHTML = `<div class="in shake end"><p style="margin:0;color:#0346B0;font-size:13px;font-weight:600">Luồng ${n + 1}/${TOUR.length}</p><b style="font-size:18px">Xong ${FLOWS[S.flow].kicker}</b><p style="margin:0 0 6px;color:#6B6B72;font-size:14px;line-height:20px">${nx ? `Tiếp theo: ${FLOWS[nx].kicker}` : 'Anh/chị đã xem hết các luồng demo.'}</p>${nx ? `<button data-flow="${nx}" class="cur" style="text-align:center">Sang luồng ${n + 2}/${TOUR.length} ›</button>` : `<button data-flow="free" class="cur" style="text-align:center">Tự trải nghiệm</button>`}<button data-reset="1" style="text-align:center">Xem lại luồng này</button><button data-view="cover" style="text-align:center">Về Tổng quan</button></div>`;
}
/* ---------- shell ---------- */
const tabs = $('#tabs');
tabs.innerHTML = ORDER.map(k => `<button data-flow="${k}">${FLOWS[k].tab}</button>`).join('');
const TOUR = ORDER.filter(k => k !== 'free');
$('#cards').innerHTML = `<button class="act1" data-flow="free"><span class="n">1</span><b>Tự trải nghiệm</b><span>Demo có sẵn: chuyển tiền, trả hoá đơn, phân tích chi tiêu, việc Pivi đang làm, lịch sử và cài đặt.</span><i>Bắt đầu ›</i></button>
<button class="act2" data-flow="${TOUR[0]}"><span class="n">2</span><b>Xem theo luồng</b><span class="tiers"><em>Tầng 1</em><span>Nhu cầu chung cho mọi khách</span><em>Tầng 2</em><span>Cá nhân hoá theo phân khúc</span><em>Tầng 3</em><span>Cá nhân hoá cho từng khách</span></span><i>Bắt đầu ›</i></button>`;

function startFlow(k, i = 0) { S.voice = false;
  S.flow = k; S.i = i; hist.length = 0; S.t1done = k === 'c' || k === 'free' ? S.t1done : false;
  S.pin = null; $('#cover').hidden = true; $('#stage').hidden = false; $('#ben').classList.toggle('free', k === 'free');
  tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.flow === k));
  const f = FLOWS[k];
  $('#flowTitle').textContent = f.title;
  const seg = $('#seg');
  seg.hidden = k !== 'c';
  if (k === 't2') seg.innerHTML = `<p>Nhóm khách</p>${[['eb', 'EB'], ['aff', 'Affluent'], ['mass', 'MASS']].map(x => `<button data-seg="${x[0]}" class="${S.seg === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}<p style="margin-top:6px">Kết quả giao dịch</p>${[[1, 'Thành công'], [0, 'Có trục trặc']].map(x => `<button data-ok="${x[0]}" class="${+S.ok === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}`;
  if (k === 'c') seg.innerHTML = `<p>Trạng thái trang Pivi</p>${[['a', 'Mặc định'], ['b', 'Có đề xuất'], ['c', 'Nhắc việc']].map(x => `<button data-c5="${x[0]}" class="${S.c5 === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}`;
  $('#stepList').innerHTML = k === 'free' ? TASKS.map(t => `<li><button data-task="${t.k}"><span class="n">${IL(t.ic, 16)}</span><span>${t.t}</span></button></li>`).join('') : f.stages ? f.stages.map((g, k) => `<li><button data-step="${f.steps.findIndex(s => s.s === g.s)}"><span class="n">${k + 1}</span><span>${g.t}</span></button></li>`).join('') : f.steps.map((s, j) => `<li><button data-step="${j}"><span class="n">${j + 1}</span><span>${s.t}</span></button></li>`).join('');
  location.hash = k === 'free' ? 'tu-trai-nghiem' : k;
  S.scr = null; render(f.steps[i].s, false, 'fade');
  fit();
}
function syncTask(id) {
  if (S.pin && S.pin.go !== id) S.pin = null;
  const t = S.drawer ? TASKS.find(x => x.k === 'work') : S.pin || (id === 'T1-6' && S.prev === 'C4' ? TASKS.find(x => x.k === 'hist') : TASKS.find(x => x.re.test(id)));
  $('#stepList').querySelectorAll('button').forEach(b => { const on = !!t && b.dataset.task === t.k; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
  const key = S.drawer || id === 'C3' ? 'menu' : id === 'C5' ? 'C5' + S.c5 : id === 'C5s' ? 'C5c' : id === 'T1-2b' ? 'T1-2' : id;
  const n = (S.pin && NOTES[key + '+' + S.pin.k]) || NOTES[key] || [t ? t.t : 'Trò chuyện với Pivi', '', ''];
  $('#prog').textContent = 'Đang xem'; $('#noteTitle').textContent = n[0]; $('#noteText').textContent = n[1]; $('#noteHint').textContent = n[2];
}
function syncStep(id = S.scr) {
  const f = FLOWS[S.flow]; if (!f) return;
  if (S.flow === 'free') return syncTask(id);
  const j = f.steps.findIndex(s => s.s === id || (s.s === 'T1-2' && id === 'T1-2b') || (s.s === 'C5' && id.startsWith('C5')) || (s.s === 'HS' && id === 'W1'));
  /* 23/12 23h55 (anh kẹt vòng lặp): đang ở bước nhánh mà chạm thông báo mở màn cũ (TB1 → T1-3) thì không lùi bước, xem xong tự sang nhánh kế */
  const br = guided() && j >= 0 && j < S.i && /^Nhánh/.test(f.steps[S.i].t);
  if (j >= 0 && !br) S.i = j;
  const s = f.steps[S.i]; if (!s) return;
  /* 31/12 (comment anh): danh sách chỉ hiện giai đoạn, mỗi giai đoạn gom nhiều màn */
  const gs = f.stages, gi = gs ? gs.findLastIndex(g => f.steps.findIndex(x => x.s === g.s) <= S.i) : S.i, g = gs ? gs[gi] : s;
  $('#stepList').querySelectorAll('button').forEach((b, k) => { b.classList.toggle('on', k === gi); b.classList.toggle('done', k < gi); if (k === gi) { b.setAttribute('aria-current', 'step'); const l = $('#stepList'), t = b.offsetTop - l.offsetTop; if (t < l.scrollTop || t + b.offsetHeight > l.scrollTop + l.clientHeight) l.scrollTo({ top: t - l.clientHeight / 2 + b.offsetHeight / 2, behavior: 'smooth' }); } else b.removeAttribute('aria-current'); });
  $('#noteTitle').textContent = g.t; $('#noteText').textContent = g.d; $('#noteHint').textContent = s.h;
  $('#prog').textContent = gs ? `Giai đoạn ${gi + 1}/${gs.length}` : `Bước ${S.i + 1}/${f.steps.length}`;
  $('#prev').disabled = S.i === 0; $('#next').disabled = !guided() && S.i === f.steps.length - 1; $('#next').setAttribute('aria-label', guided() && S.i === f.steps.length - 1 ? 'Sang luồng tiếp' : 'Bước tiếp');
}
function step(d) { const f = FLOWS[S.flow]; const j = Math.max(0, Math.min(f.steps.length - 1, S.i + d)); S.i = j; const id = f.steps[j].s; if (id === 'T1-7') S.t1done = true; render(id, true, 'fade'); }
function showCover() { $('#cover').hidden = false; $('#stage').hidden = true; tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.view === 'cover')); clearT(); S.flow = null; history.replaceState(null, '', location.pathname); fit(); }

document.addEventListener('click', e => {
  const f = e.target.closest('[data-flow]'); if (f) return startFlow(f.dataset.flow);
  if (e.target.closest('[data-view=cover]')) return showCover();
  const tk = e.target.closest('[data-task]'); if (tk) { const t = TASKS.find(x => x.k === tk.dataset.task); hist.length = 0; S.pin = t; return render(t.go, false, 'fade'); }
  const st = e.target.closest('[data-step]'); if (st) { S.i = +st.dataset.step; const id = FLOWS[S.flow].steps[S.i].s; if (id === 'T1-7') S.t1done = true; return render(id, true, 'fade'); }
  const sg = e.target.closest('[data-seg]'); if (sg) { S.seg = sg.dataset.seg; startFlow('t2', S.i); return; }
  const ok = e.target.closest('[data-ok]'); if (ok) { S.ok = ok.dataset.ok === '1'; startFlow('t2', S.i); return; }
  const c5 = e.target.closest('[data-c5]'); if (c5) { S.c5 = c5.dataset.c5; startFlow('c', 2); return; }
});
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => atEnd() ? startFlow(TOUR[TOUR.indexOf(S.flow) + 1] || 'free') : step(1);
$('#restart').onclick = () => startFlow(S.flow);
addEventListener('keydown', e => { if (!S.flow || S.flow === 'free' || e.target.tagName === 'INPUT') return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

/* fit phone & mobile mode */
const mobile = () => matchMedia('(max-width:600px)').matches;
function fit() {
  document.body.classList.toggle('m', mobile());
  $('#mNav').hidden = !mobile();
  $('#mNav').classList.toggle('float', !S.flow);
  const w = $('#phoneWrap'); if (!w || mobile()) return;
  const s = Math.min((w.clientHeight - 8) / 956, (w.clientWidth - 8) / 440, 1);
  $('#phone').style.setProperty('--s', s > 0 ? s : .7);
}
const ro = new ResizeObserver(fit); ro.observe(document.body);
$('#mNav').innerHTML = '<span class="nv-t"><b>Chọn luồng hoặc bắt đầu lại</b><small>Mở bất cứ lúc nào từ vạch cạnh phải</small></span><span class="nv-bar"></span>';
$('#mNav').onclick = () => { const m = $('#mSheet'); m.hidden = false; m.classList.remove('ctr'); m.innerHTML = `<div class="in"><b style="font-size:18px;margin-bottom:4px">Chọn luồng</b>${S.flow ? '<button data-reset="1" class="rs">↺ Bắt đầu lại luồng này</button>' : ''}${ORDER.map(k => `<button data-flow="${k}" class="${S.flow === k ? 'cur' : ''}">${FLOWS[k].kicker}</button>`).join('')}<button data-view="cover">Tổng quan</button>${S.flow === 't2' ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${[['eb', 'EB'], ['aff', 'Affluent'], ['mass', 'MASS']].map(x => `<button style="flex:1;height:40px" data-seg="${x[0]}" class="${S.seg === x[0] ? 'cur' : ''}">${x[1]}</button>`).join('')}</div><div style="display:flex;gap:6px">${[[1, 'Thành công'], [0, 'Có trục trặc']].map(x => `<button style="flex:1;height:40px" data-ok="${x[0]}" class="${+S.ok === x[0] ? 'cur' : ''}">${x[1]}</button>`).join('')}</div>` : ''}${S.flow === 'c' ? `<div style="display:flex;gap:6px;margin-top:6px">${[['a', 'Mặc định'], ['b', 'Có đề xuất'], ['c', 'Nhắc việc']].map(x => `<button style="flex:1;height:40px;font-size:13px" data-c5="${x[0]}" class="${S.c5 === x[0] ? 'cur' : ''}">${x[1]}</button>`).join('')}</div>` : ''}${S.flow && S.flow !== 'free' ? `<div style="display:flex;gap:8px;margin-top:6px"><button style="flex:1" data-mstep="-1">‹ Bước trước</button><button style="flex:1;background:var(--grad)" data-mstep="1">Bước tiếp ›</button></div>` : ''}</div>`; };
$('#mSheet').addEventListener('click', e => { if (e.target.closest('[data-reset]')) resetDemo(); const ms = e.target.closest('[data-mstep]'); if (ms) step(+ms.dataset.mstep); $('#mSheet').hidden = true; if (!e.target.closest('button') && atEnd()) scrEl.querySelector('.scr:not(.leaving) .two .y')?.classList.add('guide'); });

/* Bắt đầu lại: nút "↺ Bắt đầu lại luồng này" trong danh sách luồng và thẻ kết thúc (đã bỏ lắc để không phải xin quyền cảm biến) */
function resetDemo() { if (!S.flow) return; clearT(); hist.length = 0; S.t1done = false; S.drawer = false; startFlow(S.flow, 0); buzz(20); }

const fromHash = () => { const h = location.hash.slice(1); if (h === 'tu-trai-nghiem') startFlow('free'); else if (FLOWS[h]) startFlow(h); else showCover(); };
addEventListener('hashchange', () => { const h = location.hash.slice(1); const k = h === 'tu-trai-nghiem' ? 'free' : h; if (k !== S.flow) fromHash(); });
/* Màn hình chính iOS (standalone): lấy đúng chiều cao màn hình máy */
(() => { const sa = navigator.standalone || matchMedia('(display-mode: standalone)').matches; if (!sa) return;
  const r = document.documentElement; r.classList.add('standalone');
  const set = () => { const h = navigator.standalone ? Math.max(innerHeight, (matchMedia('(orientation: portrait)').matches ? screen.height : screen.width)) : innerHeight; /* Android: innerHeight đã đúng vùng hiển thị */ r.style.setProperty('--fullh', h + 'px'); };
  set(); addEventListener('resize', set); addEventListener('orientationchange', () => setTimeout(set, 300)); })();
/* 22/12 · Pivi gợi ý khi khách lưỡng lự (Trang chủ, C1; chỉ ở chế độ Tự trải nghiệm).
   Nấc 1: đứng yên → hành động chính sáng nhẹ. Nấc 2: đứng yên lâu hơn hoặc có dấu hiệu do dự (chạm chỗ không bấm được, cuộn lên xuống)
   → Pivi hỏi + chip theo ngữ cảnh. Anh bỏ hẳn Nấc 2 (thẻ Pivi hỏi) ở cả Trang chủ và C1 (22/12): chỉ còn Nấc 1. Mỗi màn chỉ một lần trong phiên; bỏ qua thì không hiện lại. Ngưỡng demo rút ngắn (thật: ~30 giây). */
const NUDGE = {
  HOME: { max: 1, t1: 6000, t2: 12000, q: 'Anh đang tìm gì ạ?', d: 'Chọn nhanh, Pivi dẫn anh đi.', tgt: '.hin .in',
    chips: [['Chuyển tiền', 'TR'], ['Xem chi tiêu', 'SP'], ['Gửi tiết kiệm', 'C5b']] },
  C1: { max: 1, t1: 5000, t2: 10000, q: 'Anh chưa biết bắt đầu từ đâu?', d: 'Anh chọn một việc, hoặc cứ nhắn tự nhiên.', tgt: '.bento .big',
    chips: [['Chuyển tiền cho mẹ', 'TR'], ['Tiền tháng này đi đâu', 'SP'], ['Pivi làm được gì?', 'T1-2a']] }
};
S.nudged = new Set(); S.idle = null;
function idleStop(seen) {
  const n = S.idle; if (!n) return; clearTimeout(n.a); clearTimeout(n.b); clearTimeout(n.c);
  const host = scrEl.querySelector(':scope > .scr:not(.leaving)');
  host?.querySelectorAll('.nudge').forEach(x => x.classList.remove('nudge'));
  const ask = host?.querySelector('.pask'); if (ask) { ask.classList.add('out'); setTimeout(() => ask.remove(), 260); }
  if (seen || n.lv) S.nudged.add(n.id);
  S.idle = null;
}
function idleArm() {
  const n = S.idle; if (!n) return; clearTimeout(n.a); clearTimeout(n.b);
  if (n.lv < 1) n.a = setTimeout(() => idleLevel(1), n.cfg.t1);
  if (n.lv < 2 && (n.cfg.max || 2) >= 2) n.b = setTimeout(() => idleLevel(2), n.cfg.t2);
}
function idleStart(id) {
  idleStop(false);
  const cfg = NUDGE[id]; if (!cfg || guided() || S.nudged.has(id) || (id === 'HOME' && S.flow !== 'free')) return;
  S.idle = { id, cfg, lv: 0, hes: 0 }; idleArm();
}
function hesitate() {
  const n = S.idle; if (!n || n.lv >= 2 || (n.cfg.max || 2) < 2) return; n.hes++;
  clearTimeout(n.c); n.c = setTimeout(() => idleLevel(2), n.hes >= 2 ? 600 : 3000);
}
function idleLevel(lv) {
  const n = S.idle; if (!n || n.lv >= lv || lv > (n.cfg.max || 2) || S.drawer || S.typing) return;
  const host = scrEl.querySelector(':scope > .scr:not(.leaving)'); if (!host) return;
  n.lv = lv;
  if (lv === 1) { host.querySelector(n.cfg.tgt)?.classList.add('nudge'); return; }
  host.querySelectorAll('.nudge').forEach(x => x.classList.remove('nudge'));
  const box = document.createElement('div'); box.className = 'pask'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', n.cfg.q);
  box.innerHTML = `<div class="ph"><img src="assets/pivi-mascot.png" alt=""><div><b></b><span></span></div><button class="px" data-act="nudgex" aria-label="Đóng gợi ý"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div><div class="pc">${n.cfg.chips.map(([l, to]) => `<button class="chip" data-act="go" data-to="${to}">${l}</button>`).join('')}</div>`;
  box.querySelector('b').textContent = n.cfg.q; box.querySelector('span').textContent = n.cfg.d;
  if (n.id === 'HOME') host.querySelector('.hin').appendChild(box); else host.querySelector('.ft').prepend(box);
  buzz(6); S.nudged.add(n.id);
}
/* Khách thao tác thật (chạm có hành động, cuộn) → đếm lại giờ; cuộn đổi chiều nhiều lần = do dự */
scrEl.addEventListener('pointerdown', e => { if (!S.idle || e.target.closest('.pask')) return; if (e.target.closest('[data-act],[data-key],input')) idleStop(false); else idleArm(); }, true);
let lastY = 0, lastDir = 0;
scrEl.addEventListener('scroll', e => { const n = S.idle; if (!n) return; const y = e.target.scrollTop || 0, d = Math.sign(y - lastY); if (d && lastDir && d !== lastDir) hesitate(); if (d) lastDir = d; lastY = y; if (n.lv < 2) idleArm(); }, true);
/* 23/12 22h30 (anh): vuốt từ mép trái = Back trong app (như nút back), không thoát ra Tổng quan.
   Giữ một mục lịch sử "chặn" sau màn hiện tại: back của trình duyệt/hệ thống (vuốt iOS Safari, nút back Android) → popstate → back trong app. */
function appBack() {
  if ($('#mSheet') && !$('#mSheet').hidden) { $('#mSheet').hidden = true; return; }
  const host = scrEl.querySelector(':scope > .scr:not(.leaving)'); if (!host) return;
  if (S.drawer) { const c = host.querySelector('[data-act=closedrawer]'); if (c) return c.click(); }
  const b = host.querySelector('[data-act=BACK],[data-act=HOMEBACK]'); if (b) b.click();
}
/* 23/12 23h (anh): mỗi màn trong luồng là một mục lịch sử, để khi vuốt back của iOS thì màn hiện bên dưới (ảnh chụp Safari giữ) đúng là màn trước.
   pushState chạy TRƯỚC khi vẽ màn mới, lúc màn cũ còn trên màn hình. Màn tự chạy (TRANSIENT) không giữ mục riêng. */
let pvPop = false;
{ const _r = render; render = function (id, push = true, how) {
    const prev = S.scr;
    if (!pvPop && S.flow && prev && prev !== id && SC[id]) {
      const st = { pvs: id, pvf: S.flow };
      if (push && how !== 'back' && !TRANSIENT.has(prev)) history.pushState(st, '', location.href); else history.replaceState(st, '', location.href);
    }
    return _r.call(this, id, push, how); }; }
addEventListener('popstate', e => {
  const st = e.state; if (!S.flow || !st || !st.pvs || st.pvf !== S.flow) return;
  if ($('#mSheet') && !$('#mSheet').hidden) $('#mSheet').hidden = true;
  if (S.drawer) closeDrawer();
  pvPop = true; hist.pop(); render(st.pvs, false, 'none'); pvPop = false;
});
{ const _sf = startFlow; startFlow = function (...a) { const r = _sf.apply(this, a); history.replaceState({ pvs: S.scr, pvf: S.flow }, '', location.href); return r; }; }
/* App ngoài màn hình chính (standalone) không có vuốt back của trình duyệt → tự bắt vuốt từ mép trái */
if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
  let sx = null, sy = 0;
  addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX < 24 && S.flow ? t.clientX : null; sy = t.clientY; }, { passive: true });
  addEventListener('touchend', e => { if (sx === null) return; const t = e.changedTouches[0]; if (t.clientX - sx > 70 && Math.abs(t.clientY - sy) < 80) { if (history.state && history.state.pvs) history.back(); else appBack(); } sx = null; }, { passive: true });
}
/* 25/12 0h35 (comment anh): vào màn chat từ một lối vào bên ngoài (Trang chủ, widget, màn hình chính) thì chữ gợi ý trong ô nhập chạy ra từng chữ */
{ const ENTRY = id => WALL.has(id) || id === 'HOME' || id === 'T1-7' || id === 'T3-H';
  let tok = 0;
  const _r2 = render; render = function (id, push = true, how) {
    const prev = S.scr; const r = _r2.call(this, id, push, how);
    if (prev && ENTRY(prev) && isChat(id) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const my = ++tok; const box = document.querySelector('#screen .ft .in'); if (!box) return r;
      const sp = box.querySelector('.t'), ta = box.querySelector('textarea');
      const full = sp ? sp.textContent : ta ? ta.placeholder : ''; if (!full) return r;
      const set = t => { if (sp) sp.textContent = t; else ta.placeholder = t; };
      set(''); let i = 0;
      const step = () => { if (my !== tok || S.scr !== id) { set(full); return; } i++; set(full.slice(0, i)); if (i < full.length) setTimeout(step, 28 + Math.random() * 22); };
      setTimeout(step, 420);
    }
    return r; }; }
window.PV = { go: id => render(id, false), S, ids: () => Object.keys(SC) };
fromHash(); fit();
}

/* widget theo đúng cỡ widget vừa của iOS (376×176 trên màn 440pt), co theo bề ngang màn */
(function(){const f=()=>{const el=document.getElementById('screen');if(el&&el.clientWidth)document.documentElement.style.setProperty('--wz',(el.clientWidth/440).toFixed(4));};f();addEventListener('resize',f);addEventListener('load',f);const el=document.getElementById('screen');if(el&&window.ResizeObserver)new ResizeObserver(f).observe(el);})();


/* Chiều cao footer chat → --fth để nội dung cuộn xuống dưới lớp blur của ô nhập */
(() => { const scr = document.getElementById('screen'); if (!scr) return; let q = 0;
  const upd = () => { q = 0; scr.querySelectorAll('.chatwrap.chat').forEach(w => { const ft = w.querySelector(':scope>.ft'); if (!ft) return; const h = ft.offsetHeight, old = +w.dataset.fth || h; w.dataset.fth = h; w.style.setProperty('--fth', h + 'px'); /* 25/12 (anh): ô nhập cao lên (voice) thì đẩy nội dung lên, không che */ const bd = w.querySelector(':scope>.bd'); if (bd && h > old) bd.scrollBy({ top: h - old, behavior: 'smooth' }); }); };
  new MutationObserver(() => { if (!q) q = requestAnimationFrame(upd); }).observe(scr, { childList: true, subtree: true }); upd(); })();

