"use client";

import React, { useState } from "react";
import { CharacterBackground } from "@/types/character";

interface CharacterBackgroundCardProps {
  name: string;
  ancestry: string;
  community: string;
  className: string;
  subclass: string;
  background: CharacterBackground;
  onUpdateBackground: (updated: CharacterBackground) => void;
}

export function CharacterBackgroundCard({
  name,
  background,
}: CharacterBackgroundCardProps) {




  return (
    <div id="background" className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-amber-400">Background & Identity</h3>
          <p className="text-xs text-slate-400">
            A quick reminder of {name}&apos;s story, motivation, and personality.
          </p>
        </div>
      </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          
          {/* Motive & Drive */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
              Friend Or Foe
            </span>
            <p className="text-slate-200 leading-relaxed text-xs">
              {background.friend || "No drive specified yet."}
            </p>
          </div>

     {/* Backstory */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1 md:col-span-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
              Personality & Motivation
            </span>
            <p className="text-slate-300 leading-relaxed text-xs whitespace-pre-line">
              {background.personality || "No history written for this character yet."}
            </p>
          </div>

          {/* Backstory */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1 md:col-span-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
              Backstory & Origin
            </span>
            <p className="text-slate-300 leading-relaxed text-xs whitespace-pre-line">
              {background.backstory || "No history written for this character yet."}
            </p>
          </div>

          {/* Appearance */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1 md:col-span-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
              Physical Appearance & Style
            </span>
            <p className="text-slate-300 leading-relaxed text-xs">
              {background.appearance || "No description provided."}
            </p>
          </div>

        </div>

    </div>
  );
}