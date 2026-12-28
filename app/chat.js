// 지도 채팅. 만드는 곳=방문인증/채팅/채팅.js, 말=방문인증/채팅/설정.json
(()=>{const C={"글자":200,"남김":200,"말":{"ko":{"제목":"채팅","열기":"채팅 열기","접기":"채팅 접기","크기":"채팅창 크기 조절","크기법":"끌거나 화살표 글쇠로 조절하고, 두 번 누르면 처음 크기","크기는":"폭 {폭}, 높이 {높이}","단계":["낮게","보통","크게"],"새말":"새 말이 있습니다","닉":"닉네임","글":"한마디 남기기","보내기":"보내기","이름":"{이름}","바꾸기":"이름 바꾸기","오늘":"오늘","어제":"어제","더":"지난 말 더 보기","아래로":"새 말 보기","불러옴":"불러오고 있습니다.","끊김":"다시 잇고 있습니다.","못이음":"지금은 채팅이 열리지 않습니다. 지도는 그대로 쓸 수 있습니다.","다시":"다시 하기","쉼":"채팅을 잠시 쉬고 있습니다.","메뉴":"{이름}의 말 지우기·신고","지우기묻기":"이 말을 지울까요?","지우기":"지우기","취소":"취소","신고":"신고","신고묻기":"어떤 점이 문제인가요?","신고마침":"알려 주셔서 고맙습니다. 제작자가 확인합니다.","회원":"회원","오류":{"empty":"할 말을 적어 주세요.","long":"200자까지 쓸 수 있습니다.","link":"인터넷 주소는 넣을 수 없습니다.","place":"좌표는 넣을 수 없습니다.","touch":"전화번호나 계정 같은 연락처는 넣을 수 없습니다.","same":"같은 말이 이미 있습니다.","many":"조금 천천히 남겨 주세요. {분}분 뒤에 다시 할 수 있습니다.","busy":"오늘은 말을 더 받을 수 없습니다. 내일 다시 해 주세요.","mine":"내가 남긴 말만 지울 수 있습니다.","nick_bad":"닉네임은 두 글자부터입니다. 한글은 일곱 글자, 영문과 숫자는 열두 글자까지 넣을 수 있습니다.","nick_no":"쓸 수 없는 닉네임입니다. 다른 닉네임을 넣어 주세요.","chat_nick_member":"가입한 분이 쓰는 이름입니다. 다른 닉네임을 넣어 주세요.","not_found":"이미 지워진 말입니다.","other":"지금은 보내지 못했습니다. 잠시 뒤에 다시 해 주세요."},"탈퇴":["댓글,","댓글, 채팅,"],"신고까닭":["불쾌하거나 잘못된 글","광고나 위험한 주소","사람을 속이거나 사칭함","남의 연락처나 사생활","그 밖"],"고르기":["채팅에 보일 내 그림","등급 그림","프로필 사진","사진으로 나오면 누구나 볼 수 있습니다.","사진을 넣으면 채팅에 사진으로 나오게 고를 수 있습니다.","사진이 지금 비공개입니다. 누구나 볼 수 있게 공개하고 채팅에 쓸까요?","공개하고 쓰기","그만두기"]},"en":{"제목":"Chat","열기":"Open chat","접기":"Fold chat","크기":"Resize chat","크기법":"Drag or use the arrow keys. Double-click for the first size","크기는":"Width {폭}, height {높이}","단계":["Low","Medium","Tall"],"새말":"There are new messages","닉":"Nickname","글":"Say something","보내기":"Send","이름":"{이름}","바꾸기":"Change name","오늘":"Today","어제":"Yesterday","더":"Earlier messages","아래로":"New messages","불러옴":"Loading.","끊김":"Reconnecting.","못이음":"Chat isn’t available right now. The map still works as usual.","다시":"Try again","쉼":"Chat is taking a short break.","메뉴":"Delete or report the message from {이름}","지우기묻기":"Delete this message?","지우기":"Delete","취소":"Cancel","신고":"Report","신고묻기":"What is the problem?","신고마침":"Thank you. The site’s creator will take a look.","회원":"Member","오류":{"empty":"Please write something.","long":"Messages can be up to 200 characters.","link":"Web addresses can’t be included.","place":"Coordinates can’t be included.","touch":"Phone numbers and account names can’t be included.","same":"The same message is already here.","many":"Please slow down a little. You can post again in {분} min.","busy":"No more messages can be accepted today. Please try again tomorrow.","mine":"You can only delete your own messages.","nick_bad":"Use 2 to 12 letters or numbers for the nickname, or up to 7 characters if it includes Korean or Japanese.","nick_no":"That nickname can’t be used. Please choose another.","chat_nick_member":"A member uses that name. Please choose another.","not_found":"This message has already been deleted.","other":"Your message couldn’t be sent. Please try again shortly."},"탈퇴":["comments,","comments, chat messages,"],"신고까닭":["Offensive or false","Advertising or unsafe link","Deception or impersonation","Someone’s contact or private details","Something else"],"고르기":["My picture in chat","Rank picture","Profile photo","If you use the photo, anyone can see it.","Add a photo first if you want it to appear in chat.","Your photo is private now. Make it public so anyone can see it, and use it in chat?","Make public and use","Cancel"]},"ja":{"제목":"チャット","열기":"チャットを開く","접기":"チャットをたたむ","크기":"チャットの大きさ","크기법":"ドラッグか矢印キーで調整。二回押すと最初の大きさ","크기는":"幅 {폭}、高さ {높이}","단계":["低い","ふつう","大きい"],"새말":"新しいメッセージがあります","닉":"ニックネーム","글":"ひとこと","보내기":"送信","이름":"{이름}","바꾸기":"名前を変更","오늘":"今日","어제":"昨日","더":"前のメッセージを見る","아래로":"新しいメッセージ","불러옴":"読み込んでいます。","끊김":"つなぎ直しています。","못이음":"いまはチャットを開けません。地図はそのまま使えます。","다시":"もう一度","쉼":"チャットは少しお休みしています。","메뉴":"{이름}のメッセージを削除・報告","지우기묻기":"このメッセージを削除しますか。","지우기":"削除","취소":"キャンセル","신고":"報告","신고묻기":"どのような問題ですか。","신고마침":"お知らせありがとうございます。制作者が確認します。","회원":"会員","오류":{"empty":"ひとこと書いてください。","long":"200文字までです。","link":"URLは入れられません。","place":"座標は入れられません。","touch":"電話番号やアカウントなどの連絡先は入れられません。","same":"同じメッセージがすでにあります。","many":"少しゆっくりお願いします。{분}分後にまた投稿できます。","busy":"今日はこれ以上受け付けられません。明日もう一度お試しください。","mine":"自分のメッセージだけ削除できます。","nick_bad":"ニックネームは2文字から、日本語は7文字まで、英数字だけなら12文字までです。","nick_no":"使えないニックネームです。別のものを入れてください。","chat_nick_member":"会員が使っている名前です。別のニックネームを入れてください。","not_found":"すでに削除されたメッセージです。","other":"いまは送信できませんでした。しばらくしてもう一度お試しください。"},"탈퇴":["コメント、","コメント、チャット、"],"신고까닭":["不快または誤った内容","広告や危険なリンク","なりすましやだます行為","他人の連絡先や私生活","その他"],"고르기":["チャットに出す自分の絵","ランクの絵","プロフィール写真","写真で出すと、だれでも見られます。","写真を入れると、チャットに写真で出すことを選べます。","写真はいま非公開です。だれでも見られるように公開して、チャットに使いますか？","公開して使う","やめる"]}},"서버주소":"https://stupa-chat.stupa-guestbook.workers.dev"};
// 앞에 붙는 것: C = {글자, 남김, 말, 서버주소}. 답사 화면의 도구는 window.ct잇기(안내.js)로 받는다
const I = window.ct잇기, 틀 = document.querySelector('#wrap'), 묶음 = document.querySelector('#vwr'), 도구줄 = document.querySelector('#vwt'), 아래줄 = document.querySelector('#vs-bar') || 도구줄, 카드 = document.querySelector('#card');
if (!I || !틀 || !묶음 || !도구줄 || document.querySelector('#ctw')) return;
const 언 = document.documentElement.lang, T = C.말[언] || C.말.ko, 넓음 = matchMedia('(min-width:821px)'), 넓 = () => 넓음.matches;
const 못부름 = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && C.서버주소.startsWith('https:');   // 이 컴퓨터에서 연 지도는 진짜 서버를 부르지 않는다
const el = (t, p = {}, ...k) => { const e = document.createElement(t); for (const [a, v] of Object.entries(p)) if (v == null || v === false) continue; else if (/^(aria-|role$|data-)/.test(a)) e.setAttribute(a, String(v)); else e[a] = v; e.append(...k.flat().filter(x => x != null && x !== false)); return e; };
const 단추 = (t, f, c = '', p = {}) => el('button', { type: 'button', className: c, onclick: f, ...p }, t), 채움 = (s, o) => s.replace(/\{(.+?)\}/g, (m, k) => o[k] ?? m);
const 번호 = () => [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');

// ── 기억하는 것 ── 이 기기: 본 마지막 번호, 접어 둔 것, 내가 쓴 말의 번호와 지울 때 쓰는 열쇠. 이 탭: 닉네임과 이름표(사이트를 나가면 사라진다)
const 칸 = 'stupa-chat', 탭것 = ['n', 'pass', 'exp', 'pu', 'mn'], 꺼냄 = f => { try { return JSON.parse(f().getItem(칸)) || {}; } catch { return {}; } }, 고름 = (o, 탭) => Object.fromEntries(Object.entries(o).filter(([k]) => 탭것.includes(k) === 탭));
const 기기 = () => localStorage, 탭 = () => sessionStorage, 읽 = () => ({ ...고름(꺼냄(기기), false), ...고름(꺼냄(탭), true) });
let 기억 = 읽(); const 적기 = o => { 기억 = { ...기억, ...읽(), ...o }; for (const [f, t] of [[기기, false], [탭, true]]) try { f().setItem(칸, JSON.stringify(고름(기억, t))); } catch { } };
try { if (performance.getEntriesByType('navigation')[0]?.type === 'navigate' && document.referrer && new URL(document.referrer).origin !== location.origin) 적기({ n: null, pass: null }); } catch { }   // 같은 탭이라도 다른 사이트에 갔다가 새로 들어오면 새 방문이다
if (탭것.some(k => k in 꺼냄(기기))) 적기({});   // 기기에 남아 있던 닉네임은 지운다
const 내표 = () => { if (!/^[0-9a-f]{32}$/.test(기억.own || '')) 적기({ own: 번호() }); return 기억.own; };   // 내가 쓴 말을 지울 때 쓰는 열쇠. 처음 말을 보낼 때 만든다. 열어 보기만 한 사람의 기기에는 아무것도 적지 않는다

// ── 창의 뼈대 ──
const 말풍 = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11h-9l-4.5 3.8V16H4z"/></svg>';
const 여닫이 = 단추('', () => 누름(), '', { id: 'ctb', title: T.열기 }); 여닫이.innerHTML = `<span class="vs-ic">${말풍}</span>`; const 느낌 = el('i', { 'aria-hidden': 'true' }, '!'), 단추글 = el('span', { className: 'vwl' }, T.제목); 여닫이.append(단추글);
const 목록 = el('ol', { className: 'ct-l', role: 'log', tabIndex: 0, 'aria-label': T.제목 }), 알림 = el('p', { className: 'ct-n', role: 'status', hidden: true }), 아래로 = 단추(T.아래로, () => { 맨아래(); 목록.focus({ preventScroll: true }); }, 'ct-d', { hidden: true });
const 닉칸 = el('input', { type: 'text', id: 'ct-k', maxLength: 24, autocomplete: 'nickname', placeholder: T.닉, 'aria-label': T.닉, enterKeyHint: 'next' }), 글칸 = el('textarea', { id: 'ct-b', rows: 1, placeholder: T.글, 'aria-label': T.글, enterKeyHint: 'send' }), 보냄 = el('button', { type: 'submit', className: 'ct-s' }, T.보내기);
const 이름줄 = el('div', { className: 'ct-w' }), 틀림 = el('p', { className: 'ct-e', role: 'alert' }), 쓰기 = el('form', { className: 'ct-f', noValidate: true }, el('div', { className: 'ct-r' }, 이름줄, 닉칸, 글칸, 보냄), 틀림);
const 제목 = el('h2', { id: 'ct-h', tabIndex: -1 }, T.제목), 창 = el('section', { id: 'ctw', 'aria-labelledby': 'ct-h' }, el('header', {}, 제목, 단추('', () => 접기(true), 'ct-x', { title: T.접기, 'aria-label': T.접기 })), el('div', { className: 'ct-m' }, 목록, 아래로), 알림, 쓰기), 줄창 = el('div', { className: 'ct-z', role: 'dialog', tabIndex: -1, hidden: true }); 창.append(줄창);
const 크기글 = el('span', { className: 'ct-v', role: 'status' }), 모서리 = 단추('', null, 'ct-rz', { title: T.크기법, 'aria-label': T.크기 + '. ' + T.크기법 }), 손잡이 = 단추('', null, 'ct-hd', { role: 'slider', 'aria-label': T.크기, 'aria-orientation': 'vertical', 'aria-valuemin': 1, 'aria-valuemax': 3 }); 창.querySelector('header').append(손잡이); 창.append(모서리, 크기글);
창.querySelector('.ct-x').innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
const 서랍 = el('dialog', { id: 'ctd', 'aria-labelledby': 'ct-h' }); document.body.append(서랍); 창.hidden = true;

// ── 열고 접기 ── 펼침=이 사람이 고른 것(지도를 새로 열면 늘 접힌 채 시작한다). 카드가 열리면 잠깐 접었다가 카드를 닫으면 되돌린다
let 펼침 = false, 비킴 = false, 곁에 = false, 폰열림 = false, 좁아 = false;
const 카드열림 = () => !카드.hidden && 카드.offsetHeight > 0, 보임 = () => 넓() ? 펼침 && !좁아 && (!비킴 || 곁에) : 폰열림;
function 놓기() {   // 넓은 화면의 단추는 지도 도구 줄의 한 칸이고 창은 그 위에, 휴대폰의 단추는 「머문 자리」 바로 옆 칸이고 창은 아래에서 열린다
  if (넓()) { if (여닫이.parentNode !== 도구줄) 도구줄.append(여닫이); } else if (여닫이.parentNode !== 아래줄) 아래줄.prepend(여닫이); (넓() ? 여닫이.firstChild : 단추글).append(느낌);   // 느낌표는 글씨가 있으면 글씨 바로 옆, 그림뿐이면 그림의 오른쪽 위
  움?.cancel(); 움 = null;
  if (넓()) { if (서랍.open) 서랍.close(); 폰열림 = false; if (창.parentNode !== 묶음) 묶음.append(창); } else if (창.parentNode !== 서랍) 서랍.append(창);
  떠 = false; 창.hidden = true;
  재기(); 비추기();
}
// 떠=지금 보여야 하는 상태. 숨는 움직임이 끝나야 창을 뺀다. 「동작 줄이기」를 켠 기기에서는 움직임 없이 바로
let 떠 = false, 움 = null; const 덜 = matchMedia('(prefers-reduced-motion:reduce)');
function 움직(봄, 끝) {
  움?.cancel(); 움 = null; const 폰 = !넓(), e = 폰 ? 서랍 : 창; 서랍.classList.toggle('out', 폰 && !봄); if (덜.matches || !e.animate) return 끝?.();
  const 밖 = 폰 ? { transform: 'translateY(100%)' } : { opacity: 0, transform: 'translateY(10px)' }, 안 = 폰 ? { transform: 'none' } : { opacity: 1, transform: 'none' };
  const a = 움 = e.animate(봄 ? [밖, 안] : [안, 밖], { duration: 봄 ? 220 : 170, easing: 봄 ? 'cubic-bezier(.2,.7,.3,1)' : 'ease-in', fill: 봄 ? 'none' : 'forwards' }); a.onfinish = () => { if (움 !== a) return; 끝?.(); 움 = null; a.cancel(); };
}
function 비추기() {
  const 봄 = 보임(); if (떠 !== 봄) { 떠 = 봄; 창.inert = !봄; 줄닫기(); if (봄) { 창.hidden = false; 그리기(); 맨아래(); } if (넓()) 움직(봄, 봄 ? null : () => { 창.hidden = true; }); } 여닫이.setAttribute('aria-expanded', 봄); 여닫이.setAttribute('aria-label', (봄 ? T.접기 : T.열기) + (!봄 && 새말 ? '. ' + T.새말 : '')); 여닫이.title = 봄 ? T.접기 : T.열기; 여닫이.classList.toggle('new', !봄 && 새말);
  이으려(); if (봄 && !온전 && ws?.readyState === 1) 보냄말({ t: 're', n: 말들.length });
}
function 누름() {
  if (!넓()) return 폰열기(); if (보임()) return 접기(true);
  펼침 = true; if (카드열림()) { 비킴 = 곁에 = true; }
  재기(); if (카드열림() && (좁아 || 겹침())) { 곁에 = false; document.querySelector('#x')?.click(); 비킴 = 카드열림(); 재기(); } 비추기(); if (보임()) 제목.focus({ preventScroll: true });
}
function 접기(사람) {
  if (!넓()) { if (history.state?.채팅) history.back(); else 폰닫기(); return; }
  펼침 = false; 곁에 = false; if (사람) 여닫이.focus({ preventScroll: true }); 비추기();
}
function 폰열기() {
  if (폰열림) return; 폰열림 = true; if (!서랍.open) 서랍.showModal(); 움직(true); if (!history.state?.채팅) history.pushState({ 답사: 1, 채팅: 1 }, '', location.href); 자판(); 비추기(); 맨아래(); 제목.focus({ preventScroll: true });
}
function 폰닫기() { if (!폰열림) return; 폰열림 = false; 비추기(); const f = 닫고; 닫고 = null; 움직(false, () => { if (서랍.open) 서랍.close(); 창.hidden = true; 여닫이.focus({ preventScroll: true }); f && setTimeout(f, 60); }); }
let 닫고 = null; const 잠깐비키고 = f => { if (넓()) return f(); 닫고 = f; 접기(); };   // 휴대폰에서는 채팅을 닫고 나서 다른 창을 연다
addEventListener('popstate', () => { if (폰열림 && !history.state?.채팅) 폰닫기(); });
서랍.addEventListener('cancel', e => { e.preventDefault(); 열린줄 ? 줄닫기() : 접기(); }); 서랍.addEventListener('click', e => { if (e.target === 서랍) 접기(); });
창.addEventListener('keydown', e => { if (e.key === 'Escape' && 넓() && !e.isComposing) { e.stopPropagation(); 열린줄 ? 줄닫기() : 접기(true); } });
new MutationObserver(() => { if (카드열림()) { 비킴 = true; 곁에 = false; } else 비킴 = 곁에 = false; 재기(); 비추기(); }).observe(카드, { attributes: true, attributeFilter: ['hidden'] });
넓음.addEventListener('change', () => { if (폰열림 && history.state?.채팅) history.replaceState({ 답사: 1 }, '', location.href); 놓기(); });

// ── 자리 ── 창은 도구 줄 바로 위. 위에 있는 필터·설명과 닿지 않는 만큼만 높고, 너무 낮아지면 접는다. 카드가 열려 있을 때 열면 카드 왼쪽에 선다
const 네 = q => { const e = document.querySelector(q); if (!e || !e.checkVisibility?.({ visibilityProperty: true })) return null; const b = e.getBoundingClientRect(); return b.width && b.height ? b : null; };
const 위것 = ['#flt', '#fbar', '#thb', '#vwf', '#nearhint', '#vs-only', '#mq'], 곁것 = ['#hgw', '#lw', '#leg', '#gd1', '#bg1']; let 크 = [기억.w || 0, 기억.h || 0];
function 재기() {
  if (!넓()) { 좁아 = false; return; }
  const W = 틀.getBoundingClientRect(), G = 묶음.getBoundingClientRect(); if (!W.width || !G.width) return;
  const 원폭 = 크[0] || 360, 원높 = 크[1] || 460, 작 = Math.max(G.width, 240), 카 = 곁에 && 네('#card'), 오른 = 카 ? Math.max(0, Math.round(G.right - 카.left + 12)) : 0, x2 = G.right - 오른; let x1 = x2 - 작; 좁아 = x1 < W.left + 12; let 위 = W.top + 12, 밑 = 카 ? G.bottom : G.top - 8;
  if (카) for (const q of ['#lw', '#leg', '#bg1', '#gd1']) { const b = 네(q); if (b && b.right > x1 - 8 && b.left < x2 + 8) 밑 = Math.min(밑, b.top - 8); }
  // 처음 폭 자리에 「표시 설명」 줄의 윗부분이 살짝 걸리면, 폭을 줄이지 않고 아래 끝을 그 줄 바로 위로 올린다(최신 답사 후기와 같은 선)
  for (const q of ['#lw', '#leg']) { const b = 네(q); if (b && b.right + 12 > x2 - 360 && b.right < x2 && b.top - 8 < 밑 && b.top - 8 > 밑 - 48) 밑 = b.top - 8; }
  // 고른 폭만큼 왼쪽으로 넓힌다. 필터 줄의 왼쪽 끝을 넘지 않고, 왼쪽 아래의 표시 설명과 최신 답사 후기에 닿기 앞에서 선다
  { let 왼 = Math.max(W.left + 12, 네('#fbar')?.left ?? 0); for (const q of 곁것) { const b = 네(q); if (b && b.right < x1 && b.top < 밑 + 8 && b.bottom > 밑 - Math.max(224, 원높) - 8) 왼 = Math.max(왼, b.right + 12); } x1 = Math.min(x1, Math.max(왼, Math.round(x2 - 원폭))); }
  for (const q of 위것) { const b = 네(q); if (b && b.right > x1 - 8 && b.left < x2 + 8 && b.top < 밑 - 180) 위 = Math.max(위, b.bottom + 12); }
  const 한 = Math.floor(밑 - 위), 낮 = Math.min(224, 한), 높 = Math.round(Math.min(한, Math.max(낮, 원높))); 좁아 ||= 한 < 190; const s = 창.style; s.setProperty('--cw', x2 - x1 + 'px'); s.setProperty('--ch', Math.max(190, 높) + 'px'); 살피기(); s.setProperty('--cr', 오른 + 'px'); s.setProperty('--cb', 카 || 밑 < G.top - 8.5 ? Math.round(G.bottom - 밑) + 'px' : 'calc(100% + 8px)');
}
function 겹침() { const b = 창.getBoundingClientRect(), 숨 = !떠; if (숨) return false; return ['#card', '#lw', '#leg', '#bg1', '#gd1'].some(q => { const r = 네(q); return r && r.right > b.left && r.left < b.right && r.bottom > b.top && r.top < b.bottom; }); }
let 잴; const 다시재 = () => { cancelAnimationFrame(잴); 잴 = requestAnimationFrame(() => { const 전 = 좁아; 재기(); if (전 !== 좁아) 비추기(); 윗줄(); 줄자리(); }); };
const 재는눈 = new ResizeObserver(다시재), 보는것 = new WeakSet, 살피기 = () => { for (const e of [틀, 묶음, 카드, ...[...위것, ...곁것].map(q => document.querySelector(q))]) if (e && !보는것.has(e)) { 보는것.add(e); 재는눈.observe(e); } }; 살피기();   // 나중에 생기는 칸(최신 답사 후기)도 보이는 대로 살핀다
// 휴대폰 자판이 올라오면 창을 자판 바로 위에 맞춘다
const 눈 = window.visualViewport; function 자판() { if (!폰열림 || !눈) return; 서랍.style.setProperty('--kb', Math.max(0, Math.round(innerHeight - 눈.height - 눈.offsetTop)) + 'px'); 서랍.style.setProperty('--vv', Math.round(눈.height) + 'px'); }
눈?.addEventListener('resize', 자판); 눈?.addEventListener('scroll', 자판);

// ── 크기 ── 넓은 화면은 왼쪽 위 모서리를 끌어 폭과 높이를, 휴대폰은 위 손잡이를 끌어 세 단계를 고른다. 이 기기에만 적는다(w, h, s). 화면이 좁아지면 보이는 크기만 줄고 적은 크기는 남는다. 0은 처음 크기(폭 360, 높이 460)
function 크기바꿈(w, h, 적) { 크 = [w, h]; 재기(); if (적) { 크 = [w && 창.offsetWidth, h && 창.offsetHeight]; 적기({ w: 크[0], h: 크[1] }); } }
{
  let 끄 = null; const 글쇠 = { ArrowLeft: [24, 0], ArrowRight: [-24, 0], ArrowUp: [0, 24], ArrowDown: [0, -24], Home: null }, 처음 = () => 크기바꿈(0, 0, true), 알 = () => { 크기글.textContent = 채움(T.크기는, { 폭: 창.offsetWidth, 높이: 창.offsetHeight }); };
  모서리.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); 모서리.setPointerCapture(e.pointerId); 끄 = [e.clientX, e.clientY, 창.offsetWidth, 창.offsetHeight, false]; 모서리.classList.add('on'); });
  모서리.addEventListener('pointermove', e => { if (!끄) return; const x = 끄[0] - e.clientX, y = 끄[1] - e.clientY; if (끄[4] ||= Math.hypot(x, y) > 2) 크기바꿈(끄[2] + x, 끄[3] + y); });
  const 놓음 = () => { if (!끄) return; const 옮김 = 끄[4]; 끄 = null; 모서리.classList.remove('on'); if (옮김) 크기바꿈(...크, true); }; for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) 모서리.addEventListener(k, 놓음);
  모서리.addEventListener('dblclick', 처음); 모서리.addEventListener('click', e => { if (!e.detail) { 처음(); 알(); } });
  모서리.addEventListener('keydown', e => { if (!(e.key in 글쇠) || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault(); const d = 글쇠[e.key]; d ? 크기바꿈(d[0] ? 창.offsetWidth + d[0] : 크[0], d[1] ? 창.offsetHeight + d[1] : 크[1], true) : 처음(); 알(); });
  // 휴대폰: 끄는 동안 손가락을 따르고, 놓으면 가까운 단계에 선다(빠르게 밀면 그쪽 다음 단계). 끌지 않고 누르기만 해도 다음 단계로 간다
  let 잡 = null; const 단계 = n => { 서랍.dataset.s = n; 손잡이.setAttribute('aria-valuenow', n); 손잡이.setAttribute('aria-valuetext', T.단계[n - 1]); }, 고름단계 = n => { n = Math.max(1, Math.min(3, n)); 서랍.classList.add('sn'); 단계(n); 서랍.style.removeProperty('--dh'); 적기({ s: n }); setTimeout(() => 서랍.classList.remove('sn'), 260); };
  const 높이들 = () => { const D = innerHeight, v = 눈?.height || D, 둘 = Math.min(D * .72, 560); return [Math.min(Math.max(D * .44, 280), 둘), 둘, v - 48].map(x => Math.min(x, v - 12)); }, 지금 = () => +서랍.dataset.s;
  손잡이.addEventListener('pointerdown', e => { if (e.button) return; 손잡이.setPointerCapture(e.pointerId); 잡 = { y: e.clientY, h: 서랍.offsetHeight, 옮김: false, 끝: [[e.timeStamp, e.clientY]] }; 손잡이.classList.add('on'); });
  손잡이.addEventListener('pointermove', e => { if (!잡 || !(잡.옮김 ||= Math.abs(e.clientY - 잡.y) > 4)) return; const H = 높이들(); 잡.끝 = [...잡.끝, [e.timeStamp, e.clientY]].slice(-5); 서랍.style.setProperty('--dh', Math.max(H[0] - 24, Math.min(H[2], 잡.h + 잡.y - e.clientY)) + 'px'); });
  const 뗌 = e => { if (!잡) return; const z = 잡; 잡 = null; 손잡이.classList.remove('on'); if (!z.옮김) return; const H = 높이들(), [[t0, y0], [t1, y1]] = [z.끝[0], z.끝.at(-1)], 빠르기 = e.timeStamp - t1 > 80 ? 0 : (y0 - y1) / Math.max(1, t1 - t0), 갈 = 서랍.offsetHeight + 빠르기 * 160; let n = 0; H.forEach((x, i) => { if (Math.abs(x - 갈) < Math.abs(H[n] - 갈)) n = i; }); 막클릭 = true; setTimeout(() => { 막클릭 = false; }); 고름단계(n + 1); }; let 막클릭 = false;
  for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) 손잡이.addEventListener(k, 뗌);
  손잡이.addEventListener('click', () => 막클릭 || 고름단계(지금() % 3 + 1)); 손잡이.addEventListener('keydown', e => { const n = { ArrowUp: 지금() + 1, ArrowRight: 지금() + 1, ArrowDown: 지금() - 1, ArrowLeft: 지금() - 1, Home: 1, End: 3 }[e.key]; if (n == null) return; e.preventDefault(); 고름단계(n); });
  단계([1, 2, 3].includes(기억.s) ? 기억.s : 2);
}

