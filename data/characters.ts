import { Character } from "@/types/character";
import { LEVEL_1_DREAD_CARDS, LEVEL_1_SAGE_CARDS } from "./cards";

export const INITIAL_WITCH = [
  ...LEVEL_1_DREAD_CARDS,
  ...LEVEL_1_SAGE_CARDS
];

export const INITIAL_CHARACTERS: Character[] = [
  {
    id: "tipi",
    name: "Tipi",
    ancestry: "Goblin",
    community: "Slyborne",
    class: "Witch",
    subclass: "Hedge",
    level: 1,
    evasion: 11,
    hope: 2,
    maxHope: 6,
    hp: 6,
    maxHp: 6,
    stress: 0,
    maxStress: 6,
    armorSlots: 0,
    maxArmorSlots: 3,
    traits: {
      agility: 0,
      strength: -1,
      finesse: 0,
      instinct: +2,
      presence: +1,
      knowledge: +1,
    },
    thresholds: { minor: 5, major: 10, severe: 11 },
    background: {
      friend: "Little cousin Timmy",
      backstory: "Tipi grew up helping out at her family's exotics meats butcher shop.",
      appearance: "Purple skin and hair, green eyes",
      personality: "What drives anyone in life? Tipi just likes to do what Tipi does"
    },
    activeArmor: {
      id: "arm-1",
      name: "Gambeson Armor",
      baseArmorScore: 5,
      maxArmorSlots: 11,
      feature: "Flexible: +1 to Evasion",
    },
    
    ancestryAbilities: [
      {
        id: "globin-1",
        name: "Surefooted",
        description: "You ignore disadventage on agility rolls",
      },
      {
        id: "globin-2",
        name: "Danger Sense",
        description: "Once per rest, Mark a stress to force an adversary to reroll an attack against youy or an ally within Very Close range",
      },
    ],

    communityAbilities: [
      {
        id: "sly-1",
        name: "Scoundrel",
        description: "You have adventage on rolls to negotiate with criminals, detect lies , or find a safe place to hide.",
      },
    ],
    weapons: [
      {
        id: "wep-2",
        name: "Dagger",
        type: "Primary",
        range: "Melee",
        damageDice: "d8+1 phy ",
        damageType: "Physical",
        trait: "Finesse",
        feature: "",
      },
           {
        id: "wep-3",
        name: "Dagger",
        type: "Primary",
        range: "Melee",
        damageDice: "d8+1 phy ",
        damageType: "Physical",
        trait: "Finesse",
        feature: "",
      },
      {
        id: "wep-1",
        name: "Grappler",
        type: "Secondary",
        range: "Close",
        damageDice: "d6 phy ",
        damageType: "Physical",
        trait: "Finesse",
        feature: "Hooked: On a successful attack, you can pull the target into Melee range.",
      },
    ],
    hopeAbilities: [
      {
        id: "hope-width",
        name: "Witch;s Charm",
        hopeCost: 3,
        description: "When you or an ally within far range rolls a failure on an action roll, you can spend 3 hope to change it into a success with Fear instead.",
      },
    ],
    classAbilities: [
      {
        id: "hex",
        name: "HEX",
        type: "Class Feature",
        description: `When a creature causes you or an ally within Close range to mark any
number of Hit Points, you can mark a Stress to Hex them. Action and
damage rolls against a Hexed creature gain a bonus equal to your tier.
This condition lasts until the GM spends a number of Fear equal
to your Spellcast trait to remove it or you Hex another creature.
Otherwise, remove it when the scene ends. `,
      },
       {
        id: "commune",
        name: "COMMUNE",
        type: "Class Featur",
        description: `Once per long rest, during a moment of calm, you can commune with
an ancestor, deity, nature spirit, or otherworldly being. Ask them
a question, then roll a number of d6s equal to your Spellcast trait.
Choose one value from the rolled results and reference the chart
below for the eff ect:
1-3: You taste a fl avor, smell a scent, or feel a sensation relevant to the
answer.
4-5: You hear sounds or see a vision relevant to the answer.
6: You psychically experience a scene relevant to the answer as if you were
there.`,
      },
      {
        id: "hedge-1",
        name: "Herbal Remedies",
        type: "Spellcast trait: Knowledge",
        description: "When you or an ally clear one or more Hit Points or Stress as the result of using a consumable, increase the number cleared by one.",
      },
       {
        id: "hedge-2",
        name: "Tethered Tailsman",
        type: "Spellcast trait: Knowledge",
        description: "Once per rest, you can inbue a small item with your protective essence. When the person holding the tailsman takes damage, you can expend it's magic to reduce the number of Hit Points they mark by one. You can't create a new tailsman until the old has been used.",
      },
    ],

    experiences: [
      { id: "exp-herbs", name: "I know herbs", modifier: 2 },
      { id: "exp-meat", name: "Is that meat?", modifier: 1 },
    ],

    domainCards: INITIAL_WITCH,
    inventory: [
      {
      "id": "inv-001",
      "name": "A versatile knife set",
      "quantity": 1,
      "category": "Tool",
      "description": "Always meed a blade for something"
    },
    ],
    "currency": {
    "handfuls": 2,
    "bags": 0,
    "chests": 0
  },
  },{
    id: "meri",
    name: "Meri Kramarczyk",
    ancestry: "Elf",
    community: "Highborne",
    class: "Witch",
    subclass: "moon",
    level: 1,
    evasion: 11,
    hope: 2,
    maxHope: 6,
    hp: 6,
    maxHp: 6,
    stress: 0,
    maxStress: 6,
    armorSlots: 0,
    maxArmorSlots: 3,
    traits: {
      agility: 0,
      strength: -1,
      finesse: 0,
      instinct: +2,
      presence: +1,
      knowledge: +1,
    },
    thresholds: { minor: 5, major: 10, severe: 11 },
    background: {
      friend: "Known for 3 yrs - Elara an elven lady that took Meri under her wing and taught her magic, archery and other survival skills. Newer acquaintance, when meet not sure - Inferni man named Keilan, who is an annoyance to her but doesn't hate.",
      backstory: "From the Elven kingdom, 1st princess of the previous king until her Uncle took the throne after the passing of her farther at the age of 7 in a tragic war against orcs. As someone who's rank has drop with the change as the princess of the late King and his mistress and the 4th princess within the royal family, with 4 older princes, two being her half brother's and one younger brother. As someone of her low birth in the royal family she was raised like a doll with no freedom from that point on. Being looked down upon, no other purpose, or authority to do anything. Meri who's almost an empty shell with little emotions still craved for more, to escape from this life of a doll. One day at the age of 19 talks of an arrange marriage between her and and the young crown prince of 13 years of age from the human kingdom, with a large amount of resources only available in their kingdom as payment for her. She decided to take control of her life and leave, having no goal or direction in life, wondering for sometime before meeting a much older elven mercenary that takes her under her wing.",
      appearance: "Almost bluish white long lose curly hair. Long ears. Slightly shorter than other elves her age. Sunkissed from long exposure to the sun. Blue eyes with a explosion of gold from the iris. Wears comfortable easy to move in clothing.",
      personality: "Shows little emotions, can be impulsive, has trouble connecting with people, a little sadistic as a result of her needing to be on top, anxiety and fear for her freedom and will bring taken away. To avoid the elven and human royalty, to be free, experience and learn all she couldn't because of restraints. The world outside of her dollhouse, her desire to be free, and curiosity."
    },
    activeArmor: {
      id: "arm-1",
      name: "Gambeson Armor",
      baseArmorScore: 5,
      maxArmorSlots: 11,
      feature: "Flexible: +1 to Evasion",
    },
    
    ancestryAbilities: [
      {
        id: "elf-1",
        name: "Quick Reactions",
        description: "Mark a stress to gain adventage on a reaction roll",
      },
      {
        id: "elf-2",
        name: "Celestial Trance",
        description: "During a rest you can drop into a trance to choose an additional downtime move.",
      },
    ],

    communityAbilities: [
      {
        id: "high-1",
        name: "Privilege",
        description: "You have adventage on rolls to consort with nobles,negotiate prices, or leverage your reputation to get what you want",
      },
    ],
    weapons: [
      {
        id: "wep-1",
        name: "Dagger",
        type: "Primary",
        range: "Melee",
        damageDice: "d8+1 phy ",
        damageType: "Physical",
        trait: "Finesse",
        feature: "",
      },
        {
        id: "wep-3",
        name: "Dagger",
        type: "Primary",
        range: "Melee",
        damageDice: "d8+1 phy ",
        damageType: "Physical",
        trait: "Finesse",
        feature: "",
      },
      {
        id: "wep-2",
        name: "Hand Crossbow",
        type: "Secondary",
        range: "Far",
        damageDice: "d6+1 phy",
        damageType: "Physical",
        trait: "Finesse",
        feature: "",
      },
    ],
    hopeAbilities: [
      {
        id: "hope-width",
        name: "Witch's Charm",
        hopeCost: 3,
        description: "When you or an ally within far range rolls a failure on an action roll, you can spend 3 hope to change it into a success with Fear instead.",
      },
    ],
    classAbilities: [
      {
        id: "hex",
        name: "HEX",
        type: "Class Feature",
        description: `When a creature causes you or an ally within Close range to mark any
number of Hit Points, you can mark a Stress to Hex them. Action and
damage rolls against a Hexed creature gain a bonus equal to your tier.
This condition lasts until the GM spends a number of Fear equal
to your Spellcast trait to remove it or you Hex another creature.
Otherwise, remove it when the scene ends. `,
      },
       {
        id: "commune",
        name: "COMMUNE",
        type: "Class Featur",
        description: `Once per long rest, during a moment of calm, you can commune with
an ancestor, deity, nature spirit, or otherworldly being. Ask them
a question, then roll a number of d6s equal to your Spellcast trait.
Choose one value from the rolled results and reference the chart
below for the eff ect:
1-3: You taste a fl avor, smell a scent, or feel a sensation relevant to the
answer.
4-5: You hear sounds or see a vision relevant to the answer.
6: You psychically experience a scene relevant to the answer as if you were
there.`,
      },
      {
        id: "moon-1",
        name: "Night's Glamour",
        type: "Spellcast trait: instinct",
        description: `Make a Spellcast Roll (13) to Glamour yourself in a bewitching facade. While Glamoured, you have advantage on rolls that leverage your illusory appearance. Additionally, adversaries within Close range must mark a Stress to attack you.
Unless you mark a Stress to maintain your Glamour, it drops when you mark a Hit Point or deal damage.`,
      },
      
    ],

    experiences: [
      { id: "exp-trained-for-this", name: "I have trained for this", modifier: 2 },
      { id: "exp-qulity", name: "This is quality", modifier: 1 },
    ],

    domainCards: INITIAL_WITCH,
    inventory: [
      {
      "id": "inv-001",
      "name": "A Sketch Book",
      "quantity": 1,
      "category": "Tool",
      "description": "Leather Bond Booklet which helds charcoal pen"
    },
        {
      "id": "inv-002",
      "name": "Gold Pendant Necklace",
      "quantity": 1,
      "category": "Valuable",
      "description": "A Gold pendant necklace"
    },
    ],
    "currency": {
    "handfuls": 2,
    "bags": 0,
    "chests": 0
  },
  },
];