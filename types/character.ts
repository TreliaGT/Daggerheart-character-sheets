export interface Weapon {
  id: string;
  name: string;
  type: "Primary" | "Secondary";
  range: "Melee" | "Very Close" | "Close" | "Far" | "Very Far";
  damageDice: string; // e.g. "d10+3" or "d8"
  damageType: "Physical" | "Magic";
  trait: "Agility" | "Strength" | "Finesse" | "Instinct" | "Presence" | "Knowledge";
  feature?: string; // e.g. "Reliable", "Heavy", "Paired"
}

export interface ArmorItem {
  id: string;
  name: string;
  baseArmorScore: number;
  maxArmorSlots: number;
  feature?: string; // e.g. "Heavy (+1 Thresholds)"
}

export interface ClassAbility {
  id: string;
  name: string;
  type:string;
  description: string;
}

export interface HopeAbility {
  id: string;
  name: string;
  hopeCost: number; // e.g., 1 or 2 Hope
  description: string;
}

export interface AncestryAbility {
  id: string;
  name: string;
  description: string;
}

export interface CommunityAbility {
  id: string;
  name: string;
  description: string;
}

export interface DamageThresholds {
  minor: number;
  major: number;
  severe: number;
}

export interface Experience {
  id: string;
  name: string;
  modifier: number;
}

export interface DomainCard {
  id: string;
  name: string;
  domain: "Arcana" | "Blade" | "Bone" | "Codex" | "Grace" | "Midnight" | "Sage" | "Splendor" | "Valor" | "Dread";
  level: number;
  recallCost: number; // Hope cost to recall from vault
  type: "Ability" | "Spell" | "Grimoire" | "Ability / Spell";
  description: string;
  isVaulted: boolean; // Managed vs active card deck status
  tags?: string[];
}

export interface Currency {
  handfuls: number; // 1-9 (10 handfuls = 1 bag)
  bags: number;     // 1-9 (10 bags = 1 chest)
  chests: number;   // Max tier
}


export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  category: "Consumable" | "Loot" | "Tool" | "Quest Item" | "Valuable" | "Gear";
  description?: string;
}

export interface CharacterTraits {
  agility: number;
  strength: number;
  finesse: number;
  instinct: number;
  presence: number;
  knowledge: number;
}

export interface CharacterBackground {
  backstory: string;      // Origins and history
  friend: string;         // Personal drive, goal, or connection to the party
  appearance: string;     // Visual style, notable features, clothing
  personality : string;
}

export interface Character {
  id: string;
  name: string;
  ancestry: string;
  community: string;
  class: string;
  subclass: string;
  level: number;
  evasion : number;
  hope: number;
  maxHope: number;
  hp: number;
  maxHp: number;
  stress: number;
  maxStress: number;
  armorSlots: number;
  maxArmorSlots: number;
  thresholds: DamageThresholds;
background: CharacterBackground;
  activeArmor: ArmorItem;
  weapons: Weapon[];
  traits: CharacterTraits;
  currency: Currency;
  ancestryAbilities: AncestryAbility[];
  communityAbilities: CommunityAbility[];
  classAbilities: ClassAbility[];
  hopeAbilities: HopeAbility[];
  
  experiences: Experience[];
  domainCards: DomainCard[];
  inventory: InventoryItem[];
}