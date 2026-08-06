
import {
  ClassAbility,
  HopeAbility,
  AncestryAbility,
  CommunityAbility,
} from "@/types/character";

interface ClassAbilitiesCardProps {
  ancestryName: string;
  communityName: string;
  className: string;
  subclass: string;
  ancestryAbilities: AncestryAbility[];
  communityAbilities: CommunityAbility[];
  classAbilities: ClassAbility[];
  hopeAbilities: HopeAbility[];
}

export function ClassAbilitiesCard({
  ancestryName,
  communityName,
  className,
  subclass,
  ancestryAbilities,
  communityAbilities,
  classAbilities,
  hopeAbilities,

}: ClassAbilitiesCardProps) {
  // Ancestry Form
 


  return (
    <div id="class-abilities" className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-8">
      
      {/* Card Header */}
      <div className="border-b border-slate-800 pb-3">
        <h3 className="text-lg font-bold text-amber-400">Features & Special Abilities</h3>
        <p className="text-xs text-slate-400">
          Ancestry ({ancestryName}), Community ({communityName}), Class ({className} - {subclass}), and Hope traits.
        </p>
      </div>

      {/* --- ANCESTRY (RACE) FEATURES --- */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
            Ancestry Traits ({ancestryName})
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ancestryAbilities.map((ability) => (
            <div
              key={ability.id}
              className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3"
            >
              <div>
                <h5 className="text-base font-bold text-slate-100">{ability.name}</h5>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{ability.description}</p>
              </div>
         
            </div>
          ))}
        </div>

      
      </div>

      {/* --- COMMUNITY FEATURES --- */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            Community Traits ({communityName})
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {communityAbilities.map((ability) => (
            <div
              key={ability.id}
              className="bg-slate-950 border border-cyan-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3"
            >
              <div>
                <h5 className="text-base font-bold text-slate-100">{ability.name}</h5>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{ability.description}</p>
              </div>
             
            </div>
          ))}
        </div>

      </div>

      {/* --- CLASS & SUBCLASS FEATURES --- */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-purple-400"></span>
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300">
            Class & Subclass Traits ({className} / {subclass})
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {classAbilities.map((ability) => (
            <div
              key={ability.id}
              className="bg-slate-950 border border-purple-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h5 className="text-base font-bold text-slate-100">{ability.name}</h5>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-500/10 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded">
                    {ability.type}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{ability.description}</p>
              </div>
        
            </div>
          ))}
        </div>

    
      </div>

      {/* --- HOPE ABILITIES --- */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-400"></span>
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">Hope Abilities</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hopeAbilities.map((ability) => (
            <div
              key={ability.id}
              className="bg-slate-950 border border-amber-500/30 rounded-xl p-4 flex flex-col justify-between space-y-3 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-amber-500/10 border-l border-b border-amber-500/30 px-3 py-1 rounded-bl-lg">
                <span className="text-xs font-bold text-amber-400">
                  Spend {ability.hopeCost} Hope
                </span>
              </div>
              <div>
                <h5 className="text-base font-bold text-slate-100 pr-24">{ability.name}</h5>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{ability.description}</p>
              </div>
          
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}