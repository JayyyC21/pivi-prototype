// Nội dung lấy từ page UX Flow (Figma TNlU8Nm3uRf1egMilppciT, bản chốt 21/12/2026).
// Mã màn trùng tên frame trên Figma.

const ICON = {
  back: '<svg viewBox="0 0 24 24" fill="none"><path d="M15 5L8 12L15 19" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="7" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="17" cy="12" r="1.5"/></svg>',
  send: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 14.2L14.2 5.8"/><path d="M6.7 5.8H14.2V13.3"/></svg>',
  qr: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="2.9" y="2.9" width="5" height="5" rx="1.25"/><rect x="12.1" y="2.9" width="5" height="5" rx="1.25"/><rect x="2.9" y="12.1" width="5" height="5" rx="1.25"/><path d="M12.1 12.1h2.1v2.1h-2.1zM15 15h2.1v2.1H15z"/></svg>',
  sparkle: '<svg viewBox="0 0 14 14" width="14" height="14"><path d="M7 1.17L8.28 5.72L12.83 7L8.28 8.28L7 12.83L5.72 8.28L1.17 7L5.72 5.72Z" fill="#4E4E57"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.2 8.94c1-.92 2.6-.92 3.59 0l5.97 5.51a.75.75 0 1 1-1.02 1.1L12.77 10.04a1.1 1.1 0 0 0-1.55 0L5.26 15.55a.75.75 0 1 1-1.02-1.1z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.46 6.41a.75.75 0 0 1 .13 1.05l-7.8 10a.75.75 0 0 1-1.1.09l-5.2-4.76a.75.75 0 0 1 1.01-1.11l4.6 4.21 7.3-9.36a.75.75 0 0 1 1.06-.13z"/></svg>',
  bell: '<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.4 19.25a1.83 1.83 0 0 0 3.18 0"/><path d="M2.99 14.05a.92.92 0 0 0 .68 1.53h14.66a.92.92 0 0 0 .68-1.53C17.79 12.79 16.5 11.46 16.5 7.33a5.5 5.5 0 0 0-11 0c0 4.13-1.3 5.46-2.51 6.72z"/></svg>',
  wave: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M9 2.3v13.4M5.6 4.8v8.5M12.4 4.7v8.5M15.7 7.3v3.2M2.3 7.5v3.2"/></svg>',
  eye: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="#5F5F66" stroke-width="1.5"><path d="M1.37 8.23a.67.67 0 0 1 0-.47 7.17 7.17 0 0 1 13.26 0 .67.67 0 0 1 0 .47 7.17 7.17 0 0 1-13.26 0z"/><circle cx="8" cy="8" r="2"/></svg>',
  keyboard: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"><rect x="1.67" y="2.67" width="12.67" height="10.67" rx="2.5"/><path d="M9 6.67h2.33M4.73 6.67h.01M6.73 6.67h.01M4.67 10.33h6.66"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>',
  info: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="2" y="2" width="12" height="12" rx="3"/><path d="M8 7.3v4M8 5v.1" stroke-linecap="round"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  down: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  home: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M4 10.5L12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z"/></svg>',
  card: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/></svg>',
  gear: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><circle cx="12" cy="12" r="3"/></svg>',
  ring: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2"><circle cx="12" cy="12" r="8"/></svg>',
  chat: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12a8 8 0 1 1 3.3 6.5L4 19.5l1-3.1A8 8 0 0 1 4 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke-linecap="round" stroke-width="2"/></svg>',
  clock: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2" stroke-linecap="round"/></svg>',
  phone: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4" stroke-linecap="round"/></svg>',
  faceid: '<svg viewBox="0 0 72 72" fill="none" stroke="#2F7BF6" stroke-width="3.5" stroke-linecap="round"><path class="scan" d="M6 22V12a6 6 0 0 1 6-6h10M50 6h10a6 6 0 0 1 6 6v10M66 50v10a6 6 0 0 1-6 6H50M22 66H12a6 6 0 0 1-6-6V50"/><path class="scan" d="M24 26v5M48 26v5M36 28v14h-3M27 50c5 4 13 4 18 0"/></svg>'
};

