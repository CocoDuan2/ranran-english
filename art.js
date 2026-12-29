const icons = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  cue:'<path d="M6 18v4l5-4h6q4 0 4-4V8q0-4-4-4H7Q3 4 3 8v6q0 3 3 4Z"/><path d="M8 11h.05m4 0h.05m4 0h.05" stroke-width="2.8"/>',
  sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q7 8 0 16"/>',
  mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6M16 15l6-6"/>',
  full:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',
  exit:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5"/>',
  help:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  star:'<path d="M10 3Q12 0 14 3L16.1 7.5 21 8.2Q24 9 22 11.5L18 15 19 20Q19 23 16.2 21.8L12 19.6 7.8 21.8Q5 23 5 20L6 15 2 11.5Q0 9 3 8.2L7.9 7.5Z"/>',
  heart:'<path d="M12 21C-7 10 6-2 12 7 18-2 31 10 12 21Z"/>',
  home:'<path d="M2 11L12 3l10 8M5 10v11h5v-7h4v7h5V10"/>',
  check:'<path d="M4 12l5 5L20 6"/>',
  close:'<path d="M5 5l14 14M5 19L19 5"/>',
  next:'<path d="M4 12h16M14 6l6 6-6 6"/>',
  down:'<path d="M6 9l6 6 6-6"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 5Q6 2 9 4L20 10Q23 12 20 14L9 20Q6 22 6 19Z"/>',
  repeat:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
  answer:'<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 13h4v7H5a2 2 0 0 1-2-2v-3q0-2 1-2ZM20 13h-4v7h3a2 2 0 0 0 2-2v-3q0-2-1-2Z"/>',
  dice:'<g transform="rotate(-12 12 12)"><rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3.2" d="M8 8h.1m8 0h.1M12 12h.1M8 16h.1m8 0h.1"/></g>'
};
function icon(name) {
  return `<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

const art = {
  word: `<g transform="rotate(-14 51 56)" stroke="#4879a2"><rect x="20" y="17" width="62" height="78" rx="9" fill="#8dd8ff"/><rect x="26" y="24" width="50" height="64" rx="6" stroke="#d7f6ff" fill="none"/></g>
  <g transform="rotate(10 84 58)"><rect x="44" y="15" width="68" height="85" rx="10" fill="#ffe08c"/><rect x="44" y="11" width="68" height="85" rx="10" fill="#fffaf1"/><path d="M78 41q-26-11-23 13c2 14 9 27 23 22 13 5 23-11 23-23q0-22-23-12Z" fill="#ff7055"/><path d="M78 46q2-10-3-17"/><path d="M78 37Q83 22 96 28Q91 40 78 37" fill="#83c86b"/><path d="M62 54q0-6 5-7" stroke="#ffd5ae" stroke-width="5" fill="none"/></g>`,
  ask: `<path d="M69 47C111 26 136 73 107 90L111 103 91 95Q45 99 50 68" fill="#80c7fd" stroke="#406592"/><path d="M83 81Q88 87 93 81M76 73v3m25-3v3" fill="none" stroke="#365276"/>
  <path d="M15 45C15 3 94 2 94 45Q94 78 49 79L26 92L30 73Q15 65 15 45Z" fill="#ff9679"/><path d="M43 37C43 21 72 24 65 39Q64 43 56 47Q53 50 53 53M53 63v.2" stroke="#fffdf3" stroke-width="8" fill="none"/>`,
  move: `<g transform="rotate(-10 70 64)"><ellipse cx="35" cy="71" rx="13" ry="12" fill="#fffaf4"/><path d="M56 55Q32 57 32 74L12 81Q3 90 18 95L47 89Q55 93 71 86Q105 100 104 86L91 64" fill="#ffae65"/>
  <path d="M55 42C3-1 53-12 68 32C63-7 104-6 86 32C135 58 89 91 52 69Q35 58 55 42Z" fill="#fffaf4"/>
  <path stroke="#ffa59e" d="M59 32L47 18M78 23L81 12" stroke-width="6"/>
  <path d="M70 49v4m25-4v4M78 58q5 7 10 0" fill="none"/><ellipse cx="61" cy="58" rx="6" ry="4" fill="#ffab9f" stroke="none"/></g>
  <path d="M12 53l10 2M12 40l14 5" fill="none" stroke="#57967a"/>`,
  count: `<g transform="rotate(-22 42 51)"><rect x="23" y="22" width="35" height="44" rx="5" fill="#72ccbc"/><path d="M30 22V65" stroke="#327675"/></g><circle cx="83" cy="38" r="28" fill="#fff4cc"/><path d="M55 38Q79 44 92 12Q82 40 108 50" fill="#fc7f65"/>
  <path d="M15 52H115L104 93Q103 101 91 101H39Q28 101 26 93Z" fill="#ffba46"/><rect x="12" y="48" width="106" height="15" rx="7" fill="#ffe789"/>
  <path d="M43 77v10M65 77v10M87 77v10" stroke-width="7" stroke="#dd802e"/>`,
  big: `<g transform="rotate(41 65 57)"><rect x="56" y="58" width="18" height="61" rx="8" fill="#ff986b"/><path d="M56 77h18"/><circle cx="65" cy="40" r="38" fill="#65bdb7" stroke="#356d71"/><circle cx="65" cy="40" r="29" fill="#e1fbff" stroke="#356d71"/><path d="M43 39Q43 24 58 20" stroke="white" stroke-width="6" fill="none"/></g>
  <g transform="translate(77 47) rotate(-17)"><circle r="16" fill="#ff7866"/><path d="M0-15v30"/><path d="M-8-14Q0-30 8-14Z" fill="#694636"/><circle cx="8" cy="-2" r="1.7"/><circle cx="-7" cy="4" r="1.7"/></g>`,
  letter: `<g transform="rotate(9 78 35)"><rect x="55" y="9" width="47" height="48" rx="7" fill="#ff967d"/><path d="M70 46V20H77C95 20 95 46 77 46Z" fill="none" stroke="#fff" stroke-width="6"/></g>
  <g transform="rotate(-7 42 70)"><rect x="17" y="45" width="51" height="53" rx="7" fill="#ffce55"/><path d="M35 86V59H43C60 59 60 76 43 76H35" fill="none" stroke="#fff" stroke-width="6"/></g>
  <g transform="rotate(6 91 80)"><rect x="65" y="52" width="48" height="50" rx="7" fill="#79c3f7"/><path d="M97 67C75 53 69 97 97 88" fill="none" stroke="#fff" stroke-width="6"/></g>`
};
function sticker(key) {
  return `<svg class="sticker" viewBox="0 0 130 115" aria-hidden="true">
    <ellipse fill="#765c4321" cx="65" cy="101" rx="44" ry="6"/>
    <g stroke-width="3.2" stroke="#77482e" stroke-linecap="round" stroke-linejoin="round">${art[key]}</g>
    <path fill="#fff" d="M115 9Q115 19 125 19Q115 19 115 29Q115 19 105 19Q115 19 115 9M11 67Q11 73 17 73Q11 73 11 80Q11 73 5 73Q11 73 11 67"/>
  </svg>`;
}
