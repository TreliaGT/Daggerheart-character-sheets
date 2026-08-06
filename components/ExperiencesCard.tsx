"use client";
import { Experience } from "@/types/character";

interface ExperiencesCardProps {
  experiences: Experience[];
  onAddExperience: (exp: Omit<Experience, "id">) => void;
  onRemoveExperience: (id: string) => void;
}

export function ExperiencesCard({
  experiences,
  onRemoveExperience,
}: ExperiencesCardProps) {


  return (
    <div id="experiences" className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-lg font-bold text-amber-400">Experiences</h3>
          <p className="text-xs text-slate-400">Spend 1 Hope to add an Experience modifier to a roll.</p>
        </div>
        <span className="text-xs bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1 rounded-full font-semibold">
          {experiences.length} Experiences
        </span>
      </div>

      {/* Experience List */}
      <div className="space-y-3">
        {experiences.length === 0 ? (
          <p className="text-sm text-slate-500 italic text-center py-2">
            No experiences listed. Add backstory traits below!
          </p>
        ) : (
          experiences.map((exp) => (
            <div
              key={exp.id}
              className="flex items-center justify-between bg-slate-800/70 border border-slate-700/70 rounded-lg px-4 py-3 hover:border-amber-500/50 transition"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-1 rounded-md">
                  +{exp.modifier}
                </span>
                <span className="text-sm font-semibold text-slate-100">{exp.name}</span>
              </div>
            </div>
          ))
        )}
      </div>

     
    </div>
  );
}