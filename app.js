(function () {
'use strict';
/* ───────── 저장과 배우는 말 ─────────
   말을 바꾸면 화면을 새로 연다. 진도는 말마다 따로: 영어는 사람 기록 바로 아래, 일본어는 그 안의 ja 에 둔다. */
const KEY = 'malmun-v1', INK = ['#B23A5E', '#1F7A4A', '#2A59A8', '#9A4B0C', '#74397B', '#0F6B74', '#5A5148'];
let S = { profiles: [], cur: null, text: false, slow: false };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* 저장이 막힌 브라우저에서는 이번 접속 동안만 기억한다 */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const P = () => S.profiles.find(p => p.id === S.cur) || S.profiles[0];
const LANGS = window.CONTENT_JA ? { en: '영어', ja: '일본어' } : { en: '영어' }, MANY = Object.keys(LANGS).length > 1, langOf = p => p && LANGS[p.lang] ? p.lang : 'en';   // content-ja.js 를 빼면 영어만 나온다
const LN = langOf(P()), JA = LN === 'ja', LNAME = LANGS[LN];
const rec = (p, l = LN) => l === 'ja' ? p.ja : p.start == null ? null : p;
document.documentElement.dataset.l = LN;
const C = JA ? window.CONTENT_JA : window.CONTENT;
const { AGES, UNITS, byId, ONSETS, PLAY, PRAISE, RECAST, DO, LETTER_LINE, slug } = C;
const playLine = C.playLine || ((a, b, c) => `${a} ${b} ${c}.`), doLine = C.doLine || ((o, p) => `Put the ${o} ${p}.`);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const pick = a => a[Math.random() * a.length | 0];
const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
window.SCENE_STILL = calm.matches;
history.scrollRestoration = 'manual';
const still = f => { const o = window.SCENE_STILL; window.SCENE_STILL = true; try { return f(); } finally { window.SCENE_STILL = o; } };
const draw = s => SCENE.draw(s), thumb = s => still(() => SCENE.draw(s));

const I = {
  x: '<path d="M6 6l12 12M18 6L6 18"/>', next: '<path d="M5 12h14M13 6l6 6-6 6"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="w" d="M15.5 9.2a4 4 0 0 1 0 5.6"/><path class="w w2" d="M18.2 6.6a8 8 0 0 1 0 10.8"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>', stop: '<rect x="7" y="7" width="10" height="10" rx="1.5"/>',
  gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', again: '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5L4.5 8.8M4.5 4v4.8h4.8"/>', plus: '<path d="M12 5v14M5 12h14"/>',
};
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

const DAY = 864e5, today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY);
const isDone = (p, u, l = LN) => { const r = rec(p, l); return !!r && (!!r.done[u.id] || u.age < r.start); };
const steps2 = (p, l) => UNITS.filter(u => isDone(p, u, l)).length;   // 단원 번호는 두 말이 같다
const ageText = n => { const m = n * 2, y = m / 12 | 0, r = m % 12; return !m ? '갓 태어남' : [y ? `${y}살` : '', r ? `${r}개월` : ''].filter(Boolean).join(' '); };
const nextUnit = p => UNITS.find(u => !isDone(p, u));

/* 다시 만나기: 1, 3, 7, 16, 35, 90일 뒤 */
const GAP = [1, 3, 7, 16, 35, 90], ITEM = {};
for (const u of UNITS) if (['learn', 'answer', 'words'].includes(u.kind)) for (const i of u.items) ITEM[i.t] = ITEM[i.t] || { i, u };
const due = p => { const m = rec(p).srs; return Object.keys(m).filter(k => ITEM[k] && m[k].d <= today()); };
function mark(p, item, ok) {
  if (!ITEM[item.t]) return;
  const m = rec(p).srs, r = m[item.t];
  if (!r) m[item.t] = { b: 0, d: today() + 1 };
  else if (!ok) m[item.t] = { b: 0, d: today() + 1 };
  else if (r.d <= today()) { const b = Math.min(r.b + 1, GAP.length - 1); m[item.t] = { b, d: today() + GAP[b] }; }
}

/* ───────── 소리 ───────── */
const au = new Audio(); au.preload = 'auto';
const web = location.protocol.startsWith('http'), blobs = new Map();
let tk = 0, flip = 0, release = null;
const url = (t, v) => `audio/${JA ? 'ja2/' : ''}${slug(t)}.${v}.mp3`;
const single = new Set(); for (const [a] of PLAY.who) for (const [b] of PLAY.doing) for (const [c] of PLAY.where) single.add(playLine(a, b, c));
const solo = t => single.has(t) || !!(C.oneVoice && C.oneVoice(t));
async function src(u) {
  if (!web) return u;
  if (blobs.has(u)) return blobs.get(u);
  const r = await fetch(u); if (!r.ok) throw new Error(u);
  const b = URL.createObjectURL(await r.blob()); blobs.set(u, b);
  if (blobs.size > 90) { const k = blobs.keys().next().value; URL.revokeObjectURL(blobs.get(k)); blobs.delete(k); }
  return b;
}
const preload = t => { if (web && t) for (const v of solo(t) ? ['a'] : ['a', 'b']) src(url(t, v)).catch(() => {}); };
function hush() { tk++; au.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); if (release) { release(false); release = null; } speaking(false); }
function speaking(on) { const b = $('.say:not(.mic)'); if (b) b.classList.toggle('on', on); }
/* 문장 하나를 끝까지 들려준다. 다른 소리가 끼어들면 false */
async function speak(t, o = {}) {
  hush(); const me = tk;
  const v = solo(t) ? 'a' : o.v || (flip++ % 2 ? 'b' : 'a');
  speaking(true);
  let ok;
  try {
    const s = await src(url(t, v)); if (me !== tk) return false;
    au.src = s; au.playbackRate = au.defaultPlaybackRate = S.slow ? .72 : 1; au.preservesPitch = au.webkitPreservesPitch = true;
    ok = await new Promise((res, rej) => { release = res; au.onended = () => res(true); au.onerror = () => rej(new Error('audio')); au.play().catch(e => e.name === 'NotAllowedError' ? res(true) : e.name === 'AbortError' ? res(false) : rej(e)); });
  } catch (e) {
    if (me !== tk) return false;
    ok = await new Promise(res => {   // 녹음 파일이 없으면 기기 음성으로 읽는다
      if (!window.speechSynthesis) return res(true);
      release = res; const u = new SpeechSynthesisUtterance(C.voice && C.voice[t] || t); u.lang = JA ? 'ja-JP' : 'en-US'; u.rate = S.slow ? .6 : .85; u.onend = () => res(true); u.onerror = () => res(true); speechSynthesis.speak(u); setTimeout(() => res(true), 9000);
    });
  }
  if (me === tk) { release = null; speaking(false); }
  return ok && me === tk;
}
async function seq(...ts) { for (const t of ts) { if (typeof t === 'number') { const m = tk; await wait(t); if (m !== tk) return false; } else if (!await speak(t)) return false; } return true; }

