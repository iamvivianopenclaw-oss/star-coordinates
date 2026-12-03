/* 十二星座团子吉祥物（纯 SVG，StressWatch 风格的软萌团子） */
(function () {
  'use strict';
  const hexToRgb = (h) => { let x = h.slice(1); if (x.length === 3) x = x.split('').map((c) => c + c).join(''); const n = parseInt(x, 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const rgbToHex = (r) => '#' + r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const A = hexToRgb(a), B = hexToRgb(b); return rgbToHex(A.map((v, i) => v + (B[i] - v) * t)); };
  window.ColorUtil = { mix };

  const INK = '#2B2238';
  const BODY = 'M60 30 C87 30 103 48 103 71 C103 93 85 105 60 105 C35 105 17 93 17 71 C17 48 33 30 60 30 Z';

  function face(mood) {
    const blush = `<ellipse cx="38" cy="80" rx="6.5" ry="3.8" fill="#FF7A9A" opacity=".38"/><ellipse cx="82" cy="80" rx="6.5" ry="3.8" fill="#FF7A9A" opacity=".38"/>`;
    if (mood === 'cool') {
      return blush + `<g fill="${INK}"><rect x="33" y="62" width="23" height="13" rx="6"/><rect x="64" y="62" width="23" height="13" rx="6"/></g>
        <path d="M56 66 H64" stroke="${INK}" stroke-width="3"/><path d="M37 65 l6 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/><path d="M68 65 l6 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
        <path d="M50 84 Q60 93 70 84" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`;
    }
    if (mood === 'sleepy') {
      return blush + `<path d="M40 70 Q46 75 52 70" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/><path d="M68 70 Q74 75 80 70" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="60" cy="85" rx="3.6" ry="3" fill="${INK}"/>`;
    }
    if (mood === 'wow') {
      return blush + `<circle cx="46" cy="69" r="5.6" fill="${INK}"/><circle cx="74" cy="69" r="5.6" fill="${INK}"/><circle cx="48" cy="67" r="1.9" fill="#fff"/><circle cx="76" cy="67" r="1.9" fill="#fff"/>
        <ellipse cx="60" cy="86" rx="5" ry="6" fill="${INK}"/><ellipse cx="60" cy="88.5" rx="3" ry="2.4" fill="#FF7A9A"/>`;
    }
    // happy
    return blush + `<circle cx="46" cy="70" r="5" fill="${INK}"/><circle cx="74" cy="70" r="5" fill="${INK}"/><circle cx="47.8" cy="68.2" r="1.7" fill="#fff"/><circle cx="75.8" cy="68.2" r="1.7" fill="#fff"/>
      <path d="M52 82 Q60 90 68 82" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`;
  }

  // 返回 [背后的装饰, 前面的装饰]
  function props(i, c, deep, light) {
    const cream = '#F6E7C8', creamDeep = '#E2C48F';
    const mirror = (s) => `${s}<g transform="translate(120,0) scale(-1,1)">${s}</g>`;
    switch (i) {
      case 0: // 白羊：卷角
        return ['', mirror(`<path d="M38 38 C22 28 8 40 14 54 C19 64 33 61 32 52 C31 45 22 46 23 52" fill="none" stroke="${creamDeep}" stroke-width="9" stroke-linecap="round"/><path d="M38 38 C22 28 8 40 14 54 C19 64 33 61 32 52 C31 45 22 46 23 52" fill="none" stroke="${cream}" stroke-width="5" stroke-linecap="round"/>`)];
      case 1: // 金牛：牛角 + 鼻环
        return ['', mirror(`<path d="M36 40 C24 36 16 26 18 12 C26 24 36 28 46 32 Z" fill="${cream}" stroke="${creamDeep}" stroke-width="2.5" stroke-linejoin="round"/>`) + `<path d="M54 92 Q60 100 66 92" fill="none" stroke="#E8B94A" stroke-width="3" stroke-linecap="round"/>`];
      case 2: // 双子：小分身
        return [`<g transform="translate(66,52) scale(.5)"><path d="${BODY}" fill="${mix(c, '#ffffff', .25)}" stroke="${deep}" stroke-opacity=".18" stroke-width="3"/><circle cx="46" cy="70" r="6" fill="${INK}"/><circle cx="74" cy="70" r="6" fill="${INK}"/><path d="M52 83 Q60 91 68 83" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`, ''];
      case 3: // 巨蟹：大钳子
        return ['', mirror(`<g transform="rotate(-18 14 60)"><path d="M14 46 C2 46 -2 62 6 70 C12 76 22 74 26 68 L16 62 L27 58 C26 50 21 46 14 46 Z" fill="${deep}" opacity=".9"/></g>`)];
      case 4: { // 狮子：鬃毛
        let mane = '';
        for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; mane += `<circle cx="${60 + Math.cos(a) * 44}" cy="${68 + Math.sin(a) * 40}" r="14" fill="${deep}" opacity=".85"/>`; }
        return [mane, ''];
      }
      case 5: // 处女：麦穗
        return ['', `<path d="M60 31 C60 22 62 14 66 6" fill="none" stroke="#8DAA5B" stroke-width="3" stroke-linecap="round"/>` +
          [[63, 20, -30], [68, 14, 30], [62, 13, -30], [67, 8, 30], [65, 4, 0]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="3.2" ry="6" fill="#E8B94A" transform="rotate(${r} ${x} ${y})"/>`).join('')];
      case 6: // 天秤：头顶小秤
        return ['', `<path d="M60 30 V12 M42 14 H78" stroke="${deep}" stroke-width="3" stroke-linecap="round"/><path d="M42 14 L36 26 H48 Z M78 14 L72 26 H84 Z" fill="none" stroke="${deep}" stroke-width="2.4" stroke-linejoin="round"/><path d="M35 26 Q42 32 49 26 Z M71 26 Q78 32 85 26 Z" fill="${deep}"/><circle cx="60" cy="10" r="3.5" fill="${deep}"/>`];
      case 7: // 天蝎：翘尾巴
        return [`<path d="M92 92 C116 86 118 58 104 40 C96 30 84 30 80 38" fill="none" stroke="${deep}" stroke-width="11" stroke-linecap="round"/><path d="M80 38 L70 30 L84 26 Z" fill="${deep}"/>`, ''];
      case 8: // 射手：箭
        return [`<g transform="rotate(-35 60 60)"><path d="M6 60 H110" stroke="${deep}" stroke-width="4" stroke-linecap="round"/><path d="M118 60 L104 52 L104 68 Z" fill="${deep}"/><path d="M6 60 L-4 52 M6 60 L-4 68 M14 60 L4 52 M14 60 L4 68" stroke="${deep}" stroke-width="3" stroke-linecap="round"/></g>`, ''];
      case 9: // 摩羯：羊角 + 鱼尾
        return [`<path d="M88 98 C102 100 110 92 112 82 C104 86 98 84 94 80 Z" fill="${deep}"/><path d="M96 92 C104 96 114 94 116 104 C108 104 100 102 96 98" fill="${deep}" opacity=".8"/>`,
          mirror(`<path d="M44 34 C40 22 46 12 58 10 C52 16 50 24 52 32" fill="${cream}" stroke="${creamDeep}" stroke-width="2.5" stroke-linejoin="round"/>`)];
      case 10: // 水瓶：头顶水滴
        return ['', `<path d="M60 4 C66 14 72 20 72 27 C72 34 66 38 60 38 C54 38 48 34 48 27 C48 20 54 14 60 4 Z" fill="#7FD3FF" stroke="#3FA8E8" stroke-width="2"/><ellipse cx="55.5" cy="26" rx="2.4" ry="4" fill="#fff" opacity=".8"/>`];
      case 11: // 双鱼：鱼鳍 + 泡泡
        return [mirror(`<path d="M22 66 C8 58 4 72 8 82 C14 76 18 76 24 78 Z" fill="${deep}" opacity=".85"/>`),
          `<circle cx="92" cy="26" r="5" fill="none" stroke="${deep}" stroke-width="2"/><circle cx="102" cy="14" r="3.4" fill="none" stroke="${deep}" stroke-width="2"/><circle cx="96" cy="6" r="2" fill="none" stroke="${deep}" stroke-width="1.6"/>`];
    }
    return ['', ''];
  }

  /**
   * mascot(signIndex, color, mood, sizePx)
   * mood: happy | cool | sleepy | wow
   */
  function mascot(i, color, mood = 'happy', size = 96, extraClass = '') {
    const body = mix(color, '#ffffff', 0.12);
    const deep = mix(color, '#000000', 0.28);
    const [back, front] = i === null ? ['', ''] : props(i, color, deep);
    return `<svg class="mascot ${extraClass}" viewBox="-8 -6 136 124" width="${size}" height="${size}" aria-hidden="true">
      <ellipse cx="60" cy="110" rx="34" ry="5" fill="#000" opacity=".07"/>
      ${back}
      <path d="${BODY}" fill="${body}"/>
      <path d="M60 30 C87 30 103 48 103 71 C103 93 85 105 60 105 C80 98 92 86 92 70 C92 52 80 38 60 30 Z" fill="${deep}" opacity=".12"/>
      <ellipse cx="40" cy="47" rx="9" ry="5.5" fill="#fff" opacity=".55" transform="rotate(-28 40 47)"/>
      ${face(mood)}
      ${front}
    </svg>`;
  }
  window.mascot = mascot;
})();
