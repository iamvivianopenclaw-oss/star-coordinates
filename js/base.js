/* 与语言无关的共享数据：配色、符号、日期 */
window.BASE = {
  SIGNS: [
    { glyph: '♈', latin: 'Aries', dates: '3/21 – 4/19', color: '#FF4D4F', color2: '#FF9A3D' },
    { glyph: '♉', latin: 'Taurus', dates: '4/20 – 5/20', color: '#2FBF71', color2: '#B5E36A' },
    { glyph: '♊', latin: 'Gemini', dates: '5/21 – 6/21', color: '#FFD23F', color2: '#FFA94D' },
    { glyph: '♋', latin: 'Cancer', dates: '6/22 – 7/22', color: '#8FC1FF', color2: '#E3ECFF' },
    { glyph: '♌', latin: 'Leo', dates: '7/23 – 8/22', color: '#FFB000', color2: '#FF6B00' },
    { glyph: '♍', latin: 'Virgo', dates: '8/23 – 9/22', color: '#D4B26A', color2: '#8DBF7A' },
    { glyph: '♎', latin: 'Libra', dates: '9/23 – 10/23', color: '#FF7EB6', color2: '#C3A6FF' },
    { glyph: '♏', latin: 'Scorpio', dates: '10/24 – 11/22', color: '#C2185B', color2: '#6A1B9A' },
    { glyph: '♐', latin: 'Sagittarius', dates: '11/23 – 12/21', color: '#8E5CFF', color2: '#FF6FD8' },
    { glyph: '♑', latin: 'Capricorn', dates: '12/22 – 1/19', color: '#A47551', color2: '#4E6A85' },
    { glyph: '♒', latin: 'Aquarius', dates: '1/20 – 2/18', color: '#00C2FF', color2: '#4D6BFF' },
    { glyph: '♓', latin: 'Pisces', dates: '2/19 – 3/20', color: '#2ED3C6', color2: '#8A7CFF' }
  ],
  ELEMENTS: [
    { key: 'fire', icon: '🔥', color: '#FF5A36' },
    { key: 'earth', icon: '🌱', color: '#5DBB63' },
    { key: 'air', icon: '🌬️', color: '#FFD54A' },
    { key: 'water', icon: '💧', color: '#3D8BFF' }
  ],
  MODES: [
    { key: 'cardinal', color: '#FF7A59' },
    { key: 'fixed', color: '#8E7CFF' },
    { key: 'mutable', color: '#2EC4B6' }
  ],
  PLANETS: {
    Sun: '☉', Moon: '☽', Mercury: '☿', Venus: '♀', Mars: '♂', Jupiter: '♃', Saturn: '♄', Uranus: '♅', Neptune: '♆', Pluto: '♇',
    NorthNode: '☊', SouthNode: '☋', Chiron: '⚷', Lilith: '⚸', ASC: 'ASC', MC: 'MC', Fortune: '⊗'
  },
  DIGNITY: { dom: 'good', exa: 'good', det: 'quest', fall: 'quest' },
  ASPECTS: { conj: '#FFC94D', sext: '#4FC3F7', trine: '#3D8BFF', square: '#FF4D6D', opp: '#FF7A45' },
  ASPECT_ANGLES: { conj: '0°', sext: '60°', trine: '120°', square: '90°', opp: '180°' },
  MOON_PHASES: ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘']
};