/* ───────── 처음 화면 ───────── */
const PIC = JA ? { '0-5': 4, '3-2': 5, '4-1': 6, '6-2': 1 } : { '0-5': 4, '3-2': 5, '4-1': 6, '6-1': 9, '6-3': 11, '6-4': 1, '6-5': 3, '7-2': 9, '7-3': 12 };
const unitPic = u => {
  if (JA && u.onsets) return ONSETS[u.kind === 'onset' ? 'と' : u.onsets[0]][0].s;
  if (u.kind === 'onset' || u.kind === 'letters') return ONSETS[u.onsets[u.kind === 'onset' ? 0 : u.id === '5-3' ? 3 : 4]][1].s;
  if (u.kind === 'play') return 'moon; penguin@44,88,46; pizza@74,88,22';
  if (u.kind === 'dictate') return 'mint; memo@50,84,60';
  if (u.kind === 'spell') return 'sand; pencil@50,82,58';
  return u.items[(u.pic || PIC[u.id]) || (u.kind === 'story' ? 4 : 0)].s;
};
let closing = null;
function home() {
  leave(); const p = P(); if (!p) return welcome();
  const nx = nextUnit(p), n = steps2(p), d = due(p).length;
  const marks = {}; for (const q of S.profiles) if (rec(q)) (marks[steps2(q)] = marks[steps2(q)] || []).push(q);
  const mk = k => (marks[k] || []).map((q, i) => `<div class="mark" style="--c:${q.ink};bottom:${i * 27 - 2}px"><span>${esc(q.name)}</span></div>`).join('');
  let k = 0;
  const bands = AGES.map(a => {
    const rows = UNITS.filter(u => u.age === a.n).map(u => {
      const j = k++, dn = isDone(p, u), now = nx && nx.id === u.id;
      return `<li class="row"><div class="rule" aria-hidden="true"><i></i><i></i><i></i><i></i>${j % 6 && !marks[j] ? `<em>${j % 6 * 2}개월</em>` : ''}${mk(j)}${j === UNITS.length - 1 ? mk(j + 1).replace(/bottom:/g, 'bottom:calc(100% - 8px);--b:') : ''}</div>
        <button class="unit${now ? ' now' : ''}" data-u="${u.id}"${now ? ' aria-current="step"' : ''}><span class="pic">${thumb(unitPic(u))}</span><span class="st"><b>${u.ko}</b>${now ? '<small>지금 배울 차례</small>' : ''}</span>${dn ? `<span class="done-mark">${ico('check')}<span class="sr">마침</span></span>` : ''}</button></li>`;
    }).join('');
    return `<section class="g${a.n}"><ul class="band"><li class="row head"><div class="rule"><i></i><b>${a.n}<small>살</small></b></div><div class="txt"><h2>${a.ko}</h2><p>${a.note}</p></div></li>${rows}</ul></section>`;
  }).join('');
  app.innerHTML = `<header class="top"><button class="me" id="who" aria-label="배우는 사람 바꾸기. 지금 ${esc(p.name)}">${SCENE.face(p.face)}<span><b>${esc(p.name)}</b><span><i class="ln">${LNAME} </i>나이 ${ageText(n)}</span></span></button><span class="sp"></span>${MANY ? `<div class="lang" role="group" aria-label="배우는 말">${Object.entries(LANGS).map(([k, v]) => `<button data-l="${k}" aria-pressed="${k === LN}">${v}</button>`).join('')}</div>` : ''}<button class="round" id="set" aria-label="설정">${ico('gear')}</button></header>
  <div class="home"><div class="chart">${bands}</div>
  <aside class="today" aria-label="오늘 할 일"><div class="big">${draw(unitPic(nx || UNITS[UNITS.length - 1]))}</div><p>${nx ? `${nx.ko}<small>${AGES[nx.age].n}살 · ${AGES[nx.age].ko}</small>` : '여덟 살까지 다 자랐습니다<small>마음에 드는 수업을 다시 골라도 됩니다</small>'}</p>
  ${nx ? `<button class="btn" id="go">${n ? '이어서 배우기' : '첫 수업 시작'}</button>` : ''}${d ? `<button class="btn line" id="rev">${ico('again')}복습 ${Math.min(d, 12)}</button>` : ''}</aside></div>`;
  $('.chart').onclick = e => { const b = e.target.closest('.unit'); if (b) lesson(byId[b.dataset.u]); };
  if (nx) $('#go').onclick = () => lesson(nx);
  if (d) $('#rev').onclick = review;
  $$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l)); $('#who').onclick = people; $('#set').onclick = settings;
  const at = $('.unit.now') || $('.unit[data-u="7-6"]');
  const r = at.getBoundingClientRect(); scrollTo(0, Math.max(0, r.top + scrollY - innerHeight * .46));
}

