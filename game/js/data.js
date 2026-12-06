// The Clockwork Lighthouse — all story content: scenes, hotspots, dialogue,
// inventory items and journal clues. One file, one job: the game's writing.
'use strict';

export const ITEMS = {
  key:   { id: 'key',   name: 'Brass Key',  glyph: '\u{1F5DD}',  blurb: 'Heavy, warm from the sun. It fits the lighthouse door.' },
  oil:   { id: 'oil',   name: 'Oil Can',    glyph: '\u{1F6E2}',  blurb: 'Lamp oil, thick and dark. Enough for one long night.' },
  cloth: { id: 'cloth', name: 'Lens Cloth', glyph: '\u{1F9F5}',  blurb: 'Linen, soft as a sigh. Maren irons it every Sunday.' },
};

// Maren remembers: her lines change with what the player has already done.
// stage 0 = never met, 1 = met on the cliff, 2 = you hold the key,
// 3 = you read the logbook, 4 = lamp lit (she is proud of you).
export const MAREN_LINES = {
  cliff: [
    'MAREN: You came up the cliff in this weather? Then you are either brave or lost, child.',
    'MAREN: The lamp is dark and the Merryweather is out there in the storm. My knee will not climb those stairs tonight.',
    'MAREN: If you mean to help, start at the notice board. It tells you what a lighthouse needs. Then find my key — I dropped it somewhere in the grass.',
  ],
  cliffWithKey: [
    'MAREN: That glint in the grass — yes, that is my key. You have a sharp eye, child.',
    'MAREN: The door is yours to open. Inside, the logbook will tell you the rest. Mind the oil can — it spills if you rush.',
  ],
  study: [
    'MAREN: You found the study. The logbook on the desk is open to tonight. Read it — a keeper writes the truth when no one is listening.',
    'MAREN: Oil for the gears, cloth for the lens, three turns of the crank. That is the whole of it. The hard part is the climb.',
  ],
  studyAfterLog: [
    'MAREN: So you read it. "The lens must be clean, the gears must drink." I wrote that after the storm of \'41.',
    'MAREN: Take the oil can and the cloth. And child — when the lamp catches, do not look straight into it. It remembers the sun.',
  ],
  lampLit: [
    'MAREN: There she burns! Look at her go — the whole sea turns gold for a moment.',
    'MAREN: The Merryweather is turning for home. You did that, child. The light remembers who lit it.',
  ],
};

export const SCENES = {
  cliff: {
    id: 'cliff',
    name: 'The Cliff Path — Dusk',
    image: 'assets/scene-cliff.jpg',
    intro: 'NARRATOR: Dusk on Gull Rock. The lighthouse stands dark against a burning sky, and somewhere out in the storm, a ship is waiting for a light that is not there.',
    hotspots: [
      { id: 'maren-cliff', x: 66.5, y: 37, w: 6.5, h: 13, verb: 'Talk', label: 'Old Maren, the keeper', action: 'talkMaren' },
      { id: 'door', x: 63.5, y: 38, w: 5.5, h: 11, verb: 'Open', label: 'The lighthouse door', action: 'door' },
      { id: 'notice', x: 30, y: 43, w: 12, h: 19, verb: 'Read', label: 'The notice board', action: 'notice' },
      { id: 'key-glade', x: 52, y: 63, w: 5, h: 6, verb: 'Take', label: 'Something glints in the grass', action: 'takeKey' },
      { id: 'sea', x: 1, y: 63, w: 10, h: 11, verb: 'Look', label: 'The storm sea', action: 'sea' },
    ],
  },
  study: {
    id: 'study',
    name: "The Keeper's Study",
    image: 'assets/scene-study.jpg',
    intro: 'NARRATOR: Warm lamplight, brass and old paper. The study smells of oil, salt and forty years of storms written down.',
    hotspots: [
      { id: 'maren-study', x: 60, y: 24, w: 13, h: 62, verb: 'Talk', label: 'Old Maren, the keeper', action: 'talkMaren' },
      { id: 'logbook', x: 40, y: 67, w: 16, h: 13, verb: 'Read', label: 'The open logbook', action: 'logbook' },
      { id: 'oil-can', x: 25, y: 62, w: 8, h: 15, verb: 'Take', label: 'The brass oil can', action: 'takeOil' },
      { id: 'lens-cloth', x: 23, y: 72, w: 12, h: 14, verb: 'Take', label: 'The folded lens cloth', action: 'takeCloth' },
      { id: 'stairs', x: 43, y: 4, w: 13, h: 52, verb: 'Climb', label: 'The spiral stairs', action: 'stairs' },
      { id: 'telescope', x: 90, y: 45, w: 10, h: 41, verb: 'Look', label: 'The brass telescope', action: 'telescope' },
    ],
  },
  lamp: {
    id: 'lamp',
    name: 'The Lamp Room — Night',
    image: 'assets/scene-lamp.jpg',
    intro: 'NARRATOR: The lamp room, high above the storm. The great lens sits dark and cold, its gears dry, its glass filmed with salt.',
    hotspots: [
      { id: 'lens', x: 35, y: 17, w: 33, h: 59, verb: 'Use', label: 'The great Fresnel lens', action: 'lens' },
      { id: 'crank', x: 67, y: 50, w: 8, h: 17, verb: 'Turn', label: 'The brass crank', action: 'crank' },
      { id: 'worktable', x: 74, y: 66, w: 19, h: 20, verb: 'Look', label: 'The work table', action: 'worktable' },
      { id: 'ship', x: 79, y: 54, w: 6, h: 9, verb: 'Look', label: 'A ship in the storm', action: 'ship' },
      { id: 'stairs-down', x: 16, y: 22, w: 12, h: 60, verb: 'Go down', label: 'The stairs down', action: 'stairsDown' },
    ],
  },
};

