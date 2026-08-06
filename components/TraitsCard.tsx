
import { CharacterTraits } from "@/types/character";

interface TraitsCardProps {
  traits: CharacterTraits;
}

const TRAIT_DETAILS: Record<
  keyof CharacterTraits,
  { name: string; description: string; color: string }
> = {
  agility: {
    name: "Agility",
    description: "Sprint, Leap, Maneuver, Dodge",
    color: "from-amber-500/20 to-amber-500/5 border-amber-500/40 text-amber-400",
  },
  strength: {
    name: "Strength",
    description: "Lift, Smash, Grapple, Endure",
    color: "from-rose-500/20 to-rose-500/5 border-rose-500/40 text-rose-400",
  },
  finesse: {
    name: "Finesse",
    description: "Disable, Picklock, Aim, Sleight of Hand",
    color: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/40 text-emerald-400",
  },
  instinct: {
    name: "Instinct",
    description: "Perceive, Sense Intent, Navigate, Track",
    color: "from-blue-500/20 to-blue-500/5 border-blue-500/40 text-blue-400",
  },
  presence: {
    name: "Presence",
    description: "Charm, Persuade, Intimidate, Command",
    color: "from-purple-500/20 to-purple-500/5 border-purple-500/40 text-purple-400",
  },
  knowledge: {
    name: "Knowledge",
    description: "Recall Lore, Analyze, Outsmart, Decipher",
    color: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/40 text-cyan-400",
  },
};

export function TraitsCard({ traits }: TraitsCardProps) {
  const formatModifier = (val: number) => (val >= 0 ? `+${val}` : `${val}`);

  return (
    <div id="traits" className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
      <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-amber-400">Core Traits</h3>
          <p className="text-xs text-slate-400">
            Primary modifiers applied to Action & Attack rolls.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {(Object.keys(TRAIT_DETAILS) as Array<keyof CharacterTraits>).map((key) => {
          const detail = TRAIT_DETAILS[key];
          const val = traits[key];

          return (
            <div
              key={key}
              className={`bg-gradient-to-b ${detail.color} border rounded-xl p-3 flex flex-col justify-between items-center text-center space-y-2 relative shadow-md`}
            >
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
                {detail.name}
              </span>

              {/* Modifier Display */}
              <div className="my-1">
                <span className="text-3xl font-black tracking-tight text-slate-100">
                  {formatModifier(val)}
                </span>
              </div>

              {/* Sub-label skills */}
              <p className="text-[10px] text-slate-400 leading-tight min-h-[24px]">
                {detail.description}
              </p>

            </div>
          );
        })}
      </div>
    </div>
  );
}