// Mắt mascot (hệ toạ độ 176×153 của component pivi/mascot)
// Iconly Light dùng trên page UX Flow (cùng nguồn figma/iconly-light.js)
const ICONLY={
search:`<g transform="translate(2, 2)" S><circle cx="9.8" cy="9.8" r="9"/><line x1="16" y1="16.5" x2="19.5" y2="20"/></g>`,
setting:`<g transform="translate(2.5, 1.5)" S><path d="M18.3,6.1 L17.7,5 C17.2,4.1 16,3.8 15.1,4.3 L15.1,4.3 C14.6,4.6 14.1,4.7 13.6,4.5 C13.1,4.4 12.7,4.1 12.5,3.7 C12.3,3.4 12.2,3.1 12.2,2.7 L12.2,2.7 C12.2,2.2 12,1.7 11.7,1.4 C11.3,1 10.8,0.8 10.3,0.8 L9,0.8 C8.5,0.8 8.1,1 7.7,1.3 C7.3,1.7 7.1,2.2 7.1,2.7 L7.1,2.7 C7.1,3.7 6.3,4.6 5.2,4.6 C4.9,4.6 4.6,4.5 4.3,4.3 L4.3,4.3 C3.4,3.8 2.2,4.1 1.7,5 L1,6.1 C0.5,7 0.8,8.2 1.7,8.7 L1.7,8.7 C2.3,9.1 2.7,9.7 2.7,10.4 C2.7,11.1 2.3,11.7 1.7,12 L1.7,12 C0.8,12.6 0.5,13.7 1,14.6 L1,14.6 L1.7,15.7 C1.9,16.2 2.3,16.5 2.8,16.6 C3.3,16.8 3.8,16.7 4.3,16.5 L4.3,16.5 C4.7,16.2 5.2,16.2 5.7,16.3 C6.2,16.4 6.6,16.7 6.9,17.2 C7,17.4 7.1,17.8 7.1,18.1 L7.1,18.1 C7.1,19.1 8,20 9,20 L10.3,20 C11.4,20 12.2,19.1 12.2,18.1 L12.2,18.1 C12.2,17.6 12.4,17.1 12.8,16.7 C13.1,16.4 13.6,16.2 14.1,16.2 C14.4,16.2 14.8,16.3 15,16.4 L15,16.4 C16,17 17.1,16.7 17.6,15.7 L17.6,15.7 L18.3,14.6 C18.6,14.2 18.6,13.7 18.5,13.2 C18.4,12.7 18.1,12.3 17.6,12 L17.6,12 C17.2,11.8 16.9,11.4 16.7,10.9 C16.6,10.4 16.7,9.9 16.9,9.4 C17.1,9.1 17.3,8.9 17.6,8.7 L17.6,8.7 C18.5,8.2 18.8,7 18.3,6.1 L18.3,6.1 L18.3,6.1 Z"/><circle cx="9.7" cy="10.4" r="2.6"/></g>`,
plus:`<g transform="translate(2, 2)" S><line x1="10" y1="6.3" x2="10" y2="13.7"/><line x1="13.7" y1="10" x2="6.3" y2="10"/><path d="M14.7,0 L5.3,0 C2,0 0,2.3 0,5.6 L0,14.4 C0,17.7 2,20 5.3,20 L14.7,20 C18,20 20,17.7 20,14.4 L20,5.6 C20,2.3 18,0 14.7,0 Z"/></g>`,
close:`<g transform="translate(2, 2)" S><line x1="12.4" y1="7.6" x2="7.6" y2="12.4"/><line x1="12.4" y1="12.4" x2="7.6" y2="7.6"/><path d="M14.3,0.8 L5.7,0.8 C2.6,0.8 0.8,2.9 0.8,5.9 L0.8,14.1 C0.8,17.1 2.6,19.3 5.7,19.3 L14.3,19.3 C17.4,19.3 19.3,17.1 19.3,14.1 L19.3,5.9 C19.3,2.9 17.4,0.8 14.3,0.8 Z"/></g>`,
wallet:`<g transform="translate(2.5, 3)" S><path d="M19.1,11.4 L15.1,11.4 C13.6,11.4 12.4,10.2 12.4,8.7 C12.4,7.2 13.6,6 15.1,6 L19.1,6"/><line x1="15.5" y1="8.6" x2="15.2" y2="8.6"/><path d="M5.2,0 L13.9,0 C16.8,0 19.1,2.3 19.1,5.2 L19.1,12.4 C19.1,15.3 16.8,17.7 13.9,17.7 L5.2,17.7 C2.3,17.7 0,15.3 0,12.4 L0,5.2 C0,2.3 2.3,0 5.2,0 Z"/><line x1="4.5" y1="4.5" x2="9.9" y2="4.5"/></g>`,
send:`<g transform="translate(3, 3)" S><path d="M12.8,5.2 L7.1,11 L0.6,6.9 C-0.3,6.3 -0.1,4.9 0.9,4.6 L16.4,0.1 C17.3,-0.2 18.2,0.7 17.9,1.6 L13.4,17.1 C13.1,18.1 11.7,18.3 11.1,17.4 L7.1,11"/></g>`,
chart:`<g transform="translate(2, 2)" S><line x1="5.4" y1="8.2" x2="5.4" y2="15.1"/><line x1="10" y1="4.9" x2="10" y2="15.1"/><line x1="14.6" y1="11.8" x2="14.6" y2="15.1"/><path d="M14.7,0 L5.3,0 C2,0 0,2.3 0,5.6 L0,14.4 C0,17.7 2,20 5.3,20 L14.7,20 C18,20 20,17.7 20,14.4 L20,5.6 C20,2.3 18,0 14.7,0 Z"/></g>`,
category:`<g transform="translate(3, 3)" S><path d="M0,3.5 C0,0.9 0,0 3.5,0 C7,0 7,0.9 7,3.5 C7,6.1 7,7 3.5,7 C0,7 0,6.1 0,3.5 Z"/><path d="M11,3.5 C11,0.9 11,0 14.5,0 C18,0 18,0.9 18,3.5 C18,6.1 18,7 14.5,7 C11,7 11,6.1 11,3.5 Z"/><path d="M0,14.5 C0,11.9 0,11 3.5,11 C7,11 7,11.9 7,14.5 C7,17.1 7,18 3.5,18 C0,18 0,17.1 0,14.5 Z"/><path d="M11,14.5 C11,11.9 11,11 14.5,11 C18,11 18,11.9 18,14.5 C18,17.1 18,18 14.5,18 C11,18 11,17.1 11,14.5 Z"/></g>`,
voice:`<g transform="translate(4, 2)" S><line x1="8" y1="20" x2="8" y2="16.8"/><path d="M8,12.8 L8,12.8 C5.8,12.8 3.9,11 3.9,8.8 L3.9,4.1 C3.9,1.8 5.8,0 8,0 C10.2,0 12.1,1.8 12.1,4.1 L12.1,8.8 C12.1,11 10.2,12.8 8,12.8 Z"/><path d="M16,8.8 C16,13.2 12.4,16.8 8,16.8 C3.6,16.8 0,13.2 0,8.8"/></g>`,
scan:`<g transform="translate(1.5, 3.4)" S><line x1="21" y1="9.5" x2="0" y2="9.5"/><path d="M19.1,5.2 L19.1,3.7 C19.1,1.7 17.5,0 15.4,0 L14.2,0"/><path d="M1.9,5.2 L1.9,3.7 C1.9,1.7 3.5,0 5.6,0 L6.8,0"/><path d="M19.1,9.5 L19.1,13.5 C19.1,15.6 17.5,17.3 15.4,17.3 L14.2,17.3"/><path d="M1.9,9.5 L1.9,13.5 C1.9,15.6 3.5,17.3 5.6,17.3 L6.8,17.3"/></g>`,
notification:`<g transform="translate(3.5, 2)" S><path d="M8.5,15.8 C14.1,15.8 16.7,15.1 17,12.2 C17,9.3 15.2,9.5 15.2,5.9 C15.2,3.2 12.5,0 8.5,0 C4.5,0 1.8,3.2 1.8,5.9 C1.8,9.5 0,9.3 0,12.2 C0.3,15.1 2.9,15.8 8.5,15.8 Z"/><path d="M10.9,18.9 C9.5,20.4 7.4,20.4 6,18.9"/></g>`,
time:`<g transform="translate(2, 2)" S><path d="M19.2,10 C19.2,15.1 15.1,19.3 10,19.3 C4.9,19.3 0.7,15.1 0.7,10 C0.7,4.9 4.9,0.8 10,0.8 C15.1,0.8 19.2,4.9 19.2,10 Z"/><polyline points="13.4 12.9 9.7 10.7 9.7 5.8"/></g>`,
profile:`<g transform="translate(4.8, 2.8)" S><path d="M7.2,12.5 C3.3,12.5 0,13.1 0,15.5 C0,17.8 3.3,18.4 7.2,18.4 C11,18.4 14.3,17.8 14.3,15.5 C14.3,13.1 11.1,12.5 7.2,12.5 Z"/><path d="M7.2,9.2 C9.7,9.2 11.8,7.1 11.8,4.6 C11.8,2.1 9.7,0 7.2,0 C4.6,0 2.6,2.1 2.6,4.6 C2.6,7.1 4.6,9.2 7.1,9.2 L7.2,9.2 Z"/></g>`,
chat:`<g transform="translate(2, 2)" S><path d="M17.1,17.1 C14,20.1 9.5,20.8 5.8,19.1 C5.2,18.9 4.8,18.7 4.4,18.7 C3.2,18.7 1.7,19.8 0.9,19.1 C0.2,18.3 1.3,16.8 1.3,15.6 C1.3,15.2 1.1,14.8 0.9,14.2 C-0.8,10.5 -0.1,6 2.9,2.9 C6.8,-1 13.2,-1 17.1,2.9 C21,6.8 21,13.2 17.1,17.1 Z"/><line x1="13.9" y1="10.4" x2="13.95" y2="10.4" stroke-width="2"/><line x1="9.9" y1="10.4" x2="9.95" y2="10.4" stroke-width="2"/><line x1="5.9" y1="10.4" x2="5.95" y2="10.4" stroke-width="2"/></g>`,
back:`<g transform="translate(12, 12) rotate(-270) translate(-12, -12) translate(5, 8.5)" S><polyline points="14 0 7 7 0 0"/></g>`,
chev:`<g transform="translate(12, 12) rotate(-90) translate(-12, -12) translate(5, 8.5)" S><polyline points="14 0 7 7 0 0"/></g>`,
info:`<g transform="translate(2, 2)" S><path d="M14.3,0.8 L5.7,0.8 C2.6,0.8 0.8,2.9 0.8,5.9 L0.8,14.1 C0.8,17.1 2.6,19.3 5.7,19.3 L14.3,19.3 C17.4,19.3 19.3,17.1 19.3,14.1 L19.3,5.9 C19.3,2.9 17.4,0.8 14.3,0.8 Z"/><line x1="10" y1="14" x2="10" y2="10"/><line x1="10" y1="6.2" x2="10.05" y2="6.2" stroke-width="2"/></g>`,
paper:`<g transform="translate(3.5, 2)" S><path d="M11.2,0.8 L4.6,0.8 C2.5,0.8 0.8,2.4 0.8,4.5 L0.8,15.2 C0.7,17.3 2.4,19.1 4.5,19.1 L12.6,19.1 C14.7,19 16.3,17.3 16.3,15.2 L16.3,6 L11.2,0.8 Z"/><path d="M11,0.8 L11,3.7 C11,5.1 12.1,6.2 13.5,6.2 L16.3,6.2"/><line x1="10.8" y1="13.4" x2="5.4" y2="13.4"/><line x1="8.7" y1="9.6" x2="5.4" y2="9.6"/></g>`,
card:`<g S><path d="M21 11.4V8.1C21 5.6 19.5 3.9 17 3.9H7C4.5 3.9 3 5.6 3 8.1V14.7C3 17.1 4.5 18.8 7 18.8H10.3"/><path d="M3 9.2H21"/><path d="M18.6 13.4H15.4C14.3 13.4 13.6 14.2 13.6 15.3V18.2C13.6 19.3 14.3 20.1 15.4 20.1H18.6C19.7 20.1 20.4 19.3 20.4 18.2V15.3C20.4 14.2 19.7 13.4 18.6 13.4Z"/><path d="M17 20.1V13.4"/><path d="M13.6 16.7H20.4"/></g>`,
};
const IL=(n,s=20,c='currentColor')=>`<svg class="il" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none">${ICONLY[n].replace(/ S>/,` stroke="${c}" stroke-width="${(1.5*24/s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" fill="none">`)}</svg>`;
// Xuất nguyên từ Figma (system / concept)
Object.assign(ICON,{
  faceid:'<svg width="64" height="64" viewBox="0 0 24 24" fill="#111113"><g class="crn"><path d="M17.1602 1.99997C16.746 1.99997 16.4102 2.33575 16.4102 2.74997C16.4102 3.16418 16.746 3.49997 17.1602 3.49997H19.6147C20.1046 3.49997 20.5011 3.89645 20.5011 4.38633V6.84087C20.5011 7.25509 20.8369 7.59087 21.2511 7.59087C21.6653 7.59087 22.0011 7.25509 22.0011 6.84087V4.38633C22.0011 3.06802 20.933 1.99997 19.6147 1.99997H17.1602Z"/><path d="M6.84085 22C7.25506 22 7.59085 21.6642 7.59085 21.25C7.59085 20.8358 7.25506 20.5 6.84085 20.5H4.3863C3.89643 20.5 3.49994 20.1035 3.49994 19.6136L3.49994 17.1591C3.49994 16.7448 3.16415 16.4091 2.74994 16.4091C2.33572 16.4091 1.99994 16.7448 1.99994 17.1591L1.99994 19.6136C1.99994 20.9319 3.068 22 4.3863 22H6.84085Z"/><path d="M2.00003 6.84079C2.00003 7.255 2.33581 7.59079 2.75003 7.59079C3.16424 7.59079 3.50003 7.255 3.50003 6.84079V4.38624C3.50003 3.89636 3.89651 3.49988 4.38639 3.49988H6.84094C7.25515 3.49988 7.59094 3.16409 7.59094 2.74988C7.59094 2.33566 7.25515 1.99988 6.84094 1.99988L4.38639 1.99988C3.06809 1.99988 2.00003 3.06794 2.00003 4.38624L2.00003 6.84079Z"/><path d="M22.0011 17.16C22.0011 16.7458 21.6653 16.41 21.2511 16.41C20.8369 16.41 20.5011 16.7458 20.5011 17.16V19.6145C20.5011 20.1044 20.1046 20.5009 19.6147 20.5009H17.1602C16.746 20.5009 16.4102 20.8367 16.4102 21.2509C16.4102 21.6651 16.746 22.0009 17.1602 22.0009H19.6147C20.933 22.0009 22.0011 20.9328 22.0011 19.6145V17.16Z"/></g><g class="face"><path d="M8.50003 8.74997C8.50003 8.33575 8.16424 7.99997 7.75003 7.99997C7.33581 7.99997 7.00003 8.33575 7.00003 8.74997V10.3863C7.00003 10.8005 7.33581 11.1363 7.75003 11.1363C8.16424 11.1363 8.50003 10.8005 8.50003 10.3863V8.74997Z"/><path d="M15.9318 7.99997C16.346 7.99997 16.6818 8.33575 16.6818 8.74997V10.3863C16.6818 10.8005 16.346 11.1363 15.9318 11.1363C15.5176 11.1363 15.1818 10.8005 15.1818 10.3863V8.74997C15.1818 8.33575 15.5176 7.99997 15.9318 7.99997Z"/><path d="M8.8304 14.8545C9.07391 14.5194 9.54295 14.4452 9.87802 14.6887C10.3583 15.0377 11.0249 15.3636 11.8409 15.3636C12.657 15.3636 13.3236 15.0377 13.8038 14.6887C14.1389 14.4452 14.6079 14.5194 14.8514 14.8545C15.095 15.1895 15.0207 15.6586 14.6857 15.9021C14.0401 16.3712 13.0703 16.8636 11.8409 16.8636C10.6115 16.8636 9.64174 16.3712 8.99618 15.9021C8.66111 15.6586 8.58688 15.1895 8.8304 14.8545Z"/><path d="M11.8409 7.99997C12.2551 7.99997 12.5909 8.33575 12.5909 8.74997V12.0227C12.5909 12.8885 11.8886 13.5909 11.0227 13.5909C10.6085 13.5909 10.2727 13.2551 10.2727 12.8409C10.2727 12.4267 10.6085 12.0909 11.0227 12.0909C11.0602 12.0909 11.0909 12.0601 11.0909 12.0227V8.74997C11.0909 8.33575 11.4267 7.99997 11.8409 7.99997Z"/></g></svg>',
  faceok:'<svg width="64" height="64" viewBox="0 0 24 25" fill="#111113"><path d="M3.24902 15.5645C3.66324 15.5645 3.99902 15.9002 3.99902 16.3145V17.8916C3.99916 19.6261 5.40596 21.033 7.1416 21.0332H8.39941C8.81339 21.0334 9.14933 21.3692 9.14941 21.7832C9.14941 22.1974 8.81344 22.533 8.39941 22.5332H7.1416C4.57777 22.533 2.49916 20.4548 2.49902 17.8916V16.3145C2.49902 15.9002 2.83481 15.5645 3.24902 15.5645ZM21.251 15.5645C21.6653 15.5645 22.001 15.9002 22.001 16.3145V17.8916C22.0008 20.4549 19.9224 22.5332 17.3584 22.5332H16.0693C15.6551 22.5332 15.3193 22.1975 15.3193 21.7832C15.3194 21.3691 15.6552 21.0332 16.0693 21.0332H17.3584C19.0943 21.0332 20.5008 19.6262 20.501 17.8916V16.3145C20.501 15.9003 20.8369 15.5646 21.251 15.5645ZM15.2021 14.9434C15.517 14.6743 15.9907 14.7115 16.2598 15.0264C16.5289 15.3413 16.4917 15.8149 16.1768 16.084C14.945 17.1367 13.6367 17.7105 12.2646 17.7051C10.8963 17.6996 9.58209 17.1179 8.33496 16.0928C8.01531 15.8296 7.96949 15.357 8.23242 15.0371C8.4955 14.7175 8.96821 14.6717 9.28809 14.9346C10.3559 15.8122 11.3462 16.2014 12.2705 16.2051C13.1911 16.2087 14.164 15.8306 15.2021 14.9434ZM12.7178 9.17383C13.132 9.17383 13.4678 9.50961 13.4678 9.92383V11.8945C13.4678 12.2315 13.4159 12.5778 13.2441 12.9033C13.0714 13.2304 12.8121 13.4713 12.5088 13.6582L12.2129 13.8506C11.8656 14.0764 11.4006 13.9781 11.1748 13.6309C10.949 13.2836 11.0482 12.8186 11.3955 12.5928L11.7002 12.3945C11.7059 12.3908 11.7119 12.3874 11.7178 12.3838C11.856 12.2993 11.8983 12.2383 11.917 12.2031C11.9382 12.1629 11.9678 12.0802 11.9678 11.8945V9.92383C11.9678 9.50962 12.3036 9.17385 12.7178 9.17383ZM8.43066 3.0332C8.84487 3.0332 9.18066 3.36899 9.18066 3.7832C9.18066 4.19742 8.84487 4.5332 8.43066 4.5332H7.1416C5.40589 4.53342 3.99924 5.93958 3.99902 7.6748V9.25195C3.99902 9.66616 3.66324 10.002 3.24902 10.002C2.83481 10.002 2.49902 9.66616 2.49902 9.25195V7.6748C2.49924 5.11066 4.57795 3.03342 7.1416 3.0332H8.43066ZM17.3574 3.0332C19.9213 3.0332 22.0008 5.11052 22.001 7.6748V9.25195C22.001 9.66603 21.665 10.0017 21.251 10.002C20.8368 10.002 20.501 9.66616 20.501 9.25195V7.6748C20.5008 5.93946 19.0933 4.5332 17.3574 4.5332H16.1006C15.6864 4.5332 15.3506 4.19742 15.3506 3.7832C15.3506 3.36899 15.6864 3.0332 16.1006 3.0332H17.3574ZM8.81152 7.85742C9.22574 7.85742 9.56152 8.19321 9.56152 8.60742V9.21973C9.56136 9.6338 9.22564 9.96973 8.81152 9.96973C8.39741 9.96973 8.06169 9.6338 8.06152 9.21973V8.60742C8.06152 8.19321 8.39731 7.85742 8.81152 7.85742ZM15.6895 7.85742C16.1037 7.85742 16.4395 8.19321 16.4395 8.60742V9.21973C16.4393 9.6338 16.1036 9.96973 15.6895 9.96973C15.2754 9.9697 14.9396 9.63378 14.9395 9.21973V8.60742C14.9395 8.19323 15.2753 7.85745 15.6895 7.85742Z"/></svg>',
  call:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 13.68V15.93C17.5 16.14 17.45 16.34 17.37 16.54C17.29 16.73 17.16 16.9 17.01 17.04C16.86 17.18 16.67 17.29 16.48 17.35C16.28 17.42 16.07 17.45 15.86 17.43C13.55 17.18 11.34 16.39 9.39 15.13C7.57 13.98 6.04 12.44 4.89 10.63C3.62 8.67 2.83 6.45 2.58 4.13C2.56 3.92 2.58 3.71 2.65 3.51C2.72 3.32 2.83 3.13 2.97 2.98C3.11 2.83 3.28 2.7 3.47 2.62C3.66 2.54 3.87 2.49 4.08 2.5H6.33C6.69 2.49 7.05 2.62 7.32 2.86C7.6 3.1 7.78 3.43 7.83 3.79C7.92 4.5 8.1 5.21 8.35 5.9C8.45 6.16 8.48 6.45 8.42 6.74C8.36 7.02 8.22 7.27 8.02 7.48L7.06 8.44C8.13 10.31 9.68 11.87 11.56 12.94L12.51 11.99C12.72 11.79 12.97 11.65 13.25 11.59C13.54 11.53 13.83 11.55 14.1 11.65C14.78 11.9 15.49 12.09 16.2 12.18C16.56 12.23 16.89 12.41 17.13 12.69C17.37 12.96 17.5 13.31 17.5 13.68Z"/></svg>',
  tabcard:'<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#5F5F66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15.84 7.26H16.36C18.14 7.26 19.24 8.52 19.24 10.29V15.09C19.24 16.86 18.14 18.12 16.36 18.12H9.03C7.25 18.12 6.14 16.86 6.14 15.09V14.72"/><path d="M12.96 3.86H5.63C3.86 3.86 2.75 5.12 2.75 6.89V11.69C2.75 13.47 3.85 14.72 5.63 14.72H12.96C14.74 14.72 15.85 13.47 15.85 11.69V6.89C15.85 5.12 14.74 3.86 12.96 3.86Z"/><path d="M2.75 7.72H15.85"/></svg>',
  tabset:'<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#5F5F66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18.48 8.15V13.84C18.48 14.75 17.99 15.6 17.2 16.06L12.28 18.9C11.48 19.36 10.51 19.36 9.72 18.9L4.79 16.06C4 15.6 3.51 14.75 3.51 13.84V8.15C3.51 7.23 4 6.39 4.79 5.93L9.72 3.09C10.51 2.63 11.48 2.63 12.28 3.09L17.2 5.93C17.99 6.39 18.48 7.23 18.48 8.15Z"/><path d="M10.99 13.53C12.4 13.53 13.53 12.4 13.53 10.99C13.53 9.59 12.4 8.46 10.99 8.46C9.59 8.46 8.46 9.59 8.46 10.99C8.46 12.4 9.59 13.53 10.99 13.53Z"/></svg>',
  tabhome:'<svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="20" fill="url(#thg)"/><g stroke="#111113" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 27.5V20.83C22.5 20.61 22.41 20.4 22.25 20.24C22.09 20.08 21.88 20 21.66 20H18.33C18.11 20 17.9 20.08 17.74 20.24C17.58 20.4 17.5 20.61 17.5 20.83V27.5"/><path d="M12.5 18.33C12.49 18.09 12.55 17.85 12.65 17.63C12.75 17.41 12.9 17.21 13.09 17.05L18.92 12.06C19.22 11.8 19.6 11.66 20 11.66C20.39 11.66 20.77 11.8 21.07 12.06L26.9 17.05C27.09 17.21 27.24 17.41 27.34 17.63C27.44 17.85 27.5 18.09 27.5 18.33V25.83C27.5 26.27 27.32 26.69 27.01 27.01C26.69 27.32 26.27 27.49 25.83 27.49H14.16C13.72 27.49 13.3 27.32 12.98 27.01C12.67 26.69 12.5 26.27 12.5 25.83V18.33Z"/></g><defs><radialGradient id="thg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(20 20) rotate(90) scale(20)"><stop stop-color="#FFEDB2"/><stop offset="0.85" stop-color="#FDCE2D"/><stop offset="1" stop-color="#FFD958"/></radialGradient></defs></svg>',
  ok:'<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d="M14.59 4.8C14.84 4.99 14.88 5.35 14.69 5.59L8.84 13.09C8.74 13.21 8.6 13.29 8.44 13.31C8.29 13.32 8.13 13.27 8.02 13.16L4.12 9.59C3.89 9.38 3.87 9.02 4.08 8.79C4.29 8.56 4.65 8.55 4.87 8.76L8.33 11.92L13.8 4.9C13.99 4.65 14.35 4.61 14.59 4.8Z" fill-rule="evenodd"/></svg>',
  more:'<svg width="24" height="24" viewBox="0 0 24 24" fill="#111113"><circle cx="7" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="17" cy="12" r="1.5"/></svg>'
});

