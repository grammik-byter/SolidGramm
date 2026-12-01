let c = '', cur = 0, fld = 'all', repTo = null, ctxIdx = null;
let me = JSON.parse(localStorage.getItem('sg_me')) || null;
let chats = JSON.parse(localStorage.getItem('sg_chats')) || [
  { id: 0, type: 'dm', name: 'Избранное', ava: '★', col: '#0a84ff', on: false, sub: 'облачное хранилище', unread: 0, pin: '', msgs: [{ t: 'Сохраняйте сюда важные заметки, ссылки и фото.', out: true, tm: '12:00', rd: true }] },
  { id: 1, type: 'dm', name: 'типо контакт', ava: 'Т', col: '#3a3a3c', on: true, sub: 'в сети', unread: 1, pin: '', msgs: [{ t: 'Привет! Как новый SolidGramm?', out: false, tm: '18:30', rd: true }] },
  { id: 2, type: 'ch', name: 'SolidGramm Official', ava: 'S', col: '#1c1c1e', on: false, sub: '14.2K подписчиков', unread: 0, pin: '', msgs: [{ t: 'Добро пожаловать в SolidGramm. Стабильная работа в РФ без VPN.', out: false, tm: '09:00', rd: true }] }
];

const save = () => { localStorage.setItem('sg_me', JSON.stringify(me)); localStorage.setItem('sg_chats', JSON.stringify(chats)); };
const go = i => { document.querySelectorAll('.scr').forEach(s => s.classList.remove('act')); document.getElementById(i).classList.add('act'); if (i === 's4') renderChats(); };
const thm = () => document.body.hasAttribute('data-theme') ? document.body.removeAttribute('data-theme') : document.body.setAttribute('data-theme', 'light');
const now = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };

window.onload = () => { if (me) { initProf(); go('s4'); } };

function sCode() {
  const p = document.getElementById('ph').value.trim();
  if (p.length < 5) return alert('Введите корректный номер');
  window._tmpPh = p; c = String(Math.floor(10000 + Math.random() * 90000));
  document.getElementById('pl').innerText = 'Отправлен на ' + p;
  document.getElementById('tt').innerText = 'Код входа: ' + c;
  go('s2'); setTimeout(() => document.getElementById('toast').classList.add('show'), 200);
}
function fill() { document.getElementById('cd').value = c; document.getElementById('toast').classList.remove('show'); }
function vCode() { if (document.getElementById('cd').value !== c) return alert('Неверный код'); document.getElementById('toast').classList.remove('show'); go('s3'); }

let tmpAv = '';
function prevAv(el) { if (el.files && el.files) { const r = new FileReader(); r.onload = e => { tmpAv = e.target.result; document.getElementById('av-box').innerHTML = '<img src="' + tmpAv + '">'; }; r.readAsDataURL(el.files); } }
function sProf() {
  const nk = document.getElementById('nk').value.trim() || 'User';
  let un = document.getElementById('un').value.trim() || 'user';
  me = { nk, un: un.startsWith('@') ? un : '@' + un, ph: window._tmpPh || '', bio: '', av: tmpAv };
  save(); initProf(); go('s4');
}

function initProf() {
  document.getElementById('set-nk').innerText = me.nk;
  document.getElementById('set-ph').innerText = me.ph + ' • ' + me.un;
  document.getElementById('ed-nk').value = me.nk;
  document.getElementById('ed-un').value = me.un;
  document.getElementById('ed-bio').value = me.bio || '';
  document.getElementById('set-av').innerHTML = me.av ? '<img src="' + me.av + '">' : me.nk.toUpperCase();
}
function updProf() { me.nk = document.getElementById('ed-nk').value || 'User'; me.un = document.getElementById('ed-un').value || '@user'; me.bio = document.getElementById('ed-bio').value; save(); initProf(); }
function logout() { localStorage.clear(); location.reload(); }

function switchTab(t) {
  document.getElementById('tab-chats').style.display = t === 1 ? 'flex' : 'none';
  document.getElementById('tab-set').style.display = t === 2 ? 'flex' : 'none';
  document.getElementById('main-title').innerText = t === 1 ? 'Чаты' : 'Настройки';
  document.getElementById('t-btn-1').classList.toggle('act', t === 1);
  document.getElementById('t-btn-2').classList.toggle('act', t === 2);
}

function setFld(f, el) { fld = f; document.querySelectorAll('.fld').forEach(x => x.classList.remove('act')); el.classList.add('act'); renderChats(); }

