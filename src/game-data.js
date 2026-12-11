export const QUESTS = [
  {
    id: 'q1',
    title: 'ASHES OF THE ASHEN WOOD',
    objective: 'Slay 6 Abyss Crawlers in the Ashen Wood.',
    hint: 'Crawler packs nest among the dead trees east of the road, north of the return sigil.',
    target: 'crawler', count: 6,
    marker: { x: -42, z: 108 },
    reward: { essence: 160, gold: 90, mats: { chitin: 3 } },
    intro: 'The Ashen Wood crawls with lesser Abyss spawn. Cull six crawlers and the Order will open its forge to you.'
  },
  {
    id: 'q2',
    title: 'THE FALLEN BANNER',
    objective: 'Slay 2 Fallen Knights at Hollowmere Hamlet.',
    hint: 'Two of the Order fell at Hollowmere and never stopped walking.',
    target: 'knight', count: 2,
    marker: { x: -62, z: 20 },
    reward: { essence: 260, gold: 130, mats: { steel: 2 } },
    intro: 'Hollowmere rang its bell for help a year ago. The knights sent there now wear the Abyss. Put them down.'
  },
  {
    id: 'q3',
    title: 'THE HOLLOW BEAST',
    objective: 'Slay the Corrupted Beast in the Ossuary Hollow.',
    hint: 'The beast lairs beneath a ribcage greater than any creature should own. Beware its charge.',
    target: 'beast', count: 1,
    marker: { x: 62, z: 40 },
    reward: { essence: 340, gold: 170, mats: { hide: 2, chitin: 2 } },
    intro: 'A beast has made a cathedral of bones in the eastern hollow. Its hide is worth more than the village it ate.'
  },
  {
    id: 'q4',
    title: 'GUARDIAN OF THE WATCH',
    objective: 'Destroy the Abyss Guardian at the Sunken Watchtower.',
    hint: 'The guardian\'s core is its heart. Heavy blows break its poise.',
    target: 'guardian', count: 1,
    marker: { x: 16, z: -60 },
    reward: { essence: 480, gold: 240, mats: { core: 1 } },
    intro: 'Something still guards the ruins south of the road. The old stone remembers a duty it should have forgotten.'
  },
  {
    id: 'q5',
    title: 'THE LORD BENEATH',
    objective: 'Enter the Black Chapel and slay Vharach, the Abyss Lord.',
    hint: 'The fog gate yields only to a knight who has fulfilled every contract.',
    target: 'lord', count: 1,
    marker: { x: 0, z: -172 },
    reward: { essence: 900, gold: 600, mats: { core: 2 } },
    intro: 'The rift above the chapel has widened for a hundred years. Whatever wears the crown of the Abyss waits inside. End it.'
  }
]

export const SMITH_LINES = {
  hello: 'Harlan does not look up from the whetstone. "You smell of the wood. Good. That means you came back."',
  lore: '"The Order used to be three thousand strong. Now it is you, me, a priest who talks to ash, and a merchant who overcharges for lamp oil." He spits. "Temper your steel. The Abyss does not care how brave you are."',
  bye: '"Bring me a guardian core and I will make that sword sing. Now go."'
}

export const MERCHANT_LINES = {
  hello: 'Ysolde smiles without warmth. "Knight. You look like a man who needs a flask and cannot afford one."',
  lore: '"The caravans stopped coming three winters past. Everything I sell now comes from the ruins. Do not ask what I had to do to get it."',
  bye: '"Coin first, questions never."'
}

export const CAPTAIN_LINES = {
  hello: 'Captain Orin stands over a map with too many red marks. "The wall holds. That is all we can say."',
  lore: '"I have lost nine patrols beyond the gate. The crawlers are vermin. The knights are worse — they remember how to fight. And at the Black Chapel, something is learning how to rule."',
  bye: '"Take a contract. Come back with your shield, not on it."'
}

export const PRIEST_LINES = {
  hello: 'The priest does not turn from the shrine. "Essence is memory, knight. Spend it wisely, or the flame will spend you."'
}
