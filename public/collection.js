/* Collection progress on the Saved tab and profile. Computed only from the toys the person marked as
   theirs. There is no trusted "complete set" list, so a series total is a goal the person types in. */
(function () {
  const TX = {
    en: { s_h: 'Series progress', s_have: '{n} collected', s_of: '{n}/{goal}', s_set: 'Set goal', s_edit: 'Edit goal', s_all: 'Show all ({n})', s_less: 'Show less', s_note: 'Goals are numbers you set yourself. ToyScope does not know how many toys a full set has.', g_h: 'Goal for this series', g_p: 'How many different toys do you want to collect? You have {n}.', g_ph: 'e.g. 5', g_save: 'Save', g_clear: 'Remove goal', g_bad: 'Enter a whole number from 1 to 999', g_done: 'Goal saved' },
    zh: { s_h: '集套進度', s_have: '已收 {n} 件', s_of: '{n}/{goal}', s_set: '設定目標', s_edit: '改目標', s_all: '顯示全部（{n}）', s_less: '收合', s_note: '目標數字由你自己設定；ToyScope 不知道一整套實際有幾件。', g_h: '這個系列的目標', g_p: '你想收集幾種不同的玩具？目前已收 {n} 件。', g_ph: '例如 5', g_save: '儲存', g_clear: '移除目標', g_bad: '請輸入 1 到 999 的整數', g_done: '目標已儲存' },
    'zh-Hans': { s_h: '集套进度', s_have: '已收 {n} 件', s_of: '{n}/{goal}', s_set: '设定目标', s_edit: '改目标', s_all: '显示全部（{n}）', s_less: '收起', s_note: '目标数字由你自己设定；ToyScope 不知道一整套实际有几件。', g_h: '这个系列的目标', g_p: '你想收集几种不同的玩具？目前已收 {n} 件。', g_ph: '例如 5', g_save: '保存', g_clear: '移除目标', g_bad: '请输入 1 到 999 的整数', g_done: '目标已保存' },
    ja: { s_h: 'シリーズの進み具合', s_have: '{n} 点を収集', s_of: '{n}/{goal}', s_set: '目標を設定', s_edit: '目標を変更', s_all: 'すべて表示（{n}）', s_less: '閉じる', s_note: '目標の数は自分で決めたものです。ToyScope は全種類の数を把握していません。', g_h: 'このシリーズの目標', g_p: '何種類集めたいですか？現在 {n} 点です。', g_ph: '例：5', g_save: '保存', g_clear: '目標を削除', g_bad: '1〜999 の整数を入力してください', g_done: '目標を保存しました' },
    ko: { s_h: '시리즈 진행률', s_have: '{n}개 수집', s_of: '{n}/{goal}', s_set: '목표 설정', s_edit: '목표 수정', s_all: '전체 보기 ({n})', s_less: '접기', s_note: '목표 숫자는 직접 정한 값이에요. ToyScope는 전체 세트의 개수를 알지 못해요.', g_h: '이 시리즈의 목표', g_p: '서로 다른 장난감을 몇 개 모으고 싶으세요? 지금 {n}개예요.', g_ph: '예: 5', g_save: '저장', g_clear: '목표 삭제', g_bad: '1~999 사이의 정수를 입력하세요', g_done: '목표를 저장했어요' },
    fr: { s_h: 'Progression par série', s_have: '{n} dans la collection', s_of: '{n}/{goal}', s_set: 'Fixer un objectif', s_edit: 'Modifier', s_all: 'Tout afficher ({n})', s_less: 'Réduire', s_note: 'Les objectifs sont fixés par vous. ToyScope ne connaît pas le nombre de jouets d’une série complète.', g_h: 'Objectif pour cette série', g_p: 'Combien de jouets différents voulez-vous réunir ? Vous en avez {n}.', g_ph: 'ex. 5', g_save: 'Enregistrer', g_clear: 'Supprimer l’objectif', g_bad: 'Saisissez un nombre entier de 1 à 999', g_done: 'Objectif enregistré' },
    es: { s_h: 'Progreso por serie', s_have: '{n} en tu colección', s_of: '{n}/{goal}', s_set: 'Fijar meta', s_edit: 'Cambiar meta', s_all: 'Ver todas ({n})', s_less: 'Ver menos', s_note: 'Las metas las fijas tú. ToyScope no sabe cuántos juguetes tiene una serie completa.', g_h: 'Meta para esta serie', g_p: '¿Cuántos juguetes distintos quieres reunir? Tienes {n}.', g_ph: 'p. ej. 5', g_save: 'Guardar', g_clear: 'Quitar meta', g_bad: 'Escribe un número entero del 1 al 999', g_done: 'Meta guardada' },
  };
  const tx = (k, v) => { let s = (TX[S.lang] || TX.en)[k] || TX.en[k] || k; Object.entries(v || {}).forEach(([a, b]) => { s = s.split('{' + a + '}').join(b); }); return s; };
  const C = (window.COL = { TX, tx, allSeries: false });

  /* toys the person marked as theirs (sold and archived ones no longer count) */
  C.owned = () => ITEMS.filter((i) => i.owner === 'me' && i.owned && i.status !== 'sold' && i.status !== 'archived');
  const bar = (n, goal) => `<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(n, goal)}"><i style="width:${Math.min(100, Math.round((n / goal) * 100))}%"></i></div>`;
  C.bar = bar;

  /* ---------- series progress ---------- */
  const clean = (s) => String(s || '').replace(/\s*[(（][^)）]*[)）]/g, '').replace(/\s+/g, ' ').trim();
  const goalsKey = () => 'setgoals_' + (USERS.me.uuid || 'local');
  const goals = () => { const g = LS.get(goalsKey(), {}); return g && typeof g === 'object' ? g : {}; };
  C.series = () => {
    const by = new Map(), g = goals();
    C.owned().forEach((i) => {
      const label = clean(i.series);
      if (!label || label === '—') return;
      const key = label.toLowerCase();
      const x = by.get(key) || { key, label, toys: new Set() };
      x.toys.add(String(i.origin || i.name || i.id).trim().toLowerCase()); // two copies of one toy count once
      by.set(key, x);
    });
    return [...by.values()].map((x) => ({ key: x.key, label: x.label, n: x.toys.size, goal: +g[x.key] || 0 }))
      .sort((a, b) => !!b.goal - !!a.goal || b.n - a.n || a.label.localeCompare(b.label));
  };
  C.seriesHTML = () => {
    const all = C.series();
    if (!all.length) return '';
    const list = C.allSeries ? all : all.slice(0, 5);
    return `<div class="sec"><h3>${tx('s_h')}</h3><span class="muted xs">${all.length}</span></div>
 <div class="list">${list.map((x) => `<div class="srow"><div class="row" style="justify-content:space-between;gap:10px"><div class="sname">${esc(x.label)}</div><b class="small" style="flex:none">${x.goal ? tx('s_of', { n: x.n, goal: x.goal }) : tx('s_have', { n: x.n })}</b></div>${x.goal ? bar(x.n, x.goal) : ''}<button class="link xs sgoal" onclick="COL.goalSheet(${esc(JSON.stringify(x.key))})">${x.goal ? tx('s_edit') : tx('s_set')}</button></div>`).join('')}</div>
 ${all.length > 5 ? `<div class="pad" style="padding-top:8px"><button class="btn sm sec2 full" onclick="COL.allSeries=!COL.allSeries;keepScroll()">${C.allSeries ? tx('s_less') : tx('s_all', { n: all.length })}</button></div>` : ''}
 <div class="pad muted xs" style="padding-top:8px">${tx('s_note')}</div>`;
  };
  C.goalSheet = (key) => {
    const x = C.series().find((s) => s.key === key);
    if (!x) return;
    sheet(() => `<h3>${tx('g_h')}</h3><div style="font-weight:600">${esc(x.label)}</div><div class="muted small" style="margin:4px 0 10px">${tx('g_p', { n: x.n })}</div><input id="sgoal" class="field" type="number" inputmode="numeric" min="1" max="999" placeholder="${tx('g_ph')}" value="${x.goal || ''}"><button class="btn pri full" style="margin-top:12px" onclick="COL.saveGoal(${esc(JSON.stringify(key))},$('sgoal').value)">${tx('g_save')}</button>${x.goal ? `<button class="btn full" style="margin-top:6px" onclick="COL.saveGoal(${esc(JSON.stringify(key))},'')">${tx('g_clear')}</button>` : ''}`);
  };
  C.saveGoal = (key, v) => {
    const g = goals(), s = String(v).trim();
    if (s === '') delete g[key];
    else if (/^\d{1,3}$/.test(s) && +s >= 1) g[key] = +s;
    else return toast(tx('g_bad'));
    LS.set(goalsKey(), g);
    closeSheet();
    keepScroll();
    if (s !== '') toast(tx('g_done'));
  };

  /* ---------- level (number of toys owned) and up to 3 treasures ---------- */
  const LEVELS = [0, 3, 6, 10, 15, 25, 40, 60, 90, 130]; // toys needed for Lv.1 to Lv.10
  const LT = {
    en: { l_h: 'Collector level', l_n: 'Toys marked as yours: {n}', l_next: '{m} more to reach Lv.{lv}', l_max: 'Top level reached', t_h: 'Treasures', t_add: 'Add', t_pick: 'Choose a treasure', t_pick_p: 'Pin up to 3 of your toys to the top of your profile. Others only see a treasure if that toy is public or for sale.', t_none: 'No toys to add yet. Save a scan and mark it as yours.', t_set: 'Make it a treasure', t_on: 'Treasure', t_sub: 'Pinned to the top of your profile', t_full: 'You can have 3 treasures. Remove one first.', t_added: 'Added to treasures', t_removed: 'Removed from treasures', t_remove: 'Remove from treasures' },
    zh: { l_h: '收藏等級', l_n: '標記為我擁有的玩具：{n} 件', l_next: '再 {m} 件升到 Lv.{lv}', l_max: '已達最高等級', t_h: '鎮櫃之寶', t_add: '加入', t_pick: '選一件鎮櫃之寶', t_pick_p: '最多 3 件，置頂在個人頁。只有公開或出售中的玩具，別人才看得到。', t_none: '還沒有可以加入的玩具。先掃描收藏，並標記為你擁有。', t_set: '設為鎮櫃之寶', t_on: '鎮櫃之寶', t_sub: '置頂在你的個人頁', t_full: '鎮櫃之寶最多 3 件，請先移除一件。', t_added: '已設為鎮櫃之寶', t_removed: '已從鎮櫃之寶移除', t_remove: '從鎮櫃之寶移除' },
    'zh-Hans': { l_h: '收藏等级', l_n: '标记为我拥有的玩具：{n} 件', l_next: '再 {m} 件升到 Lv.{lv}', l_max: '已达最高等级', t_h: '镇柜之宝', t_add: '加入', t_pick: '选一件镇柜之宝', t_pick_p: '最多 3 件，置顶在个人页。只有公开或在售的玩具，别人才看得到。', t_none: '还没有可以加入的玩具。先扫描收藏，并标记为你拥有。', t_set: '设为镇柜之宝', t_on: '镇柜之宝', t_sub: '置顶在你的个人页', t_full: '镇柜之宝最多 3 件，请先移除一件。', t_added: '已设为镇柜之宝', t_removed: '已从镇柜之宝移除', t_remove: '从镇柜之宝移除' },
    ja: { l_h: 'コレクターレベル', l_n: '所有しているおもちゃ：{n} 点', l_next: 'あと {m} 点で Lv.{lv}', l_max: '最高レベルです', t_h: 'お宝', t_add: '追加', t_pick: 'お宝を選ぶ', t_pick_p: '最大 3 点をプロフィールの上部に固定できます。他の人に見えるのは公開中または販売中のものだけです。', t_none: '追加できるおもちゃがまだありません。スキャンを保存して「所有」にしてください。', t_set: 'お宝にする', t_on: 'お宝', t_sub: 'プロフィールの上部に固定中', t_full: 'お宝は 3 点までです。先に 1 点外してください。', t_added: 'お宝に追加しました', t_removed: 'お宝から外しました', t_remove: 'お宝から外す' },
    ko: { l_h: '컬렉터 레벨', l_n: '내 소유로 표시한 장난감: {n}개', l_next: '{m}개 더 모으면 Lv.{lv}', l_max: '최고 레벨이에요', t_h: '대표 보물', t_add: '추가', t_pick: '대표 보물 고르기', t_pick_p: '최대 3개를 프로필 상단에 고정해요. 공개 또는 판매 중인 것만 다른 사람에게 보여요.', t_none: '아직 추가할 장난감이 없어요. 스캔을 저장하고 내 소유로 표시하세요.', t_set: '대표 보물로 지정', t_on: '대표 보물', t_sub: '프로필 상단에 고정됨', t_full: '대표 보물은 3개까지예요. 먼저 하나를 빼세요.', t_added: '대표 보물에 추가했어요', t_removed: '대표 보물에서 뺐어요', t_remove: '대표 보물에서 빼기' },
    fr: { l_h: 'Niveau de collectionneur', l_n: 'Jouets marqués comme à vous : {n}', l_next: 'Encore {m} pour atteindre Lv.{lv}', l_max: 'Niveau maximal atteint', t_h: 'Trésors', t_add: 'Ajouter', t_pick: 'Choisir un trésor', t_pick_p: 'Épinglez jusqu’à 3 jouets en haut de votre profil. Les autres ne voient que ceux qui sont publics ou en vente.', t_none: 'Aucun jouet à ajouter pour l’instant. Enregistrez un scan et indiquez qu’il est à vous.', t_set: 'Ajouter aux trésors', t_on: 'Trésor', t_sub: 'Épinglé en haut de votre profil', t_full: '3 trésors au maximum. Retirez-en un d’abord.', t_added: 'Ajouté aux trésors', t_removed: 'Retiré des trésors', t_remove: 'Retirer des trésors' },
    es: { l_h: 'Nivel de coleccionista', l_n: 'Juguetes marcados como tuyos: {n}', l_next: 'Faltan {m} para Lv.{lv}', l_max: 'Nivel máximo alcanzado', t_h: 'Tesoros', t_add: 'Añadir', t_pick: 'Elige un tesoro', t_pick_p: 'Fija hasta 3 juguetes en la parte superior de tu perfil. Los demás solo ven los que son públicos o están en venta.', t_none: 'Aún no hay juguetes para añadir. Guarda un escaneo y márcalo como tuyo.', t_set: 'Marcar como tesoro', t_on: 'Tesoro', t_sub: 'Fijado arriba en tu perfil', t_full: 'Puedes tener 3 tesoros. Quita uno primero.', t_added: 'Añadido a tus tesoros', t_removed: 'Quitado de tus tesoros', t_remove: 'Quitar de tesoros' },
  };
  Object.keys(LT).forEach((l) => Object.assign(TX[l], LT[l]));

  C.level = (n) => {
    const lv = LEVELS.filter((x) => n >= x).length;
    return { lv, from: LEVELS[lv - 1], next: LEVELS[lv] ?? null };
  };
  C.levelHTML = () => {
    const n = C.owned().length, L = C.level(n);
    return `<div class="pad" style="margin-bottom:6px"><div class="card lvcard"><div class="row" style="justify-content:space-between;align-items:baseline;gap:10px"><div><div class="muted xs" style="font-weight:600">${tx('l_h')}</div><div class="lvnum">Lv.${L.lv}</div></div><div class="muted xs" style="text-align:right">${tx('l_n', { n })}<br>${L.next ? tx('l_next', { m: L.next - n, lv: L.lv + 1 }) : tx('l_max')}</div></div>${L.next ? bar(n - L.from, L.next - L.from) : bar(1, 1)}</div></div>`;
  };

  const pinned = (i) => +((i.ai || {})._pin || 0);
  C.treasures = (who) => (who === 'me' ? C.owned() : ITEMS.filter((i) => i.owner === who && i.owned && (i.status === 'public' || i.status === 'sale')))
    .filter(pinned).sort((a, b) => pinned(a) - pinned(b)).slice(0, 3);
  C.treasureHTML = (who) => {
    const mine = who === 'me', list = C.treasures(who);
    if (!mine && !list.length) return '';
    const tile = (i) => `<div class="tslot"><div class="art" onclick="openItem('${i.id}')">${pic(i)}${mine ? `<button class="tdel" aria-label="${tx('t_remove')}" onclick="event.stopPropagation();COL.pin('${i.id}',false)">${ic('x', 2.4, 'width="14" height="14"')}</button>` : ''}</div><div class="tname">${esc(i.name)}</div></div>`;
    const empty = mine ? `<div class="tslot"><button class="tadd" onclick="need(COL.pickSheet)"><span aria-hidden="true">+</span>${tx('t_add')}</button></div>`.repeat(3 - list.length) : '';
    return `<div class="sec"><h3>${tx('t_h')}</h3><span class="muted xs">${list.length}/3</span></div><div class="tgrid">${list.map(tile).join('')}${empty}</div>`;
  };
  C.pickSheet = () => {
    sheet(() => {
      const list = C.owned().filter((i) => !pinned(i));
      return `<h3>${tx('t_pick')}</h3><div class="muted small" style="margin-bottom:10px">${tx('t_pick_p')}</div>${list.length ? `<div class="list" style="margin:0;max-height:46vh;overflow-y:auto">${list.map((i) => `<div class="li" onclick="closeSheet();COL.pin('${i.id}',true)"><div class="art tmini">${pic(i)}</div><span class="grow small" style="font-weight:600;min-width:0">${esc(i.name)}</span></div>`).join('')}</div>` : `<div class="muted small">${tx('t_none')}</div>`}<button class="btn sec2 full" style="margin-top:12px" onclick="closeSheet()">${rs('cancel')}</button>`;
    });
  };
  C.pin = async (id, on) => {
    const i = item(id);
    if (!i || i.owner !== 'me') return;
    if (on && C.treasures('me').length >= 3) return toast(tx('t_full'));
    const before = (i.ai || {})._pin;
    i.ai = Object.assign({}, i.ai, { _pin: on ? Date.now() : 0 });
    keepScroll();
    // signed in: stored with the toy (items.ai), so it follows the account; otherwise it stays in this session
    if (window.LIVE && LIVE.itemPin && !(await LIVE.itemPin(id))) { i.ai._pin = before || 0; keepScroll(); return; }
    toast(tx(on ? 't_added' : 't_removed'));
  };
  C.itemToggleHTML = (i) => {
    if (i.owner !== 'me' || !C.owned().includes(i)) return '';
    const on = !!pinned(i);
    return `<div class="li" style="padding:14px 0 6px;border:0;cursor:pointer" role="switch" aria-checked="${on}" onclick="COL.pin('${i.id}',${!on})"><div class="grow"><div style="font-size:14.5px;font-weight:600">${tx(on ? 't_on' : 't_set')}</div><div class="muted xs">${tx('t_sub')}</div></div><div class="tog ${on ? 'on' : ''}"></div></div>`;
  };

  /* ---------- collection badges (private, worked out on this screen from your own toys) ---------- */
  const EXPERT = { share: 0.8, minGoal: 3 }, MINT_MIN = 3;
  Object.assign(I, {
    medal: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    box: '<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
    gem: '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 9l3 11 3-11-3-5z"/>',
  });
  const BT = {
    en: { b_h: 'Collection badges', b_private: 'Only you see these', b_got: 'Earned', ex: 'Series Expert', ex_d: 'Reach {p}% of a series goal you set (goal of {m} or more)', ex_got: '{s}: {n}/{goal}', ex_none: 'Set a goal on the Saved tab', mint: 'Mint Keeper', mint_d: '{m} or more of your toys rated Boxed (opened) or Mint in box', rare: 'Rare Find', rare_d: 'Own a toy the AI scan rated very rare or grail' },
    zh: { b_h: '收藏徽章', b_private: '只有你看得到', b_got: '已獲得', ex: '系列專家', ex_d: '某系列達到你自設目標的 {p}%（目標至少 {m} 件）', ex_got: '{s}：{n}/{goal}', ex_none: '到「已儲存」分頁設定目標', mint: '盒況守護者', mint_d: '{m} 件以上的玩具盒況為「有盒（已拆）」或「全新未拆」', rare: '稀有發現', rare_d: '擁有一件 AI 掃描判定為非常稀有或聖杯級的玩具' },
    'zh-Hans': { b_h: '收藏徽章', b_private: '只有你看得到', b_got: '已获得', ex: '系列专家', ex_d: '某系列达到你自设目标的 {p}%（目标至少 {m} 件）', ex_got: '{s}：{n}/{goal}', ex_none: '到“已保存”分页设定目标', mint: '盒况守护者', mint_d: '{m} 件以上的玩具盒况为“有盒（已拆）”或“全新未拆”', rare: '稀有发现', rare_d: '拥有一件 AI 扫描判定为非常稀有或圣杯级的玩具' },
    ja: { b_h: 'コレクションバッジ', b_private: '自分だけに表示', b_got: '獲得済み', ex: 'シリーズ達人', ex_d: '自分で決めたシリーズ目標の {p}% に到達（目標は {m} 点以上）', ex_got: '{s}：{n}/{goal}', ex_none: '「保存済み」タブで目標を設定', mint: '美品キーパー', mint_d: '状態が「箱付き・開封」か「未開封・美品」のおもちゃが {m} 点以上', rare: 'レア発見', rare_d: 'AI スキャンが非常に希少または聖杯級と判定したおもちゃを所有' },
    ko: { b_h: '컬렉션 배지', b_private: '나에게만 보여요', b_got: '획득', ex: '시리즈 전문가', ex_d: '직접 정한 시리즈 목표의 {p}% 달성 (목표 {m}개 이상)', ex_got: '{s}: {n}/{goal}', ex_none: '‘저장됨’ 탭에서 목표를 설정하세요', mint: '민트 키퍼', mint_d: '상태가 ‘박스 있음 (개봉)’ 또는 ‘미개봉’인 장난감 {m}개 이상', rare: '희귀템 발견', rare_d: 'AI 스캔이 매우 희귀 또는 성배급으로 판정한 장난감 보유' },
    fr: { b_h: 'Badges de collection', b_private: 'Visibles par vous seul', b_got: 'Obtenu', ex: 'Expert d’une série', ex_d: 'Atteindre {p} % d’un objectif de série que vous avez fixé (objectif de {m} ou plus)', ex_got: '{s} : {n}/{goal}', ex_none: 'Fixez un objectif dans l’onglet Enregistrés', mint: 'Gardien du neuf', mint_d: '{m} jouets ou plus classés « En boîte (ouvert) » ou « Neuf en boîte »', rare: 'Trouvaille rare', rare_d: 'Posséder un jouet que le scan IA a jugé très rare ou graal' },
    es: { b_h: 'Insignias de colección', b_private: 'Solo tú las ves', b_got: 'Conseguida', ex: 'Experto en serie', ex_d: 'Llegar al {p} % de una meta de serie que tú fijaste (meta de {m} o más)', ex_got: '{s}: {n}/{goal}', ex_none: 'Fija una meta en la pestaña Guardados', mint: 'Guardián del estado', mint_d: '{m} o más juguetes en «En caja (abierto)» o «Nuevo en caja»', rare: 'Hallazgo raro', rare_d: 'Tener un juguete que el escaneo de IA calificó como muy raro o grial' },
  };
  Object.keys(BT).forEach((l) => Object.assign(TX[l], BT[l]));

  const rarityOf = (i) => i.rarity || (i.ai || {}).rarity || (i.res || {}).rarity;
  C.badges = () => {
    const own = C.owned();
    const goalSeries = C.series().filter((x) => x.goal >= EXPERT.minGoal).sort((a, b) => b.n / b.goal - a.n / a.goal);
    const best = goalSeries[0];
    const mint = own.filter((i) => +i.grade >= 4).length;
    const rare = own.find((i) => ['very_rare', 'grail'].includes(rarityOf(i)));
    return [
      { k: 'ex', icon: 'medal', got: !!best && best.n / best.goal >= EXPERT.share, note: best ? tx('ex_got', { s: best.label, n: best.n, goal: best.goal }) : tx('ex_none'), d: tx('ex_d', { p: EXPERT.share * 100, m: EXPERT.minGoal }) },
      { k: 'mint', icon: 'box', got: mint >= MINT_MIN, note: Math.min(mint, MINT_MIN) + '/' + MINT_MIN, d: tx('mint_d', { m: MINT_MIN }) },
      { k: 'rare', icon: 'gem', got: !!rare, note: rare ? rare.name : '', d: tx('rare_d') },
    ];
  };
  C.badgesHTML = () => `<div class="sec"><h3>${tx('b_h')}</h3><span class="muted xs">${tx('b_private')}</span></div><div class="list" style="margin-bottom:10px">${C.badges().map((b) => `<div class="cbadge ${b.got ? 'got' : ''}" data-badge="${b.k}"><div class="cbico">${ic(b.icon, 1.8, 'width="22" height="22"')}</div><div class="grow" style="min-width:0"><div class="row" style="justify-content:space-between;gap:8px"><b class="small">${tx(b.k)}</b>${b.got ? `<span class="cbgot">${tx('b_got')}</span>` : ''}</div><div class="muted xs">${b.d}</div>${b.note ? `<div class="xs" style="margin-top:2px;font-weight:600;overflow-wrap:anywhere">${esc(b.note)}</div>` : ''}</div></div>`).join('')}</div>`;
})();
