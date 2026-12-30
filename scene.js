/* 장면 그리기. "배경; 요소; 요소" 글을 SVG 로 바꾼다.
   요소 = 이름[:포즈]@x,y,크기,옵션...   (100x100 화면, y 는 발이 닿는 높이)
   사람 = mia leo mom dad baby grandma grandpa    옵션 = 움직임(hop go float shake grow) · h-손에 든 것 · hat-색 · flip
   그 밖의 이름은 이 파일의 OWN 그림이거나 things.js 의 동물·물건 그림. */
(function (root) {
const C = { red: '#E5484D', blue: '#3E7BDB', yellow: '#F6BE2C', green: '#3FA66B' };
const D = { red: '#B9303A', blue: '#2A59A8', yellow: '#D0941A', green: '#2B7A4C' };
const still = () => root.SCENE_STILL === true;
const eas = n => `calcMode="spline" keyTimes="${Array.from({ length: n }, (_, i) => (i / (n - 1)).toFixed(3)).join(';')}" keySplines="${Array(n - 1).fill('.45 0 .55 1').join(';')}"`;
const anim = (type, vals, dur, add) => still() ? '' : `<animateTransform attributeName="transform" type="${type}" values="${vals.join(';')}" dur="${dur}s" repeatCount="indefinite" ${eas(vals.length)}${add ? ' additive="sum"' : ''}/>`;

/* ── 배경 ── */
const floor = (w, f, y = 74) => `<rect width="100" height="100" fill="${w}"/><rect y="${y}" width="100" height="${100 - y}" fill="${f}"/>`;
const cloud = (x, y, s, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="0" r="5"/><circle cx="6" cy="-3" r="6"/><circle cx="13" cy="0" r="5"/><rect x="0" y="0" width="13" height="5"/></g>`;
const plain = c => `<rect width="100" height="100" fill="${c}"/>`;
const drops = (n, el) => Array.from({ length: n }, (_, i) => { const x = (i * 37 + 9) % 100, d = 0.9 + (i % 4) * .18; return `<g transform="translate(${x} ${(i * 23) % 90})">${el(i)}${still() ? '' : `<animateTransform attributeName="transform" type="translate" values="${x} -8;${x} 104" dur="${d}s" begin="-${(i * .31 % 2).toFixed(2)}s" repeatCount="indefinite"/>`}</g>`; }).join('');
const BG = {
  white: () => plain('#FFFFFF'), rose: () => plain('#FBD5DC'), sky: () => plain('#CFE8F7') + cloud(12, 20, 1) + cloud(74, 14, .8), mint: () => plain('#CDEBDD'), sand: () => plain('#FBE6B8'), lilac: () => plain('#DDD6F5'),
  room: () => floor('#DCE6F4', '#C99B6B') + '<rect y="72" width="100" height="2.4" fill="#fff"/>',
  kitchen: () => floor('#D3EBE6', '#B9C4CC') + '<g stroke="#BFDDD6" stroke-width=".8"><path d="M0 14H100M0 28H100M0 42H100M0 56H100M20 0V74M40 0V74M60 0V74M80 0V74"/></g><rect y="72" width="100" height="2.4" fill="#fff"/>',
  bath: () => floor('#C9E4F2', '#8FB4C9') + '<g stroke="#B4D4E6" stroke-width=".8"><path d="M0 18H100M0 36H100M0 54H100M25 0V74M50 0V74M75 0V74"/></g>',
  table: () => plain('#D6E4F2') + '<rect y="60" width="100" height="27" fill="#E3B27C"/><rect y="87" width="100" height="13" fill="#C58B52"/><rect y="87" width="100" height="1.6" fill="#AE7641"/>',
  table2: () => floor('#FBE6B8', '#C99B6B'),
  park: () => plain('#C6E7F8') + cloud(10, 18, 1) + cloud(70, 12, .8) + '<ellipse cx="78" cy="80" rx="46" ry="20" fill="#A6D67F"/><rect y="74" width="100" height="26" fill="#8CC763"/>',
  hill: () => plain('#FCE3A6') + '<ellipse cx="50" cy="100" rx="86" ry="38" fill="#8CC763"/>',
  lake: () => plain('#C6E7F8') + cloud(68, 16, .9) + '<rect y="58" width="100" height="42" fill="#5FB3DD"/><rect y="54" width="100" height="6" fill="#8CC763"/><path d="M8 88h16M62 92h20M70 68h14" stroke="#A9DAF2" stroke-width="2" stroke-linecap="round"/>',
  sea: () => plain('#5FB3DD') + '<rect width="100" height="14" fill="#C6E7F8"/><path d="M0 14q6 -5 12.5 0t12.5 0t12.5 0t12.5 0t12.5 0t12.5 0t12.5 0t12.5 0v8H0z" fill="#8CCBEA"/><rect y="90" width="100" height="10" fill="#EBCF93"/>',
  pool: () => plain('#C6E7F8') + '<rect y="64" width="100" height="36" fill="#5FB3DD"/><rect y="62" width="44" height="38" fill="#E8EDF2"/><rect y="60" width="46" height="5" fill="#fff"/><path d="M56 76h14M74 88h16M54 94h12" stroke="#A9DAF2" stroke-width="2" stroke-linecap="round"/>',
  beach: () => plain('#BFE6F8') + '<rect y="50" width="100" height="24" fill="#4FA9D8"/><rect y="70" width="100" height="30" fill="#F0D79B"/>',
  street: () => plain('#C6E7F8') + '<g fill="#A9BED6"><rect x="4" y="30" width="20" height="44"/><rect x="28" y="42" width="16" height="32"/><rect x="60" y="26" width="18" height="48"/><rect x="82" y="40" width="16" height="34"/></g><g fill="#D8E6F3"><path d="M8 36h4v5h-4zM16 36h4v5h-4zM8 48h4v5h-4zM16 48h4v5h-4zM32 48h4v5h-4zM64 34h4v5h-4zM71 34h4v5h-4zM64 46h4v5h-4zM71 46h4v5h-4zM86 47h4v5h-4z"/></g><rect y="74" width="100" height="26" fill="#7C8794"/><path d="M4 95h16M32 95h16M60 95h16M88 95h12" stroke="#F4F6F8" stroke-width="1.6"/>',
  night: () => floor('#2C3264', '#4A4680') + '<g fill="#F7E7A6"><circle cx="14" cy="16" r="1"/><circle cx="30" cy="9" r=".8"/><circle cx="70" cy="13" r="1"/><circle cx="88" cy="24" r=".9"/><circle cx="8" cy="38" r=".7"/><circle cx="92" cy="50" r=".8"/></g>',
  rain: () => plain('#A9BDCF') + cloud(4, 14, 1.4, '#7F93A8') + cloud(38, 10, 1.6, '#7F93A8') + cloud(74, 14, 1.3, '#7F93A8') + '<rect y="76" width="100" height="24" fill="#6E9A72"/>',
  snow: () => plain('#C9DCEC') + '<ellipse cx="24" cy="84" rx="50" ry="14" fill="#EAF2F9"/><rect y="78" width="100" height="22" fill="#F7FBFE"/>',
  moon: () => plain('#1E2350') + '<g fill="#F7E7A6"><circle cx="14" cy="16" r="1"/><circle cx="30" cy="9" r=".8"/><circle cx="90" cy="34" r=".9"/><circle cx="8" cy="38" r=".7"/></g><circle cx="80" cy="18" r="9" fill="#4F9BD9"/><path d="M75 13q5 -3 6 2t-5 5zM82 21q4 -2 5 0t-4 4z" fill="#7CC77F"/><ellipse cx="50" cy="104" rx="84" ry="32" fill="#D9D5C5"/><ellipse cx="22" cy="86" rx="8" ry="2.6" fill="#BDB8A5"/><ellipse cx="80" cy="92" rx="11" ry="3.2" fill="#BDB8A5"/>',
};
const FG = {
  rain: () => drops(16, () => '<path d="M0 0l-1 6" stroke="#E4F1FB" stroke-width="1.2" stroke-linecap="round"/>'),
  snow: () => drops(12, i => `<circle r="${1 + i % 3 * .4}" fill="#fff"/>`).replace(/dur="([\d.]+)s"/g, (_, d) => `dur="${(d * 5).toFixed(1)}s"`),
};

/* ── 직접 그린 물건. 100x100 칸, 바닥이 y=100 ── */
const OWN = {
  ball: c => `<circle cx="50" cy="54" r="46" fill="${C[c]}"/><path d="M50 8a46 46 0 0 1 0 92a64 64 0 0 0 0-92z" fill="${D[c]}"/><path d="M8 40q42 22 84 0" stroke="#fff" stroke-width="7" fill="none"/>`,
  car: c => `<path d="M22 62l10-22q3-6 10-6h20q6 0 10 5l14 20z" fill="${C[c]}"/><path d="M31 60l7-15q1-3 5-3h7v18zM55 42h7q4 0 6 3l10 15H55z" fill="#D9EEFA"/><rect x="4" y="58" width="92" height="26" rx="10" fill="${C[c]}"/><rect x="4" y="72" width="92" height="12" rx="6" fill="${D[c]}"/><circle cx="26" cy="86" r="13" fill="#2B2F3A"/><circle cx="26" cy="86" r="5.5" fill="#C9D1DA"/><circle cx="74" cy="86" r="13" fill="#2B2F3A"/><circle cx="74" cy="86" r="5.5" fill="#C9D1DA"/><circle cx="92" cy="66" r="4" fill="#FFE9A3"/>`,
  hat: c => `<ellipse cx="50" cy="78" rx="49" ry="13" fill="${D[c]}"/><path d="M20 76V54q0-34 30-34t30 34v22q-30 10-60 0z" fill="${C[c]}"/><path d="M20 62q30 10 60 0v13q-30 10-60 0z" fill="#fff" opacity=".9"/>`,
  cup: c => `<path d="M74 40h8q14 0 14 15t-14 15h-9" fill="none" stroke="${D[c]}" stroke-width="8"/><path d="M14 26h62v52q0 18-18 18H32q-18 0-18-18z" fill="${C[c]}"/><ellipse cx="45" cy="26" rx="31" ry="8" fill="${D[c]}"/>`,
  shirt: c => `<path d="M32 12L4 30l12 24 10-5v47h48V49l10 5 12-24-28-18q-18 14-36 0z" fill="${C[c]}"/><path d="M32 12q18 14 36 0l-5-3q-13 9-26 0z" fill="${D[c]}"/>`,
  balloon: c => `<path d="M50 74q-6 10 0 26" stroke="#5B6470" stroke-width="2" fill="none"/><path d="M50 0C24 0 16 20 18 36c2 18 18 34 32 38 14-4 30-20 32-38C84 20 76 0 50 0z" fill="${C[c]}"/><path d="M44 78l6-6 6 6z" fill="${D[c]}"/><ellipse cx="36" cy="22" rx="6" ry="10" fill="#fff" opacity=".5" transform="rotate(24 36 22)"/>`,
  door: c => `<rect x="14" y="0" width="72" height="100" fill="#fff"/><rect x="20" y="6" width="60" height="94" fill="${C[c]}"/><path d="M28 14h44v30H28zM28 54h44v36H28z" fill="${D[c]}"/><circle cx="73" cy="50" r="4" fill="#F6D26B"/>`,
  dooropen: () => `<rect x="14" y="0" width="72" height="100" fill="#fff"/><rect x="20" y="6" width="60" height="94" fill="#C6E7F8"/><rect x="20" y="78" width="60" height="22" fill="#8CC763"/><path d="M20 6l-22 9v88l22-3z" fill="${C.red}"/><circle cx="2" cy="56" r="3.4" fill="#F6D26B"/>`,
  chair: () => `<path d="M22 56h8v42q0 2 -2 2h-4q-2 0 -2 -2zM70 58h8v40q0 2 -2 2h-4q-2 0 -2 -2z" fill="#8A5A34"/><rect x="28" y="74" width="44" height="5" fill="#A46C40"/><path d="M18 8Q18 4 23 4T29 8L32 54H20z" fill="#A46C40"/><path d="M27 10L30 52H33L30 12z" fill="#8A5A34"/><rect x="18" y="52" width="64" height="10" rx="4" fill="#C68A54"/><path d="M32 52Q32 47 38 47H76Q81 47 81 52z" fill="#E5484D"/>`,
  chairfront: () => `<path d="M27 6h7v56h-7zM66 6h7v56h-7z" fill="#A46C40"/><rect x="27" y="6" width="46" height="9" rx="3" fill="#C68A54"/><rect x="33" y="22" width="34" height="6" fill="#A46C40"/><path d="M25 66h7v34h-7zM68 66h7v34h-7z" fill="#8A5A34"/><path d="M22 60Q22 57 25 57H75Q78 57 78 60V68H22z" fill="#C68A54"/>`,
  stove: () => `<rect x="4" y="34" width="92" height="66" rx="4" fill="#F4F6F9"/><rect x="0" y="30" width="100" height="8" rx="3" fill="#5B6472"/><rect x="16" y="54" width="68" height="34" rx="4" fill="#39404D"/><rect x="22" y="60" width="56" height="22" rx="2" fill="#F2A65A" opacity=".75"/><circle cx="24" cy="46" r="3.4" fill="#5B6472"/><circle cx="40" cy="46" r="3.4" fill="#5B6472"/><circle cx="60" cy="46" r="3.4" fill="#5B6472"/><circle cx="76" cy="46" r="3.4" fill="#5B6472"/><path d="M34 30q-2 -5 2 -8q0 4 3 4q1 -4 4 -5q-1 4 3 5q3 -1 4 -5q3 2 3 5q3 0 4 -4q3 4 1 8z" fill="#4FA3F0"/><path d="M24 8H76L72 22Q71 24 68 24H32Q29 24 28 22z" fill="#39404D"/><path d="M-14 7.5H25V13H-14Q-17 10 -14 7.5z" fill="#2B2F3A"/><path d="M34 8Q36 1 46 3Q50 -2 56 2Q66 1 67 8z" fill="#fff"/><path d="M45 5Q51 -3 57 5z" fill="#F6BE2C"/><path d="M40 -8q-4 -5 0 -10t0 -10M56 -10q-4 -5 0 -10t0 -10" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".85"/>`,
  sink: () => `<path d="M42 40h16l5 60H37z" fill="#E3E9F0"/><path d="M8 24H92Q90 52 62 52H38Q10 52 8 24z" fill="#fff"/><rect x="4" y="18" width="92" height="8" rx="4" fill="#EDF2F7"/><path d="M82 18V-4Q82 -14 72 -14H66Q60 -14 60 -7" stroke="#9AA7B5" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M60 -4V17" stroke="#6FC3F0" stroke-width="5" stroke-linecap="round"/><circle cx="82" cy="14" r="5" fill="#7F8D9C"/>`,
  lampon: () => `<path d="M50 -40V20" stroke="#8A93B8" stroke-width="3"/><path d="M22 52L-14 128H114L78 52z" fill="#FFE9A3" opacity=".28"/><path d="M36 20H64L82 52H18z" fill="#F2875F"/><ellipse cx="50" cy="52" rx="32" ry="5" fill="#C85F3C"/><circle cx="50" cy="56" r="10" fill="#FFE07A"/>`,
  switch: () => `<rect x="22" y="10" width="56" height="84" rx="8" fill="#F4F6F9"/><rect x="38" y="30" width="24" height="44" rx="5" fill="#C9D1DE"/><rect x="38" y="30" width="24" height="22" rx="5" fill="#fff"/>`,
  branch: () => `<path d="M-4 40Q40 26 104 44" stroke="#8A5A34" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M70 37Q80 24 88 20" stroke="#8A5A34" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#5FA83E"><ellipse cx="90" cy="16" rx="8" ry="4.5" transform="rotate(-34 90 16)"/><ellipse cx="80" cy="24" rx="7" ry="4" transform="rotate(24 80 24)"/><ellipse cx="14" cy="28" rx="8" ry="4.5" transform="rotate(-24 14 28)"/><ellipse cx="22" cy="42" rx="7" ry="4" transform="rotate(28 22 42)"/><ellipse cx="97" cy="50" rx="7" ry="4" transform="rotate(34 97 50)"/></g>`,
  windlines: () => `<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M4 40H66q12 0 12 -11t-11 -11t-10 9"/><path d="M14 56H88q10 0 10 10t-10 10t-9 -8"/><path d="M2 72H50q9 0 9 9t-9 9t-8 -7"/></g>`,
  dock: () => `<path d="M12 40h7v60h-7zM81 40h7v60h-7z" fill="#8A5A34"/><rect x="-2" y="24" width="104" height="18" fill="#C68A54"/><path d="M-2 30h104M-2 36h104" stroke="#A46C40" stroke-width="1.6"/>`,
  tableobj: () => `<path d="M10 42h8v58h-8zM82 42h8v58h-8z" fill="#8A5A34"/><rect x="1" y="33" width="98" height="11" rx="3" fill="#C68A54"/><rect x="8" y="44" width="84" height="6" fill="#A46C40"/>`,
  bedobj: () => `<rect x="2" y="30" width="8" height="70" rx="3" fill="#8A5A34"/><rect x="90" y="52" width="8" height="48" rx="3" fill="#8A5A34"/><rect x="6" y="76" width="88" height="9" fill="#A46C40"/><rect x="8" y="62" width="84" height="16" rx="4" fill="#fff"/><path d="M34 60h54q6 0 6 6v14H34z" fill="#5B8FE0"/><path d="M34 60h12v20H34z" fill="#8FB4F0"/><rect x="11" y="52" width="21" height="13" rx="6" fill="#FFF3D1"/>`,
  window: () => `<rect x="4" y="4" width="92" height="92" rx="3" fill="#fff"/><rect x="11" y="11" width="78" height="78" fill="#A8DBF5"/><circle cx="70" cy="30" r="9" fill="#F9D24A"/><path d="M11 70q20-18 40-4t38-4v27H11z" fill="#8CC763"/><path d="M47 11h6v78h-6zM11 47h78v6H11z" fill="#fff"/>`,
  boxback: () => `<path d="M12 44L4 26l22 6zM88 44l8-18-22 6z" fill="#D9A566"/><rect x="12" y="40" width="76" height="40" fill="#8E6236"/>`,
  boxfront: () => `<rect x="8" y="56" width="84" height="44" rx="2" fill="#C98F4F"/><rect x="43" y="56" width="14" height="44" fill="#E6BD84"/>`,
  box: () => `<path d="M8 40l10-14h64l10 14z" fill="#E0B075"/><path d="M43 40l3-14h8l3 14z" fill="#F0D3A6"/><rect x="8" y="40" width="84" height="60" rx="2" fill="#C98F4F"/><rect x="43" y="40" width="14" height="24" fill="#E6BD84"/>`,
  plate: () => `<ellipse cx="50" cy="66" rx="48" ry="26" fill="#B9C9D8"/><ellipse cx="50" cy="62" rx="48" ry="26" fill="#fff"/><ellipse cx="50" cy="62" rx="31" ry="16" fill="#E6EEF5"/><path d="M38 60l3 1M58 66l3-1M50 58l2 1" stroke="#C98F4F" stroke-width="3" stroke-linecap="round"/>`,
  waterglass: () => `<path d="M20 8h60l-8 84q-1 8-9 8H37q-8 0-9-8z" fill="#E4F3FC" stroke="#9CC9E6" stroke-width="4"/><path d="M25 38q12-6 25 0t25 0l-5 52q-1 5-6 5H36q-5 0-6-5z" fill="#4FB0EA"/><path d="M34 46l3 38" stroke="#C4E7FB" stroke-width="5" stroke-linecap="round"/>`,
  darkcloud: () => `<g fill="#66788F"><circle cx="22" cy="66" r="20"/><circle cx="44" cy="46" r="26"/><circle cx="70" cy="54" r="22"/><circle cx="84" cy="70" r="16"/><rect x="6" y="62" width="92" height="24" rx="12"/></g><path d="M3 72Q50 82 99 72Q98 86 86 86H20Q5 86 3 72z" fill="#54657B"/><path d="M28 52q5 -8 13 -7M58 44q6 -5 12 -1" stroke="#8293A9" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  rainwindow: () => `<rect x="4" y="4" width="92" height="92" rx="3" fill="#fff"/><rect x="11" y="11" width="78" height="78" fill="#8DA3B8"/><path d="M22 20l-3 12M38 28l-3 12M60 18l-3 12M78 30l-3 12M26 58l-3 12M42 66l-3 12M64 56l-3 12M80 64l-3 12" stroke="#E4F1FB" stroke-width="4" stroke-linecap="round"/><path d="M47 11h6v78h-6zM11 47h78v6H11z" fill="#fff"/>`,
  crumbs: () => `<rect x="6" y="64" width="88" height="8" rx="3" fill="#A46C40"/><path d="M18 72h6v28h-6zM76 72h6v28h-6z" fill="#8A5A34"/><ellipse cx="50" cy="62" rx="32" ry="7" fill="#fff"/><path d="M36 60l4 1M56 62l5-1M47 63l2 0M66 60l2 1" stroke="#7A4A2A" stroke-width="4" stroke-linecap="round"/>`,
  milkspill: () => `<path d="M4 92Q0 82 14 82Q18 74 34 78Q50 72 66 78Q88 76 90 86Q100 96 82 98Q60 102 44 98Q8 102 4 92z" fill="#fff"/><path d="M14 92Q40 98 78 93Q70 99 50 98Q20 99 14 92z" fill="#E3EAF2"/><path d="M42 48L92 40Q98 40 99 46L102 74Q102 80 97 80L46 86z" fill="#BFDDF1"/><path d="M44 68L101 66L102 74Q102 80 97 80L46 86z" fill="#fff"/><ellipse cx="44" cy="67" rx="7" ry="19" fill="#DCEDF9"/><path d="M41 74Q46 72 50 74Q49 84 45 86Q36 90 30 90Q38 84 41 74z" fill="#fff"/><path d="M60 52L86 48" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,
  mud: () => `<ellipse cx="50" cy="90" rx="50" ry="10" fill="#7A5230"/><ellipse cx="42" cy="88" rx="26" ry="4" fill="#94683F"/>`,
  mudspots: () => `<g fill="#6B4526"><ellipse cx="66" cy="56" rx="9" ry="6"/><circle cx="81" cy="70" r="6.5"/><circle cx="52" cy="70" r="6"/><circle cx="68" cy="75" r="3.5"/><circle cx="38" cy="86" r="4.5"/><circle cx="71" cy="90" r="4.500"/><circle cx="38" cy="22" r="4"/><circle cx="13" cy="46" r="3.200"/></g>`,
  'sunrise-sun': () => `<circle cx="50" cy="60" r="34" fill="#F9B21E"/><g stroke="#F9B21E" stroke-width="7" stroke-linecap="round"><path d="M50 14V4M17 27l-7-7M83 27l7-7M6 60H-4M94 60h10"/></g><circle cx="39" cy="55" r="4" fill="#4A2D12"/><circle cx="61" cy="55" r="4" fill="#4A2D12"/><path d="M38 68q12 12 24 0" stroke="#4A2D12" stroke-width="4" fill="none" stroke-linecap="round"/>`,
};
const inner = name => {
  const m = name.match(/^(.*)-(red|blue|yellow|green)$/);
  if (m && OWN[m[1]]) return [OWN[m[1]](m[2]), 100];
  if (OWN[name]) return [OWN[name](), 100];
  if (root.THINGS && root.THINGS[name]) return [root.THINGS[name](), 100];
  console.warn('그림 없음:', name); return ['<circle cx="50" cy="60" r="36" fill="#c0c"/>', 100];
};
/* 바닥 가운데가 (x,y) 에 오도록 놓는다 */
const put = (name, x, y, s) => { const [b, v] = inner(name); return `<svg x="${x - s / 2}" y="${y - s}" width="${s}" height="${s}" viewBox="0 0 ${v} ${v}" overflow="visible">${b}</svg>`; };
const MOVE = {
  hop: (x, y, s) => anim('translate', ['0 0', `0 ${-s * .16}`, '0 0', '0 0'], 1.1),
  go: () => anim('translate', ['0 0', '1 -1.7', '0 0'], .6),
  float: () => anim('translate', ['0 0', '1.5 -3.5', '0 0'], 3),
  shake: (x, y, s) => anim('rotate', [`-4 ${x} ${y}`, `4 ${x} ${y}`, `-4 ${x} ${y}`], .5),
  grow: (x, y, s) => still() ? '' : `<animateTransform attributeName="transform" type="translate" values="0 0;${-x * .07} ${-(y - s / 2) * .07};0 0" dur="1.8s" repeatCount="indefinite" ${eas(3)}/><animateTransform attributeName="transform" type="scale" values="1;1.07;1" dur="1.8s" repeatCount="indefinite" additive="sum" ${eas(3)}/>`,
};

/* ── 사람 ── */
const SK = '#F2BE94', SKD = '#DE9F74', HAIR = '#2E2226';
const shade = (h, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
/* h 화면 키 · leg 다리 · tor 몸통 · arm 팔 · r 머리 반지름 · w 몸통 반폭 · nk 머리가 놓이는 높이(r 배수) */
const WHO = {
  mia:     { h: 60, leg: 31, tor: 27, arm: 31, r: 18, w: 8.6, nk: .93, hair: HAIR, top: '#F6BE2C', bot: '#7A54C7', dress: 1, shoe: '#C8374A' },
  leo:     { h: 60, leg: 31, tor: 27, arm: 31, r: 18, w: 8.8, nk: .93, hair: HAIR, top: '#3FA66B', bot: '#2F4F8F', shoe: '#E8503F' },
  mom:     { h: 78, leg: 46, tor: 32, arm: 34, r: 13.4, w: 9, nk: 1.12, hair: '#4A2E22', top: '#E3566E', bot: '#33406E', shoe: '#8C2F45' },
  dad:     { h: 82, leg: 47, tor: 34, arm: 36, r: 13, w: 11, nk: 1.14, hair: HAIR, top: '#3E7BDB', bot: '#59493F', shoe: '#2B2F3A' },
  grandma: { h: 72, leg: 38, tor: 33, arm: 33, r: 14, w: 10.4, nk: 1.06, hair: '#D9DCE4', top: '#9A6CC9', bot: '#5B4A86', dress: 1, shoe: '#5B4A86', glasses: 1 },
  grandpa: { h: 76, leg: 42, tor: 33, arm: 34, r: 13.6, w: 11, nk: 1.1, hair: '#D9DCE4', top: '#C98A3A', bot: '#4C5A4A', shoe: '#59493F', glasses: 1 },
  baby:    { h: 50, leg: 19, tor: 25, arm: 23, r: 22, w: 11, nk: .9, hair: HAIR, top: '#8ED0E8', bot: '#8ED0E8', shoe: '#8ED0E8' },
};
/* 각도: 0 아래, 90 앞(오른쪽), 180 위. a=[어깨,팔꿈치] l=[엉덩이,무릎] · F 앞쪽(화면 오른쪽) B 뒤쪽
   팔에 ['head',x,y] 처럼 쓰면 손이 그 자리를 찾아간다. head 는 머리 반지름, chest·belly 는 몸통 반폭이 단위.
   up 팔이 머리 뒤로 · side 옆으로 움직이는 자세 · reachF/B 손이 몸·얼굴 앞으로 */
const POSE = {
  stand:  { aF: [11, 5], aB: [-11, -5] },
  wave:   { aF: [136, 8], aB: [-11, -5], m: 'open', to: { aF: [136, 46] }, d: .7 },
  cheer:  { up: 1, aF: [138, 8], aB: [-138, -8], lF: [9, -6], lB: [-9, 6], m: 'open', e: 'happy', to: { aF: [152, 2], aB: [-152, -2], dy: -5 }, d: .8 },
  shock:  { aF: ['head', .8, .74], aB: ['head', -.8, .74], m: 'o', e: 'wide', front: 1 },
  sad:    { aF: [5, 2], aB: [-5, -2], m: 'sad', e: 'sad', tilt: 6 },
  tired:  { aF: [3, 2], aB: [-3, -2], m: 'o', e: 'shut', lean: 3, tilt: 8, to: { tilt: 14 }, d: 2.6 },
  yuck:   { aF: [66, 62], aB: [-11, -5], m: 'sad', e: 'shut', tilt: -5, to: { tilt: -11 }, d: .9 },
  hungry: { aF: ['belly', .42, -.55], aB: ['belly', -.42, -.35], m: 'open', front: 1 },
  full:   { aF: ['belly', .42, -.55], aB: ['belly', -.42, -.35], m: 'smile', e: 'happy', front: 1 },
  cold:   { aF: ['chest', -.55, .1], aB: ['chest', .55, .45], m: 'sad', e: 'sad', front: 1, to: { lean: 2.5 }, d: .24 },
  shrug:  { aF: [30, 88], aB: [-30, -88], m: 'o', tilt: 8 },
  point:  { aF: [88, 4], aB: [-11, -5], m: 'open', to: { aF: [96, 0] }, d: 1.2 },
  knob:   { aF: [40, 10], aB: [-11, -5], m: 'smile', to: { aF: [43, 5] }, d: 1.6 },
  reach:  { side: 1, aF: [92, 6], aB: [80, 8], lF: [16, -10], lB: [-12, -6], m: 'open', lean: 5 },
  give:   { aF: [78, 10], aB: [-10, -5], m: 'smile', to: { aF: [70, 14] }, d: 1.8 },
  carry:  { aF: ['belly', 1, -.7], aB: ['belly', -1, -.7], both: 1, m: 'smile', front: 1 },
  hand:   { aF: [34, 72], aB: [-11, -5], m: 'smile' },
  hold:   { aF: ['belly', -.15, -1.05], aB: ['belly', .55, -.35], m: 'smile', e: 'happy', tilt: 7, front: 1 },
  walk:   { side: 1, aF: [-26, 14], aB: [28, 18], lF: [25, -5], lB: [-20, -14], m: 'smile', to: { aF: [28, 18], aB: [-26, 14], lF: [-20, -14], lB: [25, -5] }, d: 1.2 },
  run:    { side: 1, aF: [-48, 82], aB: [42, 88], lF: [58, -42], lB: [-26, -62], m: 'open', lean: 9, dy: -4, to: { aF: [42, 88], aB: [-48, 82], lF: [-26, -62], lB: [58, -42] }, d: .62 },
  jump:   { up: 1, aF: [140, 8], aB: [-140, -8], lF: [30, -72], lB: [-16, -50], m: 'open', e: 'happy', dy: -22, to: { dy: 0, lF: [12, -18], lB: [-10, 6] }, d: .9 },
  ready:  { side: 1, aF: [-38, 6], aB: [-46, 6], lF: [48, -74], lB: [40, -66], m: 'open', lean: 18, dy: 7, to: { lean: 25 }, d: .9 },
  dance:  { aF: [126, 34], aB: [-62, 54], lF: [24, -34], lB: [-8, 6], m: 'open', e: 'happy', to: { aF: [62, -54], aB: [-126, -34], lF: [8, -6], lB: [-24, 34] }, d: .9 },
  clap:   { aF: ['chest', .14, -.25], aB: ['chest', -.14, -.25], m: 'open', e: 'happy', front: 1, to: { aF: ['chest', 1.05, -.35], aB: ['chest', -1.05, -.35] }, d: .5 },
  sing:   { aF: ['head', .5, 1], aB: [-66, -18], m: 'sing', e: 'happy', hF: 'microphone', hflip: 1, hx: -3, hy: -3, front: 1, note: 1, to: { aB: [-88, -18] }, d: 1.2 },
  eat:    { aF: ['head', .52, .84], aB: [-11, -5], m: 'open', front: 1, hx: -2.5, hy: -3, to: { aF: ['head', .74, 1.2] }, d: 1.4 },
  drink:  { aF: ['head', .5, .84], aB: [-11, -5], m: 'smile', e: 'happy', front: 1, hx: -4, hy: -2, to: { tilt: -7 }, d: 1.8 },
  brush:  { aF: ['head', .86, 1.02], aB: [-11, -5], m: 'open', hF: 'toothbrush', hx: -5.5, hy: -3, front: 1, to: { aF: ['head', .72, .98] }, d: .35 },
  wash:   { aF: ['belly', .3, -.7], aB: ['belly', -.3, -.55], m: 'smile', front: 1, mid: 'soap', midY: -.62, midS: 13, to: { aF: ['belly', .5, -.5], aB: ['belly', -.5, -.8] }, d: .5 },
  read:   { aF: ['chest', 1.02, .5], aB: ['chest', -1.02, .5], m: 'smile', e: 'down', front: 1, mid: 'open-book', midS: 25, midY: -1.02, to: { tilt: 4 }, d: 3 },
  cook:   { aF: ['belly', 1.62, -.1], aB: [-11, -5], m: 'smile', apron: 1, tilt: 3, to: { tilt: 7 }, d: 1.6 },
  kick:   { side: 1, aF: [-44, 20], aB: [52, 24], lF: [60, -6], lB: [-8, -4], m: 'open', lean: -7, ball: 'ball-red', to: { lF: [-26, -48] }, d: 1.1 },
  throw:  { side: 1, aF: [112, 4], aB: [-34, 14], lF: [20, -12], lB: [-22, -4], m: 'open', lean: 6, toss: 'ball-red', to: { aF: [128, 0], lean: 9 }, d: 1.3 },
  hatup:  { aF: ['head', 1.02, -.5], aB: ['head', -1.02, -.5], m: 'smile', front: 1 },
  dig:    { side: 1, aF: [48, 14], aB: [70, 6], lF: [18, -14], lB: [-14, -4], m: 'smile', lean: 9, shovel: 1, to: { aF: [38, 14], aB: [58, 6], lean: 15 }, d: 1.1 },
  climb:  { side: 1, aF: [146, 12], aB: [104, 40], lF: [66, -84], lB: [18, -34], m: 'open', to: { aF: [104, 40], aB: [146, 12], lF: [18, -34], lB: [66, -84] }, d: 1.4 },
  peek:   { aF: ['head', .36, .16], aB: ['head', -.36, .16], m: 'open', e: 'happy', front: 1, to: { aF: ['head', 1.12, .3], aB: ['head', -1.12, .3] }, d: 2.4 },
  look:   { aF: [11, 5], aB: [-11, -5], m: 'o', tilt: -13 },
  raise:  { up: 1, aF: [168, 6], aB: [-168, -6], m: 'open', e: 'happy', front: 1 },
  coat:   { aF: [16, 3], aB: [-16, -3], m: 'smile', coat: 1 },
  sit:    { aF: ['belly', 1.25, .1], aB: ['belly', -1.25, .1], m: 'smile', sit: 1, front: 1 },
  doze:   { aF: ['belly', .5, 0], aB: ['belly', -.5, 0], m: 'smile', e: 'shut', sit: 1, front: 1, tilt: 13, to: { tilt: 17 }, d: 2.8 },
  cry:    { aF: ['belly', 1.3, -.2], aB: ['belly', -1.3, -.2], m: 'wail', e: 'shut', tears: 1, sit: 1, front: 1, tilt: -4, to: { tilt: 4, aF: ['belly', 1.45, -.75], aB: ['belly', -1.45, -.75] }, d: .7 },
  sitcry: { aF: ['belly', 1.5, .15], aB: ['belly', -1.3, .15], m: 'wail', e: 'shut', tears: 1, sit: 1, front: 1, knee: 1, tilt: 5, to: { tilt: 9 }, d: .8 },
  floor:  { aF: ['head', .52, .86], aB: ['belly', -1.25, .1], m: 'open', sit: 1, front: 1, hx: -2.5, hy: -3, to: { aF: ['head', .74, 1.15] }, d: 1.4 },
  chair:  { aF: ['belly', .95, .1], aB: ['belly', -.95, .1], m: 'smile', seat: 1, front: 1 },
};
const LEGS = { lF: [3, -3], lB: [-3, 3] }, SITLEGS = { lF: [66, 6], lB: [-66, -6] };
function mouth(m) {
  const k = '#7A2E2E';
  return { smile: `<path d="M-4.6 0q4.6 4.6 9.2 0" stroke="${k}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`, open: `<path d="M-5.4 -.8q5.4 1.4 10.8 0q-.6 7.4 -5.4 7.4t-5.4 -7.4z" fill="${k}"/><path d="M-3.2 4.8q3.2 -2.6 6.4 0q-2.8 2.5 -6.4 0z" fill="#F08A8A"/>`, o: `<ellipse cy="2" rx="2.4" ry="3" fill="${k}"/>`, sing: `<ellipse cy="2" rx="3.6" ry="4.6" fill="${k}"/><ellipse cy="4.6" rx="2.2" ry="1.4" fill="#F08A8A"/>`, sad: `<path d="M-4.4 3.4q4.4 -4.4 8.8 0" stroke="${k}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`, wail: `<path d="M-5.4 5.6q-.4 -7 5.4 -7t5.4 7q-5.4 -2 -10.8 0z" fill="${k}"/>` }[m || 'smile'];
}
function eyes(e, r, brow) {
  const x = r * .36, k = '#2A1C1C', arc = (cx, d) => `<path d="M${cx - 2.8} 0q2.8 ${d} 5.6 0" stroke="${k}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`;
  const br = (a, b) => `<path d="M${-x - 2.7} ${a}q2.7 ${b} 5.2 ${b === -1 ? -1.6 : 0}M${x + 2.7} ${a}q-2.7 ${b} -5.2 ${b === -1 ? -1.6 : 0}" stroke="${brow}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
  const B = e === 'sad' ? br(-4.6, -1) : e === 'wide' ? br(-7, -1.8) : br(-5.4, -1.4);
  if (e === 'happy') return B + arc(-x, -4.2) + arc(x, -4.2);
  if (e === 'shut' || e === 'down') return B + arc(-x, 3.2) + arc(x, 3.2);
  const s = e === 'wide' ? 2.7 : 2.1;
  return B + [-x, x].map(c => `<ellipse cx="${c}" rx="${s}" ry="${s * 1.2}" fill="${k}"/><circle cx="${c + .7}" cy="-.9" r=".7" fill="#fff"/>`).join('');
}
/* part: back 머리 뒤쪽 머리카락만, face 얼굴만, 없으면 둘 다 */
function head(who, p, o, part) {
  const w = WHO[who], r = w.r, h = w.hair, lk = p.front ? 0 : r * .12, cap = q => `M${-q * r} 0A${q * r} ${q * r} 0 0 1 ${q * r} 0`;
  let back = '', top = '';
  if (who === 'mia') { back = `<circle cx="${-r * 1.02}" cy="${r * .46}" r="${r * .34}" fill="${h}"/><circle cx="${r * 1.02}" cy="${r * .46}" r="${r * .34}" fill="${h}"/><circle cx="${-r * .92}" cy="${r * .2}" r="${r * .12}" fill="#E5484D"/><circle cx="${r * .92}" cy="${r * .2}" r="${r * .12}" fill="#E5484D"/>`; top = `<path d="${cap(1.05)}Q${r * .98} ${-r * .34} ${r * .5} ${-r * .4}Q0 ${-r * .3} ${-r * .5} ${-r * .4}Q${-r * .98} ${-r * .34} ${-r * 1.05} 0z" fill="${h}"/>`; }
  if (who === 'leo') top = `<path d="${cap(1.05)}Q${r * 1} ${-r * .34} ${r * .62} ${-r * .52}Q${r * .42} ${-r * .3} ${r * .2} ${-r * .34}Q${r * .1} ${-r * .5} ${-r * .14} ${-r * .54}Q${-r * .3} ${-r * .34} ${-r * .56} ${-r * .34}Q${-r * .98} ${-r * .34} ${-r * 1.05} 0z" fill="${h}"/>`;
  if (who === 'mom') { back = `<path d="M${-r * 1.1} 0A${r * 1.1} ${r * 1.1} 0 0 1 ${r * 1.1} 0Q${r * 1.2} ${r * .8} ${r * 1.22} ${r * 1.35}Q${r * .9} ${r * 1.72} ${r * .3} ${r * 1.5}H${-r * .3}Q${-r * .9} ${r * 1.72} ${-r * 1.22} ${r * 1.35}Q${-r * 1.2} ${r * .8} ${-r * 1.1} 0z" fill="${h}"/>`; top = `<path d="M${-r * 1.02} ${r * .3}Q${-r * 1.12} 0 ${-r * 1.1} 0A${r * 1.1} ${r * 1.1} 0 0 1 ${r * 1.1} 0Q${r * 1.12} 0 ${r * 1.02} ${r * .3}Q${r * .92} ${-r * .34} ${r * .2} ${-r * .66}Q${-r * .72} ${-r * .44} ${-r * 1.02} ${r * .3}z" fill="${h}"/>`; }
  if (who === 'dad') top = `<path d="${cap(1.06)}Q${r * 1.02} ${-r * .1} ${r * .94} ${-r * .2}Q${r * .84} ${-r * .52} ${r * .4} ${-r * .56}Q${-r * .3} ${-r * .46} ${-r * .66} ${-r * .58}Q${-r * .9} ${-r * .42} ${-r * .94} ${-r * .16}Q${-r * 1.02} ${-r * .1} ${-r * 1.06} 0z" fill="${h}"/>`;
  if (who === 'grandma') { back = `<circle cy="${-r * 1.22}" r="${r * .44}" fill="${h}"/><circle cy="${-r * 1.22}" r="${r * .44}" fill="${shade(h, .9)}" clip-path="inset(55% 0 0 0)"/>`; top = `<path d="M${-r * 1.03} ${r * .22}Q${-r * 1.12} 0 ${-r * 1.08} 0A${r * 1.08} ${r * 1.08} 0 0 1 ${r * 1.08} 0Q${r * 1.12} 0 ${r * 1.03} ${r * .22}Q${r * .9} ${-r * .4} 0 ${-r * .62}Q${-r * .9} ${-r * .4} ${-r * 1.03} ${r * .22}z" fill="${h}"/>`; }
  if (who === 'grandpa') back = `<ellipse cx="${-r * .94}" cy="${-r * .06}" rx="${r * .24}" ry="${r * .42}" fill="${h}"/><ellipse cx="${r * .94}" cy="${-r * .06}" rx="${r * .24}" ry="${r * .42}" fill="${h}"/>`;
  if (who === 'baby') top = `<path d="M${-r * .1} ${-r * .97}q${r * .06} ${-r * .3} ${r * .28} ${-r * .22}q${r * .14} ${r * .1} 0 ${r * .16}q${-r * .06} ${-r * .06} ${-r * .1} ${r * .06}z" fill="${h}"/>`;
  if (part === 'back') return back;
  const ears = who === 'mom' ? '' : `<circle cx="${-r * .98}" cy="${r * .16}" r="${r * .17}" fill="${SKD}"/><circle cx="${r * .98}" cy="${r * .16}" r="${r * .17}" fill="${SKD}"/>`;
  const k = r / 16, brow = w.glasses ? '#A9ADB8' : h === HAIR ? '#4A373C' : '#5A3A2C';
  return (part ? '' : back) + ears + `<path d="M${-r} 0A${r} ${r} 0 0 1 ${r} 0Q${r} ${r * .62} ${r * .56} ${r * .86}Q0 ${r * 1.12} ${-r * .56} ${r * .86}Q${-r} ${r * .62} ${-r} 0z" fill="${SK}"/>` + top +
    `<g transform="translate(${lk} ${r * .16}) scale(${k})"><circle cx="-9.8" cy="4.6" r="2.6" fill="#EE8F7C" opacity=".5"/><circle cx="9.8" cy="4.6" r="2.6" fill="#EE8F7C" opacity=".5"/>${eyes(p.e, 16, brow)}<path d="M-1.1 2.5q1.1 1.1 2.2 0" stroke="${SKD}" stroke-width="1.3" fill="none" stroke-linecap="round"/><g transform="translate(0 6)">${mouth(p.m)}</g>` +
    (who === 'grandpa' ? `<path d="M0 4.4q-3 -1.6 -6.6 1.6q3.6 1.6 6.6 .2q3 1.4 6.6 -.2q-3.6 -3.2 -6.6 -1.6z" fill="${h}"/>` : '') +
    (w.glasses ? '<g fill="none" stroke="#5B4A3A" stroke-width="1.1"><circle cx="-5.8" r="4.7"/><circle cx="5.8" r="4.7"/><path d="M-1.1 -.4q1.1 -.8 2.2 0"/></g>' : '') +
    (p.tears && !still() ? `<g fill="#6FC3F0">${[-7.6, 7.6].map((x, i) => `<path d="M${x} 3q-2 3.6 0 4.6q2 -1 0 -4.6z"><animateTransform attributeName="transform" type="translate" values="0 0;${i ? 2 : -2} 10" dur=".9s" begin="-${i * .45}s" repeatCount="indefinite"/></path>`).join('')}</g>` : p.tears ? '<path d="M-7.6 4q-2 3.6 0 4.6q2 -1 0 -4.6zM7.6 4q-2 3.6 0 4.6q2 -1 0 -4.6z" fill="#6FC3F0"/>' : '') + '</g>' +
    (o.hat ? put(o.hat, 0, -r * .2, r * 2.42) : '');
}
const HS = { 'red-apple': 17, banana: 24, 'glass-of-milk': 17, 'baby-bottle': 17, microphone: 18, toothbrush: 19, 'birthday-cake': 27, kite: 34, fish: 27, seedling: 20, sandwich: 17, envelope: 19, 'ball-red': 17, 'ball-blue': 20, pizza: 21 };
function person(who, pose, x, y, size, o) {
  const w = WHO[who], raw = POSE[pose] || POSE.stand, p = Object.assign({}, LEGS, raw.sit ? SITLEGS : {}, raw), t = p.to || {}, d = p.d || 1;
  const kid = w.r > 16, baby = who === 'baby', tor = w.tor, ww = w.w, H = w.leg + tor + w.r * (1 + w.nk), k = (size || w.h) / H;
  const hc = -tor - w.r * w.nk, sx = ww * (p.side ? .28 : .82), sy = -tor + 4, L1 = w.arm * .5, L2 = w.arm * .46;
  /* 손이 닿을 자리에서 어깨·팔꿈치 각도를 구한다 */
  const angles = (v, key) => {
    if (typeof v[0] === 'number') return v;
    const m = key === 'aF' ? 1 : -1, u = v[0] === 'head' ? w.r : ww, oy = v[0] === 'head' ? hc : v[0] === 'chest' ? -tor * .52 : -tor * .06;
    const dx = (v[1] * u - m * sx) * m, dy = oy + v[2] * u - sy, dd = Math.min(Math.hypot(dx, dy), (L1 + L2) * .995), D = 180 / Math.PI;
    const a = Math.atan2(dx, dy) + (v[0] === 'head' ? -1 : 1) * Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd)))), f = dd / Math.hypot(dx, dy);
    let e = (Math.atan2(dx * f - L1 * Math.sin(a), dy * f - L1 * Math.cos(a)) - a) * D; while (e > 180) e -= 360; while (e < -180) e += 360;
    return [a * D * m, e * m];
  };
  const two = (key, i) => { const g = key[0] === 'a' ? v => angles(v, key) : v => v; return [-g(p[key])[i], -g(t[key] || p[key])[i]].map(n => +n.toFixed(1)); };
  const joint = (key, i, body) => { const [a, b] = two(key, i); return `<g transform="rotate(${a})">${a !== b ? anim('rotate', [a, b, a], d) : ''}${body}</g>`; };
  const topc = p.coat ? '#B5543B' : w.top, slv = shade(topc, .91), long = p.coat || baby, ath = baby ? 7.4 : kid ? 5.8 : 6.2;
  /* 두 번 그릴 수 있다: 전체를 몸 위에, 아래팔만 얼굴·물건 위에 */
  const arm = (key, front, low) => {
    const m = front ? 1 : -1, hn = front && !p.both && (o.hold || p.hF), hs = HS[hn] || 18, up = two(key, 0)[0] + two(key, 1)[0];
    const it = hn ? put(hn, 0, hs * .53, hs) : '';
    const held = hn ? `<g transform="translate(0 ${L2}) rotate(${-up}) translate(${hn === 'kite' ? 12 : p.hx || 0} ${hn === 'kite' ? -12 : p.hy || 0})">${p.hflip ? `<g transform="scale(-1 1)">${it}</g>` : it}</g>` : '';
    const hand = `<circle cy="${L2}" r="${ath * .6}" fill="${SK}"/><ellipse cx="${-m * ath * .42}" cy="${L2 - ath * .12}" rx="${ath * .2}" ry="${ath * .36}" transform="rotate(${m * 26} ${-m * ath * .42} ${L2})" fill="${SK}"/>`;
    const rim = low && p[key][0] === 'head' ? `<path d="M0 ${L2 * .35}V${L2}" stroke="${SKD}" stroke-width="${ath * .9 + 1.1}" stroke-linecap="round"/><circle cy="${L2}" r="${ath * .6 + .6}" fill="${SKD}"/>` : '';
    const fore = `${rim}<path d="M0 0V${L2 - 1}" stroke="${long ? slv : SK}" stroke-width="${long ? ath + 1.2 : ath * .9}" stroke-linecap="round"/>${held}${hand}`;
    const upper = low ? '' : `<path d="M0 0V${L1}" stroke="${long ? slv : SK}" stroke-width="${long ? ath + 1.2 : ath * .96}" stroke-linecap="round"/>${long ? '' : `<path d="M${-ath * .62} 0A${ath * .62} ${ath * .62} 0 0 1 ${ath * .62} 0L${ath * .72} ${L1 * .7}Q0 ${L1 * .7 + 1.4} ${-ath * .72} ${L1 * .7}z" fill="${slv}"/>`}`;
    return `<g transform="translate(${m * sx} ${sy})">${joint(key, 0, `${upper}<g transform="translate(0 ${L1})">${joint(key, 1, fore)}</g>`)}</g>`;
  };
  const T = w.leg * .48 * (p.seat ? .3 : 1), Sh = w.leg * .52 - 2.4, lth = baby ? 9.5 : kid ? 7 : 7.8;
  const shoe = m => baby ? `<ellipse cx="${m * 1}" cy="${Sh}" rx="5.4" ry="4.4" fill="${shade(w.shoe, .93)}"/>`
    : p.sit ? `<ellipse cx="0" cy="${Sh}" rx="3.6" ry="5" fill="${w.shoe}"/>`
    : `<path transform="translate(0 ${Sh}) scale(${m} 1)" d="M-4 2.4v-3.6q0 -2.2 2.2 -2.2h3.6q1 0 1.8 .8q1.4 1.3 3 1.6q2.2 .5 2.2 2.6q0 .8 -.8 .8z" fill="${w.shoe}"/>`;
  const leg = (key, front) => { const col = w.dress ? SK : front || !p.side ? w.bot : shade(w.bot, .86), m = p.side || front ? 1 : -1;
    return `<g transform="translate(${(front ? 1 : -1) * ww * (p.side ? .16 : .48)} 0)">${joint(key, 0, `<path d="M0 0V${T}" stroke="${col}" stroke-width="${lth}" stroke-linecap="round"/><g transform="translate(0 ${T})">${joint(key, 1, `<path d="M0 0V${Sh - 1.4}" stroke="${col}" stroke-width="${lth * .92}" stroke-linecap="round"/>${shoe(m)}${front && p.knee ? '<path d="M-2.4 -2.4l4.8 4.8M2.4 -2.4l-4.8 4.8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle r="1.6" fill="#D6343F"/>' : ''}`)}</g>`)}</g>`; };
  const sh = `M${-ww * .98} ${-tor + 6.5}Q${-ww * .96} ${-tor + .6} ${-ww * .44} ${-tor - .6}H${ww * .44}Q${ww * .96} ${-tor + .6} ${ww * .98} ${-tor + 6.5}`;
  const skirt = p.sit ? 3 : p.seat ? 5 : w.leg * .36;
  const body = (w.dress || p.coat)
    ? `<path d="${sh}Q${ww * .96} ${-tor * .3} ${ww * 1.5} ${skirt}Q0 ${skirt + 4} ${-ww * 1.5} ${skirt}Q${-ww * .96} ${-tor * .3} ${-ww * .98} ${-tor + 6.5}z" fill="${topc}"/>${p.coat ? `<path d="M0 ${-tor}V${skirt + 2}" stroke="#8C3B27" stroke-width="1.3"/><circle cx="2.8" cy="${-tor * .62}" r="1.3" fill="#F6D26B"/><circle cx="2.8" cy="${-tor * .3}" r="1.3" fill="#F6D26B"/>` : ''}`
    : baby ? `<path d="${sh}L${ww * 1.05} -2Q${ww} 6 0 6T${-ww * 1.05} -2z" fill="${topc}"/>`
    : `<path d="M${-ww * .9} -5H${ww * .9}L${ww * .92} 2.6Q${ww * .5} 5 0 4T${-ww * .92} 2.6z" fill="${w.bot}"/><path d="${sh}L${ww * .95} -3Q0 -.6 ${-ww * .95} -3z" fill="${topc}"/>`;
  const neck = `<path d="M${-w.r * .27} ${-tor - w.r * .4}h${w.r * .54}V${-tor + .4}Q0 ${-tor + 4.4} ${-w.r * .27} ${-tor + .4}z" fill="${SKD}"/>`;
  const apron = p.apron ? `<path d="M${-ww * .5} ${-tor * .78}H${ww * .5}L${ww * .92} ${-tor * .42}L${ww * .86} 9Q0 12 ${-ww * .86} 9L${-ww * .92} ${-tor * .42}z" fill="#fff"/><path d="M${-ww * .5} ${-tor * .78}L${-ww * .4} ${-tor}M${ww * .5} ${-tor * .78}L${ww * .4} ${-tor}" stroke="#fff" stroke-width="1.6"/>` : '';
  const tl = p.tilt || 0, tl2 = t.tilt ?? tl, hd = part => `<g transform="translate(0 ${hc}) rotate(${tl} 0 ${w.r * .8})">${tl !== tl2 ? `<g>${anim('rotate', [`0 0 ${w.r * .8}`, `${tl2 - tl} 0 ${w.r * .8}`, `0 0 ${w.r * .8}`], d)}${head(who, p, o, part)}</g>` : head(who, p, o, part)}</g>`;
  const bn = p.both && o.hold, bs = (HS[bn] || 20) * 1.08, midS = p.midS || 20;
  const mid = (bn ? put(bn, 0, -tor * .06 - ww * .7 + bs * .22, bs) : '') + (p.mid ? put(p.mid, 0, -tor * .06 + (p.midY || 0) * ww + midS * .5, midS) : '') + (o.mid || '')
    + (p.shovel ? `<g transform="translate(${ww * 1.7} ${-tor * .52}) rotate(-20)"><path d="M0 -12V${w.leg * .86}" stroke="#A46C40" stroke-width="3" stroke-linecap="round"/><path d="M-4 -12h8" stroke="#A46C40" stroke-width="3" stroke-linecap="round"/><path d="M-5.6 ${w.leg * .8}h11.2v7q0 6.4 -5.6 8.4q-5.6 -2 -5.6 -8.4z" fill="#8A97A6"/></g>` : '');
  const tgt = key => typeof p[key][0] !== 'number', ln = p.lean || 0, ln2 = t.lean ?? ln;
  const B1 = arm('aB'), F1 = arm('aF', 1), under = p.up ? B1 + F1 : p.side ? B1 : '', over = p.up ? '' : p.side ? F1 : B1 + F1;
  const last = (tgt('aB') ? arm('aB', 0, 1) : '') + (tgt('aF') || (o.hold && !p.both) ? arm('aF', 1, 1) : '');
  const upper = `<g transform="rotate(${ln})">${ln !== ln2 ? anim('rotate', [ln, ln2, ln], d) : ''}${hd('back')}${under}${neck}${body}${apron}${over}${hd('face')}${mid}${last}</g>`;
  const hip = -w.leg, dn = p.sit ? w.leg - lth * .55 : p.seat ? w.leg * .336 : 0, dr = dn + (p.dy || 0), dr2 = t.dy === undefined ? dr : dn + t.dy;
  const legs = leg('lB') + leg('lF', 1);
  let fig = `<g transform="translate(0 ${hip + dr})">${dr !== dr2 ? `<g>${anim('translate', ['0 0', `0 ${dr2 - dr}`, '0 0'], d)}` : '<g>'}${legs}${upper}</g></g>`, add = '';
  if (p.ball) add += `<g>${anim('translate', ['0 0', '22 -14', '0 0'], 1.1)}${put(p.ball, w.leg * 1.24, .5, 19)}</g>`;
  if (p.toss) add += `<g>${anim('translate', ['0 0', '20 -12', '0 0'], 1.3)}${put(p.toss, sx + w.arm + 8, hip + sy - 6, 17)}</g>`;
  if (p.note) add += `<g>${MOVE.float()}${put('musical-note', w.r * 1.75, -H * .84, 16)}</g>`;
  if (p.seat) fig = `${put('chairfront', 0, 0, w.leg * 2.1)}${fig}`;
  return `<g transform="translate(${x} ${y}) scale(${(o.flip ? -k : k).toFixed(4)} ${k.toFixed(4)})">${fig}${add}</g>`;
}
/* 침대에 누운 사람: 발치에서 바라본 모습이라 얼굴이 똑바로 보인다 */
function inBed(who, awake, x = 50, y = 95, s = 84) {
  const w = WHO[who], k = s / 100, R = who === 'baby' ? 14.5 : w.r > 16 ? 14 : 12.6, dk = shade(w.top, .88);
  const e = awake ? { e: 'wide', m: 'sad', front: 1 } : { e: 'shut', m: 'smile', front: 1 }, hy = 43;
  const quilt = q => `M12 88V${62 - q}Q14 ${56 - q} 24 ${56.5 - q}Q50 ${50 - q * 1.5} 76 ${56.5 - q}Q86 ${56 - q} 88 ${62 - q}V88z`;
  return `<g transform="translate(${x - 50 * k} ${y - 100 * k}) scale(${k})"><path d="M8 84V28Q8 14 22 14H78Q92 14 92 28V84z" fill="#A46C40"/><path d="M15 80V31Q15 21 25 21H75Q85 21 85 31V80z" fill="#C68A54"/><path d="M23 38Q22 30 31 31Q50 27 69 31Q78 30 77 38L79 58Q50 64 21 58z" fill="#fff"/><path d="M23 38Q22 30 31 31Q50 27 69 31Q78 30 77 38" fill="none" stroke="#DCE4EE" stroke-width="1.4"/>
  <g transform="translate(50 ${hy}) rotate(${awake ? 0 : 7}) scale(${R / w.r})">${head(who, e, {})}</g>
  <path d="${quilt(0)}" fill="${w.top}">${still() ? '' : `<animate attributeName="d" values="${quilt(0)};${quilt(1.6)};${quilt(0)}" dur="3.4s" repeatCount="indefinite" ${eas(3)}/>`}</path><path d="M12 62Q14 56 24 56.5Q50 50 76 56.5Q86 56 88 62V67Q50 57 12 67z" fill="#fff"/><path d="M34 65Q32 76 34 88M66 65Q68 76 66 88" stroke="${dk}" stroke-width="1.6" fill="none"/>
  <path d="M6 84Q50 78 94 84V96H6z" fill="#A46C40"/><path d="M6 84Q50 78 94 84V88Q50 82 6 88z" fill="#C68A54"/><path d="M9 95h8v5h-8zM83 95h8v5h-8z" fill="#8A5A34"/></g>` + (awake ? '' : `<g>${MOVE.float()}${put('zzz', x + s * .33, y - s * .7, 19)}</g>`);
}
function duo(kind, who, x, y) {
  if (kind === 'lift') return `<g>${anim('translate', ['0 0', '0 -4', '0 0'], 1.4)}${person('baby', 'cheer', x, y - 49, 31, {})}</g>${person(who, 'raise', x, y + 2, 64, {})}`;
  const w = WHO[who], bk = .62;
  return person(who, 'hold', x, y, null, { mid: `<g transform="translate(${w.w * .55} ${-w.tor * .02}) rotate(6) scale(${bk}) translate(${-x} ${-y})">${person('baby', 'sit', x, y, 52, {})}</g>` });
}
/* 넘어져 엎드린 모습 */
function fallen(who, x, y) {
  const w = WHO[who], k = .64, r = w.r, c = w.dress ? SK : w.bot;
  const limb = (d, col, th) => `<path d="${d}" stroke="${col}" stroke-width="${th}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${k})">${limb('M-24 -8L-40 -5L-46 -20', shade(c, .94), 7)}<path d="M-50 -20q0 -5 5 -5q4 0 4 5q0 5 -4.5 5t-4.5 -5z" fill="${w.shoe}"/>${limb('M-24 -6L-52 -4', c, 7)}<ellipse cx="-56" cy="-4.6" rx="4" ry="5.4" fill="${w.shoe}"/>
  ${limb('M10 -9L26 -4', SK, 5.6)}<path d="M-30 -1Q-32 -15 -18 -18Q0 -21 10 -14Q14 -6 8 -1z" fill="${w.top}"/><g transform="translate(14 ${-r - 2}) rotate(6)">${head(who, { e: 'shut', m: 'wail', tears: 1, front: 1 }, {})}</g>${limb('M4 -8L-6 -3', shade(w.top, .91), 7.4)}${limb('M-4 -3L6 -2.6', SK, 5.4)}<circle cx="8" cy="-3" r="3.6" fill="${SK}"/><circle cx="30" cy="-3.6" r="3.6" fill="${SK}"/></g>`;
}

const DEFY = { chair: 88 }, T1 = [53.5, 49];
function element(str) {
  const [nm, rest = ''] = str.trim().split('@');
  const f = rest.split(','), num = i => f[i] === undefined || f[i].trim() === '' ? undefined : +f[i];
  let x = num(0) ?? 50, y = num(1), s = num(2);
  const o = {}; let mv = null;
  for (const q of f.slice(3)) { const z = q.trim(); if (z.startsWith('h-')) o.hold = z.slice(2); else if (/^hat-/.test(z)) o.hat = z; else if (z === 'flip') o.flip = 1; else if (MOVE[z]) mv = z; }
  const [a, b] = nm.split(':');
  if (a === 'think') return `<circle cx="${T1[0]}" cy="${T1[1]}" r="1.9" fill="#fff"/><circle cx="${T1[0] + 4.5}" cy="${T1[1] - 6.5}" r="3" fill="#fff"/><g>${MOVE.float()}<ellipse cx="74" cy="24" rx="23" ry="19" fill="#fff"/>${put(b, 74, 38, 28)}</g>`;
  if (a === 'boxin') { y = y ?? 88; s = s ?? 60; return `${put('boxback', x, y, s)}<g>${MOVE.hop(x, y, s * .35)}${put(b, x, y - s * .28, s * .56)}</g>${put('boxfront', x, y, s)}`; }
  if (WHO[a]) {
    if (b === 'bed') return inBed(a, false);
    if (b === 'awake') return inBed(a, true);
    if (b === 'fallen') return fallen(a, x, y ?? 92);
    if (b === 'lift' || b === 'hug') return duo(b, a, x, y ?? 94);
    return person(a, b, x, y ?? 92, s, o);
  }
  y = y ?? DEFY[a] ?? 86; s = s ?? 50;
  let g = put(a, x, y, s);
  if (o.flip) g = `<g transform="translate(${2 * x} 0) scale(-1 1)">${g}</g>`;
  return mv ? `<g>${MOVE[mv](x, y, s)}${g}</g>` : g;
}
function draw(spec, opt = {}) {
  const [bg, ...els] = spec.split(';').map(z => z.trim()).filter(Boolean);
  return `<svg class="scene" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" ${opt.label ? `role="img" aria-label="${opt.label}"` : 'aria-hidden="true"'} preserveAspectRatio="xMidYMid slice">${(BG[bg] || BG.mint)()}${els.map(element).join('')}${FG[bg] ? FG[bg]() : ''}</svg>`;
}
/* 문장 놀이터: 누가·무엇을·어디서 */
function playScene(who, act, where) {
  const isP = !!WHO[who], bg = { bed: 'room', park: 'park', table: 'room', rain: 'rain', moon: 'moon' }[where];
  const [x, y, s] = { bed: [54, isP ? 62 : 60, 40], park: [50, 91, isP ? 60 : 50], table: [50, 90, 36], rain: [50, 92, isP ? 60 : 50], moon: [48, 88, isP ? 54 : 46] }[where];
  let me;
  if (isP) {
    if (act === 'sleep') me = where === 'bed' ? inBed(who, false, 50, 95, 84) : person(who, 'doze', x, y, s * 1.12, {}) + `<g>${MOVE.float()}${put('zzz', x + s * .42, y - s * .62, s * .34)}</g>`;
    else me = person(who, { jump: 'jump', sing: 'sing', read: 'read', pizza: 'eat' }[act], x, y, s, act === 'pizza' ? { hold: 'pizza' } : {});
  } else {
    const lie = act === 'sleep', a = put(lie ? who + '-nap' : who, x, y, s * .82), q = s * .82;
    me = act === 'sleep' ? `${a}<g>${MOVE.float()}${put('zzz', x + q * .1, y - q * .72, q * .46)}</g>`
      : act === 'jump' ? `<g>${still() ? '' : anim('translate', ['0 0', `0 ${-s * .32}`, '0 0'], .8)}${a}</g>`
      : act === 'sing' ? `${a}<g>${MOVE.float()}${put('musical-notes', x + q * .55, y - q * .7, q * .42)}</g>${put('microphone', x - q * .62, y, q * .42)}`
      : act === 'read' ? `${a}${put('open-book', x - q * .5, y + q * .06, q * .5)}`
      : `${a}<g>${MOVE.shake(x - q * .5, y, q)}${put('pizza', x - q * .52, y + q * .04, q * .46)}</g>`;
  }
  const bed = isP && act === 'sleep' ? '' : put('bedobj', 50, 92, 86), tb = put('tableobj', 50, 90, 92);
  return `<svg class="scene" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${BG[bg]()}${where === 'park' ? put('deciduous-tree', 84, 80, 44) : ''}${where === 'bed' ? bed : ''}${me}${where === 'table' ? tb : ''}${FG[bg] ? FG[bg]() : ''}</svg>`;
}
root.SCENE = { draw, playScene, put, person, WHO, POSE, BG, icon: (n, s = 100) => `<svg viewBox="0 0 100 100" aria-hidden="true">${put(n, 50, 100, 100)}</svg>`, face: who => `<svg viewBox="-32 -34 64 64" aria-hidden="true"><g transform="scale(${(who === 'grandma' || who === 'mom' ? 17.5 : 19) / WHO[who].r})">${head(who, { front: 1, m: 'smile' }, {})}</g></svg>` };
})(typeof window !== 'undefined' ? window : globalThis);
