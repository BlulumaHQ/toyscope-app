/* ToyScope: 1-minute guided tour + "?" help on every page.
   Shown once to every signed-in user who hasn't seen it (incl. people who joined before this existed). */
(function () {
  const TOUR_KEY = 'tour1';
  const TT = {
    en: { hiT: 'Welcome to ToyScope', hiP: 'Take a 1-minute tour of the 6 things you’ll use most.', start: 'Start the tour (1 min)', skip: 'Skip for now', step: 'Tour', next: 'Next', prev: 'Back', done: 'Done', skipT: 'Skip',
      s1t: 'Explore', s1p: 'Showcase is what collectors are proud of. Marketplace is everything for sale. Browsing and contacting sellers is always free.',
      s2t: 'Scan any toy', s2p: 'Point your camera at a toy. You get its name in the original language, the value by condition and buying tips.',
      s3t: 'Saved', s3p: 'Every scan is kept here. Make folders by series or wish list, so you can find things again.',
      s4t: 'Your page', s4p: 'Post photos of your collection to show off, and list toys for sale. Post 1 photo to lock in your Founder offer.',
      s5t: 'Activity', s5p: 'Likes, comments and messages from buyers show up here.',
      s6t: 'Settings & help', s6p: 'Language, currency, theme and Add to Home Screen live here. Tap “?” at the top of any page for tips.',
      endT: 'You’re all set', endP: 'Tap “?” at the top of any page to see tips or replay this tour.', endB: 'Start scanning',
      helpT: 'How this page works', replay: 'Replay the 1-minute tour', tipAgain: 'Show this page’s tip again', support: 'Contact support', install: 'Add ToyScope to Home Screen', later: 'Tap “?” at the top of any page to replay the tour' },
    zh: { hiT: '歡迎來到 ToyScope', hiP: '花 1 分鐘看 6 個最常用的功能。', start: '開始導覽（1 分鐘）', skip: '先跳過', step: '導覽', next: '下一步', prev: '上一步', done: '完成', skipT: '跳過',
      s1t: '探索', s1p: 'Showcase 是收藏家的得意收藏，Marketplace 是所有出售中的玩具。瀏覽和聯絡賣家都免費。',
      s2t: '掃描任何玩具', s2p: '用相機對準玩具，就會知道它的原文名稱、各品相的價值和購買注意事項。',
      s3t: '已儲存', s3p: '每次掃描都會存在這裡。可以依系列或願望清單建立資料夾，之後好找。',
      s4t: '我的頁面', s4p: '上傳收藏照片來展示，也可以刊登出售。上傳 1 張照片就能鎖定你的 Founder 優惠。',
      s5t: '動態', s5p: '按讚、留言和買家的訊息都會出現在這裡。',
      s6t: '設定與幫助', s6p: '語言、幣值、主題和加到主畫面都在這裡。任何一頁上方的「?」都可以看提示。',
      endT: '準備好了', endP: '任何一頁上方的「?」都可以看提示，或重看這個導覽。', endB: '開始掃描',
      helpT: '這一頁怎麼用', replay: '重看 1 分鐘導覽', tipAgain: '重看這一頁的提示', support: '聯絡客服', install: '把 ToyScope 加到主畫面', later: '之後可以按任何一頁上方的「?」重看導覽' },
    'zh-Hans': { hiT: '欢迎来到 ToyScope', hiP: '花 1 分钟看 6 个最常用的功能。', start: '开始导览（1 分钟）', skip: '先跳过', step: '导览', next: '下一步', prev: '上一步', done: '完成', skipT: '跳过',
      s1t: '探索', s1p: 'Showcase 是收藏家的得意收藏，Marketplace 是所有在售的玩具。浏览和联系卖家都免费。',
      s2t: '扫描任何玩具', s2p: '用相机对准玩具，就会知道它的原文名称、各品相的价值和购买注意事项。',
      s3t: '已保存', s3p: '每次扫描都会保存在这里。可以按系列或愿望清单建文件夹，之后好找。',
      s4t: '我的主页', s4p: '上传收藏照片来展示，也可以发布出售。上传 1 张照片就能锁定你的 Founder 优惠。',
      s5t: '动态', s5p: '点赞、评论和买家的消息都会出现在这里。',
      s6t: '设置与帮助', s6p: '语言、币值、主题和添加到主屏幕都在这里。任何一页上方的「?」都可以看提示。',
      endT: '准备好了', endP: '任何一页上方的「?」都可以看提示，或重看这个导览。', endB: '开始扫描',
      helpT: '这一页怎么用', replay: '重看 1 分钟导览', tipAgain: '重看这一页的提示', support: '联系客服', install: '把 ToyScope 添加到主屏幕', later: '之后可以点任何一页上方的「?」重看导览' },
    ja: { hiT: 'ToyScope へようこそ', hiP: 'よく使う 6 つの機能を 1 分で紹介します。', start: 'ツアーを始める（1 分）', skip: 'あとで', step: 'ツアー', next: '次へ', prev: '戻る', done: '完了', skipT: 'スキップ',
      s1t: '見つける', s1p: 'Showcase はコレクターの自慢のコレクション、Marketplace は販売中のすべてのおもちゃです。閲覧と出品者への連絡は無料です。',
      s2t: 'おもちゃをスキャン', s2p: 'カメラを向けるだけで、原語の名前、状態別の価格、購入時の注意がわかります。',
      s3t: '保存済み', s3p: 'スキャンはすべてここに残ります。シリーズや欲しい物リストでフォルダ分けできます。',
      s4t: 'マイページ', s4p: 'コレクションの写真を投稿したり、出品したりできます。写真を 1 枚投稿すると Founder 特典が確定します。',
      s5t: 'アクティビティ', s5p: 'いいね、コメント、購入希望者からのメッセージがここに届きます。',
      s6t: '設定とヘルプ', s6p: '言語、通貨、テーマ、ホーム画面への追加はここから。各ページ上の「?」でヒントを見られます。',
      endT: '準備完了', endP: '各ページ上の「?」でヒントを見たり、このツアーをもう一度見たりできます。', endB: 'スキャンを始める',
      helpT: 'このページの使い方', replay: '1 分ツアーをもう一度見る', tipAgain: 'このページのヒントをもう一度', support: 'サポートに連絡', install: 'ホーム画面に追加', later: '各ページ上の「?」からいつでもツアーを見られます' },
    ko: { hiT: 'ToyScope에 오신 것을 환영합니다', hiP: '가장 많이 쓰는 6가지 기능을 1분 만에 둘러보세요.', start: '둘러보기 시작 (1분)', skip: '나중에', step: '둘러보기', next: '다음', prev: '이전', done: '완료', skipT: '건너뛰기',
      s1t: '둘러보기', s1p: 'Showcase는 컬렉터들의 자랑 컬렉션, Marketplace는 판매 중인 모든 장난감입니다. 둘러보기와 판매자 연락은 무료입니다.',
      s2t: '장난감 스캔', s2p: '카메라를 대면 원어 이름, 상태별 가치, 구매 팁을 알려 드립니다.',
      s3t: '저장됨', s3p: '모든 스캔이 여기에 저장됩니다. 시리즈나 위시리스트별로 폴더를 만들 수 있어요.',
      s4t: '내 페이지', s4p: '컬렉션 사진을 올려 자랑하고 판매 글도 올릴 수 있습니다. 사진 1장을 올리면 Founder 혜택이 확정됩니다.',
      s5t: '활동', s5p: '좋아요, 댓글, 구매자 메시지가 여기에 표시됩니다.',
      s6t: '설정과 도움말', s6p: '언어, 통화, 테마, 홈 화면 추가는 여기에서. 각 페이지 위의 “?”를 누르면 팁을 볼 수 있어요.',
      endT: '준비 완료', endP: '각 페이지 위의 “?”에서 팁을 보거나 둘러보기를 다시 볼 수 있습니다.', endB: '스캔 시작',
      helpT: '이 페이지 사용법', replay: '1분 둘러보기 다시 보기', tipAgain: '이 페이지 팁 다시 보기', support: '고객지원 문의', install: '홈 화면에 추가', later: '각 페이지 위의 “?”에서 언제든 다시 볼 수 있어요' },
    fr: { hiT: 'Bienvenue sur ToyScope', hiP: 'Découvrez en 1 minute les 6 fonctions que vous utiliserez le plus.', start: 'Commencer la visite (1 min)', skip: 'Plus tard', step: 'Visite', next: 'Suivant', prev: 'Retour', done: 'Terminer', skipT: 'Passer',
      s1t: 'Découvrir', s1p: 'Showcase montre les collections dont les collectionneurs sont fiers. Marketplace regroupe tout ce qui est à vendre. Parcourir et contacter un vendeur est toujours gratuit.',
      s2t: 'Scanner un jouet', s2p: 'Visez un jouet avec l’appareil photo : vous obtenez son nom d’origine, sa valeur selon l’état et des conseils d’achat.',
      s3t: 'Enregistrés', s3p: 'Chaque scan est gardé ici. Créez des dossiers par série ou liste d’envies.',
      s4t: 'Votre page', s4p: 'Publiez des photos de votre collection et mettez des jouets en vente. Publiez 1 photo pour garantir votre offre Founder.',
      s5t: 'Activité', s5p: 'Les j’aime, commentaires et messages d’acheteurs apparaissent ici.',
      s6t: 'Réglages et aide', s6p: 'Langue, devise, thème et ajout à l’écran d’accueil sont ici. Touchez « ? » en haut de chaque page pour des conseils.',
      endT: 'C’est prêt', endP: 'Touchez « ? » en haut de chaque page pour des conseils ou revoir cette visite.', endB: 'Commencer à scanner',
      helpT: 'Comment utiliser cette page', replay: 'Revoir la visite d’1 minute', tipAgain: 'Revoir le conseil de cette page', support: 'Contacter le support', install: 'Ajouter à l’écran d’accueil', later: 'Touchez « ? » en haut de chaque page pour revoir la visite' },
    es: { hiT: 'Bienvenido a ToyScope', hiP: 'Conoce en 1 minuto las 6 funciones que más usarás.', start: 'Empezar el recorrido (1 min)', skip: 'Ahora no', step: 'Recorrido', next: 'Siguiente', prev: 'Atrás', done: 'Listo', skipT: 'Saltar',
      s1t: 'Descubrir', s1p: 'Showcase muestra las colecciones de los coleccionistas. Marketplace reúne todo lo que está en venta. Ver y contactar a vendedores siempre es gratis.',
      s2t: 'Escanea cualquier juguete', s2p: 'Apunta la cámara a un juguete y verás su nombre original, su valor según el estado y consejos de compra.',
      s3t: 'Guardados', s3p: 'Cada escaneo se guarda aquí. Crea carpetas por serie o lista de deseos.',
      s4t: 'Tu página', s4p: 'Publica fotos de tu colección y pon juguetes en venta. Publica 1 foto para asegurar tu oferta Founder.',
      s5t: 'Actividad', s5p: 'Aquí aparecen los me gusta, comentarios y mensajes de compradores.',
      s6t: 'Ajustes y ayuda', s6p: 'Idioma, moneda, tema y añadir a la pantalla de inicio están aquí. Toca «?» arriba en cualquier página para ver consejos.',
      endT: 'Todo listo', endP: 'Toca «?» arriba en cualquier página para ver consejos o repetir este recorrido.', endB: 'Empezar a escanear',
      helpT: 'Cómo usar esta página', replay: 'Repetir el recorrido de 1 minuto', tipAgain: 'Ver de nuevo el consejo de esta página', support: 'Contactar soporte', install: 'Añadir a la pantalla de inicio', later: 'Toca «?» arriba en cualquier página para repetir el recorrido' }
  };
  const tt = k => (TT[S.lang] || TT.en)[k] || TT.en[k] || k;
  // per-page tips (en + zh family; other languages fall back to English)
  const HELP = {
    explore: { en: ['Switch between Showcase and Marketplace at the top', 'Search by toy name, series or collector', 'Tap the big Scan button to check a toy’s value'], zh: ['上方可以切換 Showcase 和 Marketplace', '可以搜尋玩具名稱、系列或收藏家', '按中間的大掃描鍵查玩具價值'] },
    saved: { en: ['Recent scans are kept automatically', 'Make folders by series, brand or wish list', 'Tap an item to sell it or move it to another folder'], zh: ['最近的掃描會自動保留', '可以依系列、品牌或願望清單建立資料夾', '點一件收藏可以刊登出售或移到其他資料夾'] },
    notifs: { en: ['Likes, comments and new followers show here', 'Buyer messages arrive here and by email'], zh: ['按讚、留言和新粉絲都在這裡', '買家的訊息會出現在這裡，也會寄 email 給你'] },
    me: { en: ['Tap your photo to change it', 'Post photos to show off your collection', 'Post 1 photo to lock in your Founder offer', 'Settings is the gear icon at the top'], zh: ['點大頭照可以更換', '上傳照片來展示你的收藏', '上傳 1 張照片就能鎖定 Founder 優惠', '右上角齒輪是設定'] },
    result: { en: ['The name in the original language helps you search Japanese and Korean shops', 'Value by condition shows what other conditions sell for', 'Save it to a folder, or tap Sell to list it'], zh: ['原文名稱可以拿去日本、韓國的網站搜尋', '各品相價格告訴你其他品相大概賣多少', '可以存到資料夾，或按「出售」刊登'] },
    settings: { en: ['Change language, currency and theme here', 'Add ToyScope to your Home Screen for one-tap access'], zh: ['語言、幣值、主題都在這裡改', '加到主畫面，之後一鍵打開'] },
    item: { en: ['Tap Contact to message the seller through ToyScope', 'Prices show in your currency'], zh: ['按「聯絡」透過 ToyScope 傳訊息給賣家', '價格會換算成你的幣值'] }
  };
  const helpFor = s => { const h = HELP[s]; if (!h) return null; const zhLike = S.lang === 'zh' || S.lang === 'zh-Hans'; return zhLike ? h.zh : h.en };

  const STEPS = [
    { go: () => tab('explore'), sel: '#screen .homebar .htabs', k: 1 },
    { go: () => tab('explore'), sel: '.nav .scanbtn', k: 2, round: true },
    { go: () => tab('saved'), sel: '.nav button:nth-child(2)', k: 3 },
    { go: () => tab('me'), sel: ['#screen .pad .row', '#screen .btn.pri', '#screen > .hdr'], k: 4 },
    { go: () => tab('notifs'), sel: '.nav button:nth-child(4)', k: 5 },
    { go: () => tab('me'), sel: ['#screen > .hdr button[aria-label="Settings"]', '#screen > .hdr button.ib:last-child'], k: 6, round: true }
  ];
  let TI = -1;
  function layer() { let o = document.getElementById('tsTour'); if (!o) { o = document.createElement('div'); o.id = 'tsTour'; document.body.appendChild(o) } return o }
  function show() {
    const st = STEPS[TI]; S.sheet = null; st.go();
    setTimeout(() => {
      const sels = [].concat(st.sel); let el = null; for (const q of sels) { el = document.querySelector(q); if (el && el.getBoundingClientRect().width) break; el = null } const o = layer();
      const r = el ? el.getBoundingClientRect() : { left: 40, top: 200, width: 280, height: 60, bottom: 260, right: 320 };
      const pad = 6, x = r.left - pad, y = r.top - pad, w = r.width + pad * 2, h = r.height + pad * 2;
      const vw = innerWidth, vh = innerHeight, below = y + h + 230 < vh;
      const bw = Math.min(340, vw - 32), bx = Math.max(16, Math.min(r.left + r.width / 2 - bw / 2, vw - bw - 16));
      o.innerHTML = `<div class="tsbox" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${st.round ? '24px' : '14px'}"></div>
<div class="tsbub" style="left:${bx}px;width:${bw}px;${below ? `top:${y + h + 14}px` : `bottom:${vh - y + 14}px`}">
<div class="tsrow"><span class="tsstep">${tt('step')} ${TI + 1} / ${STEPS.length}</span><button class="tslink" onclick="TSTour.end()">${tt('skipT')}</button></div>
<b>${tt('s' + st.k + 't')}</b><p>${tt('s' + st.k + 'p')}</p>
<div class="tsrow"><span class="tsdots">${STEPS.map((_, i) => `<i class="${i <= TI ? 'on' : ''}"></i>`).join('')}</span><span>${TI ? `<button class="tsbtn2" onclick="TSTour.prev()">${tt('prev')}</button>` : ''}<button class="tsbtn" onclick="TSTour.next()">${TI === STEPS.length - 1 ? tt('done') : tt('next')}</button></span></div></div>`;
      o.classList.add('on');
    }, 380);
  }
  function finish(completed) {
    TI = -1; const o = layer(); o.classList.remove('on'); o.innerHTML = ''; LS.set(TOUR_KEY, Date.now()); tab('explore');
    if (completed) sheet(() => `<div style="text-align:center;padding:8px 4px 4px"><div class="hl" style="font-size:22px;margin-bottom:6px">${tt('endT')}</div><p class="muted" style="margin-bottom:16px">${tt('endP')}</p><button class="btn pri full" onclick="closeSheet();pickScan()">${tt('endB')}</button></div>`);
    else toast(tt('later'));
  }
  function welcome() {
    sheet(() => `<div style="padding:4px 2px"><img src="/brand/toyscope-logo.svg" alt="ToyScope" style="height:28px;margin-bottom:14px"><div class="hl" style="font-size:22px;margin-bottom:6px">${tt('hiT')}</div><p class="muted" style="margin-bottom:16px">${tt('hiP')}</p><button class="btn pri full" onclick="TSTour.start()">${tt('start')}</button><button class="btn sec2 full" style="margin-top:8px" onclick="TSTour.skip()">${tt('skip')}</button></div>`);
  }
  function help() {
    const s = cur().s; const tips = helpFor(s); const hasTip = typeof COACH !== 'undefined' && COACH[s];
    const li = (txt, on, icn) => `<div class="li" onclick="${on}" style="cursor:pointer"><div class="ic">${ic(icn, 2)}</div><div class="grow" style="font-size:14.5px">${txt}</div></div>`;
    sheet(() => `<div class="hl" style="font-size:20px;margin:2px 0 10px">${tt('helpT')}</div>${tips ? `<div class="card" style="padding:6px 14px;margin-bottom:12px">${tips.map(x => `<div class="acc"><span style="color:var(--accent)">●</span><span>${esc(x)}</span></div>`).join('')}</div>` : ''}
<div class="list">${li(tt('replay'), 'TSTour.start()', 'bolt')}${hasTip ? li(tt('tipAgain'), `TSTour.tip('${s}')`, 'info') : ''}${typeof installSheet === 'function' ? li(tt('install'), 'closeSheet();installSheet()', 'image') : ''}${li(tt('support'), "closeSheet();go('support')", 'mail')}</div>`);
  }
  window.TSTour = {
    start() { S.sheet = null; TI = 0; show() },
    next() { if (TI >= STEPS.length - 1) return finish(true); TI++; show() },
    prev() { TI = Math.max(0, TI - 1); show() },
    end() { finish(false) },
    skip() { LS.set(TOUR_KEY, Date.now()); closeSheet(); toast(tt('later')) },
    tip(s) { S.tips.delete(s); LS.set('tips', [...S.tips]); closeSheet() },
    help
  };
  // "?" on every page header
  const NOQ = ['welcome', 'onboard', 'scan', 'scanning', 'sell', 'contact', 'newpost'];
  function addQ() {
    const c = cur(); if (NOQ.includes(c.s)) return; const h = document.querySelector('#screen > .hdr') || document.querySelector('#screen > .homebar > .row'); if (!h || h.querySelector('.tsq')) return;
    const b = `<button class="ib tsq" aria-label="Help" onclick="TSTour.help()" style="font-weight:700;font-size:17px">?</button>`;
    const last = h.lastElementChild;
    if (last && last.tagName === 'DIV' && last.style.width === '38px') { last.style.width = 'auto'; last.style.gap = '6px'; last.insertAdjacentHTML('afterbegin', b) }
    else if (last && last.tagName === 'BUTTON' && h.children.length > 1) { if (h.parentNode.classList.contains('homebar')) { const w = document.createElement('span'); w.style.cssText = 'display:flex;gap:6px;align-items:center'; h.insertBefore(w, last); w.insertAdjacentHTML('beforeend', b); w.appendChild(last) } else last.insertAdjacentHTML('beforebegin', b) }
    else h.insertAdjacentHTML('beforeend', `<div style="flex:1"></div>` + b);
  }
  if (typeof coachHTML === 'function') { const _ch = coachHTML; coachHTML = function () { return TI >= 0 ? '' : _ch() } }
  const _render = render;
  render = function (top) { _render(top); try { addQ() } catch (e) { } if (TI >= 0) { const o = document.getElementById('tsTour'); if (o && S.sheet) o.classList.remove('on') } };
  window.addEventListener('resize', () => { if (TI >= 0) show() });
  // Offer the tour once: new users right after onboarding, existing users on their next visit
  function maybeOffer(delay) {
    setTimeout(() => {
      if (LS.get(TOUR_KEY, 0) || TI >= 0) return;
      if (!S.onboarded) return;
      const c = cur().s; if (S.sheet || NOQ.includes(c) || c === 'result' || c === 'support') return maybeOffer(4000);
      welcome();
    }, delay);
  }
  if (typeof finishOnboard === 'function') { const _fo = finishOnboard; finishOnboard = function (skip) { _fo(skip); maybeOffer(900) } }
  render(); maybeOffer(1800);
})();
