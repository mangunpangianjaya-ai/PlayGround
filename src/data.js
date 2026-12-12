export const WEAPONS = {
  longsword: {
    id: 'longsword', name: 'Vigil Longsword', glyph: '⚔', type: 'Sword & Shield', style: 'Balanced',
    damage: 17, heavy: 34, range: 2.7, arc: 1.55, speed: 1.0, reach: 1.0,
    specialName: 'Oathbreaker', specialDesc: 'A full turn of steel that carves everything nearby.',
    specialDamage: 62, specialRadius: 4.2, specialColor: 0xffcf7a, stagger: 22,
    desc: 'The blade every knight of the Vigil is given at the wall. Worn smooth by generations of hands.',
    cost: 0, shards: 0,
  },
  greatsword: {
    id: 'greatsword', name: 'Grave Warden', glyph: '🗡', type: 'Two-Handed', style: 'Heavy',
    damage: 29, heavy: 58, range: 3.2, arc: 2.1, speed: 0.72, reach: 1.2,
    specialName: 'Earthsunder', specialDesc: 'Slam the blade down, sending a shockwave through the earth.',
    specialDamage: 85, specialRadius: 5.4, specialColor: 0xff9a5a, stagger: 46,
    desc: 'A slab of blackened steel bearing the names of forty dead knights along its fuller.',
    cost: 380, shards: 3,
  },
  spear: {
    id: 'spear', name: 'Silverpin', glyph: '‸', type: 'Spear & Polearm', style: 'Reach',
    damage: 16, heavy: 28, range: 3.8, arc: 0.62, speed: 1.28, reach: 1.6,
    specialName: 'Impale', specialDesc: 'Lunge through the air and skewer whatever waits beyond the point.',
    specialDamage: 74, specialRadius: 1.3, specialColor: 0xa8e0ff, stagger: 30,
    desc: 'Forged from a bell-spire\'s lightning rod. Its point still hums before a storm.',
    cost: 320, shards: 2,
  },
};

export const MATERIALS = {
  crowns: { name: 'Crowns', glyph: '◉', color: '#e3c57b' },
  shard: { name: 'Abyss Shard', glyph: '♦', color: '#b58cff' },
  hide: { name: 'Beast Hide', glyph: '❧', color: '#c58a5b' },
  relic: { name: 'Ancient Relic', glyph: '⚱', color: '#8fd1c3' },
  ember: { name: 'Warden Ember', glyph: '✹', color: '#ff9b57' },
  soul: { name: 'Pale Soul', glyph: '✧', color: '#d8f0ff' },
};

export const ARMOR_TIERS = [
  { name: 'Recruit Harness', defense: 0.0, hp: 0 },
  { name: 'Knight Harness', defense: 0.08, hp: 18 },
  { name: 'Warden Plate', defense: 0.16, hp: 38 },
  { name: 'Vigil Aegis', defense: 0.24, hp: 62 },
  { name: 'Abyssal Bulwark', defense: 0.32, hp: 90 },
];

export const WEAPON_TIERS = ['Weathered', 'Honed', 'Silvered', 'Runed', 'Abyssforged'];