// ── 말의 목록 ──
let 말들 = [], 더 = false, 받음 = false, 쉼 = false, 새말 = false, 열린줄 = 0;
const 한국날 = () => Math.floor((Date.now() / 1000 + 32400) / 86400), 내계정 = () => I.열쇠()?.user ?? null, 내말 = m => (기억.mine || []).includes(m.id) || m.u != null && m.u === 내계정();
const 날이름 = d => { const 차 = 한국날() - d; if (차 <= 0) return T.오늘; if (차 === 1) return T.어제; const t = new Date(d * 864e5), 해 = t.getUTCFullYear() !== new Date(한국날() * 864e5).getUTCFullYear(); return new Intl.DateTimeFormat(언 || 'ko', { timeZone: 'UTC', month: 'long', day: 'numeric', weekday: 'long', ...(해 && { year: 'numeric' }) }).format(t); };
const 밑인가 = () => 목록.scrollHeight - 목록.scrollTop - 목록.clientHeight < 40; function 맨아래() { 목록.scrollTop = 목록.scrollHeight; 아래로.hidden = true; 붙 = true; 앞크 = 말크(); 윗줄(); }
// 말 칸의 크기가 바뀌어도(창 끌기, 자판, 쓰는 칸이 늘 때, 화면 돌리기) 읽던 자리를 붙든다. 맨 아래를 보고 있었으면 맨 아래에, 올려 보고 있었으면 아래 끝에 걸린 말을 그 자리에
let 붙 = true, 닻 = null, 앞크 = ''; const 말크 = () => 목록.clientWidth + '|' + 목록.clientHeight;
function 닻내림() { 앞크 = 말크(); 닻 = null; if (붙 = 밑인가()) return; const 끝 = 목록.getBoundingClientRect().bottom; for (let e = 목록.lastElementChild; e; e = e.previousElementSibling) { const b = e.getBoundingClientRect(); if (b.top < 끝) { 닻 = [e, b.bottom - 끝]; break; } } }
new ResizeObserver(() => { if (!떠 || !목록.clientHeight || 앞크 === 말크()) return; 앞크 = 말크(); if (붙) 맨아래(); else if (닻?.[0].isConnected) 목록.scrollTop += 닻[0].getBoundingClientRect().bottom - 목록.getBoundingClientRect().bottom - 닻[1]; 윗줄(); 줄자리(); }).observe(목록);
목록.addEventListener('scroll', () => { if (앞크 === 말크()) 닻내림(); if (밑인가()) 아래로.hidden = true; 윗줄(); 줄자리(); }, { passive: true });
// 맨 위에 글자가 반만 걸치지 않게 한다. 맨 아래에 서 있을 때는 걸친 글줄을 통째로 가리고, 위로 올려 볼 때는 위쪽을 옅게 한다
function 윗줄() {
  let 가림 = 0, 옅게 = 0; if (목록.scrollTop > 1) { if (목록.scrollHeight - 목록.scrollTop - 목록.clientHeight > 2) 옅게 = 14; else {
    const 위 = 목록.getBoundingClientRect().top, 줄 = [...목록.children].find(e => e.getBoundingClientRect().bottom > 위 + .5), b = 줄?.getBoundingClientRect(); if (b && b.top < 위 - .5) { const 말줄 = 줄.dataset.id, 글높 = parseFloat(getComputedStyle(목록).lineHeight), 밑여백 = parseFloat(getComputedStyle(줄).paddingBottom), 남 = b.bottom - 밑여백 - 위; 가림 = !말줄 ? b.bottom - 위 : 남 <= 0 ? 0 : 남 % 글높; if (글높 - 가림 < 1.5) 가림 = 0; } } }
  목록.style.setProperty('--ct-t', 가림.toFixed(1) + 'px'); 목록.style.setProperty('--ct-f', 옅게 + 'px');
}
// 사진으로 나오기로 고른 회원의 사진 번호. 같은 사진은 브라우저가 한 번만 받는다. 못 받으면(숨김, 뺌) 등급 그림으로 바꾼다
let 얼굴들 = {}; const 못받음 = new Set, 얼굴 = (p, 대신) => { if (!p || 못받음.has(p)) return 대신; const i = el('img', { className: 'ct-g ct-ph', alt: '', width: 20, height: 20, decoding: 'async', referrerPolicy: 'no-referrer', onerror: () => { 못받음.add(p); i.replaceWith(대신); } }); i.src = I.사진(p); return i; };
const 얼굴담기 = m => { const L = m.list || [m.m]; for (const x of L) if (x?.u != null) { if (m.f?.[x.u]) 얼굴들[x.u] = m.f[x.u]; else delete 얼굴들[x.u]; } };
/** 이름표. 회원은 작은 등급 그림(고르면 사진)과 굵은 이름, 아니면 이름의 첫 글자를 넣은 동그라미와 굵은 이름. 등급 이름은 화면을 읽어 주는 기기에만 준다. 색으로 가르지 않는다 */
const 첫글자 = 이름 => { const s = el('span', { className: 'ct-i', 'aria-hidden': 'true' }); s.innerHTML = '<svg viewBox="0 0 20 20"><text x="10" y="14" text-anchor="middle"></text></svg>'; s.querySelector('text').textContent = [...이름][0].toUpperCase(); return s; };   // 글줄 높이는 브라우저마다 1px씩 달라 글자를 좌표로 앉힌다
function 이름표(이름, 점, 누르면, 사) {
  if (점 == null) return [첫글자(이름), el('span', { className: 'ct-u' }, 이름)];
  const g = I.등급(점, 20);
  g.그림?.setAttribute('title', g.이름); return [얼굴(사, g.그림 || el('span', { className: 'ct-g ct-g0', 'aria-hidden': true })), 누르면 ? 단추(이름, 누르면, 'ct-u ct-uu') : el('span', { className: 'ct-u ct-uu' }, 이름), el('span', { className: 'ct-v' }, g.이름)];
}
function 한줄(m) {
  const 회 = m.u != null, 줄 = el('li', { 'data-id': m.id, className: (회 ? 'mem' : '') + (내말(m) ? ' me' : '') + (열린줄 === m.id ? ' on' : '') });
  줄.append(el('div', { className: 'ct-p' }, el('span', { className: 'ct-a' }, 이름표(m.n || T.회원, 회 ? m.s ?? 0 : null, 회 && (() => 잠깐비키고(() => I.사람누름(m.u))), 얼굴들[m.u])), ' ', el('span', { className: 'ct-o' }, m.b)), 단추('', () => 줄메뉴(m), 'ct-q', { 'aria-label': 채움(T.메뉴, { 이름: m.n || T.회원 }), 'aria-haspopup': 'dialog', 'aria-expanded': 열린줄 === m.id, tabIndex: -1 }));   // 눈에는 보이지 않고, 글쇠와 화면 읽기로만 닿는 단추
  return 줄;
}
function 그리기() {
  if (!떠) return; const 밑 = 밑인가(), 앞높 = 목록.scrollHeight - 목록.scrollTop, 초 = 목록.contains(document.activeElement), 초줄 = document.activeElement?.matches('.ct-q') && document.activeElement.closest('li').dataset.id; let d = 0; const 줄 = [];
  if (더) 줄.push(el('li', { className: 'ct-j' }, 단추(T.더, () => { if (ws?.readyState === 1 && 말들[0]) ws.send(JSON.stringify({ t: 'old', before: 말들[0].id })); }, 'ct-t')));
  for (const m of 말들) { if (m.d !== d) 줄.push(el('li', { className: 'ct-y' }, el('span', {}, 날이름(d = m.d)))); 줄.push(한줄(m)); }
  목록.replaceChildren(...줄); if (초 && !목록.contains(document.activeElement)) (초줄 && 줄찾기(초줄)?.querySelector('.ct-q') || 목록).focus({ preventScroll: true });
  밑 ? 맨아래() : 목록.scrollTop = 목록.scrollHeight - 앞높; 닻내림(); 윗줄(); 닿는줄(); 줄자리(); 쓰는칸(); 봤음();
}
function 새줄(m) {   // 하나 더해질 때는 그 줄만 붙인다
  if (말들.some(x => x.id === m.id)) return; const 앞 = 말들.at(-1), 밑 = 밑인가(); 말들.push(m); if (말들.length > C.남김) 말들 = 말들.slice(-C.남김); if (!떠 || !앞 || 앞.id > m.id) { 말들.sort((a, b) => a.id - b.id); return 그리기(); }
  if (앞.d !== m.d) 목록.append(el('li', { className: 'ct-y' }, el('span', {}, 날이름(m.d)))); 목록.append(한줄(m)); 밑 || 내말(m) ? 맨아래() : 아래로.hidden = false; 닿는줄(); 줄자리(); 봤음();
}
// 안 본 새 말이 있는 동안만 「채팅」 글씨 바로 옆에 붉은 느낌표가 살짝살짝 뛴다(움직임은 채팅.css). 창을 열어 보면 사라지고, 본 뒤에 또 새 말이 와야 다시 나온다
let 안본 = []; const 본번 = () => 읽().seen ?? -1;
function 새말표() { 새말 = !떠 && 안본.length > 0; 여닫이.classList.toggle('new', 새말); if (!떠) 여닫이.setAttribute('aria-label', T.열기 + (새말 ? '. ' + T.새말 : '')); }
function 새말옴(id) { if (id > 본번() && !안본.includes(id)) 안본.push(id); 새말표(); }
addEventListener('storage', e => { if (e.key === 칸) { 안본 = 안본.filter(i => i > 본번()); 새말표(); } });   // 다른 탭에서 이미 봤으면 여기서도 사라진다
function 봤음() { const id = 말들.at(-1)?.id; if (떠) { if (id > 본번()) 적기({ seen: id }); 안본 = []; } 새말표(); }
// ── 말 하나의 작은 창 ── 말을 누르면 그 말 바로 아래(자리가 없으면 위)에 뜬다. 남의 말=신고, 내 말=지우기. 평소에는 아무 표시도 없다
// 글쇠: 목록에서 Tab 으로 마지막 말에 닿고, 위아래 화살표로 옮기고, Enter 로 열고, Esc 로 닫는다
const 줄찾기 = id => 목록.querySelector(`[data-id="${id}"]`), 닿는줄 = 고른 => { const L = [...목록.querySelectorAll('.ct-q')]; 고른 ??= L.find(b => b === document.activeElement) || L.at(-1); for (const b of L) b.tabIndex = b === 고른 ? 0 : -1; };
목록.addEventListener('click', e => { const 줄 = e.target.closest('li[data-id]'), 골 = getSelection(); if (!줄 || e.target.closest('button') || !골.isCollapsed && 목록.contains(골.anchorNode)) return; const m = 말들.find(x => x.id === +줄.dataset.id); m && 줄메뉴(m); });
목록.addEventListener('keydown', e => { const 쪽 = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!쪽 || !e.target.matches('.ct-q')) return; e.preventDefault(); const L = [...목록.querySelectorAll('.ct-q')], b = L[L.indexOf(e.target) + 쪽]; if (b) { 닿는줄(b); b.focus({ preventScroll: true }); b.closest('li').scrollIntoView({ block: 'nearest' }); } });
document.addEventListener('pointerdown', e => { if (열린줄 && !줄창.contains(e.target) && !(e.target.closest?.('.ct-l li[data-id]') && !e.target.closest('button'))) 줄닫기(); }, true);
function 줄메뉴(m) {
  if (열린줄 === m.id) return 줄닫기(); 줄닫기(); 열린줄 = m.id; const 줄 = 줄찾기(m.id); 줄?.classList.add('on'); 줄?.querySelector('.ct-q').setAttribute('aria-expanded', true);
  const 담 = (...k) => { 줄창.replaceChildren(...k); 줄자리(); (줄창.querySelector('button') || 줄창).focus({ preventScroll: true }); }, 한 = t => 열린줄 === m.id && 담(el('p', { role: 'status' }, t)), 닫 = () => 단추(T.취소, () => 줄닫기());
  const 신고 = () => 담(el('p', {}, T.신고묻기), ...T.신고까닭.map((t, i) => 단추(t, async () => { 줄창.querySelectorAll('button').forEach(b => b.disabled = true); try { await I.부름('/api/chat/report', { 보냄: { id: m.id, reason: i + 1 } }); 한(T.신고마침); } catch (e) { 한(오류(e.code, e.after)); } })), 닫());
  줄창.setAttribute('aria-label', 채움(T.메뉴, { 이름: m.n || T.회원 })); 줄창.hidden = false; 내말(m) ? 담(el('p', {}, T.지우기묻기), 단추(T.지우기, () => 지우기(m, 한), 'go'), 닫()) : 담(단추(T.신고, 신고));
}
function 줄닫기() { if (!열린줄) return; const 줄 = 줄찾기(열린줄), b = 줄?.querySelector('.ct-q'), 안 = 줄창.contains(document.activeElement); 열린줄 = 0; 줄?.classList.remove('on'); b?.setAttribute('aria-expanded', false); if (안 && 떠) { b && 닿는줄(b); (b || 목록).focus({ preventScroll: true }); } 줄창.hidden = true; 줄창.replaceChildren(); }
function 줄자리() {
  if (!열린줄) return; const 줄 = 줄찾기(열린줄); if (!줄) return 줄닫기(); const C = 창.getBoundingClientRect(), M = 목록.getBoundingClientRect(), b = 줄.getBoundingClientRect(); if (b.bottom < M.top + 8 || b.top > M.bottom - 8) return 줄닫기();
  const 위 = M.top - C.top + 2, 밑 = C.height - 8; 줄창.style.maxHeight = 밑 - 위 + 'px'; const h = 줄창.offsetHeight; let y = b.bottom - C.top; if (y + h > 밑) y = b.top - C.top - h; 줄창.style.top = Math.round(Math.max(위, Math.min(y, 밑 - h)) - 창.clientTop) + 'px';
}
const 오류 = (c, after) => 채움(T.오류[c] || T.오류.other, { 분: Math.max(1, Math.ceil((after || 60) / 60)) });

