/* Проверка объявления прямо в браузере. Те же правила, что у бота (rules.py, links.py), шаблоны лежат в data.js.
   Текст человека не покидает страницу. Наружу уходит только адрес сайта: возраст спрашиваем у реестров доменов. */
(function () {
  'use strict';
  const D = window.HS, R = D.rx, K = D.links;
  const rx = (p, f = 'isu') => new RegExp(p, f);
  const one = {}, list = {};
  for (const k of ['UK', 'advice', 'payWords', 'payNum', 'amt', 'payv', 'for_', 'when', 'easy', 'noexp', 'msg', 'msgOnly', 'contact', 'seasonJob',
    'skilled', 'seasonalVisa', 'notSeason', 'dangerNeg', 'danger', 'paid', 'job', 'hello', 'question', 'cos']) one[k] = rx(R[k]);
  for (const k of ['salary', 'negated']) list[k] = R[k].map(p => rx(p));
  for (const k of ['flags', 'ukJobs', 'topic']) list[k] = R[k].map(([a, p]) => [a, rx(p)]);
  const SAL = rx(R.sal, 'u'), PER = rx(R.per, 'u');
  const MASK = R.mask.map(([k, p, f]) => [k, rx(p, 'gu' + f)]);
  const all = r => new RegExp(r.source, r.flags.includes('g') ? r.flags : r.flags + 'g');
  const URLS = rx(R.url, 'giu'), TWO = rx(R.two, 'u');
  const blank = (r, s) => s.replace(all(r), m => ' '.repeat(m.length));

  // ---------- приведение текста ----------
  const FOLD = { 'ё': 'е', 'ғ': 'г', 'ӣ': 'и', 'қ': 'к', 'ӯ': 'у', 'ҳ': 'х', 'ҷ': 'ч', 'ў': 'у', 'ъ': '', 'ь': '', '\u00a0': ' ', '\u0301': '', '’': '', "'": '', 'ʼ': '' };
  const fold = s => Array.from(s.toLowerCase(), c => c in FOLD ? FOLD[c] : c).join('');
  function translit(s) {
    s = s.toLowerCase();
    for (const [a, b] of D.lat2) s = s.split(a).join(b);
    s = s.replace(/(?<=[бвгджзклмнпрстфхцчшщbcdfghjklmnpqrstvwxz])y/g, 'ы').replace(/y/g, 'й');
    return Array.from(s, c => D.lat1[c] || c).join('');
  }
  const count = (s, r) => (s.match(r) || []).length;

  function mask(text) {
    const found = [];
    for (const [name, r] of MASK) {
      text = text.replace(r, m => {
        if (name === 'phone' && m.replace(/\D/g, '').length < 9) return m;
        if (!found.includes(name)) found.push(name);
        return '•••';
      });
    }
    return [text, found];
  }
  const sentences = t => t.split(/[!?;\n]+|\.(?=\s|$)/u).filter(s => s.trim());

  const RATE = [[/£|фунт|gbp|pound/, 1.3], [/€|евро|eur/, 1.1], [/руб|₽|rub/, .0115], [/сомон|смн|tjs/, .105], [/тенге/, .002], [/лир/, .025], [/дирх/, .27]];
  function usd(text) {
    let best = 0;
    for (const [s] of text.matchAll(all(one.amt))) {
      const n = s.replace(/[.,]\d{1,2}(?!\d)/g, '').replace(/[^\d]/g, '');
      if (!n || n.length > 8) continue;
      let v = +n * (/тыс|хазор|\d\s*[кk](?![\p{L}\p{N}_])/u.test(s) ? 1000 : 1);
      const r = RATE.find(x => x[0].test(s));
      if (r) v *= r[1];
      if (v < 60000) best = Math.max(best, v);
    }
    return best;
  }

  function snippet(s, at, len, orig) {
    const sp = [...s.matchAll(/\S+/gu)].map(m => [m.index, m.index + m[0].length]);
    let words = orig.split(/\s+/u).filter(Boolean);
    if (words.length !== sp.length) words = s.split(/\s+/u).filter(Boolean);
    const a = at, b = at + len;
    let i = sp.findIndex(x => x[1] > a); if (i < 0) i = 0;
    let j = sp.length - 1; while (j >= 0 && sp[j][0] >= b) j--; if (j < 0) j = i;
    const stop = k => '.!?;'.includes(s[sp[k][1] - 1]) || s.slice(sp[k][1], sp[k + 1][0]).includes('\n');
    for (let n = 0; n < 2; n++) {
      if (i > 0 && !stop(i - 1)) i--;
      if (j < sp.length - 1 && !stop(j)) j++;
    }
    const out = words.slice(i, j + 1).join(' ').replace(/^[ ,.;:\-–—!?«»"]+|[ ,.;:\-–—!?«»"]+$/g, '');
    return out.length <= 110 ? out : out.slice(0, 107).replace(/ [^ ]*$/, '') + '…';
  }

  function findPay(sent) {
    let clean = sent;
    for (const r of list.negated) clean = blank(r, clean);
    if (clean.includes('gov.uk')) return null;
    let noSal = clean;
    for (const r of list.salary) noSal = blank(r, noSal);
    const m = one.payWords.exec(noSal) || one.payNum.exec(noSal);
    if (m) return m;
    const a = one.amt.exec(noSal);
    return a && (one.payv.test(noSal) || one.for_.test(noSal) || one.when.test(noSal)) ? a : null;
  }

  /* Признаки: [{id, quote, raw}]. raw нужен, чтобы подчеркнуть место в тексте. */
  function flagsOf(text, page = false, skip = []) {
    const raw = text.toLowerCase(), variants = [fold(text)];
    const lat = count(raw, /[a-z]/g), cyr = count(raw, /[а-яёғӣқӯҳҷ]/g);
    if (lat > 12 && lat > cyr) variants.push(fold(translit(text)));
    const out = new Map();
    const put = (k, q) => { if (!out.has(k) && !skip.includes(k)) out.set(k, { id: k, quote: mask(q)[0], raw: q }); };
    const parts = sentences(text);
    for (const t of variants) {
      const ss = sentences(t);
      ss.forEach((s, n) => {
        const o = parts.length === ss.length ? parts[n] : s;
        if (page && one.advice.test(s)) return;
        let m = findPay(s);
        if (m) put('pay', snippet(s, m.index, m[0].length, o));
        let clean = s;
        for (const r of list.negated) clean = blank(r, clean);
        const noSal = blank(list.salary[list.salary.length - 1], clean);
        for (const [k, r] of list.flags) {
          if (page && (k === 'rush' || k === 'inj')) continue;
          m = r.exec(k === 'card' ? noSal : clean);
          if (m && k === 'doc' && list.flags.find(x => x[0] === 'hold')[1].test(clean)) continue;
          if (m) put(k, snippet(s, m.index, m[0].length, o));
        }
      });
      const top = usd(t), ctx = SAL.test(t) || PER.test(t), e = one.easy.exec(t);
      const [big, bigNo] = one.UK.test(t) ? [4000, 3600] : [3000, 2500];
      if (!page && ((ctx && top >= big) || (ctx && top >= bigNo && one.noexp.test(t)) || (e && (ctx || top)))) {
        let m = e;
        if (!m) for (const a of t.matchAll(all(one.amt))) if (usd(a[0]) === top) { m = a; break; }
        if (m) put('good', snippet(t, m.index, m[0].length, text));
      }
      const uk = one.UK.test(t), sw = one.skilled.exec(t);
      if (sw) {
        const at = Math.max(0, sw.index - 500), near = t.slice(at, sw.index + sw[0].length + 500);
        for (const [, r] of list.ukJobs) {
          const m = r.exec(near);
          if (m) { put('uk_job', snippet(t, m.index + at, m[0].length, text)); break; }
        }
      }
      const sv = one.seasonalVisa.exec(t);
      if (sv && (uk || sv[0].includes('seasonal'))) {
        const at = Math.max(0, sv.index - 400), near = t.slice(at, sv.index + sv[0].length + 400), m = one.notSeason.exec(near);
        if (m && !one.seasonJob.test(near.split(sv[0]).join(' '))) put('uk_season', snippet(t, m.index + at, m[0].length, text));
      }
      const g = one.msg.exec(t);
      if (g && !page) {
        if (uk && one.seasonJob.test(t)) put('uk_msg', snippet(t, g.index, g[0].length, text));
        else if (one.msgOnly.test(t) || !one.contact.test(t)) put('msg', snippet(t, g.index, g[0].length, text));
      }
    }
    const res = [...out.values()];
    return res.filter(f => f.id === 'inj').concat(res.filter(f => f.id !== 'inj'));
  }

  function level(ids) {
    ids = [...new Set(ids)];
    const w = ids.map(i => D.weight[i]), score = w.reduce((a, b) => a + b, 0);
    return score >= 4 || w.filter(x => x >= 2).length >= 2 ? 'red' : score ? 'orange' : 'grey';
  }

  function dangerKind(text) {
    let t = fold(text);
    if (count(t, /[a-z]/g) > count(t, /[а-я]/g)) t += ' \n ' + fold(translit(text));
    const clean = t.replace(all(one.dangerNeg), ' ');
    return one.danger.test(clean) ? 'danger' : one.paid.test(clean) ? 'paid' : null;
  }

  function classify(text) {
    const t = fold(text).trim();
    if (one.hello.test(t)) return ['hello', []];
    const d = dangerKind(text);
    if (d) return [d, []];
    const fl = flagsOf(text), asks = one.question.test(t) || (t.endsWith('?') && t.length < 160);
    if (asks && (!fl.length || (t.length < 70 && !one.amt.test(t)))) return ['question', fl];
    if (fl.length) return ['ad', fl];
    if (t.length >= 25 && (one.job.test(t) || one.job.test(fold(translit(text))))) return ['ad', []];
    return ['unclear', []];
  }

  // ---------- ссылки ----------
  const findLinks = text => [...new Set([...text.matchAll(URLS)].map(m => m[0].replace(/[.,;:!?)»\]'"]+$/, '')))];
  const inside = (host, names) => names.find(n => host === n || host.endsWith('.' + n));
  function parse(u) {
    u = u.trim();
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    let p;
    try { p = new URL(u); } catch (e) { return null; }
    const host = p.hostname.replace(/\.$/, '').toLowerCase();
    return !host || !/[.:]/.test(host) || p.username || p.password || p.port || u.length > 2000 ? null
      : { p, host, typed: (u.match(/^https?:\/\/([^/?#]+)/i) || ['', host])[1].toLowerCase() };
  }
  function base(host) {
    const a = host.split('.');
    return a.slice(TWO.test(host) && a.length > 2 ? -3 : -2).join('.');
  }
  function official(host) {
    const d = host.endsWith('.example') ? K.demoOfficial : { ...K.operators, ...K.official }, n = inside(host, Object.keys(d));
    return n ? d[n] : null;
  }
  function dist(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      let prev = row[0]; row[0] = i;
      for (let j = 1; j <= b.length; j++) [prev, row[j]] = [row[j], Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] !== b[j - 1]))];
    }
    return row[b.length];
  }
  const tr = (s, a, b) => Array.from(s, c => { const i = a.indexOf(c); return i < 0 ? c : b[i]; }).join('');
  function lookalike(host, typed) {
    if (official(host) || inside(host, [...K.chats, ...K.short, ...K.free])) return null;
    const fix = s => tr(s, '013457', 'oieast'), shown = tr(typed || host, 'аеорсухіј', 'aeopcyxij');
    const whole = shown.replace(/[^a-z0-9]/g, ''), v = [whole, fix(whole), fix(whole.replace(/1/g, 'l'))];
    if (host.endsWith('.example')) return v.some(x => x.includes('greenfieldseasonal')) ? 'greenfield-seasonal.example' : null;
    for (const b in K.brands) if (v.some(x => x.includes(b))) return K.brands[b];
    const name = fix(base(shown).split('.')[0]);
    return Object.keys(K.operators).find(o => { const r = o.split('.')[0]; return r.length >= 7 && dist(name, r) <= 2; }) || null;
  }
  const RDAP = { // реестры, которые отвечают браузеру напрямую; остальные через rdap.org
    com: 'https://rdap.verisign.com/com/v1/domain/', net: 'https://rdap.verisign.com/net/v1/domain/', org: 'https://rdap.publicinterestregistry.org/rdap/domain/',
    uk: 'https://rdap.nominet.uk/uk/domain/', xyz: 'https://rdap.centralnic.com/xyz/domain/', online: 'https://rdap.radix.host/rdap/domain/',
    site: 'https://rdap.radix.host/rdap/domain/', info: 'https://rdap.identitydigital.services/rdap/domain/', pl: 'https://rdap.dns.pl/domain/', top: 'https://rdap.zdnsgtld.com/top/domain/',
  };
  async function age(host) {
    const d = base(host);
    if (/\.(ru|su|xn--p1ai)$/.test(d)) return null; // для этих зон браузеру спросить негде
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 7000);
    try {
      const z = d.split('.').pop();
      const r = await fetch((RDAP[z] || 'https://rdap.org/domain/') + d, { signal: stop.signal, referrerPolicy: 'no-referrer', credentials: 'omit' });
      const e = ((await r.json()).events || []).find(x => x.eventAction === 'registration');
      return e ? Math.floor((Date.now() - Date.parse(e.eventDate)) / 864e5) : null;
    } catch (e) { return null; } finally { clearTimeout(t); }
  }
  async function checkLink(u) {
    const x = parse(u);
    if (!x) return { bad: true, host: u.slice(0, 60), raw: u, flags: [] };
    const { p, host } = x, flags = [], add = (id, quote = '') => { if (!flags.some(f => f.id === id)) flags.push({ id, quote, raw: u }); };
    const demo = host.endsWith('.example'), off = official(host), res = { host, show: host, raw: u, flags, demo, official: off, like: null, age: null, read: false };
    const ip = /^[\d.]+$|:/.test(host);
    if (ip) add('ip', host);
    if (inside(host, K.short)) add('short', host);
    if (p.protocol === 'http:' && !demo) add('http');
    if (!off) { res.like = lookalike(host, x.typed); if (res.like) add('fake', res.like); }
    if (inside(host, K.chats)) {
      if (p.pathname.length > 1 && p.pathname.length < 40) res.show = host + p.pathname.replace(/\/$/, '');
      add('chat', host);
    } else if (inside(host, K.free)) add('free', host);
    else if (demo) { const d = K.demo[host]; if (d) { res.age = d[0]; res.read = true; if (!off) for (const f of flagsOf(d[1], true)) if (!flags.some(y => y.id === f.id)) flags.push({ ...f, raw: u }); } }
    else if (!ip && !inside(host, K.short)) res.age = await age(host);
    if (res.age !== null && !off) { if (res.age < 180) add('new'); else if (res.age < 365) add('young'); }
    return res;
  }

  // ---------- договор ----------
  // В честном договоре есть «задержка зарплаты» и «удерживать паспорт». Это условия, а не жалоба человека.
  const CONTRACT = rx('договор[^\\n]{0,40}(?:№|n\\s*\\d)|(?:далее|именуем)[^\\n]{0,40}(?:работодател|работник)|шартномаи\\s+мехнат[^\\n]{0,40}(?:№|n\\s*\\d)|минбаъд[^\\n]{0,30}(?:корфармо|корманд)');
  const isContract = text => text.length > 200 && CONTRACT.test(fold(text)) && /работодател|корфармо/.test(fold(text));

  // ---------- главное ----------
  async function check(text) {
    const found = findLinks(text), words = text.replace(URLS, ' ').trim();
    const [safe, masked] = mask(text.replace(URLS, '…'));
    const contract = isContract(safe);
    let [kind, flags] = !words ? ['link', []] : contract ? ['ad', flagsOf(safe, false, ['rush', 'good', 'msg'])] : classify(safe);
    if (contract) { // договор и крик о помощи в одном тексте: смотрим фразы от первого лица
      const own = sentences(safe).filter(s => /(^|[^а-я])(я|меня|мне|мной|нас|нам|ман|маро|моро)(?![а-я])/.test(fold(s))).join('. '), d = own && dangerKind(own);
      if (d) kind = d;
    }
    if (kind === 'danger' || kind === 'paid') return { kind };
    if (!found.length && kind === 'question') {
      const k = list.topic.find(x => x[1].test(fold(text)));
      return { kind: 'question', card: k ? k[0] : null };
    }
    if (!found.length && kind !== 'ad') return { kind: 'unclear' };
    flags = flags.slice();
    const links = await Promise.all(found.slice(0, 2).map(checkLink));
    for (const l of links) for (const f of l.flags) if (!flags.some(x => x.id === f.id)) flags.push(f);
    if (links.some(l => !l.bad && !l.flags.some(f => f.id === 'chat' || f.id === 'free'))) flags = flags.filter(f => f.id !== 'msg');
    const w = f => Math.min(D.weight[f.id], 4);
    flags.sort((a, b) => w(b) - w(a) || D.order.indexOf(a.id) - D.order.indexOf(b.id));
    let lv = level(flags.map(f => f.id));
    if (lv === 'grey' && !words) lv = links.length && links.every(l => l.official) ? 'official' : 'nodata';
    return { kind: 'ad', level: lv, flags, links, masked, contract, many: found.length > 2, cos: one.cos.test(fold(safe)), text };
  }

  // ---------- реестр Великобритании ----------
  const norm = s => s.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^\p{L}\p{N}_\s]/gu, ' ')
    .replace(/(?<![\p{L}\p{N}_])(limited|ltd|llp|plc|lp|inc|llc|the|uk|co|company)(?![\p{L}\p{N}_])/gu, ' ').replace(/\s+/g, ' ').trim();
  let reg = null;
  function loadReg() {
    return reg = reg || new Promise((ok, no) => {
      const s = document.createElement('script'), here = document.getElementById('reg'); // в версии одним файлом реестр лежит внутри страницы
      const read = async () => {
        try {
          const bin = Uint8Array.from(atob(here ? here.textContent.trim() : window.HS_REG), c => c.charCodeAt(0)); window.HS_REG = null;
          const txt = await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text(), m = new Map();
          for (const line of txt.split('\n')) if (line) { const r = line.split('\t'), k = norm(r[0]); m.has(k) ? m.get(k).push(r) : m.set(k, [r]); }
          ok(m);
        } catch (e) { no(e); }
      };
      if (here) return read();
      s.src = 'sponsors.js'; s.onerror = no; s.onload = read; document.head.append(s);
    }).catch(e => { reg = null; throw e; });
  }
  async function company(name) {
    const m = await loadReg(), q = norm(name);
    if (q.length < 2) return ['no', []];
    if (m.has(q)) return ['yes', m.get(q).slice(0, 3)];
    const words = q.split(' '), hit = [];
    if (q.length >= 4) for (const [k, v] of m) {
      const kw = k.split(' ');
      if (words.every(w => kw.includes(w)) || (q.length >= 7 && (k.startsWith(q) || (q.startsWith(k + ' ') && k.length >= 8)))) hit.push([Math.abs(k.length - q.length), v[0]]);
    }
    hit.sort((a, b) => a[0] - b[0] || (a[1][0] < b[1][0] ? -1 : 1));
    return hit.length ? ['like', hit.slice(0, 4).map(h => h[1])] : ['no', []];
  }

  window.Engine = { check, company, classify, flagsOf, level, mask, fold, findLinks, official, lookalike, parse, isContract, URLS };
})();
