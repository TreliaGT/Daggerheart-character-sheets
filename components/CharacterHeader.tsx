"use client";

import React from "react";
import { Character } from "@/types/character";

interface CharacterHeaderProps {
  characters: Character[];
  selectedId: string;
  onSelectCharacter: (id: string) => void;
  selectedCharacter: Character;
}

export function CharacterHeader({
  characters,
  selectedId,
  onSelectCharacter,
  selectedCharacter,
}: CharacterHeaderProps) {
  return (
    <div className="space-y-4">
      {/* Dropdown & Title */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-amber-400">
            Daggerheart Party Viewer
          </h1>
          <p className="text-sm text-slate-400">
            Select a party member to manage stats and inventory.
          </p>
        </div>

        <div className="w-full md:w-72">
          <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1 font-semibold">
            Select Character
          </label>
          <select
            value={selectedId}
            onChange={(e) => onSelectCharacter(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium cursor-pointer"
          >
            {characters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.class})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Profile Details Banner */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100">{selectedCharacter.name}</h2>
          <p className="text-sm text-slate-400">
            Level {selectedCharacter.level} {selectedCharacter.ancestry} {selectedCharacter.class} ({selectedCharacter.subclass})
          </p>
        </div>
        <div className="flex gap-2">
          <span className="bg-slate-800 border border-slate-700 text-xs px-3 py-1 rounded-full text-slate-300">
            Community: {selectedCharacter.community}
          </span>
        </div>
        
      </div>
    </div>
  );
}