function renderChats() {
  const q = document.getElementById('q').value.toLowerCase(), el = document.getElementById('clist'); el.innerHTML = '';
  chats.filter(x => (fld === 'all' || x.type === fld) && x.name.toLowerCase().includes(q)).forEach(x => {
    const last = x.msgs[x.msgs.length - 1];
    const txt = last ? (last.img ? '📷 Фотография' : last.voice ? '🎤 Голосовое сообщение' : last.t) : 'Нет сообщений';
    el.innerHTML += `<div class="chat" onclick="openChat(${x.id})"><div class="ava" style="background:${x.col}">${x.ava}${x.on ? '<span class="dot"></span>' : ''}</div><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between"><strong style="font-size:15px">${x.name}</strong><span style="font-size:11px;color:var(--sb)">${last ? last.tm : ''}</span></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:2px"><span style="color:var(--sb);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${txt}</span>${x.unread ? '<span class="bdg">' + x.unread + '</span>' : ''}</div></div></div>`;
  });
}

function openNewChat() { document.getElementById('nchat').classList.add('act'); }
function createChat() {
  const name = document.getElementById('nc-name').value.trim(); if (!name) return;
  const id = chats.length;
  chats.unshift({ id, type: 'dm', name, ava: name.toUpperCase(), col: '#2b95ff', on: true, sub: 'был(а) только что', unread: 0, pin: '', msgs: [] });
  document.getElementById('nc-name').value = ''; document.getElementById('nchat').classList.remove('act');
  save(); renderChats(); openChat(id);
}

function openChat(id) {
  cur = id; const x = chats.find(c => c.id === id); x.unread = 0; save();
  document.getElementById('ctitle').innerText = x.name;
  document.getElementById('csub').innerText = x.sub;
  document.getElementById('csub').style.color = x.on ? '#30d158' : 'var(--sb)';
  updPin(); renderMsgs(); go('s5');
}

function updPin() { const x = chats.find(c => c.id === cur), p = document.getElementById('pin-bar'); if (x.pin) { p.classList.add('show'); document.getElementById('pin-txt').innerText = '📌 ' + x.pin; } else p.classList.remove('show'); }
function unpin() { chats.find(c => c.id === cur).pin = ''; save(); updPin(); }
function clearChat() { if (confirm('Очистить историю переписки?')) { chats.find(c => c.id === cur).msgs = []; save(); renderMsgs(); } }

function renderMsgs() {
  const b = document.getElementById('box'), x = chats.find(c => c.id === cur); b.innerHTML = '';
  x.msgs.forEach((m, idx) => {
    const rep = m.rep ? `<div class="q-rep">${m.rep}</div>` : '';
    const body = m.img ? `<img src="${m.img}">` : m.voice ? `🎤 Голосовое (0:04)` : m.t;
    b.innerHTML += `<div class="m ${m.out ? 'out' : 'in'}" onclick="openCtx(${idx})">${rep}${body}<div class="meta"><span>${m.tm}</span>${m.out ? '<span style="color:' + (m.rd ? '#7cf' : '#fff') + '">✓✓</span>' : ''}</div>${m.rc ? '<div class="react">' + m.rc + '</div>' : ''}</div>`;
  });
  b.scrollTop = b.scrollHeight;
}

function openCtx(idx) { ctxIdx = idx; document.getElementById('ctx').classList.add('act'); }
function ctxAct(act) {
  const x = chats.find(c => c.id === cur), m = x.msgs[ctxIdx];
  if (act === 'rep') { repTo = m.t || 'Медиа'; document.getElementById('rep-bar').classList.add('show'); document.getElementById('rep-txt').innerText = '↩️ ' + repTo; }
  if (act === 'pin') { x.pin = m.t || 'Медиа'; updPin(); }
  if (act === 'copy' && m.t) navigator.clipboard.writeText(m.t);
  if (act === 'react') m.rc = m.rc ? '' : '❤️';
  if (act === 'del') x.msgs.splice(ctxIdx, 1);
  document.getElementById('ctx').classList.remove('act'); save(); renderMsgs();
}
function cancelRep() { repTo = null; document.getElementById('rep-bar').classList.remove('show'); }

function snd(imgUrl, isVoice) {
  const i = document.getElementById('inp'), t = i.value.trim();
  if (!t && !imgUrl && !isVoice) return;
  const x = chats.find(c => c.id === cur);
  const msg = { t, img: imgUrl, voice: isVoice, rep: repTo, out: true, tm: now(), rd: false };
  x.msgs.push(msg); i.value = ''; cancelRep(); save(); renderMsgs();

  setTimeout(() => { msg.rd = true; save(); if (cur === x.id) renderMsgs(); }, 500);
  if (x.type === 'dm' && x.id !== 0) {
    setTimeout(() => { document.getElementById('csub').innerText = 'печатает...'; }, 600);
    setTimeout(() => {
      document.getElementById('csub').innerText = 'в сети';
      const ans = ['Понял, принято 👍', 'Отлично, на связи!', 'Согласен, выглядит солидно', 'Ок, сейчас гляну'];
      x.msgs.push({ t: ans[Math.floor(Math.random() * ans.length)], out: false, tm: now(), rd: true });
      save(); renderMsgs();
    }, 1500);
  }
}
function sndImg(el) { if (el.files && el.files) { const r = new FileReader(); r.onload = e => snd(e.target.result); r.readAsDataURL(el.files); } }
function sndVoice() { snd('', true); }