export const ENEMY_TYPES = {
  crawler: {
    id: 'crawler', name: 'Abyss Crawler', short: 'Crawler', hp: 42, damage: 9, speed: 3.5, aggro: 17,
    radius: 0.55, height: 0.9, range: 1.7, attackWindup: 0.42, attackRecover: 0.75, attackCooldown: 1.1,
    staggerHp: 16, material: 'shard', dropChance: 0.75, dropCount: [1, 2], focusHit: 7, category: 'Abyss Crawler',
    lore: 'Born from the first rot. They move in tides, and their chittering means the dark has noticed you.',
  },
  beast: {
    id: 'beast', name: 'Corrupted Beast', short: 'Beast', hp: 150, damage: 19, speed: 2.7, aggro: 25,
    radius: 1.15, height: 1.9, range: 3.2, attackWindup: 0.72, attackRecover: 1.1, attackCooldown: 1.8,
    staggerHp: 42, material: 'hide', dropChance: 1.0, dropCount: [1, 2], focusHit: 9, category: 'Corrupted Beast',
    lore: 'A stag or hound once. Now its ribs open like a cage and something violet burns where the heart was.',
  },
  knight: {
    id: 'knight', name: 'Fallen Knight', short: 'Fallen', hp: 230, damage: 25, speed: 2.1, aggro: 27,
    radius: 0.7, height: 2.1, range: 2.9, attackWindup: 0.64, attackRecover: 1.2, attackCooldown: 1.5,
    staggerHp: 55, material: 'relic', dropChance: 1.0, dropCount: [1, 1], focusHit: 10, category: 'Fallen Knight',
    lore: 'Their oaths outlived them. The Abyss did not need to break these men; it only needed to remind them of the wall.',
  },
  guardian: {
    id: 'guardian', name: 'Abyss Guardian', short: 'Guardian', hp: 330, damage: 27, speed: 1.5, aggro: 32,
    radius: 1.25, height: 3.0, range: 3.6, attackWindup: 0.95, attackRecover: 1.5, attackCooldown: 2.4,
    staggerHp: 80, material: 'relic', dropChance: 1.0, dropCount: [2, 3], focusHit: 11, category: 'Abyss Guardian', ranged: true,
    lore: 'Older than the Sept. It was a guardian before the corruption had a name, and it still remembers its duty — wrongly.',
  },
  lord: {
    id: 'lord', name: 'Vharn, the Hollow Crown', short: 'Vharn', hp: 1200, damage: 34, speed: 1.9, aggro: 40,
    radius: 2.0, height: 4.6, range: 4.6, attackWindup: 1.0, attackRecover: 1.4, attackCooldown: 2.0,
    staggerHp: 150, material: 'soul', dropChance: 1.0, dropCount: [4, 6], focusHit: 14, category: 'Abyss Lord', boss: true,
    lore: 'A king who refused the grave, then refused the Abyss, then refused refusal itself. The crown is hollow because he is.',
  },
};

export const ZONES = {
  ashenwood: {
    id: 'ashenwood', name: 'The Ashen Wood', kicker: 'HUNTING GROUND I', level: 1,
    contractName: 'Ashes of the Faithful',
    contractBrief: 'Crawlers have nested in the ruined chapel. Burn out the swarm before they reach the eastern road.',
    objectives: [{ type: 'kill', target: 'crawler', count: 8, label: 'Purge Abyss Crawlers' }],
    rewards: { crowns: 160, shard: 6, hide: 2 },
    unlock: null, type: 'forest',
    spawns: { crawler: 12, beast: 2 },
    lore: 'The first trees died in a single night. The chapel bell still rings when no one is there to pull it.',
    fog: '#252a2b', sky: { top: '#11141a', bottom: '#3c4144', moon: '#bfd4df' },
    recommended: 'Recommended: Rank I armor',
  },
  hollowmere: {
    id: 'hollowmere', name: 'Hollowmere', kicker: 'HUNTING GROUND II', level: 2,
    contractName: 'The Drowned Oath',
    contractBrief: 'Fallen knights hold the flooded village. Put them down and recover the relics they guard.',
    objectives: [
      { type: 'kill', target: 'knight', count: 3, label: 'Put fallen knights to rest' },
      { type: 'collect', target: 'relic', count: 3, label: 'Recover ancient relics' },
    ],
    rewards: { crowns: 300, shard: 8, relic: 2, ember: 1 },
    unlock: 'ashenwood', type: 'village',
    spawns: { crawler: 6, beast: 4, knight: 4 },
    lore: 'Hollowmere drowned when the river changed its mind. The villagers stayed, and the water made room for them.',
    fog: '#1d2427', sky: { top: '#0d1115', bottom: '#2c373a', moon: '#a9c3c9' },
    recommended: 'Recommended: Forged +1 weapon',
  },
  sept: {
    id: 'sept', name: 'The Broken Sept', kicker: 'HUNTING GROUND III', level: 3,
    contractName: 'What the Stones Remember',
    contractBrief: 'Guardians wake among the ruins. Break them and learn what the ancients sealed beneath the altar.',
    objectives: [
      { type: 'kill', target: 'guardian', count: 3, label: 'Destroy the Abyss Guardians' },
      { type: 'collect', target: 'relic', count: 4, label: 'Gather the Sept\'s relics' },
    ],
    rewards: { crowns: 480, shard: 12, relic: 4, ember: 1 },
    unlock: 'hollowmere', type: 'ruins',
    spawns: { guardian: 3, knight: 3, beast: 2 },
    lore: 'The Sept was built to keep something in, not out. Its doors face inward.',
    fog: '#26242b', sky: { top: '#120f17', bottom: '#3a3440', moon: '#d8c3e8' },
    recommended: 'Recommended: Warden Plate',
  },
  throne: {
    id: 'throne', name: 'The Throne of Ash', kicker: 'THE HOLLOW CROWN', level: 4,
    contractName: 'The Hollow Crown',
    contractBrief: 'The source of the corruption waits in the dead king\'s court. End the vigil, or end with it.',
    objectives: [{ type: 'kill', target: 'lord', count: 1, label: 'Defeat Vharn, the Hollow Crown' }],
    rewards: { crowns: 1200, shard: 20, relic: 6, ember: 3, soul: 2 },
    unlock: 'sept', type: 'throne',
    spawns: { lord: 1, crawler: 4 },
    lore: 'Under the throne there is no abyss. There is only a man who has been falling for a very long time.',
    fog: '#1c131a', sky: { top: '#0c070d', bottom: '#3b1f2a', moon: '#e2a4b2' },
    recommended: 'Recommended: Vigil Aegis',
  },
};

