import { DomainCard } from "@/types/character";

export const LEVEL_1_DREAD_CARDS: DomainCard[] = [
  {
    id: "dread-lvl1-blighting-strike",
    name: "Blighting Strike",
    domain: "Dread",
    level: 1,
    recallCost: 1,
    type: "Spell",
    description: "Make a Spellcast Roll against a target within Far range. On a success: On a roll with Hope, deal d6+1 magic damage using your Proficiency. On a roll with Fear, deal d10+1 magic damage using your Proficiency. The target's next successful attack deals half damage. On a failure, you must spend a Hope or mark a Stress.",
    isVaulted: true,
    tags: ["Spell", "Magic Damage", "Debuff", "Far Range"]
  },
  {
    id: "dread-lvl1-umbral-veil",
    name: "Umbral Veil",
    domain: "Dread",
    level: 1,
    recallCost: 1,
    type: "Spell",
    description: "Once per rest, you can mark a Stress to encase yourself in shadowy energy. When you do, place a number of tokens on this card equal to the number of Fear in the GM's pool. After an attack roll is made against you, you can spend any number of tokens to give the result a -1 penalty per token spent. At the end of the scene, clear all unspent tokens.",
    isVaulted: true,
    tags: ["Spell", "Defense", "Stress Cost", "Once Per Rest"]
  },
  {
    id: "dread-lvl1-voice-of-dread",
    name: "Voice of Dread",
    domain: "Dread",
    level: 1,
    recallCost: 0,
    type: "Spell",
    description: "You can magically speak to a creature you can see, tormenting them with your words. Make a Spellcast Roll against them. On a success, they must mark a Stress and are frozen with terror, making them temporarily Restrained.",
    isVaulted: true,
    tags: ["Spell", "Stress", "Restrained", "Control"]
  }
];

export const LEVEL_1_SAGE_CARDS: DomainCard[] = [
  {
    id: "sage-lvl1-gifted-tracker",
    name: "Gifted Tracker",
    domain: "Sage",
    level: 1,
    recallCost: 0,
    type: "Ability",
    description: "When you're tracking a specific creature or group of creatures based on signs of their passage, you can spend any number of Hope and ask the GM that many questions from the following list: - What direction did they go? - How long ago did they pass through? - What were they doing in this location? - How many of them were here? When you encounter creatures you've tracked in this way, gain a +1 bonus to your Evasion against them.",
    isVaulted: true,
    tags: ["Exploration", "Utility", "Hope Cost", "Evasion Buff"]
  },
  {
    id: "sage-lvl1-natures-tongue",
    name: "Nature's Tongue",
    domain: "Sage",
    level: 1,
    recallCost: 0,
    type: "Ability",
    description: "You can speak the language of the natural world. When you want to speak to the plants and animals around you, make an Instinct Roll (12). On a success, they'll give you the information they know. On a roll with Fear, their knowledge might be limited or come at a cost. Additionally, before you make a Spellcast Roll while within a natural environment, you can spend a Hope to gain a +2 bonus to the roll.",
    isVaulted: true,
    tags: ["Utility", "Instinct Roll", "Spellcast Buff", "Hope Cost"]
  },
  {
    id: "sage-lvl1-vicious-entangle",
    name: "Vicious Entangle",
    domain: "Sage",
    level: 1,
    recallCost: 1,
    type: "Spell",
    description: "Make a Spellcast Roll against a target within Far range. On a success, roots and vines reach out from the ground, dealing 1d8+1 physical damage and temporarily Restraining the target. Additionally on a success, you can spend a Hope to temporarily Restrain another adversary within Very Close range of your target.",
    isVaulted: true,
    tags: ["Spell", "Damage", "Restraining", "Far Range", "Hope Cost"]
  }
];