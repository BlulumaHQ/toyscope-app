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
})();