export const ZONE_ORDER = ['ashenwood', 'hollowmere', 'sept', 'throne'];

export const CODEX = [
  { id: 'wall', title: 'The Last Wall', icon: '▮', text: 'Greystone Keep has stood for four hundred years. Its walls are not the tallest ever raised, but they are the last ones still held by living hands. Every stone was carried by someone who believed the world could be saved. The Vigil remembers their names in the gatehouse, one for each course of stone.' },
  { id: 'vigil', title: 'The Order of the Vigil', icon: '✠', text: 'Knights of the Vigil do not swear to a king. They swear to the wall. Their oath is short: I will go beyond. I will return, or I will be the reason another does. A knight\'s sword is forged in the keep\'s lowest furnace and quenched in snowmelt from the north tower.' },
  { id: 'abyss', title: 'The Abyss', icon: '◈', text: 'It is not a place. It is a patience. The Abyss spreads where memory thins — through abandoned roads, unburied dead, and names no one speaks anymore. It does not eat flesh. It eats the meaning of things, and what remains grows hungry to mean something again.' },
  { id: 'fallen', title: 'The Fallen', icon: '☩', text: 'A corrupted knight does not forget honor. It performs honor, endlessly, in an empty courtyard, for an audience of bones. The first sign is the sword held too perfectly still. The second is the eyes behind the visor, which glow like coals that have been waiting to be fed.' },
  { id: 'sept', title: 'The Broken Sept', icon: '⌂', text: 'The ruins predate every surviving record. The oldest stones are not carved — they are grown, like bone. Whatever the ancients sealed within, they built their guardians facing the door. The Abyss did not open it. I fear something inside was already listening.' },
  { id: 'vharn', title: 'Vharn, the Hollow Crown', icon: '♛', text: 'A king who would not die, a crown that would not tarnish, a court that would not stop bowing. Vharn sits at the center of the Abysslands because the corruption learned kingship from him. He is not the Abyss\'s master. He is its first and most devoted subject.' },
  { id: 'tithe', title: 'The Tithe of Ash', icon: '✹', text: 'When an Abyss creature dies, it leaves a shard of everything it used to be. Smiths grind these shards into steel. The blade remembers a little — a jaw, a hand, a cry. That is why Abyssforged weapons sometimes hum before a kill. They are greeting an old acquaintance.' },
];

export const NPC_LORE = {
  orin: 'Orin the Smith',
  lysa: 'Lysa the Merchant',
  mirelle: 'Sister Mirelle',
  aldric: 'Captain Aldric',
  bonfire: 'The Last Fire',
  gate: 'Vigil Gate',
  board: 'Contract Board',
};

export const OBJECTIVE_MARKERS = {};
