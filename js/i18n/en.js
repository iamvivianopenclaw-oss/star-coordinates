/* English — adapted (not literally translated) from the Chinese source locale zh.js */
window.LOCALES = window.LOCALES || {};
window.LOCALES.en = {
  meta: { label: 'EN', htmlLang: 'en', title: 'Star Coordinates · Check Your Direction with the Sky', desc: 'Enter your birth date, time and city to instantly map your Sun, Moon and Rising signs — plus your full birth chart.' },
  ui: {
    announce: "The stars never decide for you.",
    announceLink: "Draw my chart",
    navCta: "Get my chart",
    ctaTitle: "Share your Big Three",
    ctaText: "Find out which star your friends are — you might be the perfect pair.",
    mascotsTitle: "Meet the twelve",
    mascotsDesc: "Every sign is a squishy little buddy. Which one are you?",
    brand: '✦ Star Coordinates',
    brandSub: 'Consider · checking your direction, together with the stars',
    introTitle: 'The second you were born,<br />the sky took a group photo with you',
    introLead: 'Planets are “who’s acting,” signs are “how they act,” houses are “where the scene happens.”<br />Fill in your birth details and find out which star — which beam of light — is you.',
    nameLabel: 'What should we call you?', optional: ' (optional)', namePh: 'e.g. Sunny',
    dateLabel: 'Date of birth', timeLabel: 'Time of birth', unknownTime: 'I don’t know my birth time', cityLabel: 'City of birth',
    latLabel: 'Latitude (N +, S −)', lonLabel: 'Longitude (E +, W −)', utcLabel: 'Time zone (UTC ± hours)',
    hint: 'Just use the time on your birth certificate — no need to convert to true solar time. Historical clock changes (like China’s 1986–1991 daylight saving time) are corrected automatically. Your Rising sign changes roughly every 2 hours, so the more precise, the better.',
    submit: '✦ Draw my birth chart',
    disclaimer: '🔒 Everything runs locally in your browser — your birth details are never uploaded · For cultural & entertainment reference only, never fate.',
    footer: 'The stars have been quietly circling the night sky for billions of years, and they’ve never made a single decision for anyone.<br />The one holding the pen — turning every step into something you’re sure of — has always been you, getting to know yourself a little better every day.',
    footerFine: 'Tropical zodiac · Placidus houses · Ephemeris: astronomy-engine (MIT) · Chiron is an orbital approximation · For cultural & entertainment reference only',
    cityGroups: { cn: 'China', jp: 'Japan', kr: 'Korea', asia: 'Rest of Asia', world: 'Americas, Europe, Oceania & more' },
    manualGroup: 'Other', manualOpt: 'Enter coordinates manually…',
    toastNeedDate: 'Please enter your date of birth first', toastError: 'Something went wrong — please check your input', toastCopied: 'Copied — go share it ✦', toastCardSaved: 'Privacy-masked chart card saved ✦', copyPrompt: 'Copy the text below:',
    listSep: ', ',
    dateStr: (y, m, d, h, mi, known) => `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1] || m} ${d}, ${y}` + (known ? ` · ${h}:${mi}` : ' (time unknown)'),
    dstNote: 'adjusted for daylight saving time',
    houseShort: (h) => `House ${h}`,
    houseLong: (h, name) => `House ${h} (“${name}”)`,
    houseInline: (h, name) => `House ${h} · ${name}`,

    // Hero
    wow: (name) => (name ? `Wow, ${name}! Turns out you’re` : 'Wow! Turns out you’re'),
    heroSub: (s, el, mode) => `${s.name}` + (s.latin && s.latin !== s.name ? ` · ${s.latin}` : '') + ` · ${el.icon} ${el.name} · ${mode.name} sign · ruled by ${s.ruler}`,
    trioSun: '☉ Sun · You by day', trioMoon: '☽ Moon · You behind closed doors', trioAsc: '↑ Rising · You at first glance', trioAscShort: '↑ Rising',
    needTime: 'Needs birth time', moonMaybe: (x) => `or maybe ${x}`,
    portrait: (dayRole, firstLook, nightNeed) => `By day, you’re <b>${dayRole}</b>; ` + (firstLook ? `at first glance, people see <b>${firstLook}</b>; ` : '') + `behind closed doors, what you need most is <b>${nightNeed}</b>.`,
    btnSaveCard: 'Save masked chart card', btnCopy: 'Copy Big Three text', btnAgain: 'Start over',
    cardPrivacyBadge: '🔒 Birth date, exact time & city hidden for privacy',
    cardFooter: 'For cultural & entertainment reference only · Not fate',
    cardNoTime: 'Time hidden',
    share: (sun, moon, asc, dayRole, nightNeed) => `✦ My star coordinates: Sun in ${sun} · Moon in ${moon}` + (asc ? ` · ${asc} Rising` : '') + `\nBy day, I’m ${dayRole}; behind closed doors, I need ${nightNeed}.`,

    // Big three
    big3Title: 'Your Big Three',
    big3Desc: 'Your Sun sign is only about 30% of your chart’s energy. Ever read a horoscope that felt “half spot-on, half not me at all”? That’s because you also have a Moon and a Rising — you’re a real, three-dimensional person, not a paper-thin label.',
    sunRole: '☉ Sun sign · The main spotlight overhead by day', moonRole: '☽ Moon sign · The far side of the moon that rarely turns toward anyone', ascRole: '↑ Rising sign · The prow slicing through dark waves',
    sunSign: (x) => `Sun in ${x}`, moonSign: (x) => `Moon in ${x}`, ascSign: (x) => `${x} Rising`,
    giftLabel: 'Your gift: ', tipLabel: 'Untie the knot: ', mythLabel: 'The myth behind it: ', careLabel: 'Tonight, it’s your turn to take care of you: ',
    moonNote: (a, b) => `<b>Heads-up:</b> on the day you were born, the Moon moved from ${a} into ${b}, and without a birth time we can’t be 100% sure which one is yours. Read both — which feels more like you?`,
    ascBoxLabel: 'Don’t force your prow: ', ascBoxText: 'Push open the door to new worlds in whatever way feels most natural to you. The people truly on your wavelength will climb aboard — and fall for the warmth below deck.',
    lockedRole: '↑ Rising sign · The prow', lockedTitle: 'Not unlocked yet',
    lockedText: 'Your Rising sign is the sign coming up over the eastern horizon the moment you were born, and it changes about every 2 hours. Ask your parents or dig out your birth certificate — add your birth time to see your prow, plus your houses, day/night chart and Part of Fortune.',

    // Wheel
    wheelTitle: 'The sky’s group photo, the second you were born',
    wheelDesc: 'Imagine a giant wide-angle camera right above the delivery room, snapping the whole sky in every direction — flatten that shot and you get this chart. Hover over (or tap) a planet to see who it’s talking to.',
    howTitle: 'How do I read this?',
    howWithTime: 'Far left is the Ascendant (sunrise), the top is the Midheaven (noon), and the numbers 1–12 are the houses — think of it as a 24-hour watch running counterclockwise.',
    howNoTime: 'No birth time, so no houses here — 0° Aries sits on the far left.',
    conjLegend: 'Planets huddled together (no line drawn)',
    read3: ['<b>Planets</b> = who’s acting (Sun, Moon, Venus…)', '<b>Signs</b> = how they act (the 12 colored blocks on the outer ring, one color per sign)', '<b>Houses</b> = where the scene happens (career, love, home…)'],
    retroWord: 'retrograde',

    // Planets
    planetsTitle: 'The family portrait: a cast of ten',
    planetsDesc: 'Reading only your Sun sign is like watching a movie with ten leads and only seeing the supercut of the first one. Ice-cold logical at work, total softie in love? You’re not two-faced — different actors just take the stage in different scenes.',
    planetMain: (pl, actor, sign, style, house) => `${pl} (${actor}) plays it the ${sign} way — ${style} —` + (house ? ` and takes the stage in ${house}.` : ' and steps into the scene.'),
    jupiterHouse: (h) => `Your magnifying glass is pointed at “${h}”: here you get the wide view, the good connections and plenty of room for error. When the wind’s at your back, pair your enthusiasm with a quick reality check.`,
    jupiterSign: (style) => `Your luck gets amplified most easily whenever you get to be ${style}.`,
    saturnHouse: (h) => `When it comes to “${h}”, you may feel a beat behind or a bit unsure of yourself when you’re young — but precisely because you care so much, you’ll put in several times the practice. This is often where you grow your most rock-solid skill, the one nobody can take away.`,
    saturnSign: (style) => `When it comes to being ${style}, Saturn makes you a little slower, a little clumsier — but it never wastes a single late night you’ve put in.`,
    uranusNote: 'A generational stamp you share with your peers — the house it lands in says more about you personally than its sign does.',
    neptuneNote: 'A generational stamp. Keep the romance and the inspiration — just remember to take the filter off yourself when you’re sizing people up or making big calls.',
    plutoNote: 'A generational stamp. Titles the world hands you can be taken back anytime; the path you grow on your own is your real backbone.',
    retroBadge: '℞ Retrograde', retroBadgeTitle: 'When you were born, this planet looked like it was moving “backward”',
    mercuryRetro: 'Mercury retrograde at birth: your mind comes with a built-in “rearview mirror” — you think deep and debrief like a pro. Write the important stuff down before you say it, and you’ll be twice as convincing.',
    otherRetro: (pl) => `${pl} retrograde at birth: its power likes to take a lap inside you before it comes out — and it often grows stronger with time.`,

    // Balance
    balanceTitle: 'Your operating system: 4 elements × 3 modes',
    balanceDesc: 'So many arguments that go nowhere aren’t about clashing values at all — it’s just two people running different operating systems. (Scored with extra weight on Sun, Moon and Rising.)',
    elemTitle: 'Four elements', modeTitle: 'Three modes', ascWord: 'Rising',
    topElem: (el) => `<b>${el.icon} Your strongest element is ${el.name}</b>: what matters most to you is “${el.core}”`,
    lowElem: (el, zero) => `<b>${el.icon} Your ${zero ? 'blind spot' : 'weakest element'} is ${el.name}</b>: missing something is nothing to panic about — everyday life can top it up anytime. ${el.boost}`,
    modeRole: (m) => `<b>You’re ${m.role}</b>: ${m.text}`,
    triadLabel: 'Same element, different vibe?',

    // Aspects
    aspTitle: 'Chords between the stars',
    aspDesc: 'In 1619, Kepler’s Harmonices Mundi (“The Harmony of the World”) heard the angles between planets as musical chords. The ancient Greeks called aspects martyria — gazing at each other, bearing witness to one another.',
    orb: (x) => `orb ${x}°`, noAspects: 'No major aspects found.',
    sumBlue: (n) => `Blue lines: ${n}`, sumRed: (n) => `Red lines: ${n}`, sumConj: (n) => `Conjunctions: ${n}`,
    chordTitle: (redMore) => (redMore ? 'Lots of red lines? Congrats — you come with a movie soundtrack' : 'Your blue lines are money in the bank'),
    chordText: (redMore) => 'Blue lines (trines, sextiles) are like easy-on-the-ear consonant chords — a natural, built-in ease. Red lines (squares, oppositions) are the dissonant tension notes in a symphony — and a film that’s all lullabies puts everyone to sleep in ten minutes. ' + (redMore ? 'That stubborn “I refuse to settle” itch inside you is often exactly what lifts you onto the next big step.' : 'Remember to actually use these gifts — don’t get so cozy in the cradle that you start coasting too early.'),
    whereSign: (s) => `${s}`,
    stelliumTitle: (list, where) => `Stellium: ${list} all packed into ${where}`,
    stelliumText: 'It’s like a company betting 70% of its budget and its best team on a single product line. The universe never meant to make you a do-everything-okay all-rounder — this is your home turf, the place where you become legendary.',
    receptionTitle: (a, b) => `Mutual reception: ${a} × ${b}`,
    receptionText: 'Two planets are staying in each other’s homes — like two travelers who swapped house keys: “Make yourself at home at my place; I’ll look after yours.” It’s one of the most powerful hidden rescue switches a chart can have.',
    unaspTitle: (list) => `Unaspected: ${list}`,
    unaspText: 'It doesn’t connect to any other major planet — like a lone wolf living in its own private room in your heart. It skips the meetings, but once it’s triggered, its energy is unusually pure and seriously fierce. Don’t sand it down to fit ordinary standards; when it counts, it’s your ace in the hole.',

    // Secrets
    secretsTitle: 'Easter eggs from 2,000 years ago',
    secretsDesc: 'Two Aries born on the same day — how do they end up shining in totally different ways? The first thing ancient astrologers asked was never your birthday. It was: were you born during the day, or at night?',
    secretsLocked: 'The day/night chart, planetary joys and Part of Fortune all need a birth time. Add yours and run it again to unlock all three easter eggs.',
    sectTitle: 'Day or night chart', dayChart: 'Day chart', nightChart: 'Night chart',
    dayText: 'When you were born, the Sun was above the horizon, so the Sun and Jupiter lead your crew. You tend to find your thrill on sunlit stages, in outward ambition and in steady, step-by-step building.',
    nightText: 'When you were born, the Sun had already set below the horizon, so the ones holding the lantern for you are the Moon and Venus. Intuition, a sense for beauty, deep resonance and quiet inner grit — that’s your home turf.',
    joyTitle: 'Planetary joys', joyNone: 'Nobody home yet',
    joyOn: (list) => `${list} — checked into the comfiest, happiest room in the house. You’ll find this energy especially easy to use.`,
    joyOff: 'This time, no planet is staying in its favorite room. That’s totally fine — joys are a bonus, not a passing grade.',
    joyChip: (pl, h) => `${pl} → House ${h}`,
    fortuneTitle: 'Part of Fortune · Your lucky lot',
    fortuneText: (h) => `A golden coordinate calculated from where three forces meet: the Sun (ambition), the Moon (instinct) and the Ascendant (your prow). In the corner of “${h}”, you don’t have to grind yourself down — follow your nature, and luck and calm find you most easily.`,

    // Nodes
    nodesTitle: 'Four coordinates in your emotional deep end',
    nodesDesc: 'The lunar nodes, Chiron and Black Moon Lilith — they’re not planets, but they hold your most counterintuitive tug-of-war, your most hidden wound, and the edge of yours that refuses to people-please.',
    nnTitle: '☊ North Node · The new highway your GPS is lighting up', snTitle: '☋ South Node · The old lane on autopilot', chTitle: '⚷ Chiron · The wound in the cracks, and the healing', liTitle: '⚸ Black Moon Lilith · Your wild edge that won’t people-please',
    nnText: (kw, house, style) => `The new highway heads toward “${kw}”` + (house ? `, with “${house}” as the stage` : '') + `. Learning to live in a way that’s ${style} may make your palms sweat at first — but the thing that scares you and tempts you at the same time? That’s usually the North Node switching on the lights.`,
    snText: (style, house) => `Being ${style} is an old skill you’ve had down pat since you were a kid` + (house ? `, especially in “${house}”` : '') + '. This road is easy and safe, but if you only ever drive on autopilot, the view out the window stays stuck in yesterday. Don’t reject it — take its confidence with you when you change lanes.',
    chText: (house, kw) => (house ? `When it comes to “${house}”` : `When it comes to “${kw}”`) + ', you may have been caught in the rain — that quiet ache of “not quite fitting in on either side.” But here’s Chiron’s most beautiful truth: because you’ve stood in that rain, you know better than anyone how to hold an umbrella for someone else.',
    chApprox: '(Chiron is an orbital approximation)',
    liText: (style, house) => `The dark point where the Moon’s orbit swings farthest from Earth. That wild edge of yours — ${style} —` + (house ? ` especially in “${house}”,` : '') + ' often gets locked away under “be a good kid.” Wanting to win, wanting to talk money, not wanting to please anyone — all of these deserve a seat at the table, fair and square.',

    // Time
    timeTitle: 'Time coordinates',
    timeDesc: 'Even the Moon, strong enough to pull the tides of entire oceans, doesn’t shine at full brightness every day. The moon phase you were born under — and your life’s big “structural inspection” — are both written in the sky.',
    phaseTitle: 'Your birth moon phase',
    phaseAngle: (x) => `Sun–Moon angle: ${x}°. Let yourself be a glowing full moon — and let yourself be a quiet, hidden new moon too.`,
    srTitle: 'Saturn Return · The structural inspection', srNone: 'We can’t calculate your Saturn return just yet.',
    ym: (y, m) => `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1] || m} ${y}`,
    srIntro: (age, n) => `Saturn takes 29.5 years to circle the Sun. When it first returns to where it was at your birth, you’ll be about <b>${age}</b>` + (n > 1 ? ` (thanks to retrograde motion, it’ll pass back and forth over that spot ${n} times)` : '') + '.',
    srBefore: (y) => `About ${y} years until your first Saturn return. No need to stress in advance — just focus on building your house well.`,
    srDuring: 'You’re standing right at the doorway of your Saturn return. Work, love, old plans — everything wobbling? Don’t rush to count yourself out. You haven’t wrecked your life; you’re finally tearing out what was hollow.',
    srAfter: 'You’ve made it through your first Saturn return. Looking back, weren’t those old attachments you gritted your teeth and let go of actually saving you?',
    srBirth: 'Birth', srAgeLabel: (a) => `Age ${a} · Structural inspection`, srThirty: 'Age 30',
    srNote: 'Think of it as a “structural inspection” that was always going to come: anything propped up just to please other people gets a knock from the most honest chief engineer around — until the cracks show.',
    srSecond: (ym, age) => `Your second Saturn return arrives around ${ym} (age ${age}).`,

    // Ledger
    ledgerTitle: '“The zodiac is all wrong now”? Let’s open both ledgers',
    ledgerDesc: 'Every so often a headline screams “Ophiuchus, the 13th sign, is here!” Astronomy tracks the street addresses of distant stars; Western astrology uses Earth’s seasons as its clock. Like a solar calendar and a lunar calendar, each has its own job — neither one cancels the other.',
    tropTitle: 'Tropical zodiac · Western astrology', tropText: 'It pins the exact moment of the spring equinox to 0° Aries and splits the year’s seasons into twelve equal slices. This site uses this ledger — your sign hasn’t shifted by a single day.',
    sidTitle: 'Sidereal zodiac · Indian Vedic astrology',
    sidText: (ayan, differs, s) => `It tracks the background stars, and because of precession it’s now about ${ayan}° off from the tropical zodiac.` + (differs ? ` So in this ledger you’re ${s} — totally normal.` : ` In this ledger, you’re still ${s}.`),
    iauTitle: 'IAU constellations · Astronomy',
    iauOph: 'Yep — your Sun really is in the legendary “Ophiuchus,” the patch of sky honoring Asclepius, god of medicine. But that’s just an astronomical address; it doesn’t change your astrological sign.',
    iauNormal: 'Where the Sun actually sat among astronomy’s 88 constellations when you were born. That’s a deep-space street address — a completely different ruler from astrological signs.'
  },
  ELEMENTS: [
    {
      "name": "Fire",
      "core": "does it get my blood pumping, and can we start right now?",
      "boost": "Low on Fire? Do one small thing that gets your heart racing — a brisk walk, singing out loud, or finally taking that first step you’ve been putting off. Today."
    },
    {
      "name": "Earth",
      "core": "is it solid, and can I actually hold it in my hands?",
      "boost": "Low on Earth? Put the phone down. Go to the market, pick out some greens with the dirt still on them and cook yourself a real meal, or clear out one closet — your mind lands right back on solid ground."
    },
    {
      "name": "Air",
      "core": "is it interesting, and does it actually make sense?",
      "boost": "Low on Air? Take a route home you’ve never tried, or grab half an hour with a friend from a totally different field — your stuck brain gets a fresh breeze."
    },
    {
      "name": "Water",
      "core": "do you get the feelings I haven’t said out loud?",
      "boost": "Low on Water? Run a hot bath or put on a movie that lets you have a really good cry — let your tense heart go soft again."
    }
  ],
  MODES: [
    {
      "name": "Cardinal",
      "role": "the Igniter",
      "text": "These signs sit on the year’s four turning points — the spring equinox, summer solstice, autumn equinox and winter solstice. You’re best at taking things from zero to one and cracking a situation wide open; running in place drives you up the wall. Strong start, restless middle? Just team up with a Fixed sign to hold the line."
    },
    {
      "name": "Fixed",
      "role": "the Long-Game Keeper",
      "text": "The steadiest month at the heart of each season. Once you lock onto a target, your stamina is unreal and you don’t budge — what you can’t stand is people changing the rules halfway. Don’t envy the fast switchers; the compound interest of the long game belongs to you."
    },
    {
      "name": "Mutable",
      "role": "the Pivot Pro",
      "text": "The last month of each season, when the wind changes by the day. The moment you sense things shifting, you adjust lightly and bring a dead end back to life. In an era where change outruns every plan, knowing how to pivot is the ultimate survival skill."
    }
  ],
  SIGNS: [
    {
      "name": "Aries",
      "short": "Aries",
      "nick": "a Big Bold Ram",
      "ruler": "Mars",
      "keywords": [
        "Go first, ask later",
        "Straight shooter",
        "Deadlock breaker",
        "Big-hearted loyalty"
      ],
      "style": "direct, first in line, quick to catch fire",
      "dayRole": "the first one to charge in and kick the door open",
      "firstLook": "a fired-up, say-it-straight energy",
      "nightNeed": "permission to have a temper — and to let it out right away",
      "myth": "The golden ram in the star charts made its debut on a rescue mission: it swooped down to the altar and carried the siblings Phrixus and Helle away across the sea. Once ashore, it left its golden fleece to the child who survived, then rose into the sky alone. The ancients said that’s why Aries doesn’t look especially bright — it left its most dazzling gold behind on Earth.",
      "sun": {
        "title": "The deadlock breaker who moves in second one",
        "text": "While everyone else in the group chat is still typing “ugh, hang in there,” your “On my way — which floor?” is already sent. With your Sun in Aries, your life force comes from getting moving first — deadlocks, standoffs, rooms where nobody dares to speak up are exactly where you shine brightest. People will always say you’re too fast, too much. But reckless was never your core; you just can’t stand sitting around wasting time."
      },
      "gift": "You dare to take the first step while everyone else hesitates — and that already puts you ahead of everyone stuck in their own heads.",
      "tip": "Take one deep breath before you charge, and check whether it’s worth it — save your most precious “golden fleece” for the people who truly treasure you.",
      "moon": {
        "title": "Hurt fast, over it fast",
        "text": "With your Moon in Aries, your feelings are like a match: quick to strike, quick to burn out. What makes you suddenly snap usually isn’t the big stuff — it’s being blocked, stalled, or told to “just wait a bit longer.” The safety you need is the freedom to do something about it right now.",
        "care": "Don’t bottle it up. Go power-walk for half an hour, run a couple of laps, or tear through cleaning your room — once your body is moving, that fire inside finally has somewhere to go."
      },
      "asc": {
        "title": "All gas, straight through the waves",
        "text": "Aries Rising gives off an instant “this person’s got energy” vibe: fast walk, direct words, a face that hides nothing. In a new room, your prow’s instinct is to speak first and break the ice. Some people read you as too intense — until they get to know you and realize you just hate beating around the bush."
      },
      "mercury": "You say it the moment you think it — bottom line first, straight to the point. Note to self: don’t let your mouth outrun your brain.",
      "venus": "If you like someone, you go for it — passionate and upfront. Lukewarm testing-the-waters and push-pull games are your worst nightmare.",
      "mars": "A trailblazer who acts the second you decide — nobody beats you in a sprint.",
      "triad": "All three are Fire: Leo carries the job to the very end, Sagittarius heads over the wall to find new ground — and Aries charges in to kick the door open in second one. Once it’s open, who gets to be boss? You couldn’t care less."
    },
    {
      "name": "Taurus",
      "short": "Taurus",
      "nick": "a Big Comfy Bull",
      "ruler": "Venus",
      "keywords": [
        "Slow and steady",
        "Quality lover",
        "Never lets go",
        "Five-senses sharp"
      ],
      "style": "slow, steady, all about quality",
      "dayRole": "the long-gamer who locks onto one thing and sees it all the way through",
      "firstLook": "a gentle, grounded, unhurried kind of quality",
      "nightNeed": "a hot meal, and the solid feeling that nothing’s about to suddenly change",
      "myth": "This bull in the sky hides two stories. One is the white bull Europa met in the meadow, whose sweet scent outshone a whole field of flowers. The other is Io, turned into a young heifer: when her child was taken from her, she searched all the way to Syria — and brought him home. Knowing a good thing when you see it, and outlasting the ugliest stretches of silence.",
      "sun": {
        "title": "A little slower, but every step on solid ground",
        "text": "Everyone else is chasing a three-day crash course; you’re sitting down every day to practice the same short passage. With your Sun in Taurus, what you care about most is “is it worth it, does it feel right?” — things need real quality, and life needs to move at your own pace. You’re not slow to react. You’re waiting for an answer you can actually stand on."
      },
      "gift": "You can outlast the quiet stretches long after everyone else has gone home — and time’s compound interest rewards exactly people like you.",
      "tip": "Don’t let other people’s 2× speed make you anxious. As long as you’re headed the right way, going a little slower is actually your surest way to win.",
      "moon": {
        "title": "One bowl of hot soup and you’re okay",
        "text": "With your Moon in Taurus, your emotional safety is very concrete: eating well, sleeping well, money in the bank, people around you who won’t suddenly change. What breaks you is usually a plan getting scrambled, or something familiar being yanked away out of nowhere.",
        "care": "When it hurts, have a proper hot meal, take a hot shower, and wrap yourself up in your softest blanket — once your body feels good, your heart lands too."
      },
      "asc": {
        "title": "Gentle, steady, easy to be around",
        "text": "Taurus Rising looks calm and unhurried at first glance, with real substance — like a sofa you instantly trust. In a new place you watch first and warm up slowly, in no rush to share your opinions. Some people think you have none. Really, you’re checking whether this place is worth lowering your guard for."
      },
      "mercury": "You speak once you’ve thought it through, and you mean every word. You learn slowly — but once you’ve got it, you never forget.",
      "venus": "Love is quiet, steady company, a really good meal, and promises you can actually hold.",
      "mars": "Slow to anger, slow to strike — but once you’ve made up your mind, nobody can move you. A slow-cooked endurance player.",
      "triad": "All three are Earth: Virgo only asks “is it right?”, Capricorn only asks “will it work?” — and what Taurus cares about most is “is it worth it, does it feel good?”"
    },
    {
      "name": "Gemini",
      "short": "Gemini",
      "nick": "a Chatty Little Twin",
      "ruler": "Mercury",
      "keywords": [
        "Quick-witted",
        "Off-the-charts curious",
        "Master of plan B",
        "Info radar"
      ],
      "style": "nimble, curious, running ten tabs at once",
      "dayRole": "the workaround genius who always finds everyone a third way",
      "firstLook": "a quick, chatty, lightning-fast youthful spark",
      "nightNeed": "someone who catches every word you throw and stays up talking with you past midnight",
      "myth": "When his mortal brother Castor fell, Pollux begged Zeus to let him die too. Zeus offered another option: split his immortality in half, so the brothers would spend one day together in the heavens and the next together in the underworld. Pollux barely hesitated. Turns out “never being apart” had another way to survive.",
      "sun": {
        "title": "Rock-steady core, endlessly flexible route",
        "text": "Plan A falls through, and you’ve already U-turned into a fresh idea. A friend’s exhausted, and you quietly pocket the movie tickets to go sit by the river with them instead. With your Sun in Gemini, what you change is never your heart — just the method that isn’t working. “Fickle” is other people’s misunderstanding; “adaptable” is your gift."
      },
      "gift": "You can always spot the third way, bringing a stuck conversation or situation back to life in a heartbeat.",
      "tip": "First figure out the one core thing you truly can’t let go of; as for how you get there, trust your flexibility to handle it.",
      "moon": {
        "title": "Say it out loud, and you’re halfway better",
        "text": "With your Moon in Gemini, you process feelings by talking and thinking — chatting it out, writing it down, scrolling something new to shift your focus. What gets to you is boredom, feeling trapped, and having no one who can keep up with what you say.",
        "care": "When your head’s a mess, call a close friend or type it into your notes app. Translate the feeling into words, and your mind clears."
      },
      "asc": {
        "title": "Bright, lively, never short on topics",
        "text": "Gemini Rising looks young, quick and easy to talk to, with lots of expressions and hand gestures. In a new room, your prow’s instinct is to toss out a few questions and find a thread. Some people think you’re a bit flighty — really, you’re using curiosity to rapidly scan these waters."
      },
      "mercury": "Fast talker, wild associations, great storyteller — a born information translator.",
      "venus": "Falling for someone starts with falling for talking to them; dead silence with nothing to say is your worst fear.",
      "mars": "You fight with words and wits, run several threads at once, and fix things as you go.",
      "triad": "All three are Air: Libra wants to “smooth it out,” Aquarius wants to “tear it up and rewrite it” — and Gemini’s first instinct is to “go around it,” pulling a mental U-turn to open a path where nobody gets stuck."
    },
    {
      "name": "Cancer",
      "short": "Cancer",
      "nick": "a Little Crab",
      "ruler": "Moon",
      "keywords": [
        "Quiet safety net",
        "Remembers your kindness",
        "Homebody",
        "Tough shell, soft heart"
      ],
      "style": "gentle, protective, loving through looking after people",
      "dayRole": "the one who quietly holds everything together while everyone else scrambles",
      "firstLook": "a soft, warm kindness with a little guard up",
      "nightNeed": "someone who remembers your favorite order, too — and takes care of you for once",
      "myth": "In the swamps of Lerna, a little crab knew it was hopelessly outmatched by Heracles, and still scuttled in to lend the Hydra a claw. Hera, queen of the gods, never forgot it, and placed it among the twelve signs herself. On its shell sit two stars called the “Little Donkeys” — Dionysus, once given a helping hoof, never forgot the donkey that carried him across a marsh.",
      "sun": {
        "title": "The anchor that keeps everyone steady",
        "text": "When everyone’s pulling an all-nighter with no time to eat, you’re the one who quietly orders hot late-night snacks; you’re also the one who remembers who hates cilantro and who’s been having a rough week. With your Sun in Cancer, your light isn’t at the center of the stage — it’s in making the people around you feel safe. Every hand you’ve lent counted."
      },
      "gift": "One glance and you know where a hand is missing — you settle people and things in just right.",
      "tip": "Your kindness is precious; you don’t have to be everyone’s safety net. Save your care for the people who keep you on their books, too.",
      "moon": {
        "title": "The Moon is home",
        "text": "With your Moon in Cancer, your emotions move like the tide, delicate and deep. What makes you crack is often “nobody remembers that I need looking after too” — like that bowl of noodles you ordered with “no cilantro,” opened to find it buried in cilantro. You’re not being dramatic. You’ve just been holding it together for too long.",
        "care": "Tonight you don’t have to be the mature one. Curl up in your little nest, cook something homey, call the person closest to you — it’s your turn to look after you."
      },
      "asc": {
        "title": "Warm, approachable, a little shy",
        "text": "Cancer Rising comes across as warm and gentle at first, maybe even a bit shy. In a new place, your prow pulls into its shell to observe, and only shows its soft side once it feels safe. Once people get to know you, you’re the one who takes care of everybody best."
      },
      "mercury": "An amazing memory, and words with warmth in them — feelings first, logic second.",
      "venus": "Love is cooking, showing up, and “I remember you mentioned that.” You need plenty of reassurance.",
      "mars": "You don’t love head-on fights, but you’ll unleash incredible strength to protect your people.",
      "triad": "All three are Water: Scorpio’s first instinct is to “protect,” Pisces’ is to “understand” — and Cancer’s is to “take care”: hand over something warm first, then quietly take the mess off your hands."
    },
    {
      "name": "Leo",
      "short": "Leo",
      "nick": "a Big Brave Lion",
      "ruler": "Sun",
      "keywords": [
        "Carries the team",
        "Radiant",
        "Generous to the core",
        "Big-picture heart"
      ],
      "style": "generous, warm-blooded, born for the stage",
      "dayRole": "the rock who says “leave it to me” and carries the whole thing on your shoulders",
      "firstLook": "a generous, bright glow with presence wherever you go",
      "nightNeed": "a sincere “you’re seriously amazing,” and being someone’s one and only favorite",
      "myth": "Heracles wrestled the Nemean lion into submission with his bare hands — then got stuck on a hide no blade could cut. In the end, a god tipped him off: try the lion’s own claws. And whenever he told the story of his proudest fight, he never cut out the part where someone helped him.",
      "sun": {
        "title": "The born-to-shine rock of the group",
        "text": "When a project goes sideways, everyone instinctively looks at you; when friends get emotional, you’re the one who steadies the room and makes the call. With your Sun in Leo, you were born to shine and to lead. But only you know that what scares you isn’t the hard part — it’s letting anyone see you when you can’t hold it together."
      },
      "gift": "You dare to step up first and hold the room, keeping everyone around you safe behind you.",
      "tip": "When you’re stuck, let yourself say, “Anyone got a good idea here? Let’s look at it together.” When it works out, share the spotlight with your crew — loosen your grip a little, and you only get stronger.",
      "moon": {
        "title": "You need to be seen — and chosen",
        "text": "With your Moon in Leo, your feelings need a response and some appreciation. What breaks you is when your effort goes unseen and your sincerity gets taken for granted. You’re not vain — you just need to know you’re cherished.",
        "care": "When you’re down, scroll back through the compliments and thank-yous people have sent you — or plan one small thing that lets you sparkle."
      },
      "asc": {
        "title": "Owns the room the moment you walk in",
        "text": "Leo Rising lights up at first glance — the outfit, the smile, the posture all come with their own stage lights. In a new room, your prow’s instinct is to lift the energy and warm things up. Some people think you’re showing off; really, you just can’t bear to let things go awkward and quiet."
      },
      "mercury": "You speak with contagious energy and shine at speeches and storytelling — just remember to pass the mic, too.",
      "venus": "Love should be big, devoted and full of little rituals — and you’re wildly generous with the one you love.",
      "mars": "A doer with a sense of honor, who’ll give it everything for the people you care about and your own dignity.",
      "triad": "All three are Fire: Aries saves the day and leaves, Sagittarius turns and heads over the wall — only Leo shoulders the whole thing and leads everyone to a result you can all be proud of."
    },
    {
      "name": "Virgo",
      "short": "Virgo",
      "nick": "a Tidy Little Virgo",
      "ruler": "Mercury",
      "keywords": [
        "Detail nerd",
        "Holds the line",
        "Totally reliable",
        "Fixes it before it breaks"
      ],
      "style": "meticulous, precise, set on getting it right",
      "dayRole": "the gatekeeper who spots the pothole at a glance and fills it in ahead of time",
      "firstLook": "a fresh, neat, thoughtful kind of polish",
      "nightNeed": "one tidy little corner, and someone saying “you’ve already done more than enough”",
      "myth": "The maiden holding an ear of wheat is Dike, goddess of justice, who once lived among humans. She sat with the elders in the marketplace, and whenever they were about to lay down a new rule, she’d remind them: think about the people who’ll have to live with this decision. The bright star on the wheat in her hand is Spica.",
      "sun": {
        "title": "What you’re protecting is the bottom line",
        "text": "Everyone’s hyped to make the group dinner 9 p.m. — and only you instantly figure out that your coworker in the suburbs will miss the last train. With your Sun in Virgo, you’re wired to notice what’s right and what’s off. You’re not a buzzkill; you’re the one thinking one step ahead for the people most likely to get the short end."
      },
      "gift": "You check the details while everyone else is winging it, and pull the brake before something goes wrong.",
      "tip": "When you point out a problem, add “here’s how we could fix it” — turn your high standards into a plan that makes life easier for everyone.",
      "moon": {
        "title": "Everything sorted, then your heart can rest",
        "text": "With your Moon in Virgo, you settle your feelings by organizing — making lists, tidying your room, putting things in order. What breaks you is chaos, losing control, and the self-blame of “did I mess something up again?”",
        "care": "When it’s rough, tidying one drawer is enough. Then tell yourself: I’ve done more than enough — the rest can wait till tomorrow."
      },
      "asc": {
        "title": "Neat, polished, and just the right amount",
        "text": "Virgo Rising comes across fresh, careful and a little reserved at first. In a new room, your prow’s instinct is to figure out the rules first and not slip up. Some people think you’re picky — until they get to know you and see how quietly you help everyone catch what they missed."
      },
      "mercury": "Clear logic, everything in order — a born editor and proofreader.",
      "venus": "No sweet talk — but your love is hidden in the route you mapped out for them and the allergies you memorized.",
      "mars": "You work with method and process, and you’re great at polishing things bit by bit until they’re just right.",
      "triad": "All three are Earth: Taurus guards “is it worth it,” Capricorn watches “will it work” — only Virgo is wired for “is it right,” and can’t help filling in a pothole the moment you see it."
    },
    {
      "name": "Libra",
      "short": "Libra",
      "nick": "a Sweet Little Scale",
      "ruler": "Venus",
      "keywords": [
        "All about fairness",
        "Impeccable taste",
        "Natural balancer",
        "Relationship pro"
      ],
      "style": "graceful, fair-minded, mindful of the whole picture",
      "dayRole": "the one who instantly sees what’s unfair and wants to settle the score",
      "firstLook": "a graceful, considerate, breath-of-spring-air warmth",
      "nightNeed": "a peaceful, friendly space, and someone willing to treat you fairly",
      "myth": "Libra’s two brightest stars still go by “the Southern Claw” and “the Northern Claw” — this patch of sky was once attached to the Scorpion’s giant pincers, so these scales were born with an edge. The Roman poet Virgil advised: once day and night are almost balanced on the scales, lead the oxen out and get sowing.",
      "sun": {
        "title": "You’re not indecisive — you’re keeping several people’s books",
        "text": "Three roommates take turns doing chores, and you’re the one who notices who quietly took on the extra job of staying home to wait for the repair guy. With your Sun in Libra, your light comes from making sure everyone gets treated fairly. Weighing things up was never about staying stuck — it’s about spotting the moment of balance and then moving decisively."
      },
      "gift": "You see the invisible effort nobody wrote down, and gently put the rules out on the table.",
      "tip": "Stop buying surface-level peace by quietly taking the hit yourself. When you balance the scales, put yourself on them too.",
      "moon": {
        "title": "Hates conflict, craves harmony",
        "text": "With your Moon in Libra, your emotional safety comes from harmonious relationships and beautiful surroundings. What breaks you is arguments, cold wars, unfairness, and that “I swallowed it again” feeling.",
        "care": "When it hurts, go somewhere beautiful, play a song you love, and then put your own feelings on the scale too — they matter just as much."
      },
      "asc": {
        "title": "Lovely, gentle, a breath of fresh air",
        "text": "Libra Rising has instant charm and great taste — a graceful smile, considerate words. In a new room, your prow’s instinct is to make everyone feel comfortable first. People say you “never offend anyone,” but really, you just know how to look after everyone’s dignity."
      },
      "mercury": "Great at seeing every side and negotiating, always considerate — you like to hear everyone out before making the call.",
      "venus": "Love should be give-and-take, beautiful and well-balanced — a natural at romance.",
      "mars": "You’d rather not swing punches, but you’ve mastered the art of negotiation and smart leverage.",
      "triad": "All three are Air: Gemini “goes around it,” Aquarius “tears it up and rewrites it” — and Libra always wants to “smooth it out,” settling the hidden accounts so everyone gets treated fairly."
    },
    {
      "name": "Scorpio",
      "short": "Scorpio",
      "nick": "a Little Scorpion",
      "ruler": "Pluto (classical: Mars)",
      "keywords": [
        "Deep and devoted",
        "Strong boundaries",
        "X-ray insight",
        "Fiercely protective"
      ],
      "style": "deep, focused, all-in on love and grudges alike",
      "dayRole": "the quiet one who steps in to shield you when it really counts",
      "firstLook": "a mysterious, intense aura with a gaze that sees right through",
      "nightNeed": "one person you can trust completely, who will never betray you",
      "myth": "The moment the Scorpion shows its face in the east, Orion the hunter ducks below the western horizon. In the Roman poet Ovid’s telling, when the scorpion lunged at Leto, mother of the gods Apollo and Artemis, the usually boastful hunter said nothing at all — he simply stepped in front of her. Scorpio’s “don’t mess with me” is a trump card saved for the people it cares about.",
      "sun": {
        "title": "Not open to everyone — that’s what makes it priceless",
        "text": "At dinner, when someone keeps prying into a friend’s heartbreak, you’re the one who murmurs, “It’s kinda stuffy in here — come get some air with me?” With your Sun in Scorpio, you seem calm and a little distant, but once you’ve chosen someone, you’ll keep their secrets locked tight and carry the weight with them. Boundaries aren’t coldness — they’re your filter."
      },
      "gift": "You can read people, keep a secret, and step forward when it counts.",
      "tip": "Don’t force yourself to play along just because people call you slow to warm up. It’s okay to guard your door — just leave one open for the people who are real.",
      "moon": {
        "title": "Deep feelings, rarely on display",
        "text": "With your Moon in Scorpio, your feelings are intense and hidden deep, like the ocean floor. What breaks you is betrayal, lies, and “I gave you my whole heart and you didn’t care.” But that same depth is what lets you see straight through people.",
        "care": "When it hurts, let yourself process it alone and in quiet first; then find the one person you trust most, and tell only them."
      },
      "asc": {
        "title": "Mysterious, intense, impossible to read",
        "text": "Scorpio Rising carries an unreadable aura from the first glance, with a gaze that cuts right through. In a new place, your prow raises its defenses first and quietly watches everyone. People say you’re “not someone to mess with” — once they know you, they find out nobody’s more loyal."
      },
      "mercury": "Razor-sharp insight — one question and you hit the core. A natural researcher who can keep a secret.",
      "venus": "If you love, you love deep and all-in — situationships and mixed signals are not your thing.",
      "mars": "You build power without a sound, and when you strike, it’s precise.",
      "triad": "All three are Water: Cancer is about “taking care,” Pisces about “understanding” — and Scorpio about “protecting”: building a wall so you never get hurt the same way twice."
    },
    {
      "name": "Sagittarius",
      "short": "Sagittarius",
      "nick": "a Little Archer",
      "ruler": "Jupiter",
      "keywords": [
        "Free spirit",
        "Curious",
        "Optimist",
        "First to cheer"
      ],
      "style": "free, optimistic, eyes on the horizon",
      "dayRole": "the explorer who takes everyone over the wall to see a whole new world",
      "firstLook": "a sunny, easygoing, instant-friends kind of freedom",
      "nightNeed": "the freedom to just pick up and go, and someone who never fences you in",
      "myth": "Crotus, the archer drawing his bow, didn’t earn his place in the stars for his aim — he earned it for clapping. When the Muses finished singing, he was the first to bring his hands together; others joined in, and one pair of hands became a whole wave of applause. The grateful goddesses asked Zeus to save him a spot in the sky.",
      "sun": {
        "title": "Curious about the world, generous with applause",
        "text": "Photography classes after work, stand-up shows on weekends — people keep saying you’re restless and can’t settle down. With your Sun in Sagittarius, you’re wired to look beyond the wall, and every new thing you try widens your view and your options. Even rarer: when you see someone doing great, you say so, loud and proud."
      },
      "gift": "Curiosity plus genuine applause — that’s the secret to why lucky breaks and great people find you wherever you go.",
      "tip": "That little idea you’ve been wanting to try forever? Stop asking “what’s the point?” Take the first step this week.",
      "moon": {
        "title": "You need space, and somewhere far away",
        "text": "With your Moon in Sagittarius, your feelings need room to breathe — a spontaneous day trip, a fresh idea, a bit of freedom. What breaks you is feeling trapped, getting lectured, and being told to “settle down.”",
        "care": "When it hurts, get outside. Take a road you’ve never walked, look up at a bigger sky, and you’ll find your way back to okay."
      },
      "asc": {
        "title": "Sunny, easygoing, instant friends",
        "text": "Sagittarius Rising is sunny, smiley and easy to be around from the first glance — like you’re always about to leave on a trip. In a new room, your prow’s instinct is to crack a joke or talk about faraway places. Some people think you’re too casual; really, you just don’t like things getting too tense."
      },
      "mercury": "You see the big picture and love talking big ideas and far-off places — leave the details to your partner.",
      "venus": "Love needs freedom and a world to explore together — ideally, your favorite travel buddy.",
      "mars": "Ready to go at a moment’s notice, willing to take risks for your ideals and beliefs.",
      "triad": "All three are Fire: Aries kicks the door in, Leo carries it to the end — and Sagittarius has zero interest in fighting the wall. You go find new ground beyond it, then come back to share the view and the applause."
    },
    {
      "name": "Capricorn",
      "short": "Capricorn",
      "nick": "a Little Sea-Goat",
      "ruler": "Saturn",
      "keywords": [
        "Dependable",
        "Practical",
        "Resilient",
        "Clutch comebacks"
      ],
      "style": "practical, steady, goal-driven",
      "dayRole": "the one who switches strategy fastest when plan A collapses, and still delivers the result",
      "firstLook": "a calm, reliable, slightly aloof maturity",
      "nightNeed": "someone telling you, “You’ve worked so hard. You can rest now.”",
      "myth": "When the monster Typhon chased the god Pan to a riverbank, Pan didn’t freeze on the shore going “I’m a goat, I only climb mountains.” He leapt into the river: his top half stayed goat, his bottom half turned into a fish tail, and he swam away right under the monster’s nose. Zeus loved that split-second leap so much he froze it in the stars.",
      "sun": {
        "title": "Being dependable is your strongest moat",
        "text": "When you promise something, you’ll stay up till midnight to follow through; when you borrow gear, you put it back exactly where it was and send a photo to prove it. With your Sun in Capricorn, you’re focused on “will it work, can we win?” People think all you can do is climb the mountain step by step — but you were born with that fish tail."
      },
      "gift": "When things go sideways, you don’t panic — ten minutes, a new game plan, and the result is locked in.",
      "tip": "Stop blaming yourself for being too serious. When the plan falls through, think of Pan diving into the river — switch lanes, and you’ll still swim your way out.",
      "moon": {
        "title": "Used to carrying it alone",
        "text": "With your Moon in Capricorn, you rarely let feelings show on your face — you’d rather fix the problem first and talk feelings later. What breaks you is losing control, being dismissed, and “I worked this hard and got nothing.” Composed and rational by day, but genuinely soft at night.",
        "care": "Give yourself a “You’ve worked so hard — you’ve already done more than enough.” Let yourself solve nothing today. Just rest."
      },
      "asc": {
        "title": "Calm, reliable, a little aloof",
        "text": "Capricorn Rising comes across steady, mature and a bit hard to approach at first. In a new room, your prow scans for hidden rocks before letting anyone aboard — not putting on an act, just instinctively protecting your sense of safety. And when real chaos hits, you’re the first one holding the whole room together."
      },
      "mercury": "Practical and organized when you speak, great at planning and execution — you only say what you can actually deliver.",
      "venus": "You love slowly and steadily, value long-term commitment, and show your deep feelings through action and responsibility.",
      "mars": "Disciplined, tough and strategic — usually the last one standing.",
      "triad": "All three are Earth: Taurus cares about “is it worth it,” Virgo about “is it right” — and Capricorn locks onto “will it work.” When the old road’s blocked, nobody switches strategy faster or more decisively than you."
    },
    {
      "name": "Aquarius",
      "short": "Aquarius",
      "nick": "an Offbeat Water-Bearer",
      "ruler": "Uranus (classical: Saturn)",
      "keywords": [
        "Independent thinker",
        "Out-of-the-box",
        "Idealist",
        "Clear-eyed"
      ],
      "style": "independent, unconventional, all about first principles",
      "dayRole": "the one who steps back to see the logic, then tears up the old rules and rewrites them",
      "firstLook": "a one-of-a-kind vibe — friendly, but with a little distance",
      "nightNeed": "some undisturbed space, and someone who respects your independence",
      "myth": "When the great flood receded, only Deucalion and his wife Pyrrha were left in the world. The goddess told them: “Throw the bones of your great mother behind you.” Pyrrha was horrified, but Deucalion didn’t panic or follow blindly. He reasoned: our shared mother is the Earth, and the Earth’s bones are stones — and the stones they threw behind them became new life.",
      "sun": {
        "title": "Not fitting in is exactly what keeps you clear-eyed",
        "text": "Routines everyone else takes for granted, you can’t help asking, “Why do we have to do it this way?” With your Sun in Aquarius, you look like a lone wanderer — but when something matters for everyone, you’re often the first to step up and care. You drop a neat checklist in the group chat, then pop your headphones back on and keep reading."
      },
      "gift": "When everyone else is stuck in habit, you come up with new solutions that fix the problem without hurting anyone.",
      "tip": "You don’t have to force yourself into crowds that drain you. Keep your curiosity and your judgment — the people who truly get you will follow your light and find you.",
      "moon": {
        "title": "You need a little distance to process",
        "text": "With your Moon in Aquarius, you handle feelings by stepping back to think them through first. What breaks you is being held hostage by emotions, being clung to too tightly, and being told to fit in. You’re not cold — you just need some space.",
        "care": "When it hurts, give yourself some time where no one can reach you. Put on your headphones and do something purely for you."
      },
      "asc": {
        "title": "Distinctive, with a little distance",
        "text": "Aquarius Rising reads as a bit “different” from the first glance — your style, your ideas or your aura always carry a touch of the unconventional. In a new room, your prow’s instinct is to be friendly but keep some distance. Some people find you detached; really, you’re equally kind to everyone."
      },
      "mercury": "Original ideas, leaps of logic — you often land on solutions nobody else would think of.",
      "venus": "Love has to start as friendship, with a meeting of minds — and plenty of space for each other.",
      "mars": "You fight for ideas, and you’re great at solving old problems with new methods and systems.",
      "triad": "All three are Air: Gemini “goes around it,” Libra “smooths it out” — only Aquarius will straight up “tear it up and rewrite it,” swapping in a more logical system to fix the problem at the root."
    },
    {
      "name": "Pisces",
      "short": "Pisces",
      "nick": "a Little Fishy",
      "ruler": "Neptune (classical: Jupiter)",
      "keywords": [
        "Deep empathy",
        "Intuition",
        "Romantic",
        "Gentle"
      ],
      "style": "gentle, sensitive, guided by intuition",
      "dayRole": "the one who hears someone sigh in a split second and swims over to them first",
      "firstLook": "a soft, dreamy gentleness with eyes that speak",
      "nightNeed": "someone willing to catch your feelings without calling you “too sensitive”",
      "myth": "Venus, hiding with her son Cupid under the willows by a river, heard a rustle in the bushes. Ovid is clear: it was only the wind. But she went pale and leapt into the river — and two fish swam up from below, carrying mother and son safely to the far bank. The leaves really were just rustling in the wind. But the fear in that moment was real, too.",
      "sun": {
        "title": "Sensitivity is top-tier empathy and intuition",
        "text": "Your friend is falling apart so badly she can’t even read the subway map, and only you can tell she doesn’t need a lecture. You just say softly, “No rush. I’ll stay on the phone with you all the way to the station.” With your Sun in Pisces, your perception is ten times finer than most people’s — and that has never been weakness."
      },
      "gift": "Catching other people’s feelings with precision — it’s your most accurate radar for reading people, choosing your path, and healing others.",
      "tip": "When your heart’s on edge, ask yourself: is this a real pursuer, or just the sound of wind that an old wound remembers?",
      "moon": {
        "title": "Feelings like the ocean, no edges",
        "text": "With your Moon in Pisces, you soak up the emotions of people around you without even trying, and often feel uneasy for no reason you can name. What breaks you is coldness, harshness, and “nobody understands me.”",
        "care": "Let yourself admit you’re fragile right now. Text someone you trust: “I’m feeling kind of scared — can you talk for five minutes?” Once it’s out, half the anxiety melts away."
      },
      "asc": {
        "title": "Soft, dreamy, the kind people want to protect",
        "text": "Pisces Rising comes across soft, a little dreamy, with a misty look in your eyes. In a new room, your prow instinctively reads the emotional temperature of the whole space. Some people think you’re a pushover — really, you just feel other people that deeply."
      },
      "mercury": "You think in intuition and images rather than logic — a born poet and artist.",
      "venus": "You love unconditionally and romantically — the partner who aches for the people you love most.",
      "mars": "Soft power that beats brute force. You move on inspiration and feeling, and often fight harder for others than for yourself.",
      "triad": "All three are Water: Cancer “takes care,” Scorpio “protects” — and Pisces “catches.” Let someone’s voice drop by a millimeter, and you hear the sigh nobody else can."
    }
  ],
  PLANETS: {
    "Sun": {
      "name": "Sun",
      "actor": "the main spotlight",
      "role": "You by day: your ambition, your sense of self, the grown-up you most want to become"
    },
    "Moon": {
      "name": "Moon",
      "actor": "the far side of the moon",
      "role": "You behind closed doors: emotions, security, the side only your closest people get to see"
    },
    "Mercury": {
      "name": "Mercury",
      "actor": "the information translator",
      "role": "How you think, talk and learn"
    },
    "Venus": {
      "name": "Venus",
      "actor": "the value compass",
      "role": "How you love, how you spend, and how deserving you feel"
    },
    "Mars": {
      "name": "Mars",
      "actor": "the boundary alarm",
      "role": "How you act, how you get angry, and how you fight for what you want"
    },
    "Jupiter": {
      "name": "Jupiter",
      "actor": "the magnifying glass",
      "role": "Your tailwind zone: where a little effort echoes ten times louder"
    },
    "Saturn": {
      "name": "Saturn",
      "actor": "the sculptor of time",
      "role": "Your foundation homework: a beat behind when you’re young, your most rock-solid skill once you push through"
    },
    "Uranus": {
      "name": "Uranus",
      "actor": "the lightning bolt",
      "role": "The rebellious clarity that breaks default settings (a generational stamp)"
    },
    "Neptune": {
      "name": "Neptune",
      "actor": "filters & inspiration",
      "role": "Dreams, art and empathy — plus a reminder to take the filter off (a generational stamp)"
    },
    "Pluto": {
      "name": "Pluto",
      "actor": "the buried treasure",
      "role": "Stripping away borrowed halos to grow a path no one can take from you (a generational stamp)"
    },
    "NorthNode": {
      "name": "North Node",
      "actor": "the new highway your GPS suggests"
    },
    "SouthNode": {
      "name": "South Node",
      "actor": "the old lane on autopilot"
    },
    "Chiron": {
      "name": "Chiron",
      "actor": "the wound in the cracks, and the healing"
    },
    "Lilith": {
      "name": "Black Moon Lilith",
      "actor": "the wild edge that won’t people-please"
    },
    "ASC": {
      "name": "Ascendant",
      "actor": "the prow"
    },
    "MC": {
      "name": "Midheaven",
      "actor": "your high-noon public business card"
    },
    "Fortune": {
      "name": "Part of Fortune",
      "actor": "your lucky lot"
    }
  },
  HOUSES: [
    "Self & first impressions",
    "Money & real skills",
    "Learning, talking & the people nearby",
    "Home & your most private retreat",
    "Love, passions & creativity",
    "Daily work & your body",
    "Partners & deep collaboration",
    "Shared resources & intimate exchange",
    "Faraway places, beliefs & big ideas",
    "Career & public image",
    "Friends, fellow travelers & dreams",
    "Solitude, recharging & the subconscious"
  ],
  DIGNITY: {
    "dom": {
      "name": "Domicile",
      "en": "Domicile",
      "text": "Hanging out in the living room of the home you grew up in — you could find the light switch with your eyes closed. Using your power here feels effortless and natural."
    },
    "exa": {
      "name": "Exaltation",
      "en": "Exaltation",
      "text": "Invited as a VIP to a palace that thinks the world of you — the spotlight follows you everywhere."
    },
    "det": {
      "name": "Detriment",
      "en": "Detriment",
      "text": "Not a defect — you’ve rolled your carry-on into a city where you don’t speak the language. It takes more figuring out at first, but the skills you build there are yours alone; nobody can copy them."
    },
    "fall": {
      "name": "Fall",
      "en": "Fall",
      "text": "You’ve been handed an advanced “away-from-home” quest: the start is a bit harder only because your storyline deserves a hero with real skills."
    }
  },
  ASPECTS: {
    "conj": {
      "name": "Conjunction",
      "tone": "Fusion",
      "text": "Two planets locked arm in arm, merging into one force — the good and the not-so-good both get amplified."
    },
    "sext": {
      "name": "Sextile",
      "tone": "Harmony",
      "text": "A handy little talent — use it on purpose and it blooms."
    },
    "trine": {
      "name": "Trine",
      "tone": "Harmony",
      "text": "A consonant chord: natural ease and built-in assets."
    },
    "square": {
      "name": "Square",
      "tone": "Tension",
      "text": "A dissonant tension note: that inner push-and-pull is often exactly what lifts you onto the next big step."
    },
    "opp": {
      "name": "Opposition",
      "tone": "Tension",
      "text": "A tug-of-war between two voices: one wants stability, the other wants adventure — learning to balance them is your power."
    }
  },
  MOON_PHASES: [
    {
      "name": "New Moon",
      "text": "You were born when the Moon was hidden and its light was at zero — a natural “seed-planter.” You love starting from scratch and following your gut; nothing shows on the surface, but underneath, new sprouts are always brewing."
    },
    {
      "name": "Waxing Crescent",
      "text": "A thin crescent is just peeking out. You’ve got a “breaking through the soil” energy: carrying old habits while working hard to grow a new you — and the more you push, the more alive you get."
    },
    {
      "name": "First Quarter",
      "text": "Half the Moon is lit and picking up speed. You’re an “action type”: resistance only fires you up, and you’re great at making calls, building, and turning ideas into reality."
    },
    {
      "name": "Waxing Gibbous",
      "text": "Just a little more and it’s full. You love refining and leveling up, always wanting to make things a bit better — remember to appreciate how bright you already are."
    },
    {
      "name": "Full Moon",
      "text": "The Sun and Moon face each other from opposite ends of the sky. You’re extra tuned in to relationships and feedback, you see both sides of things, and you’re the one most likely to see the truth clearly at “high tide.”"
    },
    {
      "name": "Waning Gibbous",
      "text": "After the full moon, the light starts to spill outward. You’re a “sharer”: you love passing on what you’ve learned and felt — a born teacher and messenger."
    },
    {
      "name": "Last Quarter",
      "text": "Only half the Moon remains, winding things down. You have a clear-eyed gift for reflection: you dare to drop old beliefs and change course, and you often see it’s time for a change before anyone else."
    },
    {
      "name": "Balsamic Moon",
      "text": "The last sliver of moon before dawn. You carry a quiet clarity: you know how to wrap up, let go and heal — like clearing the table for the next new moon."
    }
  ],
  CONSTELLATIONS: {
    "Ari": "Aries",
    "Tau": "Taurus",
    "Gem": "Gemini",
    "Cnc": "Cancer",
    "Leo": "Leo",
    "Vir": "Virgo",
    "Lib": "Libra",
    "Sco": "Scorpius (Scorpio)",
    "Oph": "Ophiuchus",
    "Sgr": "Sagittarius",
    "Cap": "Capricornus (Capricorn)",
    "Aqr": "Aquarius",
    "Psc": "Pisces",
    "Cet": "Cetus"
  }
};