/* ───────── 사람·설정 ───────── */
function dlg(html, onclose) { const d = document.createElement('dialog'); d.innerHTML = html; document.body.append(d); d.onclose = () => { d.remove(); onclose && onclose(); }; d.onclick = e => { if (e.target === d) d.close(); }; d.showModal(); return d; }
const LEVELS = l => [[0, '처음부터 천천히', '0살부터'], [2, '쉬운 단어는 들린다', '2살부터'], [3, '짧은 문장을 듣고 싶다', '3살부터'], [5, l === 'ja' ? '듣기는 되고 가나를 배우고 싶다' : '듣기는 되고 읽기를 배우고 싶다', '5살부터']];
const levels = l => LEVELS(l).map(([v, a, b]) => `<label><input type="radio" name="lv" value="${v}" ${v ? '' : 'checked'}><span>${a}</span><span>${b}</span></label>`).join('');
const fresh = start => ({ start, done: {}, srs: {} });
function begin(p, l, start) { if (l === 'ja') p.ja = fresh(start); else Object.assign(p, fresh(start)); }
function reopen() { save(); hush(); location.reload(); }
/* 처음 고르는 말이면 어디서 시작할지 묻는다 */
function setLang(l) {
  const p = P(); if (l === LN) return;
  if (rec(p, l)) { p.lang = l; return reopen(); }
  const d = dlg(`<h2>${LANGS[l]}, 어디서 시작할까요?</h2><p>${LNAME} 진도는 그대로 남습니다. 언제든 다시 바꿀 수 있습니다.</p><form class="lvd"><div class="lv">${levels(l)}</div><div class="dend"><button type="button" class="btn line" id="no">돌아가기</button><button class="btn">시작하기</button></div></form>`);
  $('#no', d).onclick = () => d.close();
  $('form', d).onsubmit = e => { e.preventDefault(); begin(p, l, +new FormData(e.target).get('lv')); p.lang = l; reopen(); };
}
function people() {
  const d = dlg(`<h2>누가 배우나요?</h2>${S.profiles.map(p => `<button class="who" data-p="${p.id}" aria-current="${p.id === P().id}">${SCENE.face(p.face)}<span><b>${esc(p.name)}</b><small>${LANGS[langOf(p)]} 나이 ${ageText(steps2(p, langOf(p)))}</small></span></button>`).join('')}<div class="dend">${S.profiles.length < 7 ? `<button class="btn line" id="add">${ico('plus')}가족 추가</button>` : ''}<button class="btn" id="cl">닫기</button></div>`);
  $$('.who', d).forEach(b => b.onclick = () => { S.cur = b.dataset.p; if (langOf(P()) !== LN) return reopen(); save(); d.close(); home(); });
  $('#cl', d).onclick = () => d.close(); const a = $('#add', d); if (a) a.onclick = () => { d.close(); welcome(); };
}
function settings() {
  const p = P();
  const d = dlg(`<h2>설정</h2>
  <label class="set"><span>글자 항상 보이기<small>꺼 두면 5살 단계부터 글자가 나옵니다</small></span><input type="checkbox" role="switch" id="tx" ${S.text ? 'checked' : ''}></label>
  <label class="set"><span>천천히 들려주기<small>수업 중에도 바꿀 수 있습니다</small></span><input type="checkbox" role="switch" id="sl" ${S.slow ? 'checked' : ''}></label>
  <div class="set"><span>${esc(p.name)}의 기록<small>${Object.keys(LANGS).filter(l => rec(p, l)).map(l => `${LANGS[l]} 수업 ${Object.keys(rec(p, l).done).length}개`).join(', ')}를 마쳤습니다</small></span><button class="del" id="rm">지우기</button></div>
  <p class="cred">음성: 영어 Kokoro${MANY ? ' · 일본어 VOICEVOX Nemo' : ''}</p>
  <div class="dend"><button class="btn" id="cl">닫기</button></div>`);
  $('#tx', d).onchange = e => { S.text = e.target.checked; save(); }; $('#sl', d).onchange = e => { S.slow = e.target.checked; save(); };
  $('#cl', d).onclick = () => d.close();
  $('#rm', d).onclick = () => { d.innerHTML = `<h2>${esc(p.name)}의 기록을 지울까요?</h2><p>이름과 모든 말의 진도, 복습 기록이 사라지고 되돌릴 수 없습니다.</p><div class="dend"><button class="btn line" id="no">그대로 두기</button><button class="btn" id="yes">기록 지우기</button></div>`; $('#no', d).onclick = () => d.close(); $('#yes', d).onclick = () => { S.profiles = S.profiles.filter(q => q !== p); S.cur = S.profiles[0] ? S.profiles[0].id : null; if (S.profiles[0] && langOf(S.profiles[0]) !== LN) return reopen(); save(); d.close(); home(); }; };
}
function welcome() {
  leave(); const first = !S.profiles.length, used = S.profiles.map(p => p.face), faces = ['mia', 'leo', 'mom', 'dad', 'grandma', 'grandpa', 'baby'];
  const def = faces.find(f => !used.includes(f)) || 'mia', cs = ['#3B2F63', '#74397B', '#B23A5E', '#F2875F', '#F9B950', '#F6E08A', '#AFE0CB', '#86CBEE'];
  const art = `<svg viewBox="${matchMedia('(min-width:900px)').matches ? '22 -58 150 188" preserveAspectRatio="xMidYMax slice' : '0 0 200 130" preserveAspectRatio="xMidYMax meet'}" aria-hidden="true">${cs.map((c, i) => `<rect x="-200" y="${130 - (i + 1) * 16.25 - (i === 7 ? 200 : 0)}" width="600" height="${16.4 + (i === 7 ? 200 : 0)}" fill="${c}"/>`).join('')}<rect x="28" y="-200" width="22" height="330" fill="#fff"/>${Array.from({ length: 80 }, (_, i) => `<rect x="${50 - (i % 5 ? 5 : 11)}" y="${128 - i * 3.25}" width="${i % 5 ? 5 : 11}" height=".7" fill="#1E1B39"/>`).join('')}${SCENE.person('baby', 'sit', 66, 126, 34, {})}${SCENE.person('mia', 'cheer', 97, 126, 60, {})}${SCENE.person('mom', 'wave', 136, 126, 90, {})}</svg>`;
  app.innerHTML = `<div class="start"><div class="art">${art}</div><form class="pick"><div><h1>${first ? '새로운 말을, 모국어처럼' : '가족을 추가합니다'}</h1><p>${first ? '아기가 말을 배우는 순서 그대로 갑니다. 먼저 듣고, 그다음 말하고, 글자는 맨 나중에 만납니다. 수업 안에는 한국어 풀이가 없습니다.' : '진도와 복습은 사람마다 따로 저장됩니다.'}</p></div>
  <div><label class="f" for="nm">이름</label><input type="text" id="nm" maxlength="10" autocomplete="off" placeholder="예: 엄마, 지우" required></div>
  <fieldset><legend>얼굴</legend><div class="faces">${faces.map(f => `<label><input type="radio" name="face" value="${f}" aria-label="${{ mia: '여자아이', leo: '남자아이', mom: '엄마', dad: '아빠', grandma: '할머니', grandpa: '할아버지', baby: '아기' }[f]}" ${f === def ? 'checked' : ''}>${SCENE.face(f)}</label>`).join('')}</div></fieldset>
  ${MANY ? `<fieldset><legend>무엇을 배울까요?</legend><div class="lv two">${Object.entries(LANGS).map(([k, v]) => `<label><input type="radio" name="ln" value="${k}" ${k === LN ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div></fieldset>` : ''}
  <fieldset><legend>어디서 시작할까요?</legend><div class="lv">${levels(LN)}</div></fieldset>
  <div class="dend" style="margin:0">${first ? '' : '<button type="button" class="btn line" id="bk">돌아가기</button>'}<button class="btn">시작하기</button></div></form></div>`;
  scrollTo(0, 0);
  if (!first) $('#bk').onclick = home;
  $('form').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), name = $('#nm').value.trim(); if (!name) { $('#nm').value = ''; $('#nm').reportValidity(); return; }
    const ink = INK.find(c => !S.profiles.some(p => p.ink === c)) || INK[0], id = 'p' + Date.now().toString(36);
    const p = { id, name, face: f.get('face'), ink, seen: {}, lang: f.get('ln') || LN }; begin(p, p.lang, +f.get('lv'));
    S.profiles.push(p); S.cur = id; if (p.lang !== LN) return reopen(); save(); home();
  };
}

/* ───────── 수업 짜기 ───────── */
const NOT_TOGETHER = C.apart || [['The mouse is the smallest.', 'The dog is bigger than the mouse.']];
const clash = (a, b) => a.t === b.t || a.s === b.s || NOT_TOGETHER.some(p => p.includes(a.t) && p.includes(b.t));
function options(item, pool, n) { const o = [item]; for (const c of shuffle(pool)) if (o.length < n && !o.some(x => clash(x, c))) o.push(c); return shuffle(o); }
const find = (i, pool, n) => ({ k: 'find', i, o: options(i, pool, n) });
function plan(u) {
  const it = u.items, out = [];
  if (u.kind === 'learn') {
    const A = it.slice(0, 4), B = it.slice(4);
    out.push(...A.map(i => ({ k: 'watch', i })), ...shuffle(A).map(i => find(i, A, 2)), ...B.map(i => ({ k: 'watch', i })), ...shuffle(B).map(i => find(i, B, u.age ? 4 : 2)));
    if (u.doTask) out.push(...sample(DO.objs.flatMap(o => DO.places.map(p => ({ k: 'do', ob: o, pl: p }))), 4));
    if (u.age > 0) out.push(...sample(it, 4).map(i => ({ k: 'say', i })));
    out.push(...sample(it, 4).map(i => find(i, it, 4)));
  }
  if (u.kind === 'story') {
    out.push(...it.map((i, n) => ({ k: 'page', i, n, own: u.age >= 6 })));
    const uniq = it.filter((x, n) => it.findIndex(y => clash(x, y)) === n);
    out.push(...sample(uniq, 3).map(i => find(i, uniq, 4)));
    const c = uniq.filter((_, n) => n % 2 === 0).slice(0, 4); if (c.length === 4) out.push({ k: 'order', c });
  }
  if (u.kind === 'answer') out.push(...it.map(i => ({ k: 'answer', i })));
  if (u.kind === 'onset') for (const l of u.onsets) { out.push({ k: 'same', l }); const [a, b] = sample(ONSETS[l].slice(0, 3), 2); out.push({ k: 'onset', a, b, l, o: shuffle([b, ...sample(u.onsets.filter(x => x !== l && !(l + x === 'cs' || l + x === 'sc')), 2).map(x => pick(ONSETS[x]))]) }); }
  if (u.kind === 'letters') {
    const q = (l, n) => { const w = pick(ONSETS[l]); return { k: 'pickletter', l, w, o: shuffle([l, ...sample(u.onsets.filter(x => x !== l && !(JA && w.t.includes(x))), n - 1)]) }; };
    u.onsets.forEach((l, n) => { out.push({ k: 'letter', l }); if (n % 2) out.push(q(u.onsets[n - 1], 2), q(l, 2)); });
    out.push(...sample(u.onsets, 10).map(l => q(l, 3)));
  }
  if (u.kind === 'words') for (const g of [it.slice(0, 4), it.slice(4)]) out.push(...g.map(i => ({ k: 'watch', i })), ...shuffle(g).map(i => ({ k: 'pickword', i, o: options(i, it, 3) })), ...sample(g, 3).map(i => ({ k: 'readpick', i, o: options(i, it, 4) })));
  if (u.kind === 'read') { const c = sample(it, 11); out.push(...c.slice(0, 8).map(i => ({ k: 'readpick', i, o: options(i, it, 4) })), ...c.slice(8).map(i => ({ k: 'say', i, read: 1 }))); }
  if (u.kind === 'spell') out.push(...sample(it, 8).map(i => ({ k: 'spell', i })));
  if (u.kind === 'build') out.push(...sample(it, 7).map(i => ({ k: 'build', i })));
  if (u.kind === 'dictate') out.push(...sample(it, 6).map(i => ({ k: 'dictate', i })));
  if (u.kind === 'play') out.push({ k: 'play' });
  return out;
}
const HELP = {
  watch: '그림을 보며 들으세요', find: '들리는 그림을 누르세요', say: '듣고 나서 따라 말해 보세요', page: '그림책을 들으세요', own: '먼저 스스로 읽고, 소리로 확인하세요', order: '이야기 순서대로 누르세요', answer: '두 대답을 들어 보고 맞는 쪽을 고르세요',
  do: '들은 대로 물건을 옮기세요', same: '첫소리가 모두 같습니다', onset: '같은 소리로 시작하는 그림을 누르세요', letter: '소리와 글자를 함께 보세요', pickletter: '첫소리에 맞는 글자를 누르세요', pickword: '들리는 낱말을 누르세요', readpick: '읽고 맞는 그림을 누르세요', read: '읽어 보고, 소리로 확인하세요',
  spell: '들리는 낱말을 글자로 만드세요', build: '들리는 문장을 순서대로 만드세요', dictate: '들은 문장을 써 보세요', play: '낱말을 골라 문장을 만들면 그림이 바뀝니다',
};

if (JA) Object.assign(HELP, { pickletter: '낱말에 들어 있는 글자를 누르세요', letter: '소리와 글자를 함께 보세요' });
/* 화면 글자. 일본어는 가타카나 위에 히라가나를, 한자 위에 읽는 법을 작게 붙인다 */
const ruby = (a, b) => `<ruby>${esc(a)}<rt>${esc(b)}</rt></ruby>`, hira = t => t.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const shown = i => esc(i.d || i.t);
const show1 = t => JA ? esc(t).replace(/[ァ-ヶ][ァ-ヶー]*/g, w => ruby(w, hira(w))) : esc(t);
const help = i => i.d ? ruby(i.d, i.t) : show1(i.t);

/* ───────── 수업 진행 ───────── */
let L = null, onkey = null;
function leave() { hush(); if (L && L.rec) L.rec(); L = null; onkey = null; document.title = '말문'; }
function lesson(u) { leave(); start({ u, age: u.age, steps: plan(u) }); }
function review() {
  leave(); const p = P(), lv = steps2(p) / 6;
  const st = sample(due(p), 12).map(k => { const { i, u } = ITEM[k]; return u.kind === 'answer' ? { k: 'answer', i } : u.kind === 'words' ? { k: 'pickword', i, o: options(i, u.items, 3) } : lv >= 6 && Math.random() < .5 ? { k: 'readpick', i, o: options(i, u.items, 4) } : find(i, u.items, 4); });
  start({ rev: 1, age: Math.min(7, lv | 0), steps: st });
}
function start(l) {
  L = Object.assign(l, { n: 0, miss: new Map(), hit: new Set() });
  app.innerHTML = `<div class="lesson g${L.age}"><div class="lbar"><button class="round" id="quit" aria-label="수업 나가기">${ico('x')}</button><div class="track" role="progressbar" aria-label="수업 진행" aria-valuemin="0" aria-valuemax="100"><i></i></div><button class="slow" id="slow" aria-pressed="${S.slow}">천천히</button></div><div class="stage"></div><div class="foot"></div></div>`;
  scrollTo(0, 0);
  $('#quit').onclick = home;
  $('#slow').onclick = e => { S.slow = !S.slow; save(); e.currentTarget.setAttribute('aria-pressed', S.slow); if (L.again) L.again(); };
  step();
}
function step() {
  if (!L) return; hush(); onkey = null;
  if (L.n >= L.steps.length) return finish();
  const s = L.steps[L.n], stage = $('.stage'), foot = $('.foot');
  $('.track i').style.transform = `scaleX(${Math.max(.02, L.n / L.steps.length)})`; $('.track').setAttribute('aria-valuenow', Math.round(L.n / L.steps.length * 100));
  const seen = P().seen, hk = s.k === 'page' && s.own ? 'own' : s.k === 'say' && s.read ? 'read' : s.k; seen[hk] = (seen[hk] || 0) + 1; save();
  const hint = seen[hk] <= 3 || ['same', 'onset', 'answer', 'play'].includes(hk) ? HELP[hk] : '';
  stage.innerHTML = `<p class="hint">${hint}</p>`; foot.innerHTML = ''; $('#live').textContent = HELP[hk];
  stage.scrollTop = 0; scrollTo(0, 0);
  const nx = L.steps[L.n + 1]; if (nx) { preload(nx.i && nx.i.t); if (nx.k === 'answer') { preload(nx.i.a); preload(nx.i.w); } }
  STEP[s.k](s, stage, foot);
}
const advance = () => { if (L) { L.n++; step(); } };
const seeText = () => S.text || L.age >= 5;
const add = (el, h) => { el.insertAdjacentHTML('beforeend', h); return el.lastElementChild; };
function sayBtn(foot, fn) { const b = add(foot, `<button class="say" aria-label="다시 듣기">${ico('sound')}</button>`); b.onclick = fn; L.again = fn; return b; }
function nextBtn(foot, fn = advance, wt) { const b = add(foot, `<button class="next${wt ? ' wait' : ''}" aria-label="다음">${ico('next')}</button>`); b.onclick = fn; return b; }
function score(s, ok) {
  const i = s.i; if (!i) return; const id = i.t;
  if (ok) { if (!L.hit.has(id) && !L.miss.has(id)) L.hit.add(id); }
  else if (!L.miss.has(id)) { L.miss.set(id, i); L.steps.push(Object.assign({}, s, s.o ? { o: shuffle(s.o) } : {})); }
}
/* 여러 개 가운데 고르기. 틀리면 "틀렸다" 대신 그 그림의 말을 들려주고 다시 묻는다 */
function choose(s, box, foot, { say, wrong, right, isRight }) {
  let done = false; const bs = $$('[data-o]', box);
  const tap = async b => {
    if (done || !L) return; const o = s.o[+b.dataset.o];
    if (isRight(o)) {
      done = true; score(s, true); bs.forEach(x => x !== b && x.classList.add('off')); b.classList.add('yes'); if (b.classList.contains('opt')) add(b, `<span class="tick">${ico('check')}</span>`);
      $('#live').textContent = '맞았습니다'; const me = L, n = L.n;
      nextBtn(foot).focus({ preventScroll: true });
      const said = await right(o); if (L === me && L.n === n && said) { await wait(450); if (L === me && L.n === n) advance(); }
    } else {
      score(s, false); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); $('#live').textContent = '다른 그림입니다. 다시 들어 보세요'; await wrong(o);
    }
  };
  bs.forEach(b => b.onclick = () => tap(b));
  onkey = e => { const b = bs[+e.key - 1]; if (b) { tap(b); return true; } };
  sayBtn(foot, say); say();
}
const picGrid = (s, stage, cap) => add(stage, `<div class="opts n${s.o.length}">${s.o.map((o, n) => `<button class="opt" data-o="${n}" aria-label="그림 ${n + 1}">${draw(o.s)}${cap ? `<span class="cap">${esc(o.t)}</span>` : ''}</button>`).join('')}</div>`);

const STEP = {
  watch(s, st, ft) {
    const b = add(st, `<button class="pic1" aria-label="그림 누르면 다시 듣기">${draw(s.i.s)}</button>`);
    if (seeText()) add(st, `<p class="en line-en" lang="${LN}">${help(s.i)}</p>`);
    b.onclick = () => speak(s.i.t); sayBtn(ft, () => speak(s.i.t)); const nb = nextBtn(ft, advance, true);
    seq(s.i.t, 700, s.i.t).then(ok => { if (nb.isConnected) nb.classList.remove('wait'); });
    if (L.u && L.u.kind === 'learn' && !rec(P()).srs[s.i.t]) mark(P(), s.i, true);
  },
  find(s, st, ft) {
    const box = picGrid(s, st);
    if (S.text) add(st, `<p class="en line-en" lang="${LN}">${help(s.i)}</p>`);
    choose(s, box, ft, { isRight: o => o.t === s.i.t, say: () => speak(s.i.t), wrong: o => seq(o.t, 350, s.i.t), right: () => Math.random() < .45 ? seq(pick(PRAISE), 150, s.i.t) : speak(s.i.t) });
  },
  say(s, st, ft) {
    const t = s.i.t, b = add(st, `<button class="pic1${s.read ? ' sm' : ''}" aria-label="그림 누르면 다시 듣기">${draw(s.i.s)}</button>`); b.onclick = () => speak(t);
    if (s.read || seeText()) add(st, `<p class="en ${s.read ? 'read-en' : 'line-en'}" lang="${LN}">${s.read ? esc(t) : help(s.i)}</p>`);
    const msg = add(st, '<p class="hint" aria-live="polite"></p>');
    sayBtn(ft, () => speak(t));
    const m = add(ft, `<button class="say mic" aria-label="내 목소리 녹음">${ico('mic')}</button>`); const nb = nextBtn(ft, advance, true);
    let rec = null, stream = null, mine = null, timer = 0;
    const stop = () => { clearTimeout(timer); if (rec && rec.state === 'recording') rec.stop(); if (stream) stream.getTracks().forEach(x => x.stop()); stream = null; };
    L.rec = () => { stop(); if (mine) { mine.pause(); URL.revokeObjectURL(mine.src); mine = null; } };
    const noMic = () => { msg.textContent = '마이크 없이, 소리 내어 따라 말한 뒤 넘어가세요'; m.remove(); nb.classList.remove('wait'); };
    if (!navigator.mediaDevices || !window.MediaRecorder) noMic();
    m.onclick = async () => {
      if (rec && rec.state === 'recording') return stop();
      hush(); if (mine) mine.pause(); const me = L, n = L.n;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return m.isConnected && noMic(); }
      if (L !== me || L.n !== n) return stop();
      const parts = []; rec = new MediaRecorder(stream); rec.ondataavailable = e => parts.push(e.data);
      rec.onstop = async () => {
        if (L !== me || L.n !== n) return; m.classList.remove('rec'); m.innerHTML = ico('mic'); m.setAttribute('aria-label', '다시 녹음'); nb.classList.remove('wait');
        msg.textContent = '원래 소리와 내 소리를 이어서 들려줍니다'; if (mine) URL.revokeObjectURL(mine.src); mine = new Audio(URL.createObjectURL(new Blob(parts, { type: rec.mimeType })));
        if (await speak(t)) { await wait(250); if (L === me && L.n === n && mine) mine.play().catch(() => {}); }
      };
      rec.start(); m.classList.add('rec'); m.innerHTML = ico('stop'); m.setAttribute('aria-label', '녹음 멈추기'); msg.textContent = '듣고 있습니다. 다 말하면 다시 누르세요'; timer = setTimeout(stop, 8000);
    };
    nb.onclick = () => { L.rec(); L.rec = null; advance(); };
    if (s.read) L.again = () => speak(t); else speak(t);
  },
  page(s, st, ft) {
    const b = add(st, `<button class="pic1${seeText() ? ' tx' : ''}" aria-label="그림 누르면 듣기">${draw(s.i.s)}</button>`); b.onclick = () => speak(s.i.t);
    if (seeText()) add(st, `<p class="en line-en" lang="${LN}">${help(s.i)}</p>`);
    if (s.n) { const p = add(ft, `<button class="round" aria-label="앞 장으로" style="transform:scaleX(-1)">${ico('next')}</button>`); p.onclick = () => { L.n--; step(); }; }
    sayBtn(ft, () => speak(s.i.t)); const nb = nextBtn(ft, advance, !s.own);
    const title = L.u && L.u.titleEn;
    if (!s.own) (s.n === 0 && title ? seq(title, 700, s.i.t) : speak(s.i.t)).then(() => nb.isConnected && nb.classList.remove('wait'));
  },
  order(s, st, ft) {
    const mix = shuffle(s.c); let k = 0;
    const box = add(st, `<div class="opts n4">${mix.map((o, n) => `<button class="opt" data-n="${n}" aria-label="그림 ${n + 1}">${draw(o.s)}</button>`).join('')}</div>`);
    const tap = async b => {
      if (b.disabled) return; const o = mix[+b.dataset.n];
      if (o === s.c[k]) { k++; b.disabled = true; b.classList.add('yes'); add(b, `<span class="tick" style="font:500 22px var(--en)">${k}</span>`); const last = k === 4, me = L; if (last) nextBtn(ft).focus({ preventScroll: true }); const ok = await speak(o.t); if (last && ok && L === me) { await wait(500); if (L === me && L.steps[L.n] === s) advance(); } }
      else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); speak(o.t); }
    };
    $$('.opt', box).forEach(b => b.onclick = () => tap(b)); onkey = e => { const b = $$('.opt', box)[+e.key - 1]; if (b) { tap(b); return true; } };
    sayBtn(ft, () => speak(s.c[Math.min(k, 3)].t)); speak(s.c[0].t);
  },
  answer(s, st, ft) {
    const b = add(st, `<button class="pic1 sm" aria-label="질문 다시 듣기">${draw(s.i.s)}</button>`); b.onclick = () => speak(s.i.t, { v: 'a' });
    if (seeText()) add(st, `<p class="en line-en" lang="${LN}">${help(s.i)}</p>`);
    const o = shuffle([s.i.a, s.i.w]), fc = ['grandpa', 'grandma'];
    const box = add(st, `<div class="talk">${o.map((t, n) => `<div class="ans"><button class="hear" aria-label="대답 ${n + 1} 듣기">${SCENE.face(fc[n])}${ico('sound')}${seeText() ? `<span class="en" lang="${LN}">${show1(t)}</span>` : ''}</button><button class="btn" aria-label="대답 ${n + 1} 고르기">이 대답</button></div>`).join('')}</div>`);
    let done = false; const ask = () => seq(s.i.t, 500, o[0], 400, o[1]); const rows = $$('.ans', box);
    const tap = async n => {
      if (done) return; const r = rows[n], me = L;
      if (o[n] === s.i.a) { done = true; score(s, true); mark(P(), s.i, !L.miss.has(s.i.t)); r.classList.add('yes'); rows[1 - n].classList.add('off'); nextBtn(ft).focus({ preventScroll: true }); if (await seq(s.i.t, 200, s.i.a) && L === me) { await wait(500); if (L === me && L.steps[L.n] === s) advance(); } }
      else { score(s, false); r.classList.remove('no'); void r.offsetWidth; r.classList.add('no'); seq(RECAST[0], 200, s.i.t); }
    };
    rows.forEach((r, n) => { $('.hear', r).onclick = () => speak(o[n]); $('.btn', r).onclick = () => tap(n); });
    onkey = e => { if (e.key === '1' || e.key === '2') { tap(+e.key - 1); return true; } };
    sayBtn(ft, ask); ask();
  },
  same(s, st, ft) {
    const ws = ONSETS[s.l]; const box = add(st, `<div class="opts n3">${ws.map((w, n) => `<button class="opt" aria-label="그림 ${n + 1} 듣기">${draw(w.s)}</button>`).join('')}</div>`), bs = $$('.opt', box);
    bs.forEach((b, n) => b.onclick = () => speak(ws[n].t));
    const all = async () => { const me = L; for (let n = 0; n < 3; n++) { bs.forEach((b, m) => b.classList.toggle('off', m !== n)); if (!await seq(ws[n].t, 350) || L !== me) break; } bs.forEach(b => b.classList.remove('off')); };
    sayBtn(ft, all); const nb = nextBtn(ft, advance, true); all().then(() => nb.isConnected && nb.classList.remove('wait'));
  },
  onset(s, st, ft) {
    const b = add(st, `<button class="pic1 sm" aria-label="보기 낱말 듣기">${draw(s.a.s)}</button>`); b.onclick = () => speak(s.a.t);
    const box = picGrid(s, st);
    choose(s, box, ft, { isRight: o => o === s.b, say: () => speak(s.a.t), wrong: o => seq(o.t, 250, s.a.t), right: () => seq(s.a.t, 200, s.b.t) });
  },
  letter(s, st, ft) {
    add(st, `<div class="letter" lang="${LN}">${JA ? '' : `<span>${s.l.toUpperCase()}</span>`}<span>${s.l}</span></div>`);
    const ws = ONSETS[s.l], hi = t => { const n = JA ? t.indexOf(s.l) : 0; return `${t.slice(0, n)}<b style="color:#B23A5E">${t[n]}</b>${t.slice(n + 1)}`; }, box = add(st, `<div class="opts n${ws.length === 3 ? 3 : `3 few${ws.length}`}">${ws.map(w => `<button class="opt" aria-label="${w.t}">${draw(w.s)}<span class="cap" lang="${LN}">${hi(w.t)}</span></button>`).join('')}</div>`);
    $$('.opt', box).forEach((b, n) => b.onclick = () => speak(ws[n].t));
    const all = () => seq(LETTER_LINE(s.l, ws[0].t), ...ws.flatMap((w, n) => [n ? 250 : 300, w.t]));
    sayBtn(ft, all); const nb = nextBtn(ft, advance, true); all().then(() => nb.isConnected && nb.classList.remove('wait'));
  },
  pickletter(s, st, ft) {
    const b = add(st, `<button class="pic1 sm" aria-label="낱말 다시 듣기">${draw(s.w.s)}</button>`); b.onclick = () => speak(s.w.t);
    const box = add(st, `<div class="tiles">${s.o.map((l, n) => `<button class="tile opt2" style="font-size:52px;min-width:88px;min-height:88px" data-o="${n}" lang="${LN}">${l}</button>`).join('')}</div>`);
    choose(s, box, ft, { isRight: o => o === s.l, say: () => speak(s.w.t), wrong: o => seq(LETTER_LINE(o, ONSETS[o][0].t), 250, s.w.t), right: () => speak(LETTER_LINE(s.l, s.w.t)) });
  },
  pickword(s, st, ft) {
    const b = add(st, `<button class="pic1 sm" aria-label="낱말 다시 듣기">${draw(s.i.s)}</button>`); b.onclick = () => speak(s.i.t);
    const box = add(st, `<div class="tiles">${s.o.map((o, n) => `<button class="tile" style="font-size:32px;min-height:68px" data-o="${n}" lang="${LN}">${shown(o)}</button>`).join('')}</div>`);
    choose(s, box, ft, { isRight: o => o.t === s.i.t, say: () => speak(s.i.t), wrong: o => seq(o.t, 250, s.i.t), right: () => speak(s.i.t) });
  },
  readpick(s, st, ft) {
    add(st, `<p class="en read-en" lang="${LN}">${shown(s.i)}</p>`); const box = picGrid(s, st); box.style.setProperty('--c', `min(calc((100vw - 46px)/2),calc((100dvh - ${JA ? 425 : 370}px)/2),260px)`);
    let first = true; choose(s, box, ft, { isRight: o => o.t === s.i.t, say: () => { if (first) { first = false; return; } speak(s.i.t); }, wrong: o => speak(o.t), right: () => speak(s.i.t) });
  },
  spell(s, st, ft) { const w = s.i.t, extra = sample([...(JA ? 'あいうえおかきくこさしすたちてとなにのはまみもやゆらりる' : 'abcdefghilmnoprstu')].filter(c => !w.includes(c)), 2); tiles(s, st, ft, [...w], [...w, ...extra], ''); },
  build(s, st, ft) { const ws = s.i.t.replace(/[.?!。！？]$/, '').split(' '); tiles(s, st, ft, ws, ws, s.i.t.match(/[.?!。！？]$/)?.[0] || ''); },
  dictate(s, st, ft) {
    const t = s.i.t, norm = x => x.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);
    const f = add(st, `<form class="play"><label class="sr" for="ty">들은 문장 쓰기</label><input class="typed" id="ty" lang="${LN}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><p class="fix" lang="${LN}" aria-live="polite"></p><button class="btn">확인</button></form>`), inp = $('#ty');
    let done = false;
    f.onsubmit = async e => {
      e.preventDefault(); if (done) return; const me = L, a = norm(inp.value), want = t.split(' '), key = norm(t); if (!a.length) return inp.focus();
      const ok = a.length === key.length && key.every((k, n) => k === a[n]); const left = [...a];
      $('.fix', f).innerHTML = want.map((w, n) => { const j = left.indexOf(key[n]); if (j < 0) return `<span class="bad"><span class="sr">빈칸</span>&nbsp;</span>`; left.splice(j, 1); return `<span>${esc(w)}</span>`; }).join('');
      if (ok) { done = true; score(s, true); $('.btn', f).remove(); inp.readOnly = true; add(st, `<div class="pic1 sm">${draw(s.i.s)}</div>`); nextBtn(ft).focus({ preventScroll: true }); await speak(t); }
      else { score(s, false); await speak(t); if (L === me) inp.focus(); }
    };
    sayBtn(ft, () => speak(t)); speak(t); inp.focus({ preventScroll: true });
  },
  do(s, st, ft) {
    const [on, oi] = s.ob, [pn, pi] = s.pl, line = doLine(on, pn);
    const Z = { ontable: [10, 30, 58, 22, 39, 51], undertable: [16, 58, 46, 32, 39, 87], inbox: [76, 54, 34, 34, 93, 74], onchair: [116, 34, 38, 30, 136, 61] }, home0 = [28, 64, 100, 136], names = { ontable: '탁자 위', undertable: '탁자 아래', inbox: '상자 안', onchair: '의자 위' };
    const put = SCENE.put, obs = DO.objs;
    const wrap = add(st, `<div class="room"><svg viewBox="0 0 164 124" role="group" aria-label="방"><rect width="164" height="124" fill="#DCE6F4"/><rect y="76" width="164" height="48" fill="#C99B6B"/><rect y="74" width="164" height="2.6" fill="#fff"/>${put('tableobj', 39, 88, 56)}${put('chair', 136, 90, 58)}${put('boxback', 93, 88, 32)}<g class="mid"></g>${put('boxfront', 93, 88, 32)}${Object.entries(Z).map(([k, z]) => `<rect class="zone" data-z="${k}" x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" rx="5" role="button" tabindex="-1" aria-label="${names[k]}"/>`).join('')}<g class="top2">${obs.map(([n, i], j) => `<g class="ob" data-n="${n}" role="button" tabindex="0" aria-label="물건 ${j + 1}"><circle class="ring" cy="-9" r="13"/><circle cy="-9" r="13" fill="transparent"/>${put(i, 0, 0, 20)}</g>`).join('')}</g></svg></div>`), svg = $('svg', wrap);
    const el = {}; $$('.ob', wrap).forEach((g, j) => { el[g.dataset.n] = g; g._h = [home0[j], 118]; g.setAttribute('transform', `translate(${g._h})`); });
    const move = (g, x, y) => g.setAttribute('transform', `translate(${x} ${y})`);
    let sel = null, drag = null, done = false;
    const select = g => { sel = g; $$('.ob', wrap).forEach(o => o.classList.toggle('sel', o === g)); wrap.classList.toggle('sel', !!g); $$('.zone', wrap).forEach(z => z.setAttribute('tabindex', g ? 0 : -1)); };
    const place = async (g, z) => {
      if (done) return; const q = Z[z]; move(g, q[4], q[5]); if (z === 'inbox') $('.mid', wrap).append(g); select(null); const me = L;
      if (g.dataset.n === on && z === pi) { done = true; $('#live').textContent = '맞았습니다'; nextBtn(ft).focus({ preventScroll: true }); if (await seq(pick(PRAISE), 150, line) && L === me) { await wait(400); if (L === me && L.steps[L.n] === s) advance(); } }
      else { await wait(500); $('.top2', wrap).append(g); move(g, ...g._h); if (L === me) seq(pick(RECAST), 150, line); }
    };
    const pt = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 164, (e.clientY - r.top) / r.height * 124]; };
    svg.onpointerdown = e => { const g = e.target.closest('.ob'); if (done) return; if (g) { drag = { g, p: pt(e), m: false }; svg.setPointerCapture(e.pointerId); } else { const z = e.target.closest('.zone'); if (z && sel) place(sel, z.dataset.z); else select(null); } };
    svg.onpointermove = e => { if (!drag) return; const p = pt(e); if (!drag.m && Math.hypot(p[0] - drag.p[0], p[1] - drag.p[1]) < 3) return; if (!drag.m) { drag.m = true; select(drag.g); $('.top2', wrap).append(drag.g); } move(drag.g, p[0], p[1] + 9); };
    svg.onpointerup = svg.onpointercancel = e => { if (!drag) return; const { g, m } = drag; drag = null; if (!m) return select(sel === g ? null : g); const p = pt(e), z = Object.keys(Z).find(k => { const q = Z[k]; return p[0] > q[0] - 2 && p[0] < q[0] + q[2] + 2 && p[1] > q[1] - 4 && p[1] < q[1] + q[3] + 2; }); if (z && e.type === 'pointerup') place(g, z); else { move(g, ...g._h); select(null); } };
    svg.onkeydown = e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = e.target.closest('.ob'), z = e.target.closest('.zone'); if (g) { select(g); $('.zone', wrap).focus(); } else if (z && sel) place(sel, z.dataset.z); else return; e.preventDefault(); e.stopPropagation(); };
    sayBtn(ft, () => speak(line)); speak(line);
  },
  play(s, st, ft) {
    const c = { who: pick(PLAY.who), doing: pick(PLAY.doing), where: pick(PLAY.where) }, made = new Set();
    const box = add(st, `<div class="play"><div class="pic1"></div><p class="en line-en" lang="${LN}" aria-live="polite"></p><div class="groups">${(C.playOrder || Object.keys(c)).map(g => `<div class="tiles" role="group" aria-label="${{ who: '누가', doing: '무엇을', where: '어디서' }[g]}">${PLAY[g].map((o, n) => `<button class="tile" data-g="${g}" data-n="${n}" lang="${LN}">${o[0]}</button>`).join('')}</div>`).join('')}</div></div>`);
    const text = () => playLine(c.who[0], c.doing[0], c.where[0]); let nb = null;
    const show = () => { $('.pic1', box).innerHTML = SCENE.playScene(c.who[1], c.doing[1], c.where[1]); $('.line-en', box).innerHTML = show1(text()); $$('.tile', box).forEach(b => b.setAttribute('aria-pressed', PLAY[b.dataset.g][+b.dataset.n] === c[b.dataset.g])); made.add(text()); speak(text()); if (made.size > 5 && nb) nb.classList.remove('wait'); };
    $$('.tile', box).forEach(b => b.onclick = () => { c[b.dataset.g] = PLAY[b.dataset.g][+b.dataset.n]; show(); });
    sayBtn(ft, () => speak(text())); nb = nextBtn(ft, advance, true); show();
  },
};
/* 글자·낱말 조각을 순서대로 */
function tiles(s, st, ft, want, bag, end) {
  const word = s.k === 'spell'; const b = add(st, `<button class="pic1 sm til" aria-label="다시 듣기">${draw(s.i.s)}</button>`); b.onclick = () => speak(s.i.t);
  const sl = add(st, `<div class="slots" lang="${LN}" aria-live="polite">${want.map(() => '<span class="slot">&nbsp;</span>').join('')}${end ? `<span class="slot" style="border:0;min-width:0">${end}</span>` : ''}</div>`), slots = $$('.slot', sl);
  let mix = shuffle(bag); if (mix.join() === want.join()) mix = mix.reverse();
  const box = add(st, `<div class="tiles">${mix.map(w => `<button class="tile" lang="${LN}">${esc(w)}</button>`).join('')}</div>`); let k = 0;
  const tap = async t => {
    if (k >= want.length || t.disabled) return;
    if (t.textContent === want[k]) { t.disabled = true; slots[k].textContent = want[k]; slots[k].classList.add('f'); k++; if (k === want.length) { score(s, true); const me = L; nextBtn(ft).focus({ preventScroll: true }); if (await seq(pick(PRAISE), 150, s.i.t) && L === me) { await wait(500); if (L === me && L.steps[L.n] === s) advance(); } } }
    else { score(s, false); t.classList.remove('no'); void t.offsetWidth; t.classList.add('no'); speak(s.i.t); }
  };
  $$('.tile', box).forEach(t => t.onclick = () => tap(t));
  if (word) onkey = e => { const t = $$('.tile', box).find(x => !x.disabled && x.textContent === e.key.toLowerCase()); if (t) { tap(t); return true; } };
  sayBtn(ft, () => speak(s.i.t)); speak(s.i.t);
}
document.addEventListener('keydown', e => {
  if (!L || e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input')) return;
  if (onkey && onkey(e)) return e.preventDefault();
  if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); if (L.again) L.again(); }
  if (e.key === 'ArrowRight') { const b = $('.next'); if (b) b.click(); }
  if (e.key === 'Escape') home();
});