// ── 잇기 ── 화면이 켜져 있는 동안 하나만 잇는다. 창이 닫혀 있으면 목록은 받지 않고 새 말이 왔는지만 안다(온전=false). 열 때 목록을 받는다. 화면이 가려지면 5초 뒤에 끊는다
let 온전 = false, ws = null, 재 = 0, 타 = 0, 맥 = 0, 답 = 0, 끊 = 0, 들어감 = false, 부르는 = null, 대기 = null, 지울 = null;
const 보냄말 = o => ws.send(JSON.stringify(o)), 이을까 = () => !document.hidden && (떠 || 재 < 6);
function 이으려() { clearTimeout(끊); 끊 = 0; if (!ws && !타) 잇기(); }
function 끊으려(ms) { clearTimeout(타); 타 = 0; clearTimeout(끊); 끊 = ms ? setTimeout(() => 놓아(), ms) : 0; if (!ms) 놓아(); }
function 놓아() { const s = ws; ws = null; 들어감 = 온전 = false; clearInterval(맥); clearTimeout(답); if (s) { s.onmessage = s.onclose = s.onerror = null; try { s.close(1000); } catch { } } }
function 다음() { 놓아(); if (!이을까() || 못부름) return 상태(); 재++; clearTimeout(타); 타 = setTimeout(() => { 타 = 0; 이을까() && 잇기(); }, Math.min(60, 2 ** 재) * 1000 * (.75 + Math.random() * .5)); 상태(); }
function 잇기() {
  if (!이을까()) return; if (못부름) { 재 = 9; return 상태(); } let s; try { s = new WebSocket(C.서버주소.replace(/^http/, 'ws') + '/ws?n=' + (떠 ? Math.min(C.남김, 말들.length) : -1)); } catch { return 다음(); }
  ws = s; 상태(); 답 = setTimeout(() => ws === s && 다음(), 15000); s.onclose = () => ws === s && 다음();
  s.onmessage = e => { if (ws !== s) return; clearTimeout(답); if (e.data === 'pong') return; let m; try { m = JSON.parse(e.data); } catch { return; } 받기(m); };
  s.onopen = () => { if (ws !== s) return; 맥 = setInterval(() => { try { s.send('ping'); } catch { } clearTimeout(답); 답 = setTimeout(() => ws === s && 다음(), 15000); }, 50000); };
}
document.addEventListener('visibilitychange', () => { if (document.hidden) 끊으려(5000); else { 재 = 0; 이으려(); } });
addEventListener('pagehide', () => 끊으려(0)); addEventListener('pageshow', e => { if (e.persisted && 이을까()) { 재 = 0; 이으려(); } }); addEventListener('online', () => { if (!ws && 이을까()) { clearTimeout(타); 타 = 0; 재 = 0; 잇기(); } });
function 상태() {   // 채팅 자리에만 짧게 알린다
  const 글 = 쉼 ? T.쉼 : 받음 && ws && ws.readyState === 1 ? '' : 재 > 3 ? T.못이음 : 받음 || 재 ? 재 ? T.끊김 : '' : T.불러옴; if (알림.dataset.t !== 글) { 알림.dataset.t = 글; 알림.replaceChildren(글, ...(글 === T.못이음 && !못부름 ? [' ', 단추(T.다시, () => { clearTimeout(타); 타 = 0; 재 = 1; 잇기(); }, 'ct-t')] : [])); } 알림.hidden = !글; 창.classList.toggle('off', 쉼); 창.classList.toggle('no', 글 === T.못이음 && !받음);
}
function 받기(m) {
  if (m.t === 'off') { 쉼 = true; 말들 = []; 더 = false; if (대기) { 대기 = null; 보내는중(false); } 상태(); return 그리기(); }
  if (m.t === 'at') { 쉼 = false; 재 = 0; 상태(); if (떠) return 보냄말({ t: 're', n: 말들.length }); if (본번() < 0) 적기({ seen: m.id }); 새말옴(m.id); return; }
  if (m.t === 'hi') { 쉼 = false; 받음 = 온전 = true; 재 = 0; 얼굴들 = {}; 얼굴담기(m); 말들 = m.list; 더 = m.more && m.list.length < C.남김; 내것정리(); 상태(); 그리기(); 확인(m.q); return 흘림(); }   // 다시 이었을 때는 통째로 바꾸므로 빠지거나 겹치지 않는다
  if (m.t === 'old') { if (m.before !== 말들[0]?.id) return; 얼굴담기(m); 말들 = [...m.list, ...말들].slice(-C.남김); 더 = m.more && 말들.length < C.남김; 그리기(); return 확인(m.q); }
  if (m.t === 'new') { if (m.k && m.k === 대기?.k) { 적기({ mine: [...(읽().mine || []), m.m.id].slice(-C.남김) }); 대기 = null; 글칸.value = ''; 글높이(); 보내는중(false); 틀림.textContent = ''; } 얼굴담기(m); if (!떠) 새말옴(m.m.id); return 온전 && 새줄(m.m); }
  if (m.t === 'face') { if (m.p) 얼굴들[m.u] = m.p; else delete 얼굴들[m.u]; if (m.u === 내계정()) 내얼굴 = m; 쓰는칸(); return 그리기(); }
  if (m.t === 'del') { 안본 = 안본.filter(i => i !== m.id); 새말표(); 말들 = 말들.filter(x => x.id !== m.id); if (열린줄 === m.id) 줄닫기(); if (지울?.id === m.id) 지울 = null; return 그리기(); }
  if (m.t === 'in') { 들어감 = true; 이름만 = false; 쓰는칸(); if (지울) 보냄말({ t: 'del', id: 지울.id, own: 내표() }); return 흘림(); }
  if (m.t === 'no') {
    if (m.code === 'pass' && (대기 || 지울)) { 적기({ pass: null }); 들어감 = false; const q = 대기 || 지울; if ((q.번 = (q.번 || 0) + 1) < 3) return 들어가기(); m.code = 'other'; }
    if (m.of === 'del') { 지울?.한(오류(m.code)); 지울 = null; } else if (m.of === 'say' || m.of === 'in') 못보냄(m.code, m.after);
  }
}
// 채팅 서버가 회원 별명을 가려 보냈으면(q) 답사 서버에 확인을 부탁하고 다시 받는다. 안 되면 1분 뒤에 한 번씩
let 확인중 = 0; async function 확인(q) { if (!q || 확인중) return; 확인중 = 1; let 됨 = true; try { await I.부름('/api/chat/tidy', { 보냄: {} }); } catch { 됨 = false; } setTimeout(() => { 확인중 = 0; if (ws?.readyState === 1) 보냄말({ t: 're', n: 말들.length }); }, 됨 ? 0 : 60000); }
function 내것정리() { const 첫 = 말들[0]?.id ?? 0, 내 = 읽().mine || [], 남 = 더 ? 내 : 내.filter(i => i >= 첫); if (남.length !== 내.length) 적기({ mine: 남 }); }

