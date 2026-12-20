/* Страница: два языка, проверка, семь вопросов, фирма, темы, помощь. Тексты признаков и карточек берутся из data.js. */
(function () {
  'use strict';
  const D = window.HS, C = window.SITE, E = window.Engine;
  if (!E) return;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (s, ...a) => s.replace(/\{\}/g, () => a.shift());
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tel = 'tel:' + D.phone;

  const T = {
    ru: {
      skip: 'К проверке', nav: 'Разделы', n_check: 'Проверить', n_seven: '7 вопросов', n_firm: 'Фирма', n_learn: 'Что знать', n_help: 'Помощь',
      h1: 'Семь раз <em>проверь</em>, потом плати', lead: 'Зовут на работу за границу? Вставьте объявление или ссылку. Отметим красной ручкой, что в нём не так.',
      label: 'Объявление или ссылка', ph: 'Вставьте сюда текст объявления, переписку или ссылку на сайт', paste: 'Вставить', clear: 'Очистить', go: 'Проверить',
      private: 'Текст проверяется в вашем браузере и никуда не отправляется.', try: 'Попробовать:', ex_link: 'пример ссылки', ex_ok: 'обычная вакансия',
      shot_q: 'Есть только скриншот?', shot_a: 'Откройте его в галерее телефона, задержите палец на тексте и скопируйте. На Android поможет Google Объектив. Нашему боту в<a href="https://t.me/haftsanj_bot" target="_blank" rel="noopener"> Telegram</a> можно прислать сам скриншот.',
      spec: 'Пример. Всё вымышлено', spec_go: 'Посмотреть разбор', busy: 'Узнаём возраст сайта…', empty: 'Сначала вставьте текст или ссылку.', nopaste: 'Браузер не дал вставить. Задержите палец на поле и выберите «Вставить».',
      yours: 'Ваше объявление', yourtext: 'Ваш текст', yourlink: 'Ваша ссылка', again: 'Проверить другое', call: 'Позвонить специалисту', line: 'Горячая линия', tg: 'Группа в Telegram', share: 'Отправить семье', copied: 'Текст скопирован. Вставьте его в сообщение.',
      nodata: 'По адресу признаков обмана не видно, но это ещё не проверка. Скопируйте текст со страницы и вставьте сюда.', noread: 'Мы видим только адрес, саму страницу не открываем. Скопируйте её текст и вставьте сюда.', many: 'Проверили первые две ссылки.', badlink: 'Не получилось разобрать этот адрес. Проверьте ссылку.',
      contract_h: 'Договор покажите специалисту', contract: 'Похоже, это договор. Настоящий он или нет, по тексту не узнать. Отметили пункты, которые похожи на опасные. Найдите телефон фирмы сами, позвоните и спросите о договоре. Покажите его специалисту.', contract_none: 'Опасных пунктов мы не заметили, но могли пропустить: договоры проверяет человек, а не сайт. Найдите телефон фирмы сами, позвоните и спросите, есть ли такой договор.',
      unclear: 'Непонятно, объявление ли это', unclear_p: 'Вставьте весь текст вакансии или ссылку. Если не получается, спросите специалиста.', ask: 'Вот что мы об этом знаем', noans: 'Точного ответа у нас нет', noans_p: 'Гадать не будем. Спросите специалиста, это бесплатно.',
      danger: 'Похоже, вы в опасности. Сначала помощь', danger_p: '• В Таджикистане звоните в милицию: <b><a href="tel:102">102</a></b>\n• За границей выберите страну, там номера полиции и посольства\n• Горячая линия: <b>' + D.phoneT + '</b>, звонок или группа в Telegram', danger_b: 'Я за границей', paid: 'Если вы уже заплатили',
      src: 'Откуда это известно', h_seven: 'Объявления нет, был только разговор?', p_seven: 'Ответьте на семь вопросов о том, кто вас зовёт. Каждый ответ отрывает полоску.', tabs: ['деньги', 'договор', 'лицензия', 'офис', 'мессенджер', 'виза', 'паспорт'], restart: 'Начать заново', answer: 'Ответ',
      firm_a: 'Фирма', firm_b: 'есть в реестре Великобритании?', firm_ph: 'название', firm_l: 'Название фирмы по-английски', firm_go: 'Найти в реестре', firm_n: '127 514 фирм, GOV.UK, {}. Загрузится 2 МБ.', firm_wait: 'Загружаем реестр…', firm_err: 'Реестр не загрузился. Проверьте интернет и попробуйте ещё раз.', firm_empty: 'Напишите название фирмы по-английски.',
      h_learn: 'Что нужно знать до отъезда', h_help: 'Поговорите с человеком', hot_p: 'Горячая линия «Хатти оҷилӣ». Бесплатный совет специалиста по телефону или в группе в Telegram. Группу видят все участники: не пишите там имя, телефон и данные паспорта.', p102: 'Милиция. Если вам угрожают или забрали паспорт в Таджикистане', pcenter: 'Консультационный центр для мигрантов, Душанбе', leave: 'Быстро закрыть страницу',
      h_abroad: 'Вы уже за границей? Выберите страну', emer: 'экстренный вызов', emb_src: 'Телефоны посольств: сайт МИД Таджикистана, mfa.tj, проверено 20.12.2026', rep_q: 'Помочь написать сообщение специалисту', rep_copy: 'Скопировать текст', rep_send: 'Открыть группу в Telegram', rep_note: 'Скопируйте текст, откройте группу и вставьте его. Отправляете вы сами. Группу видят все участники: не хотите писать при всех, позвоните.',
      h_tg: 'Удобнее в Telegram?', p_tg: 'Та же проверка работает ботом. Он ещё читает скриншоты и сам открывает страницу по ссылке.', tg_go: 'Открыть бота', tg_soon: '<a href="https://t.me/haftsanj_bot" target="_blank" rel="noopener">Наш бот в телеграм</a>',
      f_sign: 'Мы показываем признаки, решение за вами. Даже если признаков нет, это не значит, что предложение безопасно.', f_private: 'Сайт ничего не сохраняет и не просит имя, телефон и паспорт. Если вы проверяете ссылку, у реестра доменов спрашиваем только возраст сайта.', src_note: 'Признаки ищут простые правила, без искусственного интеллекта. Сайт может ошибиться.',
    },
    tj: {
      skip: 'Ба санҷиш', nav: 'Бахшҳо', n_check: 'Санҷидан', n_seven: '7 савол', n_firm: 'Ширкат', n_learn: 'Донистан', n_help: 'Ёрӣ',
      h1: 'Ҳафт бор <em>санҷ</em>, баъд пул деҳ', lead: 'Шуморо барои кор ба хориҷа даъват мекунанд? Эълон ё пайвандро гузоред. Бо ручкаи сурх нишон медиҳем, ки дар он чӣ шубҳанок аст.',
      label: 'Эълон ё пайванд', ph: 'Матни эълон, мукотиба ё пайванди сайтро ба ин ҷо гузоред', paste: 'Гузоштан', clear: 'Тоза кардан', go: 'Санҷидан',
      private: 'Матн дар браузери шумо санҷида мешавад ва ба ҳеҷ ҷо фиристода намешавад.', try: 'Намуна:', ex_link: 'пайванд', ex_ok: 'эълони оддӣ',
      shot_q: 'Танҳо скриншот доред?', shot_a: 'Онро дар галереяи телефон кушоед, ангуштро рӯи матн нигоҳ доред ва нусха гиред. Дар Android Google Lens кӯмак мекунад. Ба боти мо дар <a href="https://t.me/haftsanj_bot" target="_blank" rel="noopener">Telegram</a> худи скриншотро фиристодан мумкин аст.',
      spec: 'Намуна. Ҳамааш сохта аст', spec_go: 'Дидани санҷиш', busy: 'Синни сайтро муайян мекунем…', empty: 'Аввал матн ё пайвандро гузоред.', nopaste: 'Браузер иҷозат надод. Ангуштро рӯи майдон нигоҳ доред ва «Гузоштан»-ро интихоб кунед.',
      yours: 'Эълони шумо', yourtext: 'Матни шумо', yourlink: 'Пайванди шумо', again: 'Санҷидани дигар', call: 'Занг ба мутахассис', line: 'Хатти оҷилӣ', tg: 'Гурӯҳ дар Telegram', share: 'Ба оила фиристодан', copied: 'Матн нусха шуд. Онро ба паём гузоред.',
      nodata: 'Аз рӯи суроға аломати қаллобӣ намоён нест, аммо ин ҳанӯз санҷиш нест. Матни саҳифаро нусха гиред ва ба ин ҷо гузоред.', noread: 'Мо танҳо суроғаро мебинем, худи саҳифаро намекушоем. Матни онро нусха гиред ва ба ин ҷо гузоред.', many: 'Ду пайванди аввалро санҷидем.', badlink: 'Ин суроғаро фаҳмида натавонистем. Пайвандро санҷед.',
      contract_h: 'Шартномаро ба мутахассис нишон диҳед', contract: 'Ба назар мерасад, ки ин шартнома аст. Аз рӯи матн ҳақиқӣ будани онро донистан мумкин нест. Бандҳоеро қайд кардем, ки хатарнок менамоянд. Рақами ширкатро худатон ёбед, занг занед ва дар бораи шартнома пурсед. Онро ба мутахассис нишон диҳед.', contract_none: 'Банди хатарнок надидем, аммо метавонистем нафаҳмем: шартномаро одам месанҷад, на сайт. Рақами ширкатро худатон ёбед, занг занед ва пурсед, ки чунин шартнома ҳаст ё не.',
      unclear: 'Маълум нест, ки ин эълон аст', unclear_p: 'Матни пурраи эълон ё пайвандро гузоред. Агар нашавад, аз мутахассис пурсед.', ask: 'Мо дар ин бора инро медонем', noans: 'Ҷавоби дақиқ надорем', noans_p: 'Тахмин намекунем. Аз мутахассис пурсед, ин ройгон аст.',
      danger: 'Ба назар мерасад, ки шумо дар хатаред. Аввал ёрӣ', danger_p: '• Дар Тоҷикистон ба милитсия занг занед: <b><a href="tel:102">102</a></b>\n• Дар хориҷа кишварро интихоб кунед, он ҷо рақами полис ва сафорат ҳаст\n• Хатти оҷилӣ: <b>' + D.phoneT + '</b>, занг ё гурӯҳ дар Telegram', danger_b: 'Ман дар хориҷа', paid: 'Агар аллакай пул дода бошед',
      src: 'Ин аз куҷо маълум аст', h_seven: 'Эълон нест, танҳо гап заданд?', p_seven: 'Ба ҳафт савол дар бораи шахсе, ки шуморо даъват мекунад, ҷавоб диҳед. Ҳар ҷавоб як тасмаро меканад.', tabs: ['пул', 'шартнома', 'иҷозатнома', 'идора', 'мессенҷер', 'виза', 'шиноснома'], restart: 'Аз нав оғоз кардан', answer: 'Ҷавоб',
      firm_a: 'Ширкати', firm_b: 'дар феҳристи Британия ҳаст?', firm_ph: 'ном', firm_l: 'Номи ширкат бо англисӣ', firm_go: 'Ҷустан дар феҳрист', firm_n: '127 514 ширкат, GOV.UK, {}. 2 МБ бор мешавад.', firm_wait: 'Феҳрист бор мешавад…', firm_err: 'Феҳрист бор нашуд. Интернетро санҷед ва бори дигар кӯшиш кунед.', firm_empty: 'Номи ширкатро бо англисӣ нависед.',
      h_learn: 'Пеш аз сафар чиро бояд донист', h_help: 'Бо одам гап занед', hot_p: 'Хатти оҷилӣ. Маслиҳати ройгони мутахассис бо телефон ё дар гурӯҳи Telegram. Гурӯҳро ҳамаи аъзо мебинанд: он ҷо ном, телефон ва маълумоти шиносномаро нанависед.', p102: 'Милитсия. Агар дар Тоҷикистон ба шумо таҳдид кунанд ё шиносномаатонро гиранд', pcenter: 'Маркази машваратӣ барои муҳоҷирон, Душанбе', leave: 'Зуд пӯшидани саҳифа',
      h_abroad: 'Шумо аллакай дар хориҷа? Кишварро интихоб кунед', emer: 'ёрии фаврӣ', emb_src: 'Рақамҳои сафоратҳо: сомонаи ВКХ Тоҷикистон, mfa.tj, 20.12.2026 санҷида шуд', rep_q: 'Кӯмак дар навиштани паём ба мутахассис', rep_copy: 'Нусха кардани матн', rep_send: 'Кушодани гурӯҳ дар Telegram', rep_note: 'Матнро нусха кунед, гурӯҳро кушоед ва матнро гузоред. Худатон мефиристед. Гурӯҳро ҳамаи аъзо мебинанд: агар нахоҳед, ки дигарон бинанд, занг занед.',
      h_tg: 'Дар Telegram қулайтар аст?', p_tg: 'Ҳамин санҷиш ҳамчун бот низ кор мекунад. Он скриншотро мехонад ва саҳифаи пайвандро худаш мекушояд.', tg_go: 'Кушодани бот', tg_soon: '<a href="https://t.me/haftsanj_bot" target="_blank" rel="noopener">Пайванди бот</a>',
      f_sign: 'Мо аломатҳоро нишон медиҳем, қарор аз шумост. Ҳатто агар аломат набошад, ин маънои бехатар будани пешниҳодро надорад.', f_private: 'Сайт чизеро нигоҳ намедорад ва ному насаб, телефон ва шиносномаро намепурсад. Агар пайвандро санҷед, аз феҳристи доменҳо танҳо синни сайтро мепурсем.', src_note: 'Аломатҳоро қоидаҳои оддӣ меёбанд, бе зеҳни сунъӣ. Сайт хато карда метавонад.',
    },
  };
  const store = { get: () => { try { return localStorage.getItem('lang'); } catch (e) { return null; } }, set: v => { try { localStorage.setItem('lang', v); } catch (e) { } } };
  const S = { lang: store.get() || (/^tg/i.test(navigator.language || '') ? 'tj' : 'ru'), res: null, quiz: [], at: 0, fresh: -1, firm: null, land: null, rep: [] };
  const t = k => T[S.lang][k], L = k => D.L[S.lang][k];

  // ---------- тексты бота -> HTML ----------
  const phones = s => s.replace(/(\+\d[\d ]{8,}\d|\b0800\d[\d ]{5,}\d|\b08000 [\d ]+\d)/g, m => `<a href="tel:${m.replace(/ /g, '')}">${m}</a>`);
  function rich(src) {
    let html = '', box = null;
    const close = () => { if (box) { html += `</${box.split(' ')[0]}>`; box = null; } };
    const open = b => { if (box !== b) { close(); html += b === 'ul box' ? '<ul class="box">' : `<${b}>`; box = b; } };
    for (let l of src.split('\n')) {
      l = l.trim().replace(/^(?:\p{Extended_Pictographic}\uFE0F?\s*)+/u, '');
      const m = /^([•☐]|\d+\.)\s*(.*)/u.exec(l);
      if (!l) close();
      else if (m) { open(m[1] === '•' ? 'ul' : m[1] === '☐' ? 'ul box' : 'ol'); html += `<li>${m[2]}</li>`; } else { close(); html += `<p>${l}</p>`; }
    }
    close();
    return phones(html).replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http');
  }
  function days(d) {
    const [n, w] = d < 60 ? [d, 0] : d < 730 ? [Math.floor(d / 30), 1] : [Math.floor(d / 365), 2];
    if (S.lang === 'tj') return n + ' ' + ['рӯз', 'моҳ', 'сол'][w];
    const f = [['день', 'дня', 'дней'], ['месяц', 'месяца', 'месяцев'], ['год', 'года', 'лет']][w];
    return n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? f[0] : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? f[1] : f[2]);
  }

  // ---------- красная ручка ----------
  /* Место пометки в тексте. Число не рвём: если цитата кончилась посреди номера, берём его целиком. */
  function place(text, f) {
    const q = f.raw && f.raw.replace(/…$/, '').split(/\s+/).map(x => x.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('\\s+').replace(/•••/g, '\\S+(?:[ -]?\\d+)*');
    const m = q && new RegExp(q, 'iu').exec(text);
    if (!m) return null;
    let s = m.index, e = s + m[0].length;
    const cut = /\d[ -]?$/.test(text.slice(0, s)) && /^[\d -]+((и|ва|and)\s+)?/iu.exec(text.slice(s, e));
    if (cut && cut[0].length < e - s) s += cut[0].length;
    if (/\d$/.test(text.slice(s, e))) e += (/^([ -]?\d+)*( ?[$€£₽%]| \p{L}{3,})?/u.exec(text.slice(e)) || [''])[0].length;
    e -= (/\s+(и|в|на|за|с|к|ва|ба|бо|аз|and|to)$/iu.exec(text.slice(s, e)) || [''])[0].length;
    return [s, e];
  }
  /* Номера идут по порядку в тексте: так пометки легко найти глазами. */
  function inOrder(text, flags) {
    return flags.map((f, i) => ({ f, i, p: place(text, f) })).sort((a, b) => (a.p ? a.p[0] : 1e9) - (b.p ? b.p[0] : 1e9) || a.i - b.i).map(x => x.f);
  }
  function annotate(text, flags) {
    const r = [];
    flags.forEach((f, i) => { const p = place(text, f); if (p) r.push({ s: p[0], e: p[1], n: [i + 1] }); });
    r.sort((a, b) => a.s - b.s || b.e - a.e);
    const seg = [];
    for (const x of r) {
      const p = seg[seg.length - 1];
      if (p && x.s < p.e) { if (x.e <= p.e) p.n.push(...x.n); else seg.push({ s: p.e, e: x.e, n: x.n }); } else seg.push(x);
    }
    let html = '', at = 0;
    seg.forEach((x, i) => {
      const body = text.slice(x.s, x.e), lead = body.length - body.trimStart().length;
      const end = /(^|\s)\S{1,14}\s*$/.exec(body), cut = end ? Math.max(lead, end.index) : body.length, nums = x.n.map(n => `<span class="num" style="--i:${i}" data-n="${n}">${n}</span>`), pen = s => s && `<mark class="m" data-n="${x.n.join(' ')}" style="--i:${i}">${esc(s)}</mark>`;
      // последнее слово и номер держим на одной строке
      html += esc(text.slice(at, x.s + lead)) + pen(body.slice(lead, cut)) + `<span class="nb">${pen(body.slice(cut))}${nums[0]}</span>` + nums.slice(1).join('');
      at = x.e;
    });
    return html + esc(text.slice(at));
  }
  const O = 'M24 4C11 4 4 13 4 24s8 20 20 20 20-9 20-20S36 5 21 5';
  const ICON = { red: 'M15 15l18 18M33 15L15 33', orange: 'M24 13v14M24 34v.5', grey: 'M18 18c0-8 13-8 13 0 0 5-7 5-7 11M24 35v.5', official: 'M24 21v13M24 14v.5' };
  const icon = k => `<svg class="ico" viewBox="0 0 48 48" aria-hidden="true"><path pathLength="1" d="${O}"/><path pathLength="1" d="${ICON[k] || ICON.grey}"/></svg>`;
  const acts = more => `<p class="acts"><a class="btn solid" href="${tel}">${t('call')}</a><a class="btn" target="_blank" rel="noopener" href="${D.tg}">${t('tg')}</a>${more || ''}</p><p class="line-no">${t('line')}: <a href="${tel}">${D.phoneT}</a></p>`;
  const tail = `<button type="button" class="tear" data-do="again"><span>{}</span></button>`;

  function showResult() {
    const r = S.res, box = $('#result');
    $('#ask').hidden = !!r; box.hidden = !r; $('.hero').classList.toggle('has', !!r);
    if (!r) { box.innerHTML = ''; return; }
    let side, sheet = '', cls = 'grey';
    const again = fmt(tail, t('again')), own = r.text ? `<header>${t('yourtext')}</header><p class="ad">${esc(r.text)}</p>` : '';
    if (r.kind === 'danger') {
      cls = 'red'; side = `<h2 tabindex="-1">${t('danger')}</h2><div class="do rich">${rich(t('danger_p'))}</div>` + acts(`<a class="btn" href="#lands">${t('danger_b')}</a>`); sheet = own + again;
    } else if (r.kind === 'paid') {
      cls = 'orange'; side = `<h2 tabindex="-1">${t('paid')}</h2><div class="do rich">${rich(L('paid').split('\n').slice(2).join('\n'))}</div>` + acts(); sheet = own + again;
    } else if (r.kind === 'question' && r.card && D.cards[S.lang][r.card] && D.cards[S.lang][r.card][1]) {
      side = `<h2 tabindex="-1">${t('ask')}</h2><div class="do"></div>` + acts(); sheet = `<div class="rich">${rich(D.cards[S.lang][r.card][1])}</div>` + again;
    } else if (r.kind !== 'ad') {
      const q = r.kind === 'question'; side = `<h2 tabindex="-1">${t(q ? 'noans' : 'unclear')}</h2><div class="do"><p>${t(q ? 'noans_p' : 'unclear_p')}</p></div>` + acts(); sheet = own + again;
    } else {
      const F = D.flags[S.lang]; cls = r.level; r.flags = inOrder(r.text, r.flags);
      const dotext = r.contract ? (r.flags.length ? L('do')[r.level] + '\n\n' + t('contract') : t('contract_none')) : r.level === 'nodata' ? t('nodata') : L('do')[r.level];
      side = icon(r.level) + `<h2 tabindex="-1">${r.contract && !r.flags.length ? t('contract_h') : L('lv_plain')[r.level]}</h2><div class="do rich">${rich(dotext)}</div>` + acts(`<button type="button" class="btn" data-do="share">${t('share')}</button>`);
      sheet = `<header>${t(/^\S+$/.test(r.text) && r.links.length ? 'yourlink' : r.contract ? 'yourtext' : 'yours')}</header><p class="ad">${annotate(r.text, r.flags)}</p>` + r.links.map(site).join('') + (r.many ? `<p>${t('many')}</p>` : '');
      if (r.flags.length) sheet += '<ol class="notes">' + r.flags.map((f, i) => {
        const own = f.quote && !['fake', 'chat', 'free', 'short', 'ip'].includes(f.id), p = own && !r.links.some(l => l.raw === f.raw) && place(r.text, f), q = p ? E.mask(r.text.slice(...p))[0] : f.quote;
        return `<li data-n="${i + 1}" style="--i:${Math.min(i, 6)}"><span class="num">${i + 1}</span><div><h3>${F[f.id][0]}</h3>${own ? `<q>${esc(q)}</q>` : ''}<p>${F[f.id][1]}${f.id === 'pay' && r.cos ? ' ' + D.ukFee[S.lang] : ''}</p></div></li>`;
      }).join('') + '</ol>';
      const ids = new Set(r.flags.map(f => F[f.id][2])), src = ['iom', 'law', 'ukfarm', 'ukseason', 'ukjob'].filter(k => ids.has(k)).concat(r.links.length ? ['link'] : []);
      if (src.length) sheet += `<details class="more"><summary>${t('src')}</summary><ul>${links(src)}</ul></details>`;
      sheet += again;
    }
    box.innerHTML = `<div class="verdict v-${cls}">${side}</div><article class="sheet marked">${sheet}</article>`;
  }
  const links = keys => keys.map(k => `<li>${D.sources[S.lang][k].replace(/<a href/g, '<a target="_blank" rel="noopener" href')}</li>`).join('');
  function site(l) {
    const K = L('link'), no = s => s.replace(/^• /, '');
    if (l.bad) return `<ul class="facts"><li><b>${esc(l.host)}</b></li><li>${t('badlink')}</li></ul>`;
    const a = [`<b>${esc(l.show)}</b>${l.demo ? K.demo : ''}`];
    if (l.official) a.push(no(fmt(K.official, esc(l.official))));
    if (l.like) a.push(no(fmt(K.like, esc(l.like))));
    if (l.age !== null && !l.official) a.push(no(fmt(K.age, days(l.age))));
    else if (!l.official && !l.flags.some(f => ['chat', 'free', 'ip', 'short'].includes(f.id))) a.push(no(K.age_no));
    if (!l.read && !l.official) a.push(t('noread'));
    return `<ul class="facts">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  }

  function spec() {
    const ad = D.examples[S.lang][0], fl = inOrder(ad, E.classify(ad)[1]);
    $('#spec').innerHTML = `<figcaption>${t('spec')}</figcaption><p class="ad">${annotate(ad, fl)}</p><button type="button" class="txt" data-ex="0">${t('spec_go')}</button>`;
  }

  async function run() {
    const text = $('#ad').value.trim(), form = $('#form'), go = $('#go');
    $('#warn').textContent = text ? '' : t('empty');
    if (!text) return $('#ad').focus();
    if (go.disabled) return;
    go.disabled = true;
    const slow = setTimeout(() => { go.classList.add('busy'); go.firstElementChild.textContent = t('busy'); }, 250);
    let r;
    try { r = await E.check(text); } catch (e) { r = { kind: 'unclear' }; }
    clearTimeout(slow); r.text = text;
    if (!calm) { go.classList.remove('busy'); go.firstElementChild.textContent = t('go'); form.classList.add('torn'); await new Promise(k => setTimeout(k, 380)); }
    form.classList.remove('torn'); go.classList.remove('busy'); go.firstElementChild.textContent = t('go'); go.disabled = false;
    S.res = r; showResult(); toTop(); $('#result h2').focus({ preventScroll: true });
  }
  const toTop = () => window.scrollTo({ top: Math.max(0, $('#check').getBoundingClientRect().top + scrollY - 8), behavior: calm ? 'auto' : 'smooth' });
  async function share(lv, plain) {
    const text = fmt(L('share').replace(/^Боти? \S+/, C.name), L('lv_plain')[lv], plain ? plain[0].toUpperCase() + plain.slice(1) + '.' : '').replace(/\n\n/g, '\n');
    try { if (navigator.share) return await navigator.share({ text }); } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch (e) { window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener'); }
  }
  let tt; const toast = s => { const b = $('#toast'); b.textContent = s; b.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => b.classList.remove('on'), 3200); };

  // ---------- семь вопросов ----------
  function quiz() {
    const i = S.at, done = S.quiz.filter(Boolean).length === 7 && i > 6, tabs = t('tabs'), word = { y: L('yes'), n: L('no'), d: L('dk') };
    if (done) {
      const bad = D.quiz.map((q, n) => S.quiz[n] === q[0] ? n : -1).filter(n => n >= 0), ask = S.quiz.map((a, n) => a === 'd' ? n : -1).filter(n => n >= 0);
      const score = bad.reduce((s, n) => s + D.quiz[n][1], 0), strong = bad.filter(n => D.quiz[n][1] >= 2).length;
      const lv = S.lv = score >= 4 || strong >= 2 ? 'red' : score || ask.length >= 3 ? 'orange' : 'grey', ul = (a, k) => `<ul>${a.map(n => `<li>${L(k)[n]}</li>`).join('')}</ul>`;
      S.plain = bad.map(n => L('quiz_s')[n]).join(', ');
      $('#quiz').innerHTML = `<div class="quiz-end v-${lv} rich"><h3 tabindex="-1">${L('lv_plain')[lv]}</h3><div class="do">${rich(L('do')[lv])}</div>${bad.length ? `<h4>${L('q_bad')}</h4>${ul(bad, 'quiz_s')}` : ''}${ask.length ? `<h4>${L('q_ask')}</h4>${ul(ask, 'quiz_ask')}` : ''}<p class="acts"><a class="btn solid" href="${tel}">${t('call')}</a><button type="button" class="btn" data-do="shareq">${t('share')}</button><button type="button" class="btn" data-do="restart">${t('restart')}</button></p></div>`;
    } else {
      $('#quiz').innerHTML = `<p class="qno">${L('q_of').replace('{}', i + 1)}</p><p class="qtext" tabindex="-1">${L('quiz')[i]}</p><p class="ans">${['y', 'n', 'd'].map(a => `<button type="button" class="btn${S.quiz[i] === a ? ' solid' : ''}" data-a="${a}">${word[a]}</button>`).join('')}</p>`;
    }
    $('#strips').innerHTML = tabs.map((x, n) => {
      const a = S.quiz[n], bad = a && a === D.quiz[n][0];
      return `<li><button type="button" class="strip${a ? ' done' : ''}${n === S.fresh ? ' fresh' : ''}${n === i ? ' now' : ''}" data-q="${n}" aria-label="${n + 1}. ${x}${a ? '. ' + t('answer') + ': ' + word[a] : ''}"><span class="stub${bad ? ' y' : ''}" aria-hidden="true">${a ? bad ? '!' : a === 'd' ? '?' : '✓' : ''}</span><span class="slip" aria-hidden="true">${x}</span></button></li>`;
    }).join('');
    S.fresh = -1;
  }
  function answer(a) {
    const again = S.quiz[S.at]; S.quiz[S.at] = a; S.fresh = again ? -1 : S.at;
    let n = [0, 1, 2, 3, 4, 5, 6].find(k => !S.quiz[k]); S.at = n === undefined ? 7 : n;
    quiz(); const f = $('#quiz [tabindex]'); if (f) f.focus({ preventScroll: true });
  }

  // ---------- фирма ----------
  function firm() {
    $('#firmnote').textContent = t('firm_n').replace('{}', D.links.regDate);
    const o = $('#firmout'), f = S.firm;
    if (!f) { o.innerHTML = ''; return; }
    if (typeof f === 'string') { o.innerHTML = `<p>${t(f)}</p>`; return; }
    const rows = f.rows.map(([n, town, r]) => `• ${esc(n)}${town ? ', ' + esc(town) : ''}${r.includes('S') ? ' – ' + L('ag_season') : ''}`).join('\n');
    const s = { yes: L('ag_yes'), like: L('ag_like'), no: L('ag_no') }[f.st].replace('{}', () => rows || esc(f.name));
    o.innerHTML = `<div class="rich">${rich(s)}<p><i>${L('ag_date').trim().replace(/<\/?i>/g, '').replace('{}', `<a target="_blank" rel="noopener" href="${D.links.regUrl}">GOV.UK</a>, ${D.links.regDate}`)}</i></p></div>`;
  }
  async function findFirm() {
    const name = $('#firmname').value.trim();
    if (name.length < 2) { S.firm = 'firm_empty'; firm(); return $('#firmname').focus(); }
    S.firm = 'firm_wait'; firm();
    try { const [st, rows] = await E.company(name); S.firm = { name, st, rows }; } catch (e) { S.firm = 'firm_err'; }
    firm();
  }

  // ---------- темы, помощь, низ ----------
  function learn() {
    const open = $$('#topics details').map(d => d.open);
    $('#topics').innerHTML = Object.entries(D.cards[S.lang]).filter(([, v]) => v[1]).map(([, v], i) => `<details${open[i] ? ' open' : ''}><summary>${v[0]}</summary><div class="rich">${rich(v[1].split('\n').slice(2).join('\n'))}</div></details>`).join('');
  }
  function help() {
    $('#hot').href = $('#hotcall').href = tel; $('#hot').setAttribute('aria-label', t('call') + ' ' + D.phoneT); $('#hottg').href = D.tg;
    const i = S.lang === 'ru' ? 0 : 1;
    $('#lands').innerHTML = D.countries.map(c => `<button type="button" data-land="${c[0]}" aria-pressed="${c[0] === S.land}">${c[2 + i]}</button>`).join('');
    const c = D.countries.find(x => x[0] === S.land);
    $('#land').innerHTML = c ? `<div class="land"><div><strong>${c[4].split(' / ').map(n => `<a href="tel:${n}">${n}</a>`).join(' / ')}</strong>${t('emer')}</div><div>${phones(c[5 + i].split('\n').map(x => `<p>${x}</p>`).join(''))}</div><small>${t('emb_src')}</small></div>` : '';
    const q = L('rep'), full = S.rep.filter(x => x !== undefined).length === q.length;
    $('#rep').innerHTML = q.map(([s, o], n) => `<fieldset><legend>${s}</legend>${o.map((x, k) => `<label class="pick"><input type="radio" name="r${n}" value="${k}"${S.rep[n] === k ? ' checked' : ''}><span>${x}</span></label>`).join('')}</fieldset>`).join('') + '<div id="repout"></div>';
    if (full) report();
  }
  function report() {
    const q = L('rep'); if (S.rep.filter(x => x !== undefined).length < q.length) return;
    const m = fmt(L('rep_text'), ...q.map(([, o], n) => o[S.rep[n]]));
    $('#repout').innerHTML = `<p class="msg">${esc(m)}</p><p class="acts"><button type="button" class="btn solid" data-do="copy">${t('rep_copy')}</button><a class="btn" target="_blank" rel="noopener" href="${D.tg}">${t('rep_send')}</a></p><p>${t('rep_note')}</p>`;
  }
  function foot() {
    const ok = /^https:\/\/t\.me\/\w{4,}/.test(C.telegram);
    $('#tgbtn').innerHTML = ok ? `<a class="btn" target="_blank" rel="noopener" href="${esc(C.telegram)}">${t('tg_go')}</a>` : `<span class="soon">${t('tg_soon')}</span>`;
    $('#sources').innerHTML = links(['iom', 'law', 'ukfarm', 'ukseason', 'ukjob', 'link']) + `<li>${t('src_note')}</li>`;
  }

  function draw() {
    document.documentElement.lang = S.lang === 'tj' ? 'tg' : 'ru';
    $$('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); }); $$('[data-h]').forEach(e => { e.innerHTML = t(e.dataset.h); });
    $$('[data-p]').forEach(e => { e.placeholder = t(e.dataset.p); }); $$('[data-l]').forEach(e => e.setAttribute('aria-label', t(e.dataset.l)));
    $$('nav[data-a]').forEach(e => e.setAttribute('aria-label', t(e.dataset.a))); $$('[data-name]').forEach(e => { e.textContent = C.name; });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === S.lang));
    spec(); showResult(); quiz(); firm(); learn(); help(); foot();
  }
  const fields = () => { const v = !!$('#ad').value; $('#clear').hidden = !v; $('#paste').hidden = v || !(navigator.clipboard && navigator.clipboard.readText); };

  // ---------- события ----------
  $('#form').addEventListener('submit', e => { e.preventDefault(); run(); });
  $('#ad').addEventListener('input', () => { $('#warn').textContent = ''; fields(); });
  $('#ad').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) run(); });
  $('#clear').addEventListener('click', () => { $('#ad').value = ''; fields(); $('#ad').focus(); });
  $('#paste').addEventListener('click', async () => { try { $('#ad').value = await navigator.clipboard.readText(); fields(); } catch (e) { $('#warn').textContent = t('nopaste'); } });
  $('#firmform').addEventListener('submit', e => { e.preventDefault(); findFirm(); });
  $('#leave').addEventListener('click', () => { document.body.innerHTML = ''; document.title = ' '; location.replace('https://www.wikipedia.org/'); });
  $('#rep').addEventListener('change', e => { S.rep[+e.target.name.slice(1)] = +e.target.value; report(); });
  document.addEventListener('click', e => {
    const b = e.target.closest('button,[data-do]'); if (!b) return; const d = b.dataset;
    if (d.lang && d.lang !== S.lang) { S.lang = d.lang; store.set(d.lang); draw(); } else if (d.ex) { $('#ad').value = D.examples[S.lang][+d.ex]; fields(); run(); }
    else if (d.a) answer(d.a); else if (d.q) { S.at = +d.q; quiz(); $('#quiz .qtext').focus({ preventScroll: true }); }
    else if (d.land) { S.land = S.land === d.land ? null : d.land; help(); const x = $(`[data-land="${d.land}"]`); if (x) x.focus({ preventScroll: true }); }
    else if (d.do === 'again') { S.res = null; showResult(); fields(); toTop(); $('#ad').focus({ preventScroll: true }); $('#ad').select(); }
    else if (d.do === 'share') { const f = S.res.flags.slice().sort((x, y) => D.weight[y.id] - D.weight[x.id]).slice(0, 4).map(x => D.flags[S.lang][x.id][0]).join('; '); share(S.res.level, f); } else if (d.do === 'shareq') share(S.lv, S.plain);
    else if (d.do === 'copy') { getSelection().selectAllChildren($('#repout .msg')); if (document.execCommand('copy')) toast(t('copied')); }
    else if (d.do === 'restart') { S.quiz = []; S.at = 0; quiz(); }
  });
  for (const ev of ['mouseover', 'focusin', 'mouseout']) $('#result').addEventListener(ev, e => {
    const x = e.target.closest('[data-n]'), n = ev === 'mouseout' || !x ? [] : x.dataset.n.split(' ');
    $$('#result .m').forEach(m => m.classList.toggle('hot', m.dataset.n.split(' ').some(k => n.includes(k))));
  });
  const marks = $$('.links a, .dock a'), see = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) marks.forEach(a => a.classList.toggle('on', a.hash === '#' + x.target.id || (a.closest('.dock') && x.target.id === 'firm' && a.hash === '#seven'))); }), { rootMargin: '-45% 0px -50%' });
  $$('main > section').forEach(s => see.observe(s));
  draw(); fields();
  // если страница опубликована как артефакт Claude и обновилась, вернуть то, что человек уже ввёл
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot && hot.ready) {
    hot.snapshot(() => ({ ad: $('#ad').value, firm: $('#firmname').value, quiz: S.quiz, at: S.at, rep: S.rep, land: S.land }));
    hot.ready(d => { if (!d || !('ad' in d)) return; $('#ad').value = d.ad; $('#firmname').value = d.firm; S.quiz = d.quiz || []; S.at = d.at || 0; S.rep = (d.rep || []).map(x => x === null ? undefined : x); S.land = d.land; draw(); fields(); });
  }
})();