const EYES = {
  'Mặc định': '<rect x="64.7" y="77" width="17.1" height="36.1" rx="8.6" fill="#fff"/><rect x="118.7" y="77.5" width="16.1" height="35" rx="8.1" fill="#fff"/>',
  'Vui': '<path d="M60.4 98.9c8.6-15.3 17.1-15.3 25.7 0M114.7 98.9c8.1-15.3 16.1-15.3 24.2 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>',
  'Đang nghĩ': '<rect x="64.7" y="76.2" width="17.1" height="22.4" rx="8.6" fill="#fff"/><rect x="118.7" y="76.5" width="16.1" height="21.7" rx="8.1" fill="#fff"/>',
  'Chú ý': '<rect x="61.7" y="74.8" width="23.1" height="40.4" rx="11.6" fill="#fff"/><rect x="115.9" y="75.4" width="21.8" height="39.3" rx="10.9" fill="#fff"/>',
  'Xin lỗi': '<path d="M64.7 98.1L81.9 91.4v11a8.6 8.6 0 0 1-17.1 0z" fill="#fff"/><path d="M118.7 91.5l16.1 6.7v4.3a8.1 8.1 0 0 1-16.1 0z" fill="#fff"/>'
};

const FLOWS = {
  t1: {
    tab: 'Tầng 1', kicker: 'Tầng 1 · Nhu cầu chung cho mọi khách', title: 'Hỏi từ widget tới mở sổ',
    story: 'Là khách hàng, tôi muốn hỏi Pivi ngay ngoài app và làm xong việc trong một màn chat, không phải tự tìm menu.',
    card: 'yel',
    stages: [
      { s: 'W1', t: 'Hỏi từ widget', d: 'Anh Minh vừa nhận 50 triệu tiền thưởng, hỏi Pivi ngay ngoài app.' },
      { s: 'T1-2', t: 'Tư vấn theo mục tiêu', d: 'Pivi so lãi các kỳ hạn, hỏi mục đích rồi gợi ý kỳ hạn hợp nhất.' },
      { s: 'T1-5', t: 'Xác nhận mở sổ', d: 'Face ID một lần, xem lại rồi trượt để mở.' },
      { s: 'T1-6', t: 'Hoàn tất', d: 'Sổ đã mở, Trang chủ nhắc lại việc vừa xong.' }
    ],
    steps: [
      { s: 'W1', t: 'Bấm "Hỏi Pivi" trên widget', d: 'Anh Minh vừa nhận 50 triệu tiền thưởng. Bấm "Hỏi Pivi" là vào thẳng chat.', h: 'Bấm nút vàng "Hỏi Pivi" trên widget.' },
      { s: 'WA', t: 'Gõ câu hỏi', d: 'Ô nhập đã focus, bàn phím hiện ngay. Gõ xong là gửi.', h: 'Chạm phím để gõ, xong bấm Gửi.' },
      { s: 'T1-2', t: 'Pivi trả lời', d: 'Câu hỏi thành tin nhắn của anh. Pivi chỉ hiện một dòng ngắn cho biết đang xem lãi suất.', h: 'Đợi Pivi trả lời.' },
      { s: 'T1-3', t: 'Hỏi mục tiêu', d: 'Pivi so lãi 3 kỳ hạn cho đúng 50 triệu. Chip bên dưới là câu trả lời nhanh.', h: 'Chọn chip "Để dành cho con đi học".' },
      { s: 'T1-4', t: 'Chọn kỳ hạn', d: 'Biết tiền dành đóng học phí lớp 1 tháng 9 năm sau, Pivi gợi ý kỳ hạn 8 tháng đáo hạn kịp nhập học.', h: 'Chọn chip "Tiếp tục mở sổ".' },
      { s: 'T1-5', t: 'Face ID', d: 'Để chọn tài khoản trích tiền, Pivi cần xem số dư. Face ID một lần, vừa đăng nhập vừa mở dữ liệu.', h: 'Face ID đang quét…' },
      { s: 'T1-5b', t: 'Xác nhận mở sổ', d: 'Số dư chỉ hiện đúng lúc cần: tài khoản nguồn và số dư sau khi mở sổ.', h: 'Kéo nút vàng sang phải để mở sổ.' },
      { s: 'T1-5c', t: 'Đang mở sổ', d: 'Trượt xong, Pivi báo đang làm ngay trong thẻ.', h: '' },
      { s: 'T1-6', t: 'Mở sổ thành công', d: 'Mở sổ thành công. Thẻ cho thấy sổ Học phí lớp 1 cho con sẽ thành bao nhiêu khi đáo hạn.', h: 'Bấm Xong.' },
      { s: 'T1-7', t: 'Về Trang chủ', d: 'Xong việc, anh về Trang chủ. Pivi nhắc việc vừa xong ngay trên Trang chủ.', h: '' }
    ]
  },
  t2: {
    tab: 'Tầng 2', kicker: 'Tầng 2 · Cá nhân hoá theo phân khúc', title: 'Nhắc trước kỳ lương, gợi ý ứng lương',
    story: 'Là khách hàng nhận lương, tôi muốn biết trước khoản cần chuẩn bị và có phương án để cân nhắc.',
    card: 'dark',
    stages: [
      { s: 'T2-0', t: 'Nhắc trước kỳ lương', d: 'Pivi thấy khoản sắp đến hạn và báo sớm cho anh Minh.' },
      { s: 'T2-1', t: 'Đề xuất phương án', d: 'So các cách xoay tiền, nói rõ phí và lý do gợi ý.' },
      { s: 'T2-2', t: 'Xác nhận ứng lương', d: 'Pivi điền sẵn, anh chỉ trượt và Face ID.' },
      { s: 'T2-4', t: 'Hoàn tất', d: 'Tiền về ngay, Pivi tự trả thẻ và tự trích khi có lương.' }
    ],
    steps: [
      { s: 'T2-0', t: 'Thông báo trên màn khoá', d: 'Thẻ tín dụng sắp đến hạn trước kỳ lương. Anh Minh không mở app nên Pivi gửi thông báo.', h: 'Chạm thông báo.' },
      { s: 'T2-1', t: 'Pivi đề xuất ứng lương', d: 'Trước kỳ lương 5/5 cần chuẩn bị thêm khoảng 8,6 triệu. Pivi ưu tiên ứng lương 9 triệu, kèm phương án trả góp sao kê thẻ để so.', h: 'Bấm "Vì sao Pivi gợi ý".' },
      { s: 'T2-why', t: 'Vì sao Pivi gợi ý', d: 'Mặc định ẩn. Bấm vào mới hiện lý do và nguồn dữ liệu.', h: 'Bấm "Chọn phương án này".' },
      { s: 'T2-2', t: 'Xem lại khoản ứng', d: 'Pivi điền sẵn số tiền, ngày trả, tổng trả và tài khoản nhận. Anh chỉ cần trượt.', h: 'Kéo nút vàng sang phải để ứng lương.' },
      { s: 'T2-3', t: 'Face ID', d: 'Face ID một lần, đúng lúc cần.', h: 'Face ID đang quét…' },
      { s: 'T2-4', t: 'Nhận tiền thành công', d: 'Tiền ứng đã về. Pivi tự trả thẻ, tự trích khi lương về và báo anh khi trả xong.', h: '' }
    ]
  },
  t3: {
    tab: 'Tầng 3', kicker: 'Tầng 3 · Cá nhân hoá cho từng khách', title: 'Nói nhu cầu, Pivi sắp xếp tài sản',
    story: 'Là khách hàng ưu tiên, tôi chỉ cần nói nhu cầu, Pivi sắp xếp tài sản và tự lo phần còn lại.',
    card: 'glass',
    stages: [
      { s: 'T3-H', t: 'Nói nhu cầu', d: 'Chị Lan nói mong muốn bằng giọng nói, không cần con số.' },
      { s: 'T3-3', t: 'Phân tích tài chính', d: 'Pivi ước tính chi phí du học và đối chiếu tài sản của chị.' },
      { s: 'T3-5', t: 'Lập kế hoạch', d: 'Gộp 3 sổ đáo hạn thành sổ học phí du học.' },
      { s: 'T3-8', t: 'Theo dõi tỷ giá', d: 'Bốn tháng sau AUD giảm, Pivi báo rồi so sánh, phân tích.' },
      { s: 'T3-9b', t: 'Mua ngoại tệ', d: 'Chị yêu cầu thì Pivi mới soạn lệnh để chị xác nhận.' }
    ],
    steps: [
      { s: 'T3-H', t: 'Trang chủ', d: 'Chị Lan có 3 sổ đáo hạn tháng 5. Chị dùng giọng nói, chạm mic ở ô Pivi.', h: 'Chạm mic ở ô Pivi.' },
      { s: 'T3-0', t: 'Chạm mic', d: 'Chạm mic là nghe luôn, không phải giữ nút.', h: '' },
      { s: 'T3-1', t: 'Chị Lan nói nhu cầu', d: 'Chữ chạy theo giọng nói để chị thấy Pivi nghe đúng. Chị chỉ nói nhu cầu chung, không đưa con số.', h: 'Chạm quả cầu vàng để gửi.' },
      { s: 'T3-2', t: 'Pivi tìm chi phí', d: 'Lời chị thành bong bóng vàng. Pivi chưa cần Face ID vì chưa xem tài sản.', h: '' },
      { s: 'T3-3', t: 'Chi phí du học Úc', d: 'Pivi tự tra chi phí năm đầu rồi hỏi lại chị con số đã sát chưa.', h: 'Chạm quả cầu để gửi câu trả lời.' },
      { s: 'T3-3b', t: 'Chị xác nhận', d: 'Chị đã đăng nhập từ Trang chủ nên Pivi xem tài sản luôn, không hỏi Face ID ở đây.', h: '' },
      { s: 'T3-4', t: 'Xem tài sản', d: 'Ba sổ đáo hạn tháng 5, tổng 1,8 tỷ, đủ năm đầu.', h: '' },
      { s: 'T3-4b', t: 'Pivi đang tính', d: 'Pivi so lãi suất, kỳ hạn và tỷ giá AUD trước khi đề xuất.', h: '' },
      { s: 'T3-5', t: 'Đề xuất sổ học phí', d: 'Gộp 3 sổ thành sổ học phí du học: vừa giữ lãi, vừa mua AUD dần khi rẻ. 400 triệu còn lại về tài khoản.', h: 'Kéo "Trượt để mở sổ", rồi Face ID.' },
      { s: 'T3-7', t: 'Mở sổ thành công', d: 'Trượt rồi Face ID một lần là xong. Pivi nói rõ việc em sẽ theo dõi tiếp.', h: 'Bấm Xong.' },
      { s: 'T3-8', t: 'Thông báo AUD rẻ', d: 'Bốn tháng sau, tỷ giá AUD thấp hơn 2 tuần trước. Pivi gửi thông báo ra màn hình khoá.', h: 'Chạm thông báo.' },
      { s: 'T3-9', t: 'So sánh và phân tích tỷ giá', d: 'Mở từ thông báo là một đoạn chat mới. Pivi so tỷ giá và nói rõ nên mua phần nào, chưa đưa lệnh.', h: 'Chọn "Tạo lệnh mua 40.000 AUD".' },
      { s: 'T3-9b', t: 'Trượt để mua AUD', d: 'Chị yêu cầu thì Pivi mới soạn lệnh để chị xác nhận.', h: 'Kéo "Trượt để mua AUD", rồi Face ID.' },
      { s: 'T3-10', t: 'Mua AUD thành công', d: 'AUD vào tài khoản ngoại tệ, phần còn lại vẫn giữ lãi trong sổ.', h: '' }
    ]
  },
  w: {
    tab: 'Widget', kicker: 'Widget ngoài app', title: 'Một chạm từ màn hình chính',
    story: 'Là khách hàng, tôi muốn từ màn hình chính bấm một lần là vào đúng chỗ để hỏi Pivi, bằng chữ hoặc giọng nói.',
    card: 'glass',
    steps: [
      { s: 'W1', t: 'Widget mặc định', d: 'Bên trái là thẻ Pivi cuộn được (tối đa 3 thẻ), bên phải Chuyển tiền và Quét QR. Thẻ đầu chỉ có một nút "Hỏi Pivi".', h: 'Vuốt lên trong thẻ để xem thẻ Gợi ý và Nhắc việc, rồi bấm "Hỏi Pivi".' },
      { s: 'WA', t: 'Vào chat, bàn phím bật sẵn', d: 'Muốn nói thì bấm mic ngay trong chat.', h: 'Bấm nút mic ở ô nhập.' },
      { s: 'WB', t: 'Trong chat bấm mic: voice', d: 'Pivi nghe ngay trong màn chat, lời anh hiện thành bong bóng. Pivi trả lời bên trên trong khi vẫn nghe tiếp.', h: 'Chạm thanh "Pivi đang nghe" để gửi.' },
      { s: 'W4b', t: 'Pivi hỏi lại khi chưa rõ người nhận', d: 'Có 2 người tên "Mẹ". Pivi chưa chuyển tiền cho tới khi anh chọn và xác nhận.', h: 'Chọn tài khoản Vietcombank.' },
      { s: 'W5', t: 'Xác nhận', d: 'Pivi soạn sẵn giao dịch. Chỉ một thao tác: trượt để xác nhận. Muốn sửa thì nhắn cho Pivi.', h: 'Kéo nút vàng sang phải.' },
      { s: 'W6', t: 'Face ID', d: 'Trượt xong thì Face ID hiện một lần, vừa đăng nhập vừa xác nhận.', h: 'Face ID đang quét…' },
      { s: 'W7', t: 'Báo kết quả', d: 'Báo kết quả ngay trong chat, có mã giao dịch. Khách có thể hỏi tiếp hoặc bấm Xong để về màn chat mặc định.', h: '' }
    ]
  },
  c: {
    tab: 'Điều hướng', kicker: 'Điều hướng màn chat', title: 'Menu hội thoại và trang Pivi',
    story: 'Là khách hàng, dù vào từ đâu tôi cũng tới đúng việc đang làm, và xem lại mọi hội thoại ở một chỗ.',
    card: 'dark',
    steps: [
      { s: 'D2', t: 'Mở app', d: 'Bấm icon app: màn chờ liền mạch, không có màn trắng.', h: '' },
      { s: 'D3', t: 'Màn mặc định (chưa đăng nhập)', d: 'Lời chào theo buổi, câu hỏi lớn và gợi ý dạng thẻ. Chưa đăng nhập nên chưa hiện số dư.', h: '' },
      { s: 'B1', t: 'Vào lại khi đang chat dở', d: 'Pivi hỏi có làm tiếp việc dở không, thẻ cho biết đang ở bước mấy.', h: 'Bấm thẻ việc dở để làm tiếp.' },
      { s: 'B2', t: 'Cuộn lên xem lịch sử', d: 'Cuộn lên từ màn mặc định để xem toàn bộ hội thoại. Tới tin mới nhất mà cuộn tiếp thì về màn mặc định.', h: '' },
      { s: 'C1', t: 'Vào từ lối chung', d: 'Mở chat từ ô "Hỏi hoặc ra lệnh cho Pivi". Pivi gợi ý từ bản tin sáng.', h: 'Bấm nút ba chấm ở góc phải để mở menu hội thoại.' },
      { s: 'C3', t: 'Menu hội thoại', d: 'Trượt vào từ phải. Pivi ở đầu, rồi Việc Pivi đang làm và các việc đã xong theo dịch vụ.', h: 'Bấm thẻ Pivi để mở trang Pivi.' },
      { s: 'C5', t: 'Trang Pivi', d: 'Điểm bắt đầu có trạng thái: mặc định, có đề xuất, hoặc nhắc việc và cảnh báo.', h: 'Đổi trạng thái ở trên.' },
      { s: 'C4', t: 'Đã xong · Tiết kiệm', d: 'Lịch sử theo dịch vụ chỉ gồm việc đã xong, kèm lịch đang chạy.', h: '' },
      { s: 'C2', t: 'Vào từ việc cụ thể', d: 'Vào từ một việc cụ thể thì Pivi xếp ngay vào channel đó.', h: '' },
      { s: 'C7', t: 'Cài đặt · Pivi nhớ gì', d: 'Dữ liệu Pivi được dùng và điều Pivi đã nhớ. Xoá được từng mục.', h: '' },
      { s: 'C8', t: 'Cài đặt · Mức tự động', d: 'Mỗi loại việc chọn: chỉ gợi ý, cần duyệt, hoặc tự làm.', h: '' }
    ]
  },
  free: {
    tab: 'Tự trải nghiệm', kicker: 'Tự trải nghiệm', title: 'Việc có thể thử',
    story: 'Bắt đầu từ màn hình chính, hoặc chọn một luồng bên dưới.',
    card: 'yel',
    steps: [
      { s: 'HS', t: 'Màn hình chính', d: 'Bấm "Hỏi Pivi" hoặc mở app PVConnect.', h: '' },
      { s: 'TR', t: 'Chuyển tiền', d: 'Chọn người nhận, chọn số tiền, trượt để chuyển.', h: 'Chọn Mẹ, rồi 2 triệu.' },
      { s: 'C5c', t: 'Thanh toán hoá đơn', d: 'Pivi điền sẵn hoá đơn điện, anh trượt để trả.', h: 'Bấm "Duyệt hoá đơn điện".' },
      { s: 'C1', t: 'Tiêu được bao nhiêu tới lương', d: 'Pivi tính số tiền còn tiêu được mỗi ngày tới lương và nhắc anh giữ mức.', h: 'Bấm "Còn 4,8 triệu tới lương".' },
      { s: 'C3', t: 'Việc Pivi đang làm', d: 'Xem Pivi đang làm gì và làm tiếp việc dở.', h: 'Mở "Việc Pivi đang làm".' },
      { s: 'C4', t: 'Lịch sử giao dịch', d: 'Các việc đã xong, xếp theo dịch vụ.', h: '' },
      { s: 'C7', t: 'Cài đặt Pivi', d: 'Pivi nhớ gì và mức tự động.', h: '' }
    ]
  }
};
/* 31/12 (anh chọn): Tự trải nghiệm không có bước. Danh sách là các việc có thể thử; sáng theo việc đang làm trên điện thoại, thẻ dưới nói đúng màn đang xem */
const TASKS = [
  { k: 'save', t: 'Gửi tiết kiệm', ic: 'wallet', go: 'WA', re: /^(WA|T1-)/ },
  { k: 'send', t: 'Chuyển tiền', ic: 'send', go: 'TR', re: /^(TR|W4b|W5|W6|W7|WB)/ },
  { k: 'bill', t: 'Thanh toán hoá đơn', ic: 'paper', go: 'C5c', re: /^(C5c|C5s|HD-)/ },
  { k: 'spend', t: 'Xem còn tiêu được bao nhiêu', ic: 'chart', go: 'C1', re: /^(AN-|SP)/ },
  { k: 'work', t: 'Việc Pivi đang làm', ic: 'time', go: 'C3', re: /^C3$/ },
  { k: 'hist', t: 'Lịch sử giao dịch', ic: 'category', go: 'C4', re: /^C4$/ },
  { k: 'set', t: 'Cài đặt Pivi', ic: 'setting', go: 'C7', re: /^C[78]$/ }
];
/* màn → [tên màn, mô tả, gợi ý chạm] */
const NOTES = {
  HS: ['Màn hình chính', 'Widget Pivi nằm ngay ngoài app.', 'Bấm "Hỏi Pivi" hoặc mở app PVConnect.'],
  W1: ['Màn hình chính', 'Widget Pivi nằm ngay ngoài app.', 'Bấm "Hỏi Pivi" hoặc mở app PVConnect.'],
  HOME: ['Trang chủ', 'Số dư, dịch vụ hay dùng và ô nhắn cho Pivi.', 'Chạm "Nhắn cho Pivi", hoặc chọn một việc ở trên.'],
  'T1-7': ['Trang chủ', 'Việc vừa xong được nhắc lại ngay trên Trang chủ.', ''],
  C0: ['Màn chào', 'Mở từ ô "Nhắn cho Pivi" ở Trang chủ.', 'Chạm ô nhập để gõ, hoặc mic để nói.'],
  C1: ['Trò chuyện với Pivi', 'Pivi gợi ý sẵn vài việc trong ngày.', 'Chọn một gợi ý hoặc nhắn cho Pivi.'],
  C5a: ['Trò chuyện với Pivi', 'Pivi gợi ý sẵn vài việc trong ngày.', 'Chọn một gợi ý hoặc nhắn cho Pivi.'],
  'C1+spend': ['Trò chuyện với Pivi', 'Pivi biết anh còn bao nhiêu tới ngày lương.', 'Bấm "Còn 4,8 triệu tới lương".'],
  menu: ['Menu hội thoại', 'Việc Pivi đang làm và các việc đã xong.', 'Mở "Việc Pivi đang làm".'],
  WA: ['Gõ câu hỏi', 'Bàn phím bật sẵn khi vào từ widget.', 'Chạm phím để gõ, xong bấm Gửi.'],
  WB: ['Nói với Pivi', 'Chữ chạy theo lời nói để anh thấy Pivi nghe đúng.', 'Chạm nút gửi khi nói xong.'],
  'T1-2': ['Pivi xem lãi suất', 'Pivi báo ngắn gọn đang làm gì.', ''],
  'T1-3': ['So lãi các kỳ hạn', 'Pivi so lãi rồi hỏi mục đích gửi.', 'Chọn "Để dành cho con đi học".'],
  'T1-4': ['Gợi ý kỳ hạn', 'Kỳ hạn 8 tháng đáo hạn kịp ngày nhập học.', 'Chọn "Tiếp tục mở sổ".'],
  'T1-5': ['Face ID', 'Xác thực một lần để xem tài khoản nguồn.', ''],
  'T1-5b': ['Xác nhận mở sổ', 'Tài khoản nguồn và số dư chỉ hiện đúng lúc cần.', 'Kéo nút vàng sang phải để mở sổ.'],
  'T1-5c': ['Đang mở sổ', 'Pivi báo ngay trong thẻ.', ''],
  'T1-6': ['Mở sổ thành công', 'Thấy ngay số tiền nhận về khi đáo hạn.', ''],
  TR: ['Chọn người nhận', 'Người hay chuyển nằm sẵn ở đầu.', 'Chọn Mẹ.'],
  TR2: ['Chọn số tiền', 'Gợi ý theo số anh hay chuyển.', 'Chọn 2 triệu.'],
  W4b: ['Chọn đúng tài khoản', 'Có 2 người tên "Mẹ" nên Pivi hỏi lại.', 'Chọn tài khoản Vietcombank.'],
  W5: ['Xác nhận chuyển tiền', 'Pivi soạn sẵn, anh chỉ cần xem lại.', 'Kéo nút vàng sang phải.'],
  W6: ['Face ID', 'Xác thực một lần cho giao dịch này.', ''],
  W7: ['Chuyển tiền thành công', 'Kết quả hiện ngay trong cuộc trò chuyện.', ''],
  C5c: ['Hoá đơn cần duyệt', 'Pivi nhắc hoá đơn sắp đến hạn.', 'Bấm "Duyệt hoá đơn điện".'],
  'HD-1': ['Xem lại hoá đơn', 'Pivi điền sẵn toàn bộ thông tin.', 'Kéo nút vàng sang phải để thanh toán.'],
  'HD-2': ['Face ID', 'Xác thực một lần cho giao dịch này.', ''],
  'HD-3': ['Thanh toán thành công', 'Kết quả hiện ngay trong cuộc trò chuyện.', ''],
  'AN-1': ['Còn tiêu được bao nhiêu', 'Pivi trừ khoản sắp đến hạn rồi chia theo ngày.', 'Chọn "Nhắc anh giữ mức này".'],
  'AN-2': ['Đặt mức nhắc', 'Pivi nhắc khi tiêu vượt mức mỗi ngày.', 'Kéo nút vàng sang phải để áp dụng.'],
  'AN-3': ['Đã đặt mức nhắc', 'Pivi tự theo dõi từ hôm nay.', ''],
  C4: ['Lịch sử giao dịch', 'Việc đã xong, xếp theo dịch vụ.', ''],
  C7: ['Pivi nhớ gì', 'Xem và xoá từng điều Pivi đã nhớ.', ''],
  C8: ['Mức tự động', 'Chọn việc Pivi được tự làm.', '']
};
const ORDER = ['t1', 't2', 't3', 'free'];