// ── 쓰기 ──
let 이름바꿈 = false, 이름만 = false, 내얼굴 = null; const 표주인 = () => { const u = 내계정(); return u != null ? 'm' + u : 'g' + (기억.n || ''); };
function 쓰는칸() {
  const 회 = 내계정() != null, 닉필요 = !회 && (이름바꿈 || !기억.n); 닉칸.hidden = !닉필요; 이름줄.hidden = 닉필요;
  const 이름 = 회 ? I.나()?.nick || 기억.mn : 기억.n, 점 = 회 ? I.나()?.score ?? null : null, 사 = !회 ? null : 내얼굴?.u === 내계정() ? 내얼굴.p : I.나()?.cpic, 꼴 = [회, 이름, 점, 사].join('|'); if (이름줄.dataset.k === 꼴) return; 이름줄.dataset.k = 꼴;
  이름줄.replaceChildren(...(닉필요 ? [] : 회 ? [el('span', { className: 'ct-a', title: 이름 || T.회원 }, 이름표(이름 || T.회원, 점 ?? 0, null, 사))] : [단추(이름, () => { 이름바꿈 = true; 닉칸.value = 기억.n || ''; 쓰는칸(); 닉칸.focus(); }, 'ct-t', { title: T.바꾸기, 'aria-label': 이름 + '. ' + T.바꾸기 })]));
}
const 글높이 = () => { 글칸.style.height = 'auto'; 글칸.style.height = Math.min(84, 글칸.scrollHeight + 2) + 'px'; }, 셈 = s => [...s].length;
글칸.addEventListener('input', () => { 글높이(); const n = 셈(글칸.value); 틀림.textContent = n > C.글자 ? 오류('long') + ` (${n})` : ''; });
글칸.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); 쓰기.requestSubmit(); } });
닉칸.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); 글칸.focus(); } });
document.addEventListener('focusin', () => { if (떠) 쓰는칸(); });   // 다른 창에서 로그인하거나 별명을 바꾸고 돌아온 때
쓰기.addEventListener('focusin', () => { const 밑 = 밑인가(); 쓰는칸(); if (밑) 맨아래(); setTimeout(자판, 250); });
const 보내는중 = v => { 보냄.disabled = v; 글칸.readOnly = v; 창.setAttribute('aria-busy', v); };
function 못보냄(c, after) { const 닉 = /nick/.test(c); 대기 = null; 보내는중(false); 틀림.textContent = 오류(c, after); if (닉) { 이름바꿈 = true; 쓰는칸(); 닉칸.focus(); } else if (창.contains(document.activeElement)) 글칸.focus(); }
let 앞말 = null;   // 답을 못 받은 글을 같은 말로 다시 보내면 같은 번호를 쓴다. 서버가 한 번만 적는다
쓰기.addEventListener('submit', e => {
  e.preventDefault(); if (대기) return; const body = 글칸.value.trim(); if (!body) { 틀림.textContent = 오류('empty'); return 글칸.focus(); } if (셈(body) > C.글자) return 못보냄('long');
  if (!닉칸.hidden) { const n = 닉칸.value.trim(); if (!n) { 틀림.textContent = 오류('nick_bad'); return 닉칸.focus(); } if (n !== 기억.n) { 적기({ pass: null }); 들어감 = false; } 새닉 = n; }
  틀림.textContent = ''; 대기 = { k: 앞말?.body === body ? 앞말.k : 번호(), body, 끝: Date.now() + 40000 }; 앞말 = 대기; 보내는중(true); 흘림(); const q = 대기; setTimeout(() => 대기 === q && 못보냄('other'), 40000);
});
let 새닉 = null;
function 흘림() { if (!대기 || !ws || ws.readyState !== 1 || !받음) return; if (!들어감 || 표계정 !== 내계정()) return 들어가기(); 보냄말({ t: 'say', k: 대기.k, body: 대기.body, own: 내표() }); clearTimeout(답); 답 = setTimeout(() => 대기 && ws && 다음(), 12000); }
let 표계정; async function 들어가기() {
  if (부르는) return; const u = 내계정(), 닉 = u != null ? null : 새닉 || 기억.n;
  if (u == null && !닉) return 대기 && 못보냄('nick_bad');
  let pass = !새닉 && 기억.pass && 기억.pu === 표주인() && 기억.exp - 60 > Date.now() / 1000 ? 기억.pass : null;
  if (!pass) { 부르는 = true; try { const r = await I.부름('/api/chat/pass', { 보냄: u != null ? {} : { nick: 닉 } }); if (u == null) { 이름바꿈 = false; 새닉 = null; 적기({ n: r.nick, pass: r.pass, exp: r.exp, pu: 'g' + r.nick }); } else 적기({ mn: r.nick, pass: r.pass, exp: r.exp, pu: 'm' + u }); pass = r.pass; 쓰는칸(); } catch (e) { 부르는 = null; if (지울) { 지울.한(오류(e.code, e.after)); 지울 = null; } if (대기) 못보냄(e.code, e.after); return; } 부르는 = null; }
  표계정 = u; if (ws?.readyState === 1) 보냄말({ t: 'in', pass });
}
function 지우기(m, 한) { if (!ws || ws.readyState !== 1) return 한(오류('other')); 지울 = { id: m.id, 한 }; if ((기억.mine || []).includes(m.id)) return 보냄말({ t: 'del', id: m.id, own: 내표() }); 들어감 && 표계정 === 내계정() ? 보냄말({ t: 'del', id: m.id, own: 내표() }) : 들어가기(); }

비킴 = 카드열림(); 놓기();

})();