export const JOURNAL_CLUES = {
  notice: 'Notice board: "A lighthouse needs three things — oil for the gears, a clean lens, and three turns of the crank."',
  sea: 'The Merryweather, a fishing boat, is caught in the storm beyond the rocks. Her lamp is the only light she can follow.',
  logbook: 'Logbook, tonight: "The lens must be clean, the gears must drink. Three turns of the crank, no more, no less."',
  telescope: 'Through the telescope: the Merryweather is riding low, her sails torn. She has perhaps an hour.',
  worktable: 'The work table holds a funnel, a gauge and a wrench — a keeper\'s tools, kept ready for the night the lamp fails.',
  ship: 'The Merryweather pitches in the dark water. If the lamp does not burn soon, she will not find the rocks in time.',
};

export const SOLO_LINES = {
  doorLocked: 'NARRATOR: Locked. The brass keyhole is shaped like a small gull. Maren must have the key — or have dropped it.',
  doorNoKey: 'NARRATOR: The door is locked fast. Somewhere on this cliff, a brass key is waiting in the grass.',
  doorUnlocked: 'NARRATOR: The key turns with a click like a small bell. Warm air, oil and old paper breathe out of the dark.',
  keyTaken: 'YOU: A brass key, warm from the sun. The keyhole on the lighthouse door is shaped like a small gull.',
  keyAlready: 'NARRATOR: Only grass and wildflowers now. The glint is gone — the key is in your pocket.',
  noticeRead: 'NARRATOR: Pinned under a rusted nail: "A lighthouse needs three things — oil for the gears, a clean lens, and three turns of the crank."',
  seaLook: 'NARRATOR: Beyond the rocks, a fishing boat fights the storm — the Merryweather, her sails torn, waiting for a light.',
  oilTaken: 'YOU: The oil can is heavier than it looks. Lamp oil, thick and dark — enough for one long night.',
  clothTaken: 'YOU: The lens cloth, folded neat as a letter. Maren irons it every Sunday, she says, for the night it matters.',
  logbookRead: 'NARRATOR: The logbook lies open to tonight, in Maren\'s hand: "The lens must be clean, the gears must drink. Three turns of the crank, no more, no less."',
  stairsUp: 'NARRATOR: Ninety-seven steps, each one worn in the middle by forty years of keeper\'s boots.',
  telescopeLook: 'NARRATOR: Through the brass telescope: the Merryweather rides low in the storm, her sails torn. She has perhaps an hour.',
  lensDirty: 'NARRATOR: The great lens is filmed with salt. Light would scatter like a frightened gull. It needs the lens cloth first.',
  lensOiled: 'NARRATOR: The gears drink the oil and sigh. The lens still wears its coat of salt — the cloth, now.',
  lensCleaned: 'NARRATOR: The cloth comes away grey with salt, and the lens wakes — clear as a held breath. Now the crank.',
  lensReady: 'NARRATOR: Oil in the gears, salt off the glass. The lens is ready. Three turns of the crank, and she will burn.',
  crankTooSoon: 'NARRATOR: The crank grinds and sticks. The gears are dry, the lens is filmed with salt. Oil first, then cloth, then the crank.',
  crankOne: 'NARRATOR: One turn. Somewhere deep in the brass, a spark catches and holds.',
  crankTwo: 'NARRATOR: Two turns. The lens begins to hum, low as a beehive, warm as a held hand.',
  crankThree: 'NARRATOR: Three turns — and the dark breaks open.',
  wrongCloth: 'NARRATOR: The cloth only smears the grease. The gears need oil, not linen.',
  wrongOil: 'NARRATOR: Oil on the glass would blind it worse. The lens needs the cloth, not the can.',
  wrongKey: 'NARRATOR: The key does not belong here. It opens the lighthouse door, nothing else.',
  worktableLook: 'NARRATOR: A funnel, a gauge and a wrench — a keeper\'s tools, kept ready for the night the lamp fails.',
  shipLook: 'NARRATOR: The Merryweather pitches in the dark water. If the lamp does not burn soon, she will not find the rocks in time.',
  stairsDown: 'NARRATOR: Back down the spiral, past the study\'s warm light, to the cliff and the storm.',
};
