(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LANGS = ['zh', 'en', 'ja', 'ko'].filter((k) => window.LOCALES && LOCALES[k]);
  const B = window.BASE;
  const mix = ColorUtil.mix;

  /* ---------- 语言 ---------- */
  let LANG, L, U, S, PL, EL, MO, ASP, DIG, PH, HOUSES, CONST, lastResult = null;
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  };
  function detectLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.includes(q)) return q;
    const saved = localStorage.getItem('xingpan-lang');
    if (saved && LANGS.includes(saved)) return saved;
    for (const l of navigator.languages || [navigator.language || 'zh']) {
      const p = l.toLowerCase().slice(0, 2);
      if (LANGS.includes(p)) return p;
    }
    return 'en';
  }
  function loadLang(code) {
    LANG = code; L = LOCALES[code]; U = L.ui;
    S = B.SIGNS.map((b, i) => {
      const light = (lum(b.color) + lum(b.color2)) / 2 > 0.5;
      return Object.assign({}, b, L.SIGNS[i], {
        idx: i, glyph: b.glyph + '\uFE0E', light,
        tint: mix(b.color, '#ffffff', 0.84), soft: mix(b.color, '#ffffff', 0.55), deep: mix(b.color, '#000000', light ? 0.52 : 0.38)
      });
    });
    EL = B.ELEMENTS.map((b, i) => Object.assign({}, b, L.ELEMENTS[i], { tint: mix(b.color, '#ffffff', 0.86), deep: mix(b.color, '#000000', 0.45) }));
    MO = B.MODES.map((b, i) => Object.assign({}, b, L.MODES[i]));
    PL = Object.fromEntries(Object.keys(B.PLANETS).map((k) => [k, Object.assign({ glyph: B.PLANETS[k] }, L.PLANETS[k])]));
    ASP = Object.fromEntries(Object.keys(B.ASPECTS).map((k) => [k, Object.assign({ color: B.ASPECTS[k], angle: B.ASPECT_ANGLES[k] }, L.ASPECTS[k])]));
    DIG = Object.fromEntries(Object.keys(B.DIGNITY).map((k) => [k, Object.assign({ cls: B.DIGNITY[k] }, L.DIGNITY[k])]));
    PH = B.MOON_PHASES.map((icon, i) => Object.assign({ icon }, L.MOON_PHASES[i]));
    HOUSES = L.HOUSES; CONST = L.CONSTELLATIONS;
    try { localStorage.setItem('xingpan-lang', code); } catch (e) { /* ignore */ }
  }

  const cv = (sign) => `--c1:${S[sign].color};--tint:${S[sign].tint};--soft:${S[sign].soft};--deep:${S[sign].deep}`;
  const mas = (sign, mood, size, cls) => mascot(sign, S[sign].color, mood, size, cls);
  const fmtDeg = (d) => { const deg = Math.floor(d); const min = Math.floor((d - deg) * 60); return `${deg}°${String(min).padStart(2, '0')}′`; };
  const pill = (sign, extra = '', sm = false) => `<span class="pill${sm ? ' sm' : ''}" style="${cv(sign)}">${S[sign].glyph} ${S[sign].short}${extra}</span>`;
  const join = (arr) => arr.join(U.listSep);
  const pname = (k) => (k === 'ASC' ? U.ascWord : PL[k].name);
  const ELEM_OF = (sign) => EL[sign % 4];
  const MODE_OF = (sign) => MO[sign % 3];
  const band = (cls, inner, style = '') => `<section class="band ${cls}" ${style ? `style="${style}"` : ''}><div class="wrap">${inner}</div></section>`;
  const secHead = (kicker, title, desc) => `<div class="sec-head"><div class="sec-kicker">${kicker}</div><h2 class="sec-title">${title}</h2>${desc ? `<p class="sec-desc">${desc}</p>` : ''}</div>`;

  /* ---------- 导航阴影 & 入场动画 ---------- */
  addEventListener('scroll', () => $('.nav').classList.toggle('scrolled', scrollY > 10), { passive: true });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  function reveal(root) {
    root.querySelectorAll('.sec-head, .grid > *, .wheel-wrap > *, .asp-wrap > *, .mascot-strip > *').forEach((el, i) => {
      el.classList.add('reveal'); el.style.transitionDelay = `${(i % 4) * 60}ms`;
      if (io) io.observe(el); else el.classList.add('in');
    });
  }

  /* ---------- 静态文案 & 城市 & 团子 ---------- */
  const citySel = $('#city');
  const cityName = (c) => c[CITY_LANG_INDEX[LANG]] || c[1];
  function fillCities(keep) {
    const order = LANG === 'ja' ? ['jp', 'cn', 'kr', 'asia', 'world'] : LANG === 'ko' ? ['kr', 'cn', 'jp', 'asia', 'world'] : LANG === 'en' ? ['world', 'cn', 'jp', 'kr', 'asia'] : ['cn', 'jp', 'kr', 'asia', 'world'];
    const groups = Object.fromEntries(order.map((g) => [g, []]));
    CITIES.forEach((c, i) => groups[c[7]].push(`<option value="${i}">${esc(cityName(c))}</option>`));
    citySel.innerHTML = order.map((g) => `<optgroup label="${U.cityGroups[g]}">${groups[g].join('')}</optgroup>`).join('') +
      `<optgroup label="${U.manualGroup}"><option value="manual">${U.manualOpt}</option></optgroup>`;
    if (keep !== undefined && keep !== null && keep !== '') citySel.value = keep;
    else citySel.value = String(CITIES.findIndex((c) => cityName(c) === DEFAULT_CITY[LANG]));
  }
  function applyStatic() {
    document.documentElement.lang = L.meta.htmlLang;
    document.title = L.meta.title;
    const md = document.querySelector('meta[name=description]'); if (md) md.content = L.meta.desc;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.innerHTML = U[el.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = U[el.dataset.i18nPh]; });
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('on', b.dataset.lang === LANG));
    $('.logo-text').textContent = U.brand.replace(/^✦\s*/, '');
    $('#mascotStrip').innerHTML = S.map((s, i) => `<div class="mcard" style="${cv(i)}">${mas(i, ['happy', 'cool', 'wow', 'happy'][i % 4], 84)}<div class="n">${s.short}</div><div class="d">${s.dates}</div></div>`).join('');
    if (!$('#mascotStrip').dataset.revealed) { reveal($('#intro')); $('#mascotStrip').dataset.revealed = '1'; }
    else $('#mascotStrip').querySelectorAll('.mcard').forEach((el) => el.classList.add('reveal', 'in'));
  }
  function decorate() {
    $('#announceMascot').innerHTML = mascot(null, '#99E39E', 'cool', 26);
    $('#logoIcon').innerHTML = mascot(null, '#7FD6A0', 'happy', 32);
    $('#introIcon').innerHTML = mascot(null, '#7FD6A0', 'cool', 92);
    $('#footerMascots').innerHTML = B.SIGNS.map((s, i) => mascot(i, s.color, 'happy', 40)).join('');
  }
  function buildSwitcher() {
    $('#langSwitch').innerHTML = LANGS.map((k) => `<button type="button" class="lang-btn" data-lang="${k}">${LOCALES[k].meta.label}</button>`).join('');
    $('#langSwitch').addEventListener('click', (e) => {
      const b = e.target.closest('.lang-btn'); if (!b || b.dataset.lang === LANG) return;
      setLang(b.dataset.lang);
    });
  }
  function cleanHomeUrl() {
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      return location.origin + location.pathname;
    }
    return '';
  }
  function syncLangUrl() {
    try {
      const q = new URLSearchParams();
      if (LANG && LANG !== 'zh') q.set('lang', LANG);
      const qs = q.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    } catch (err) { /* file:// 等环境可能不允许 */ }
  }
  function setLang(code, initial) {
    const keep = initial ? null : citySel.value;
    loadLang(code); applyStatic(); fillCities(keep);
    if (lastResult) render(lastResult, true);
    if (!initial) syncLangUrl();
  }
  function goForm(e) {
    if (e) e.preventDefault();
    lastResult = null; $('#result').classList.add('hidden'); $('#intro').classList.remove('hidden');
    syncLangUrl();
    scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => $('#date').focus({ preventScroll: true }), 400);
  }

  decorate();
  buildSwitcher();
  setLang(detectLang(), true);
  $('#navCta').addEventListener('click', goForm);
  $('#announce').addEventListener('click', goForm);
  $('#logo').addEventListener('click', goForm);

  citySel.addEventListener('change', () => $('#manual').classList.toggle('hidden', citySel.value !== 'manual'));
  $('#unknownTime').addEventListener('change', (e) => { $('#time').disabled = e.target.checked; });

  try {
    const saved = JSON.parse(localStorage.getItem('xingpan-last') || 'null');
    if (saved) {
      $('#name').value = saved.name || ''; $('#date').value = saved.date; $('#time').value = saved.time;
      $('#unknownTime').checked = !!saved.unknown; $('#time').disabled = !!saved.unknown;
      if (saved.city && (saved.city === 'manual' || CITIES[+saved.city])) citySel.value = saved.city;
      if (saved.city === 'manual') { $('#manual').classList.remove('hidden'); $('#lat').value = saved.lat; $('#lon').value = saved.lon; $('#utc').value = saved.utc; }
    }
  } catch (e) { /* ignore */ }

  // 隐私保护：公开链接绝不携带出生年月日、时刻、城市或坐标参数；若旧链接带有敏感参数，加载时立即剥离
  const QP = new URLSearchParams(location.search);
  if (['d', 't', 'nt', 'c', 'lat', 'lon', 'utc', 'n'].some((k) => QP.has(k))) {
    syncLangUrl();
  }

  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const [y, m, d] = $('#date').value.split('-').map(Number);
    if (!y || !m || !d) return toast(U.toastNeedDate);
    const unknown = $('#unknownTime').checked;
    const [h, mi] = ($('#time').value || '12:00').split(':').map(Number);
    let lat, lon, tz, manualOffset, cityIdx = null;
    if (citySel.value === 'manual') {
      lat = +$('#lat').value; lon = +$('#lon').value; tz = 'manual'; manualOffset = +$('#utc').value;
    } else {
      cityIdx = +citySel.value; const c = CITIES[cityIdx]; lat = c[4]; lon = c[5]; tz = c[6];
    }
    const name = $('#name').value.trim();
    try {
      localStorage.setItem('xingpan-last', JSON.stringify({ name, date: $('#date').value, time: $('#time').value, unknown, city: citySel.value, lat: $('#lat').value, lon: $('#lon').value, utc: $('#utc').value }));
    } catch (err) { /* ignore */ }
    let r;
    try {
      r = AstroCalc.compute({ y, m, d, h, mi, timeKnown: !unknown, lat, lon, tz, manualOffset });
    } catch (err) { console.error(err); return toast(U.toastError); }
    r.name = name; r.cityIdx = cityIdx; r.ymdhm = [y, m, d, String(h).padStart(2, '0'), String(mi).padStart(2, '0')];
    render(r);
    syncLangUrl();
  });

  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  /* ---------- 渲染 ---------- */
  function render(r, keepScroll) {
    lastResult = r;
    const el = $('#result');
    el.innerHTML = [heroHTML(r), big3HTML(r), wheelHTML(r), planetsHTML(r), balanceHTML(r), aspectsHTML(r), secretsHTML(r), nodesHTML(r), timeHTML(r), ledgerHTML(r), ctaHTML(r)].join('');
    el.classList.remove('hidden');
    $('#intro').classList.add('hidden');
    drawWheel(r);
    reveal(el);
    if (keepScroll) el.querySelectorAll('.reveal').forEach((x) => x.classList.add('in'));
    setTimeout(() => {
      el.querySelectorAll('[data-h]').forEach((x) => { x.style.height = x.dataset.h; });
      el.querySelectorAll('[data-w]').forEach((x) => { x.style.width = x.dataset.w; });
    }, 150);
    el.querySelectorAll('.js-again').forEach((b) => { b.onclick = goForm; });
    el.querySelectorAll('.js-save-card').forEach((b) => { b.onclick = () => saveShareCard(r); });
    el.querySelectorAll('.js-copy').forEach((b) => {
      b.onclick = () => {
        const txt = shareText(r);
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(U.toastCopied), () => { prompt(U.copyPrompt, txt); });
      };
    });
    if (!keepScroll) scrollTo({ top: 0, behavior: 'smooth' });
  }

  function placeName(r) {
    if (r.cityIdx !== null && r.cityIdx !== undefined) return cityName(CITIES[r.cityIdx]);
    return `${r.input.lat.toFixed(2)}, ${r.input.lon.toFixed(2)}`;
  }
  function shareText(r) {
    const g = (i) => `${S[i].short}${S[i].glyph}`;
    const home = cleanHomeUrl();
    return U.share(g(r.P.Sun.sign), g(r.P.Moon.sign), r.axes ? g(r.axes.ASC.sign) : '', S[r.P.Sun.sign].dayRole, S[r.P.Moon.sign].nightNeed) + (home ? `\n${home}` : '');
  }

  /* ---------- 打码星盘分享卡片图（1080×1350 PNG，绝不含出生日期/时刻/城市） ---------- */
  function svgToImg(svgStr) {
    return new Promise((resolve) => {
      let s = svgStr;
      if (!s.includes('xmlns=')) s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      const img = new Image();
      const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }
  function rrect(ctx, x, y, w, h, rad) {
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }
  function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
    const units = LANG === 'en' ? text.split(/(\s+)/) : Array.from(text);
    let line = '', lines = [];
    for (const u of units) {
      const test = line + u;
      if (ctx.measureText(test).width > maxW && line.trim()) {
        lines.push(line.trim());
        line = u.trimStart();
      } else {
        line = test;
      }
    }
    if (line.trim()) lines.push(line.trim());
    lines.slice(0, maxLines).forEach((ln, i) => ctx.fillText(ln, x, y + i * lineH));
    return Math.min(lines.length, maxLines);
  }
  async function saveShareCard(r) {
    try {
      const W = 1080, H = 1350;
      const canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext('2d');
      const sun = r.P.Sun.sign, moon = r.P.Moon.sign, asc = r.axes ? r.axes.ASC.sign : null;
      const s = S[sun];
      const ff = getComputedStyle(document.body).fontFamily || 'sans-serif';

      // 背景柔和渐变
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, s.tint);
      bg.addColorStop(0.58, '#FFFFFF');
      bg.addColorStop(1, '#F6FBF8');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // 装饰轨道环
      ctx.save();
      ctx.strokeStyle = s.color;
      ctx.globalAlpha = 0.14;
      ctx.lineWidth = 3;
      [340, 440, 540].forEach((rad, i) => {
        ctx.beginPath();
        ctx.setLineDash(i === 1 ? [10, 14] : []);
        ctx.arc(W / 2, 260, rad, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // 顶部品牌胶囊
      ctx.save();
      ctx.font = `700 28px ${ff}`;
      const brandLabel = U.brand;
      const bw = ctx.measureText(brandLabel).width + 56;
      rrect(ctx, (W - bw) / 2, 62, bw, 58, 29);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.fill();
      ctx.fillStyle = '#12101C';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(brandLabel, W / 2, 92);
      ctx.restore();

      // 主团子白圆卡片
      const sunImg = await svgToImg(mas(sun, 'cool', 180));
      const moonImg = await svgToImg(mas(moon, 'sleepy', 140));
      const ascImg = asc !== null ? await svgToImg(mas(asc, 'wow', 140)) : null;

      ctx.save();
      rrect(ctx, (W - 210) / 2, 154, 210, 210, 56);
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(18,16,28,0.12)';
      ctx.shadowBlur = 36;
      ctx.shadowOffsetY = 14;
      ctx.fill();
      ctx.restore();
      if (sunImg) ctx.drawImage(sunImg, (W - 176) / 2, 171, 176, 176);

      // 昵称与大标题
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(18,16,28,0.6)';
      ctx.font = `600 32px ${ff}`;
      ctx.fillText(U.wow(r.name || ''), W / 2, 396);

      ctx.fillStyle = s.deep;
      ctx.font = `800 ${LANG === 'en' ? 76 : 92}px ${ff}`;
      ctx.fillText(s.nick, W / 2, 448);

      ctx.fillStyle = 'rgba(18,16,28,0.58)';
      ctx.font = `500 26px ${ff}`;
      ctx.fillText(`${s.name} · ${ELEM_OF(sun).icon} ${ELEM_OF(sun).name} · ${MODE_OF(sun).name}`, W / 2, 562);

      // 三巨头卡片（太阳 / 月亮 / 上升）
      const trioItems = [
        { k: U.trioSun.split('·')[0].trim(), v: `${S[sun].glyph} ${S[sun].short}`, tint: S[sun].tint, deep: S[sun].deep, img: sunImg },
        { k: U.trioMoon.split('·')[0].trim(), v: `${S[moon].glyph} ${S[moon].short}`, tint: S[moon].tint, deep: S[moon].deep, img: moonImg },
        asc !== null
          ? { k: U.trioAsc.split('·')[0].trim(), v: `${S[asc].glyph} ${S[asc].short}`, tint: S[asc].tint, deep: S[asc].deep, img: ascImg }
          : { k: U.trioAscShort, v: U.cardNoTime, tint: '#F3F3F5', deep: 'rgba(18,16,28,0.42)', img: null }
      ];
      const cw = 300, ch = 228, gap = 24, sx = (W - (cw * 3 + gap * 2)) / 2, sy = 632;
      trioItems.forEach((it, idx) => {
        const x = sx + idx * (cw + gap);
        ctx.save();
        rrect(ctx, x, sy, cw, ch, 36);
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = 'rgba(18,16,28,0.08)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 10;
        ctx.fill();
        ctx.restore();

        rrect(ctx, x + (cw - 104) / 2, sy + 20, 104, 104, 30);
        ctx.fillStyle = it.tint;
        ctx.fill();
        if (it.img) {
          ctx.drawImage(it.img, x + (cw - 92) / 2, sy + 26, 92, 92);
        } else {
          ctx.fillStyle = 'rgba(18,16,28,0.32)';
          ctx.font = `800 44px ${ff}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', x + cw / 2, sy + 72);
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = 'rgba(18,16,28,0.52)';
        ctx.font = `600 22px ${ff}`;
        ctx.fillText(it.k, x + cw / 2, sy + 138);
        ctx.fillStyle = it.deep;
        ctx.font = `800 32px ${ff}`;
        ctx.fillText(it.v, x + cw / 2, sy + 170);
      });

      // 一句话人物画像白卡
      const px = 72, py = 898, pw = W - 144, ph = 220;
      ctx.save();
      rrect(ctx, px, py, pw, ph, 36);
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(18,16,28,0.07)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.fill();
      ctx.restore();

      const plainPortrait = U.portrait(s.dayRole, asc !== null ? S[asc].firstLook : null, S[moon].nightNeed).replace(/<[^>]+>/g, '');
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#12101C';
      ctx.font = `600 30px ${ff}`;
      wrapText(ctx, plainPortrait, px + 44, py + 42, pw - 88, 48, 3);

      // 隐私打码声明胶囊 + 底部主页网址（绝不含任何出生参数）
      ctx.save();
      rrect(ctx, 110, 1158, W - 220, 56, 28);
      ctx.fillStyle = '#DEF4E6';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#1F6A45';
      ctx.font = `700 24px ${ff}`;
      ctx.fillText(U.cardPrivacyBadge, W / 2, 1187);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(18,16,28,0.48)';
      ctx.font = `500 22px ${ff}`;
      const home = cleanHomeUrl();
      ctx.fillText(home ? `${U.cardFooter} · ${home.replace(/^https?:\/\//, '')}` : U.cardFooter, W / 2, 1244);

      const link = document.createElement('a');
      link.download = `star-coordinates-${LANG}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast(U.toastCardSaved);
    } catch (err) {
      console.error(err);
      toast(U.toastError);
    }
  }

  function heroHTML(r) {
    const sun = r.P.Sun.sign, moon = r.P.Moon.sign, asc = r.axes ? r.axes.ASC.sign : null;
    const s = S[sun];
    const trio = (k, sign, mood, sub) => `<div class="trio-item" style="${cv(sign)}">${mas(sign, mood, 54)}<div><div class="k">${k}</div><div class="v">${S[sign].glyph} ${S[sign].short}</div>${sub ? `<div class="s">${sub}</div>` : ''}</div></div>`;
    const otherMoon = r.moonRange ? r.moonRange.find((x) => x !== moon) : undefined;
    const moonSub = otherMoon !== undefined ? U.moonMaybe(S[otherMoon].short) : '';
    const [y, m, d, hh, mm] = r.ymdhm;
    let dst = '';
    if (r.input.tz !== 'manual' && r.timeKnown) {
      const std = Math.min(AstroCalc.localToUTC(y, 1, 15, 12, 0, r.input.tz).offset, AstroCalc.localToUTC(y, 7, 15, 12, 0, r.input.tz).offset);
      if (r.offset > std) dst = ` · ${U.dstNote}`;
    }
    return `
    <section class="hero-band res-hero" style="${cv(sun)}">
      <svg class="hero-deco" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><circle cx="600" cy="520" r="420" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="600" cy="520" r="330" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 10"/><circle cx="600" cy="520" r="240" fill="none" stroke="currentColor" stroke-width="2"/></svg>
      <div class="wrap hero-inner">
        <div class="app-icon">${mas(sun, 'cool', 92)}</div>
        <div class="hero-wow">${U.wow(r.name ? esc(r.name) : '')}</div>
        <div class="hero-nick">${s.nick}</div>
        <div class="hero-sub">${U.heroSub(s, ELEM_OF(sun), MODE_OF(sun))}</div>
        <div class="hero-trio">
          ${trio(U.trioSun, sun, 'cool')}
          ${trio(U.trioMoon, moon, 'sleepy', moonSub)}
          ${asc !== null ? trio(U.trioAsc, asc, 'wow') : `<div class="trio-item locked"><div class="q">?</div><div><div class="k">${U.trioAscShort}</div><div class="v" style="color:var(--ink3)">?</div><div class="s">${U.needTime}</div></div></div>`}
        </div>
        <div class="hero-portrait">${U.portrait(s.dayRole, asc !== null ? S[asc].firstLook : null, S[moon].nightNeed)}</div>
        <div class="hero-actions">
          <button class="pill-black js-save-card">✦ ${U.btnSaveCard}</button>
          <button class="pill-white js-copy">${U.btnCopy}</button>
          <button class="pill-white js-again">${U.btnAgain}</button>
        </div>
        <div class="notice">${U.dateStr(y, m, d, hh, mm, r.timeKnown)} · ${esc(placeName(r))}${dst}</div>
      </div>
    </section>`;
  }

  function big3HTML(r) {
    const sun = r.P.Sun.sign, moon = r.P.Moon.sign;
    const meta = (sign, p) => `${ELEM_OF(sign).icon} ${ELEM_OF(sign).name} · ${MODE_OF(sign).name} · ${fmtDeg(p.deg)}${p.house ? ` · ${U.houseShort(p.house)}` : ''}`;
    const tags = (sign) => S[sign].keywords.map((k) => `<span class="tag">${k}</span>`).join('');
    const sunCard = `
      <article class="b3" style="${cv(sun)}">
        <div class="b3-role">${U.sunRole}</div>
        <div class="b3-sign">${U.sunSign(S[sun].short)}<small>${S[sun].dates}</small></div>
        <div class="b3-meta">${meta(sun, r.P.Sun)}</div>
        ${tags(sun)}
        <div class="b3-title">${S[sun].sun.title}</div>
        <p>${S[sun].sun.text}</p>
        <div class="b3-box"><b>${U.giftLabel}</b>${S[sun].gift}</div>
        <div class="b3-box"><b>${U.tipLabel}</b>${S[sun].tip}</div>
        <div class="b3-box"><b>${U.mythLabel}</b>${S[sun].myth}</div>
        ${mas(sun, 'cool', 120)}
      </article>`;
    const moonNote = r.moonRange && r.moonRange.length > 1 ? `<div class="b3-box">${U.moonNote(S[r.moonRange[0]].short, S[r.moonRange[1]].short)}</div>` : '';
    const moonCard = `
      <article class="b3" style="${cv(moon)}">
        <div class="b3-role">${U.moonRole}</div>
        <div class="b3-sign">${U.moonSign(S[moon].short)}</div>
        <div class="b3-meta">${meta(moon, r.P.Moon)}</div>
        ${tags(moon)}
        <div class="b3-title">${S[moon].moon.title}</div>
        <p>${S[moon].moon.text}</p>
        <div class="b3-box"><b>${U.careLabel}</b>${S[moon].moon.care}</div>
        ${moonNote}
        ${mas(moon, 'sleepy', 120)}
      </article>`;
    let ascCard;
    if (r.axes) {
      const asc = r.axes.ASC.sign;
      ascCard = `
      <article class="b3" style="${cv(asc)}">
        <div class="b3-role">${U.ascRole}</div>
        <div class="b3-sign">${U.ascSign(S[asc].short)}</div>
        <div class="b3-meta">${meta(asc, r.axes.ASC)}</div>
        ${tags(asc)}
        <div class="b3-title">${S[asc].asc.title}</div>
        <p>${S[asc].asc.text}</p>
        <div class="b3-box"><b>${U.ascBoxLabel}</b>${U.ascBoxText}</div>
        ${mas(asc, 'wow', 120)}
      </article>`;
    } else {
      ascCard = `<article class="b3 locked"><div class="q">?</div><div class="b3-role" style="color:var(--ink2)">${U.lockedRole}</div><div class="b3-sign" style="color:var(--ink)">${U.lockedTitle}</div><p>${U.lockedText}</p></article>`;
    }
    return band('band-white', secHead('THE BIG THREE', U.big3Title, U.big3Desc) + `<div class="grid big3">${sunCard}${moonCard}${ascCard}</div>`);
  }

  /* ---------- 星盘图（浅色） ---------- */
  function wheelHTML(r) {
    const legend = Object.entries(ASP).filter(([k]) => k !== 'conj').map(([, a]) => `<div class="legend-row"><span class="legend-line" style="background:${a.color}"></span><b>${a.name} ${a.angle}</b><span class="muted">${a.tone}</span></div>`).join('');
    return band('band-grid', secHead('BIRTH CHART', U.wheelTitle, U.wheelDesc) + `
      <div class="wheel-wrap">
        <div class="card wheel-card"><div id="wheel"></div></div>
        <div class="card wheel-side">
          <h3>${U.howTitle}</h3>
          <p class="muted" style="margin:0 0 12px;font-size:14.5px">${r.axes ? U.howWithTime : U.howNoTime}</p>
          ${legend}
          <div class="legend-row"><span class="legend-line" style="background:${ASP.conj.color}"></span><b>${ASP.conj.name} 0°</b><span class="muted">${U.conjLegend}</span></div>
          <div class="read3">${U.read3.map((x) => `<div>${x}</div>`).join('')}</div>
        </div>
      </div>`);
  }

  function drawWheel(r) {
    const asc0 = r.axes ? r.axes.ASC.lon : 0;
    const ang = (lon) => (180 + lon - asc0) * Math.PI / 180;
    const xy = (lon, rad) => [rad * Math.cos(ang(lon)), -rad * Math.sin(ang(lon))];
    const R0 = 292, R1 = 246, R2 = 236, R3 = 118, RP = 200, RA = 112;
    const INK = '#12101C';
    let svg = `<svg viewBox="-305 -305 610 610" xmlns="http://www.w3.org/2000/svg" font-family="DM Sans,-apple-system,PingFang SC,Hiragino Sans,Apple SD Gothic Neo,sans-serif">`;
    svg += `<circle r="${R0}" fill="#fff" stroke="#E9E9EC" stroke-width="1.5"/>`;
    for (let i = 0; i < 12; i++) {
      const a1 = i * 30, a2 = a1 + 30;
      const [x1, y1] = xy(a1, R0), [x2, y2] = xy(a2, R0), [x3, y3] = xy(a2, R1), [x4, y4] = xy(a1, R1);
      svg += `<path d="M${x1},${y1} A${R0},${R0} 0 0 0 ${x2},${y2} L${x3},${y3} A${R1},${R1} 0 0 1 ${x4},${y4} Z" fill="${mix(S[i].color, '#ffffff', 0.5)}" stroke="#fff" stroke-width="3"><title>${S[i].name}</title></path>`;
      const [gx, gy] = xy(a1 + 15, (R0 + R1) / 2);
      svg += `<text x="${gx}" y="${gy}" text-anchor="middle" dominant-baseline="central" font-size="24" fill="${S[i].deep}" font-family="Apple Symbols,Segoe UI Symbol,serif">${S[i].glyph}</text>`;
    }
    for (let d = 0; d < 360; d += 5) {
      const [x1, y1] = xy(d, R1), [x2, y2] = xy(d, R1 - (d % 10 === 0 ? 8 : 4));
      svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(0,0,0,.18)"/>`;
    }
    svg += `<circle r="${R2}" fill="none" stroke="#F0F0F2"/><circle r="${R3}" fill="#FAFAFB" stroke="#ECECEF"/>`;
    if (r.cusps) {
      r.cusps.forEach((c, i) => {
        const axis = i % 3 === 0;
        const [x1, y1] = xy(c, R3), [x2, y2] = xy(c, axis ? R0 + 8 : R1);
        svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${axis ? 'rgba(18,16,28,.75)' : 'rgba(18,16,28,.12)'}" stroke-width="${axis ? 1.8 : 1}"/>`;
        const next = r.cusps[(i + 1) % 12];
        const mid = c + AstroCalc.norm(next - c) / 2;
        const [hx, hy] = xy(mid, R3 + 14);
        svg += `<text x="${hx}" y="${hy}" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700" fill="rgba(18,16,28,.32)">${i + 1}</text>`;
      });
      [['ASC', r.axes.ASC.lon], ['MC', r.axes.MC.lon]].forEach(([k, l]) => {
        const [x, y] = xy(l, R0 + 1);
        svg += `<g><rect x="${x - 18}" y="${y - 10}" width="36" height="20" rx="10" fill="#000"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="10.5" font-weight="700" fill="#fff">${k}</text></g>`;
      });
    }
    const P = r.P;
    r.aspects.filter((a) => a.type !== 'conj').forEach((a) => {
      const [x1, y1] = xy(P[a.a].lon, RA), [x2, y2] = xy(P[a.b].lon, RA);
      svg += `<line class="asp-line" data-a="${a.a}" data-b="${a.b}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ASP[a.type].color}" stroke-width="${a.orb < 2 ? 2 : 1.3}" stroke-linecap="round" ${a.type === 'sext' ? 'stroke-dasharray="4 4"' : ''}/>`;
    });
    const items = r.planets.map((p) => ({ key: p.key, lon: p.lon, sign: p.sign, retro: p.retro, deg: p.deg, house: p.house }));
    ['NorthNode', 'Chiron'].forEach((k) => { const p = r.points[k]; items.push({ key: k, lon: p.lon, sign: p.sign, deg: p.deg, small: true, house: p.house, retro: p.retro }); });
    items.forEach((it) => { it.d = it.lon; });
    items.sort((a, b) => a.lon - b.lon);
    const MIN = 11;
    for (let iter = 0; iter < 80; iter++) {
      let moved = false;
      for (let i = 0; i < items.length; i++) {
        const a = items[i], b = items[(i + 1) % items.length];
        const gap = AstroCalc.norm(b.d - a.d);
        if (gap < MIN && items.length > 1) { const push = (MIN - gap) / 2; a.d -= push; b.d += push; moved = true; }
      }
      if (!moved) break;
    }
    items.sort((a, b) => AstroCalc.norm(a.d) - AstroCalc.norm(b.d));
    items.forEach((it, i) => {
      const prev = items[(i - 1 + items.length) % items.length];
      it.inner = i > 0 && AstroCalc.norm(it.d - prev.d) < 14 && !prev.inner;
    });
    items.forEach((it) => {
      const [tx1, ty1] = xy(it.lon, R1), [tx2, ty2] = xy(it.lon, R2 - 4);
      const [lx, ly] = xy(it.d, RP);
      const [dx, dy] = xy(it.d, RP - (it.inner ? 44 : 29));
      const col = S[it.sign].deep;
      const rad = it.small ? 12 : 15.5;
      const tip = `${PL[it.key].name} · ${S[it.sign].short} ${fmtDeg(it.deg)}${it.house ? ` · ${U.houseShort(it.house)}` : ''}${it.retro ? ` · ${U.retroWord}` : ''}`;
      svg += `<line x1="${tx1}" y1="${ty1}" x2="${tx2}" y2="${ty2}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
      svg += `<line x1="${tx2}" y1="${ty2}" x2="${lx}" y2="${ly}" stroke="rgba(0,0,0,.1)"/>`;
      svg += `<g class="planet-g" data-k="${it.key}"><title>${esc(tip)}</title>
        <circle class="bg" cx="${lx}" cy="${ly}" r="${rad}" fill="${S[it.sign].tint}" stroke="${col}" stroke-width="2"/>
        <text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" font-size="${it.small ? 13 : 17}" fill="${INK}" font-family="Apple Symbols,Segoe UI Symbol,serif">${PL[it.key].glyph}\uFE0E</text>
        <text x="${dx}" y="${dy}" text-anchor="middle" dominant-baseline="central" font-size="10" font-weight="700" fill="rgba(18,16,28,.55)">${Math.floor(it.deg)}°${it.retro ? '℞' : ''}</text></g>`;
    });
    svg += `<text x="0" y="-6" text-anchor="middle" font-size="13" fill="rgba(18,16,28,.4)">${S[r.P.Sun.sign].glyph} ☽\uFE0E ${r.axes ? '↑' : ''}</text>`;
    svg += `<text x="0" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="rgba(18,16,28,.55)">${esc(S[r.P.Sun.sign].short)} · ${esc(S[r.P.Moon.sign].short)}${r.axes ? ' · ' + esc(S[r.axes.ASC.sign].short) : ''}</text>`;
    svg += '</svg>';
    const box = $('#wheel'); box.innerHTML = svg;
    const svgEl = box.querySelector('svg');
    const focus = (k) => {
      svgEl.classList.toggle('focus', !!k);
      svgEl.querySelectorAll('.asp-line').forEach((l) => l.classList.toggle('on', !!k && (l.dataset.a === k || l.dataset.b === k)));
    };
    svgEl.querySelectorAll('.planet-g').forEach((g) => {
      g.addEventListener('mouseenter', () => focus(g.dataset.k));
      g.addEventListener('mouseleave', () => focus(null));
      g.addEventListener('click', (e) => { e.stopPropagation(); focus(g.dataset.k); });
    });
    svgEl.addEventListener('click', () => focus(null));
  }

  /* ---------- 行星全家福 ---------- */
  function planetLine(p) {
    const s = S[p.sign], pl = PL[p.key];
    const hName = p.house ? HOUSES[p.house - 1] : null;
    const main = U.planetMain(pl.name, pl.actor, s.short, s.style, p.house ? U.houseLong(p.house, hName) : '');
    let extra = '';
    switch (p.key) {
      case 'Sun': extra = s.sun.title; break;
      case 'Moon': extra = s.moon.title; break;
      case 'Mercury': extra = s.mercury; break;
      case 'Venus': extra = s.venus; break;
      case 'Mars': extra = s.mars; break;
      case 'Jupiter': extra = hName ? U.jupiterHouse(hName) : U.jupiterSign(s.style); break;
      case 'Saturn': extra = hName ? U.saturnHouse(hName) : U.saturnSign(s.style); break;
      case 'Uranus': extra = U.uranusNote; break;
      case 'Neptune': extra = U.neptuneNote; break;
      case 'Pluto': extra = U.plutoNote; break;
    }
    return { main, extra };
  }
  function planetsHTML(r) {
    const cards = r.planets.map((p) => {
      const pl = PL[p.key];
      const { main, extra } = planetLine(p);
      const badges = p.dignity.map((d) => `<span class="badge ${DIG[d].cls}" title="${esc(DIG[d].text)}">${DIG[d].name}</span>`).join('') + (p.retro ? `<span class="badge retro" title="${esc(U.retroBadgeTitle)}">${U.retroBadge}</span>` : '');
      let dig = '';
      if (p.dignity.length) {
        const d = DIG[p.dignity[0]];
        dig = `<div class="dig"><b>${d.name}${d.en && d.en !== d.name ? ` (${d.en})` : ''}</b>: ${d.text}</div>`;
      }
      const retro = p.retro ? `<div class="dig">${p.key === 'Mercury' ? U.mercuryRetro : U.otherRetro(pl.name)}</div>` : '';
      return `<article class="pc" style="${cv(p.sign)}">
        <div class="pc-head"><div class="pc-icon">${pl.glyph}\uFE0E</div><div><div class="pc-name">${pl.name} · ${pl.actor}</div><div class="pc-actor">${pl.role || ''}</div></div></div>
        <div class="pc-pos">${pill(p.sign, ' ' + fmtDeg(p.deg), true)}${p.house ? `<span class="muted">${U.houseInline(p.house, HOUSES[p.house - 1])}</span>` : ''}${badges}</div>
        <p>${main}</p><p>${extra}</p>${dig}${retro}
      </article>`;
    }).join('');
    return band('band-white', secHead('THE CAST', U.planetsTitle, U.planetsDesc) + `<div class="grid planets">${cards}</div>`);
  }

  /* ---------- 元素与模式 ---------- */
  function balanceHTML(r) {
    const total = r.elem.reduce((a, b) => a + b, 0), mtotal = r.mode.reduce((a, b) => a + b, 0);
    const names = (list) => join(list.map(pname)) || '—';
    const maxV = Math.max(...r.elem), minV = Math.min(...r.elem);
    const maxI = r.elem.indexOf(maxV), minI = r.elem.indexOf(minV);
    const vbars = EL.map((e, i) => {
      const pct = Math.round(r.elem[i] / total * 100);
      const h = Math.max(6, Math.round(r.elem[i] / maxV * 100));
      const mood = i === maxI ? 'cool' : i === minI ? 'sleepy' : 'happy';
      return `<div class="vbar">${mascot(null, e.color, mood, 62)}<div class="tube"><div class="fill" data-h="${h}%" style="background:linear-gradient(180deg, ${mix(e.color, '#fff', .25)}, ${e.color})"></div></div>
        <div class="lab" style="color:${e.deep}">${e.icon} ${e.name}</div><div class="pct">${pct}%</div><div class="who">${names(r.elemList[i])}</div></div>`;
    }).join('');
    const seg = MO.map((m, i) => `<div data-w="${(r.mode[i] / mtotal * 100).toFixed(1)}%" style="background:${m.color}"></div>`).join('');
    const segLegend = MO.map((m, i) => `<div><i style="background:${m.color}"></i><b>${m.name}</b> ${Math.round(r.mode[i] / mtotal * 100)}%<span class="w">${names(r.modeList[i])}</span></div>`).join('');
    const top = EL[maxI], low = EL[minI];
    const mMax = MO[r.mode.indexOf(Math.max(...r.mode))];
    return band('band-blush', secHead('ELEMENTS & MODES', U.balanceTitle, U.balanceDesc) + `
      <div class="grid balance">
        <div class="card bal-card"><h3>${U.elemTitle}</h3><div class="vbars">${vbars}</div>
          <div class="callout" style="--ctint:${top.tint};--cdeep:${top.deep}">${U.topElem(top)}</div>
          <div class="callout" style="--ctint:${low.tint};--cdeep:${low.deep}">${U.lowElem(low, r.elem[minI] === 0)}</div>
        </div>
        <div class="card bal-card"><h3>${U.modeTitle}</h3><div class="seg">${seg}</div><div class="seg-legend">${segLegend}</div>
          <div class="callout" style="--ctint:${mix(mMax.color, '#fff', .86)};--cdeep:${mix(mMax.color, '#000', .4)}">${U.modeRole(mMax)}</div>
          <div class="callout" style="${cv(r.P.Sun.sign).replace('--tint', '--ctint').replace('--deep', '--cdeep')}"><b>${U.triadLabel}</b> ${S[r.P.Sun.sign].triad}</div>
        </div>
      </div>`);
  }

  /* ---------- 相位 ---------- */
  function aspectsHTML(r) {
    const list = r.aspects.slice(0, 16).map((a) => {
      const A = ASP[a.type];
      return `<div class="asp-item"><span class="a">${PL[a.a].glyph}\uFE0E ${PL[a.a].name}</span><span class="asp-chip" style="background:${A.color}">${A.name}</span><span>${PL[a.b].glyph}\uFE0E ${PL[a.b].name}</span><span class="orb">${U.orb(a.orb.toFixed(1))}</span></div>`;
    }).join('') || `<p class="muted">${U.noAspects}</p>`;
    const red = r.aspects.filter((a) => a.type === 'square' || a.type === 'opp').length;
    const blue = r.aspects.filter((a) => a.type === 'trine' || a.type === 'sext').length;
    const conj = r.aspects.filter((a) => a.type === 'conj').length;
    const hls = [`<div class="hl c1"><h4>🎼 ${U.chordTitle(red > blue)}</h4><p>${U.chordText(red > blue)}</p></div>`];
    r.stelliums.forEach((st) => {
      const where = st.kind === 'sign' ? U.whereSign(S[st.at].short) : U.houseLong(st.at, HOUSES[st.at - 1]);
      hls.push(`<div class="hl c2"><h4>⭐ ${U.stelliumTitle(join(st.list.map(pname)), where)}</h4><p>${U.stelliumText}</p></div>`);
    });
    r.receptions.forEach(([a, b]) => hls.push(`<div class="hl c3"><h4>🔑 ${U.receptionTitle(pname(a), pname(b))}</h4><p>${U.receptionText}</p></div>`));
    if (r.unaspected.length) hls.push(`<div class="hl c4"><h4>🏠 ${U.unaspTitle(join(r.unaspected.map(pname)))}</h4><p>${U.unaspText}</p></div>`);
    return band('band-white', secHead('ASPECTS', U.aspTitle, U.aspDesc) + `
      <div class="asp-wrap">
        <div class="asp-list">
          <div class="asp-sum"><span style="background:#E8F1FF;color:#2F66C8">${U.sumBlue(blue)}</span><span style="background:#FFE8EC;color:#C8364F">${U.sumRed(red)}</span><span style="background:#FFF4D6;color:#8A6400">${U.sumConj(conj)}</span></div>
          ${list}
        </div>
        <div>${hls.join('')}</div>
      </div>`);
  }

  /* ---------- 昼夜盘 · 喜乐宫 · 福点 ---------- */
  function secretsHTML(r) {
    if (!r.axes) return band('band-mint', secHead('HELLENISTIC SECRETS', U.secretsTitle, U.secretsLocked));
    const day = r.sect === 'day';
    const joyOn = r.joys.filter((j) => j.inJoy);
    const joys = r.joys.map((j) => `<span class="joy ${j.inJoy ? 'on' : ''}">${PL[j.key].glyph}\uFE0E ${U.joyChip(PL[j.key].name, j.joyHouse)}</span>`).join('');
    const f = r.fortune;
    const onNames = join(joyOn.map((j) => PL[j.key].name));
    return band('band-mint', secHead('HELLENISTIC SECRETS', U.secretsTitle, U.secretsDesc) + `
      <div class="grid trio3">
        <div class="info"><h4>${U.sectTitle}</h4><div class="icon">${day ? '☀️' : '🌙'}</div><div class="big">${day ? U.dayChart : U.nightChart}</div><p>${day ? U.dayText : U.nightText}</p></div>
        <div class="info"><h4>${U.joyTitle}</h4><div class="icon">🏡</div><div class="big">${joyOn.length ? onNames : U.joyNone}</div>
          <p>${joyOn.length ? U.joyOn(onNames) : U.joyOff}</p><div class="joy-list">${joys}</div></div>
        <div class="info" style="${cv(f.sign)}"><h4>${U.fortuneTitle}</h4><div class="icon">⊗</div><div class="big">${pill(f.sign)} <span style="font-size:18px">${U.houseShort(f.house)}</span></div>
          <p>${U.fortuneText(HOUSES[f.house - 1])}</p></div>
      </div>`);
  }

  /* ---------- 交点 · 凯龙 · 莉莉丝 ---------- */
  function nodesHTML(r) {
    const nn = r.points.NorthNode, sn = r.points.SouthNode, ch = r.points.Chiron, li = r.points.Lilith;
    const h = (p) => (p.house ? `<span style="font-size:15px;font-weight:600;color:var(--ink2)">${U.houseShort(p.house)}${p.retro ? ' · ℞' : ''}</span>` : '');
    const hn = (p) => (p.house ? HOUSES[p.house - 1] : null);
    return band('band-white', secHead('DEEP WATER', U.nodesTitle, U.nodesDesc) + `
      <div class="grid duo">
        <div class="info" style="${cv(nn.sign)}"><h4>${U.nnTitle}</h4><div class="big">${pill(nn.sign)}${h(nn)}</div><p>${U.nnText(join(S[nn.sign].keywords.slice(0, 2)), hn(nn), S[nn.sign].style)}</p></div>
        <div class="info" style="${cv(sn.sign)}"><h4>${U.snTitle}</h4><div class="big">${pill(sn.sign)}${h(sn)}</div><p>${U.snText(S[sn.sign].style, hn(sn))}</p></div>
        <div class="info" style="${cv(ch.sign)}"><h4>${U.chTitle}</h4><div class="big">${pill(ch.sign)}${h(ch)}</div><p>${U.chText(hn(ch), S[ch.sign].keywords[0])} <span class="muted" style="font-size:12.5px">${U.chApprox}</span></p></div>
        <div class="info" style="${cv(li.sign)}"><h4>${U.liTitle}</h4><div class="big">${pill(li.sign)}${h(li)}</div><p>${U.liText(S[li.sign].style, hn(li))}</p></div>
      </div>`);
  }

  /* ---------- 月相 · 土星回归 ---------- */
  function timeHTML(r) {
    const ph = PH[r.phase];
    const birth = r.utc;
    const YEAR = 365.25 * 864e5;
    let srHTML = `<p class="muted">${U.srNone}</p>`;
    if (r.saturnReturns.length) {
      const first = r.saturnReturns[0];
      const start = first[0], end = first[first.length - 1];
      const age = (d) => ((d - birth) / YEAR).toFixed(1);
      const ym = (d) => U.ym(d.getFullYear(), d.getMonth() + 1);
      const now = new Date();
      let status;
      if (now < start) status = U.srBefore(((start - now) / YEAR).toFixed(1));
      else if (now <= new Date(end.getTime() + 180 * 864e5)) status = U.srDuring;
      else status = U.srAfter;
      const pct = Math.min(100, Math.max(0, (now - birth) / YEAR / 30 * 100));
      const second = r.saturnReturns[1] ? U.srSecond(ym(r.saturnReturns[1][0]), age(r.saturnReturns[1][0])) : '';
      srHTML = `<div class="big">${ym(start)}${first.length > 1 ? ` – ${ym(end)}` : ''}</div>
        <p>${U.srIntro(age(start), first.length)}</p>
        <div class="sr-bar"><div class="fill" style="width:${pct}%"></div><div class="mark" style="left:${Math.min(100, age(start) / 30 * 100)}%"></div></div>
        <div class="sr-labels"><span>${U.srBirth}</span><span>${U.srAgeLabel(age(start))}</span><span>${U.srThirty}</span></div>
        <p>${status}</p>
        <p class="muted" style="font-size:13px">${U.srNote} ${second}</p>`;
    }
    return band('band-gray', secHead('TIME', U.timeTitle, U.timeDesc) + `
      <div class="grid duo">
        <div class="info"><h4>${U.phaseTitle}</h4><div class="icon">${ph.icon}</div><div class="big">${ph.name}</div><p>${ph.text}</p>
          <p class="muted" style="font-size:13px">${U.phaseAngle(Math.round(r.phaseAngle))}</p></div>
        <div class="info"><h4>${U.srTitle}</h4>${srHTML}</div>
      </div>`);
  }

  /* ---------- 两本账 ---------- */
  function ledgerHTML(r) {
    const trop = r.P.Sun.sign, sid = r.siderealSign;
    const con = CONST[r.constellation] || r.constellation;
    const isOph = r.constellation === 'Oph';
    return band('band-white', secHead('TWO LEDGERS', U.ledgerTitle, U.ledgerDesc) + `
      <div class="grid ledger">
        <div class="info" style="${cv(trop)}"><h4>${U.tropTitle}</h4><div class="big">${pill(trop)}</div><p>${U.tropText}</p></div>
        <div class="info" style="${cv(sid)}"><h4>${U.sidTitle}</h4><div class="big">${pill(sid)}</div><p>${U.sidText(r.ayanamsa.toFixed(1), sid !== trop, S[sid].short)}</p></div>
        <div class="info" style="--tint:#F8F8F8"><h4>${U.iauTitle}</h4><div class="big" style="font-size:24px">${isOph ? '🐍 ' : ''}${con}</div><p>${isOph ? U.iauOph : U.iauNormal}</p></div>
      </div>`);
  }

  /* ---------- 分享 CTA ---------- */
  function ctaHTML(r) {
    const trio = [mas(r.P.Sun.sign, 'cool', 110), mas(r.P.Moon.sign, 'sleepy', 110)];
    if (r.axes) trio.push(mas(r.axes.ASC.sign, 'wow', 110));
    return `<section class="band cta-band"><div class="wrap">
      <div class="cta-mascots">${trio.join('')}</div>
      <h2 class="h2">${U.ctaTitle}</h2><p class="sec-desc" style="margin-bottom:26px">${U.ctaText}</p>
      <div class="hero-actions"><button class="pill-black js-save-card" style="padding:16px 30px;font-size:17px">✦ ${U.btnSaveCard}</button><button class="pill-white js-copy" style="padding:16px 30px;font-size:17px">${U.btnCopy}</button><button class="pill-white js-again" style="padding:16px 30px;font-size:17px">${U.btnAgain}</button></div>
    </div></section>`;
  }
})();
