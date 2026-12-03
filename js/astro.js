/* 星盘计算引擎：基于 astronomy-engine（MIT），回归黄道 + Placidus 宫制 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require(process.env.ASTRONOMY_PATH || 'astronomy-engine'));
  } else {
    root.AstroCalc = factory(root.Astronomy);
  }
})(typeof self !== 'undefined' ? self : this, function (A) {
  'use strict';
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const norm = (x) => ((x % 360) + 360) % 360;
  const diff = (a, b) => { let d = norm(a - b); if (d > 180) d -= 360; return d; }; // a-b in (-180,180]
  const sind = (x) => Math.sin(x * D2R), cosd = (x) => Math.cos(x * D2R), tand = (x) => Math.tan(x * D2R);
  const atan2d = (y, x) => Math.atan2(y, x) * R2D;
  const asind = (x) => Math.asin(Math.max(-1, Math.min(1, x))) * R2D;

  /* ---------- 时区：本地时间 -> UTC（利用浏览器内置 IANA 时区库，含中国 1986–1991 夏令时） ---------- */
  function tzOffsetMinutes(date, tz) {
    const dtf = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    const p = {};
    dtf.formatToParts(date).forEach((x) => { p[x.type] = x.value; });
    const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second);
    return Math.round((asUTC - date.getTime()) / 60000);
  }
  function localToUTC(y, m, d, h, mi, tz, manualOffsetHours) {
    const guess = Date.UTC(y, m - 1, d, h, mi);
    if (tz === 'manual') {
      const off = Math.round(manualOffsetHours * 60);
      return { date: new Date(guess - off * 60000), offset: off };
    }
    const off1 = tzOffsetMinutes(new Date(guess), tz);
    let utc = guess - off1 * 60000;
    const off2 = tzOffsetMinutes(new Date(utc), tz);
    if (off2 !== off1) utc = guess - off2 * 60000;
    return { date: new Date(utc), offset: off2 };
  }

  /* ---------- 行星黄经（真黄道，当日春分点） ---------- */
  const BODIES = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  function eclLon(body, time) {
    if (body === 'Sun') return norm(A.SunPosition(time).elon);
    if (body === 'Moon') return norm(A.EclipticGeoMoon(time).lon);
    return norm(A.Ecliptic(A.GeoVector(body, time, true)).elon);
  }
  function julianCenturies(time) { return time.tt / 36525; }
  function obliquity(time) {
    const T = julianCenturies(time);
    return 23.43929111 - (46.8150 * T + 0.00059 * T * T - 0.001813 * T * T * T) / 3600;
  }

  /* 真北交点：由月球位置/速度求轨道角动量 */
  function trueNode(time) {
    const dt = 0.05;
    const toVec = (t) => {
      const m = A.EclipticGeoMoon(t);
      return [m.dist * cosd(m.lat) * cosd(m.lon), m.dist * cosd(m.lat) * sind(m.lon), m.dist * sind(m.lat)];
    };
    const r = toVec(time), r2 = toVec(time.AddDays(dt)), r1 = toVec(time.AddDays(-dt));
    const v = [r2[0] - r1[0], r2[1] - r1[1], r2[2] - r1[2]];
    const h = [r[1] * v[2] - r[2] * v[1], r[2] * v[0] - r[0] * v[2], r[0] * v[1] - r[1] * v[0]];
    return norm(atan2d(h[0], -h[1]));
  }
  /* 平黑月莉莉丝：平均月球远地点（Meeus） */
  function meanLilith(time) {
    const T = julianCenturies(time);
    const perigee = 83.3532465 + 4069.0137287 * T - 0.0103200 * T * T - T * T * T / 80053 + T * T * T * T / 18999000;
    return norm(perigee + 180);
  }
  /* 凯龙星：开普勒轨道近似（JPL 2021-07-01 历元根数，误差约 1° 量级） */
  function chironLon(time) {
    const a = 13.692, e = 0.3789, inc = 6.93, node = 209.27, peri = 339.75, M0 = 180.70, epochJD = 2459396.5;
    const jd = time.ut + 2451545.0;
    const n = 0.9856076686 / Math.pow(a, 1.5);
    const M = norm(M0 + n * (jd - epochJD)) * D2R;
    let E = M;
    for (let i = 0; i < 30; i++) E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    const xv = a * (Math.cos(E) - e), yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
    const v = Math.atan2(yv, xv) * R2D, r = Math.hypot(xv, yv);
    const u = v + peri;
    const xh = r * (cosd(node) * cosd(u) - sind(node) * sind(u) * cosd(inc));
    const yh = r * (sind(node) * cosd(u) + cosd(node) * sind(u) * cosd(inc));
    const zh = r * (sind(u) * sind(inc));
    const ev = A.HelioVector('Earth', time); // EQJ
    const eps0 = 23.4392911;
    const ex = ev.x, ey = ev.y * cosd(eps0) + ev.z * sind(eps0), ez = -ev.y * sind(eps0) + ev.z * cosd(eps0);
    const lonJ2000 = atan2d(yh - ey, xh - ex);
    void zh; void ez;
    const T = julianCenturies(time);
    return norm(lonJ2000 + 1.396971 * T + 0.0003086 * T * T);
  }

  /* ---------- 四轴与宫位 ---------- */
  function angles(time, lat, lon) {
    const gast = A.SiderealTime(time);
    const ramc = norm(gast * 15 + lon);
    const eps = obliquity(time);
    const mc = norm(atan2d(sind(ramc), cosd(ramc) * cosd(eps)));
    const asc = norm(atan2d(cosd(ramc), -(sind(ramc) * cosd(eps) + tand(lat) * sind(eps))));
    return { ramc, eps, mc, asc };
  }
  function lonFromRA(ra, eps) { return norm(atan2d(sind(ra), cosd(ra) * cosd(eps))); }

  function placidus(ramc, eps, lat, asc, mc) {
    if (Math.abs(lat) > 66) return null;
    const cusp = (f, above) => {
      let ra = above ? ramc + f * 90 : ramc + 180 - f * 90;
      let lam = lonFromRA(ra, eps);
      for (let i = 0; i < 50; i++) {
        const dec = asind(sind(eps) * sind(lam));
        const ad = asind(tand(lat) * tand(dec));
        ra = above ? ramc + f * (90 + ad) : ramc + 180 - f * (90 - ad);
        const nl = lonFromRA(ra, eps);
        if (Math.abs(diff(nl, lam)) < 1e-7) { lam = nl; break; }
        lam = nl;
      }
      return lam;
    };
    const c = new Array(13);
    c[1] = asc; c[10] = mc; c[4] = norm(mc + 180); c[7] = norm(asc + 180);
    c[11] = cusp(1 / 3, true); c[12] = cusp(2 / 3, true);
    c[3] = cusp(1 / 3, false); c[2] = cusp(2 / 3, false);
    c[5] = norm(c[11] + 180); c[6] = norm(c[12] + 180);
    c[8] = norm(c[2] + 180); c[9] = norm(c[3] + 180);
    return c.slice(1);
  }
  function porphyry(asc, mc) {
    const c = new Array(12);
    const ic = norm(mc + 180), dsc = norm(asc + 180);
    const q1 = norm(ic - asc) / 3, q2 = norm(dsc - ic) / 3, q3 = norm(mc - dsc) / 3, q4 = norm(asc - mc) / 3;
    c[0] = asc; c[1] = norm(asc + q1); c[2] = norm(asc + 2 * q1);
    c[3] = ic; c[4] = norm(ic + q2); c[5] = norm(ic + 2 * q2);
    c[6] = dsc; c[7] = norm(dsc + q3); c[8] = norm(dsc + 2 * q3);
    c[9] = mc; c[10] = norm(mc + q4); c[11] = norm(mc + 2 * q4);
    return c;
  }
  function houseOf(lon, cusps) {
    for (let i = 0; i < 12; i++) {
      const a = cusps[i], b = cusps[(i + 1) % 12];
      const span = norm(b - a), off = norm(lon - a);
      if (off < span) return i + 1;
    }
    return 1;
  }

  /* ---------- 尊贵度（本项目文案口径：落陷=Fall，失势=Detriment） ---------- */
  // 星座序号：0白羊 1金牛 2双子 3巨蟹 4狮子 5处女 6天秤 7天蝎 8射手 9摩羯 10水瓶 11双鱼
  const DIGNITY = {
    Sun: { dom: [4], exa: [0], det: [10], fall: [6] },
    Moon: { dom: [3], exa: [1], det: [9], fall: [7] },
    Mercury: { dom: [2, 5], exa: [5], det: [8, 11], fall: [11] },
    Venus: { dom: [1, 6], exa: [11], det: [7, 0], fall: [5] },
    Mars: { dom: [0, 7], exa: [9], det: [6, 1], fall: [3] },
    Jupiter: { dom: [8, 11], exa: [3], det: [2, 5], fall: [9] },
    Saturn: { dom: [9, 10], exa: [6], det: [3, 4], fall: [0] },
    Uranus: { dom: [10], exa: [], det: [4], fall: [] },
    Neptune: { dom: [11], exa: [], det: [5], fall: [] },
    Pluto: { dom: [7], exa: [], det: [1], fall: [] }
  };
  const TRAD_RULER = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
  function dignities(body, sign) {
    const d = DIGNITY[body]; if (!d) return [];
    const out = [];
    if (d.dom.includes(sign)) out.push('dom');
    if (d.exa.includes(sign)) out.push('exa');
    if (d.det.includes(sign)) out.push('det');
    if (d.fall.includes(sign)) out.push('fall');
    return out;
  }

  /* ---------- 相位 ---------- */
  const ASPECTS = [
    { key: 'conj', angle: 0, orb: 8 },
    { key: 'sext', angle: 60, orb: 5 },
    { key: 'square', angle: 90, orb: 7 },
    { key: 'trine', angle: 120, orb: 7 },
    { key: 'opp', angle: 180, orb: 8 }
  ];
  function findAspects(points) {
    const res = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const sep = Math.abs(diff(points[i].lon, points[j].lon));
        const extra = (points[i].key === 'Sun' || points[i].key === 'Moon' || points[j].key === 'Sun' || points[j].key === 'Moon') ? 1 : 0;
        for (const a of ASPECTS) {
          const orb = Math.abs(sep - a.angle);
          if (orb <= a.orb + extra) { res.push({ a: points[i].key, b: points[j].key, type: a.key, orb }); break; }
        }
      }
    }
    return res.sort((x, y) => x.orb - y.orb);
  }

  /* ---------- 土星回归 ---------- */
  function saturnReturns(birthTime, natalSat) {
    const out = [];
    const ranges = [[26, 32], [55, 62]];
    for (const [y0, y1] of ranges) {
      let prevT = birthTime.AddDays(y0 * 365.25);
      let prevD = diff(eclLon('Saturn', prevT), natalSat);
      const hits = [];
      for (let days = y0 * 365.25 + 4; days <= y1 * 365.25; days += 4) {
        const t = birthTime.AddDays(days);
        const d = diff(eclLon('Saturn', t), natalSat);
        if (prevD < 0 && d >= 0 || prevD > 0 && d <= 0) {
          if (Math.abs(prevD - d) < 10) {
            let lo = prevT, hi = t, dlo = prevD;
            for (let k = 0; k < 30; k++) {
              const mid = A.MakeTime(new Date((lo.date.getTime() + hi.date.getTime()) / 2));
              const dm = diff(eclLon('Saturn', mid), natalSat);
              if ((dlo < 0 && dm < 0) || (dlo > 0 && dm > 0)) { lo = mid; dlo = dm; } else hi = mid;
            }
            hits.push(hi.date);
          }
        }
        prevT = t; prevD = d;
      }
      if (hits.length) out.push(hits);
    }
    return out;
  }

  /* ---------- 主计算 ---------- */
  function compute(input) {
    // input: {y,m,d,h,mi,timeKnown,lat,lon,tz,manualOffset}
    const h = input.timeKnown ? input.h : 12, mi = input.timeKnown ? input.mi : 0;
    const { date, offset } = localToUTC(input.y, input.m, input.d, h, mi, input.tz, input.manualOffset);
    const time = A.MakeTime(date);
    const planets = BODIES.map((b) => {
      const lon = eclLon(b, time);
      const speed = diff(eclLon(b, time.AddDays(0.5)), eclLon(b, time.AddDays(-0.5)));
      const sign = Math.floor(lon / 30);
      return { key: b, lon, sign, deg: lon - sign * 30, retro: speed < 0 && b !== 'Sun' && b !== 'Moon', speed, dignity: dignities(b, sign) };
    });
    const P = Object.fromEntries(planets.map((p) => [p.key, p]));

    // 无时间时：月亮当天可能跨座
    let moonRange = null;
    if (!input.timeKnown) {
      const s = localToUTC(input.y, input.m, input.d, 0, 0, input.tz, input.manualOffset).date;
      const e = localToUTC(input.y, input.m, input.d, 23, 59, input.tz, input.manualOffset).date;
      const ms = Math.floor(eclLon('Moon', A.MakeTime(s)) / 30), me = Math.floor(eclLon('Moon', A.MakeTime(e)) / 30);
      moonRange = ms === me ? [ms] : [ms, me];
    }

    const extra = {
      NorthNode: trueNode(time), Lilith: meanLilith(time), Chiron: chironLon(time)
    };
    extra.SouthNode = norm(extra.NorthNode + 180);

    let ang = null, cusps = null, houseSystem = null;
    if (input.timeKnown) {
      ang = angles(time, input.lat, input.lon);
      cusps = placidus(ang.ramc, ang.eps, input.lat, ang.asc, ang.mc);
      houseSystem = 'Placidus';
      if (!cusps) { cusps = porphyry(ang.asc, ang.mc); houseSystem = 'Porphyry'; }
      planets.forEach((p) => { p.house = houseOf(p.lon, cusps); });
    }

    const mk = (key, lon) => { const sign = Math.floor(lon / 30); const o = { key, lon, sign, deg: lon - sign * 30 }; if (cusps) o.house = houseOf(lon, cusps); return o; };
    const points = {
      NorthNode: mk('NorthNode', extra.NorthNode), SouthNode: mk('SouthNode', extra.SouthNode),
      Chiron: mk('Chiron', extra.Chiron), Lilith: mk('Lilith', extra.Lilith)
    };
    points.Chiron.retro = diff(chironLon(time.AddDays(1)), chironLon(time.AddDays(-1))) < 0;

    let axes = null, sect = null, fortune = null;
    if (ang) {
      axes = { ASC: mk('ASC', ang.asc), MC: mk('MC', ang.mc), DSC: mk('DSC', norm(ang.asc + 180)), IC: mk('IC', norm(ang.mc + 180)) };
      const sunAbove = P.Sun.house >= 7 && P.Sun.house <= 12;
      sect = sunAbove ? 'day' : 'night';
      const f = sunAbove ? ang.asc + P.Moon.lon - P.Sun.lon : ang.asc + P.Sun.lon - P.Moon.lon;
      fortune = mk('Fortune', norm(f));
    }

    // 元素与模式（加权）
    const W = { Sun: 3, Moon: 3, Mercury: 2, Venus: 2, Mars: 2, Jupiter: 1, Saturn: 1, Uranus: 0.5, Neptune: 0.5, Pluto: 0.5 };
    const elem = [0, 0, 0, 0], mode = [0, 0, 0];
    const elemList = [[], [], [], []], modeList = [[], [], []];
    planets.forEach((p) => { elem[p.sign % 4] += W[p.key]; mode[p.sign % 3] += W[p.key]; elemList[p.sign % 4].push(p.key); modeList[p.sign % 3].push(p.key); });
    if (axes) { elem[axes.ASC.sign % 4] += 2; mode[axes.ASC.sign % 3] += 2; elemList[axes.ASC.sign % 4].push('ASC'); modeList[axes.ASC.sign % 3].push('ASC'); }

    // 相位 / 空相位 / 群星 / 互容
    const aspects = findAspects(planets);
    const unaspected = planets.filter((p) => !aspects.some((a) => a.a === p.key || a.b === p.key)).map((p) => p.key);
    const bySign = {}, byHouse = {};
    planets.forEach((p) => {
      (bySign[p.sign] = bySign[p.sign] || []).push(p.key);
      if (p.house) (byHouse[p.house] = byHouse[p.house] || []).push(p.key);
    });
    const stelliums = [];
    Object.entries(bySign).forEach(([s, l]) => { if (l.length >= 3) stelliums.push({ kind: 'sign', at: +s, list: l }); });
    Object.entries(byHouse).forEach(([hh, l]) => { if (l.length >= 3) stelliums.push({ kind: 'house', at: +hh, list: l }); });
    const receptions = [];
    const classical = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
    for (let i = 0; i < classical.length; i++) for (let j = i + 1; j < classical.length; j++) {
      const a = P[classical[i]], b = P[classical[j]];
      if (DIGNITY[a.key].dom.includes(b.sign) && DIGNITY[b.key].dom.includes(a.sign)) receptions.push([a.key, b.key]);
    }

    // 喜乐宫（整宫制更古典，这里同时给出）
    const JOY = { Mercury: 1, Moon: 3, Venus: 5, Mars: 6, Sun: 9, Jupiter: 11, Saturn: 12 };
    let joys = [];
    if (axes) {
      const ascSign = axes.ASC.sign;
      joys = Object.entries(JOY).map(([k, hh]) => {
        const wsHouse = ((P[k].sign - ascSign + 12) % 12) + 1;
        return { key: k, joyHouse: hh, inJoy: wsHouse === hh || P[k].house === hh };
      });
    }

    // 月相
    const phaseAngle = norm(P.Moon.lon - P.Sun.lon);
    const phase = Math.floor((phaseAngle + 22.5) / 45) % 8;

    // 恒星黄道（Lahiri 近似） & 太阳所在 IAU 天文星座
    const years = time.tt / 365.25;
    const ayanamsa = 23.853 + (50.2788 / 3600) * years;
    const siderealSun = norm(P.Sun.lon - ayanamsa);
    const sunVec = A.GeoVector('Sun', time, true);
    const eq = A.EquatorFromVector(sunVec);
    const constel = A.Constellation(eq.ra, eq.dec);

    // 土星回归
    const sr = saturnReturns(time, P.Saturn.lon);

    return {
      input, utc: date, offset, timeKnown: !!input.timeKnown, planets, P, points, axes, cusps, houseSystem,
      sect, fortune, elem, mode, elemList, modeList, aspects, unaspected, stelliums, receptions, joys,
      phaseAngle, phase, moonRange, ayanamsa, siderealSun, siderealSign: Math.floor(siderealSun / 30),
      constellation: constel.symbol, saturnReturns: sr, tradRuler: TRAD_RULER
    };
  }

  return { compute, localToUTC, norm, diff, houseOf, ASPECTS };
});