/* ───────── 자란 화면 ───────── */
function finish() {
  const l = L, p = P(), before = steps2(p); hush(); onkey = null;
  for (const t of l.miss.keys()) if (ITEM[t]) mark(p, { t }, false);
  if (l.rev || l.u.kind === 'words') for (const t of l.hit) mark(p, { t }, true);
  if (l.u) { const d = rec(p).done; d[l.u.id] = d[l.u.id] || Date.now(); }
  save(); L = null;
  const after = steps2(p), grew = after > before, nx = nextUnit(p), age = Math.min(7, Math.max(0, (after - 1)) / 6 | 0);
  const base = Math.max(0, Math.min(after - 4, 42)), H = i => (i - base) * 12 + 14;
  const got = (l.u ? (l.u.onsets ? l.u.onsets.map(x => ONSETS[x][0]) : [...new Map(l.steps.filter(s => s.i).map(s => [s.i.s, s.i])).values()]) : [...l.hit].map(t => ITEM[t].i)).slice(0, 8);
  const ticks = Array.from({ length: 8 }, (_, j) => base + j).map(i => `<div class="tick${i % 6 ? '' : ' y'}" style="bottom:${H(i)}%">${i % 6 ? '' : `<b>${i / 6}<small>살</small></b>`}</div>`).join('');
  app.innerHTML = `<div class="grow g${age}"><div class="rule" aria-hidden="true">${ticks}${grew ? `<div class="old" style="--c:${p.ink};bottom:${H(before)}%"></div>` : ''}<div class="new" style="--c:${p.ink};--d:${grew ? 12 * (after - before) : 0}vh;bottom:${H(after)}%"><span>${esc(p.name)}</span></div></div>
  <div class="say-it"><h1>${l.rev ? '잊기 전에 다시 만났어요' : grew ? `${LNAME} 나이<br>${ageText(after)}` : '한 번 더 만났어요'}</h1><p>${l.rev ? `${l.hit.size}개는 한 번에 알아들었습니다.${l.miss.size ? ` ${l.miss.size}개는 내일 다시 나옵니다.` : ''}` : grew ? `두 달만큼 자랐습니다. ${after % 6 === 0 && nx ? `이제 '${AGES[nx.age].ko}' 단계입니다.` : '오늘 만난 말은 내일 다시 나옵니다.'}` : '아이들도 같은 그림책을 몇 번이고 다시 봅니다.'}</p>
  <div class="got" role="group" aria-label="이번에 만난 것 다시 듣기">${got.map((i, n) => `<button data-n="${n}" aria-label="그림 ${n + 1} 듣기">${thumb(i.s)}</button>`).join('')}</div>
  ${nx ? `<button class="btn" id="nx">다음 · ${nx.ko}</button>` : ''}<button class="btn line" id="hm">처음 화면</button></div></div>`;
  $$('.got button').forEach(b => b.onclick = () => speak(got[+b.dataset.n].t));
  scrollTo(0, 0); if (nx) $('#nx').onclick = () => lesson(nx); $('#hm').onclick = home; $(nx ? '#nx' : '#hm').focus({ preventScroll: true });
  speak(pick(PRAISE));
}

document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); if (L && L.rec) L.rec(); } });
if (!MANY) for (const p of S.profiles) if (p.start == null) Object.assign(p, fresh(p.ja ? p.ja.start : 0));   // 일본어만 배우던 사람도 같은 나이에서 영어를 시작한다
home();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
if (location.hash === '#test') window.__app = { plan, get L() { return L; }, step, lesson, review, home, S, finish };
})();
