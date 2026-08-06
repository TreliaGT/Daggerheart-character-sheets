"use client";

import React from "react";
import { Character } from "@/types/character";

interface VitalStatsCardProps {
  character: Character;
  onUpdate: (updater: (prev: Character) => Character) => void;
}

export function VitalStatsCard({ character, onUpdate }: VitalStatsCardProps) {
  const { hp, maxHp, stress, maxStress, armorSlots, maxArmorSlots, thresholds, evasion } = character;
    const hope = character.hope ?? 0;
  const maxHope = character.maxHope ?? 6;
  const adjustHp = (delta: number) => {
    onUpdate((c) => ({ ...c, hp: Math.max(0, Math.min(c.maxHp, c.hp + delta)) }));
  };

  const adjustStress = (delta: number) => {
    onUpdate((c) => ({ ...c, stress: Math.max(0, Math.min(c.maxStress, c.stress + delta)) }));
  };

  const adjustArmorSlots = (delta: number) => {
    onUpdate((c) => ({ ...c, armorSlots: Math.max(0, Math.min(c.maxArmorSlots, c.armorSlots + delta)) }));
  };

  const handleAdjustHope = (delta: number) => {
    onUpdate((c) => ({
      ...c,
      hope: Math.max(0, Math.min(c.maxHope ?? 6, (c.hope ?? 0) + delta)),
    }));
  };

  const handleToggleHopeSlot = (index: number) => {
    onUpdate((c) => {
      const currentHope = c.hope ?? 0;
      // If clicking on or below current hope count, toggle off; otherwise fill up to slot
      const newHope = index < currentHope ? index : index + 1;
      return { ...c, hope: newHope };
    });
  };

  return (
    <div id="vitals" className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      
      {/* --- Card Header --- */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <h3 className="text-lg font-bold text-amber-400">Vitals & Defenses</h3>
          <div className="flex gap-2">
          <span className="bg-slate-800 border border-slate-700 text-xs px-3 py-1 rounded-full text-slate-300">
            Evasion: {evasion}
          </span>
        </div>
      </div>
{/* Hope Section */}
      <div className="bg-slate-950/60 border border-amber-500/20 rounded-lg p-3 space-y-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold text-sm uppercase tracking-wide">
              Hope
            </span>
            <span className="text-xs text-slate-400">
              ({hope} / {maxHope})
            </span>
          </div>

          {/* Quick Increment / Decrement */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleAdjustHope(-1)}
              disabled={hope <= 0}
              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 rounded text-slate-200 font-bold text-xs"
            >
              -
            </button>
            <button
              onClick={() => handleAdjustHope(1)}
              disabled={hope >= maxHope}
              className="px-2 py-0.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-30 rounded text-slate-950 font-bold text-xs"
            >
              +
            </button>
          </div>
        </div>

        {/* Interactive Hope Diamonds / Slots */}
        <div className="flex gap-2 pt-1">
          {Array.from({ length: maxHope }).map((_, idx) => {
            const isFilled = idx < hope;
            return (
              <button
                key={idx}
                onClick={() => handleToggleHopeSlot(idx)}
                className={`h-7 flex-1 rounded-md border transition-all duration-150 flex items-center justify-center text-xs font-bold ${
                  isFilled
                    ? "bg-amber-500 border-amber-400 text-slate-950 shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                    : "bg-slate-900 border-slate-700 text-slate-600 hover:border-amber-500/50"
                }`}
                title={`Hope Slot ${idx + 1}`}
              >
                {isFilled ? "★" : idx + 1}
              </button>
            );
          })}
        </div>
      </div>
      {/* --- Section 1: Damage Thresholds --- */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Damage Thresholds & Mark Rules
        </h4>
        <div className="grid grid-cols-3 gap-3">
          
          {/* Minor Threshold */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 text-center">
            <span className="text-xs text-slate-400 block font-medium">MINOR</span>
            <span className="text-lg font-bold text-slate-100">1 – {thresholds.minor}</span>
            <span className="text-[10px] text-amber-400 block mt-1 font-semibold">1 HP Mark</span>
          </div>

          {/* Major Threshold */}
          <div className="bg-slate-800/80 border border-amber-500/30 rounded-lg p-3 text-center">
            <span className="text-xs text-amber-400 block font-medium">MAJOR</span>
            <span className="text-lg font-bold text-amber-300">
              {thresholds.minor + 1} – {thresholds.major}
            </span>
            <span className="text-[10px] text-amber-400 block mt-1 font-semibold">2 HP Marks</span>
          </div>

          {/* Severe Threshold */}
          <div className="bg-slate-800/80 border border-rose-500/30 rounded-lg p-3 text-center">
            <span className="text-xs text-rose-400 block font-medium">SEVERE</span>
            <span className="text-lg font-bold text-rose-300">{thresholds.severe}+</span>
            <span className="text-[10px] text-rose-400 block mt-1 font-semibold">3 HP Marks</span>
          </div>

        </div>
      </div>

      {/* --- Section 2: Resource Trackers --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        
        {/* Health Tracker */}
        <div className="bg-slate-950 border border-rose-500/30 rounded-lg p-4 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-rose-400">HEALTH (HP)</span>
            <span className="text-sm font-bold text-rose-300">{hp} / {maxHp}</span>
          </div>
          <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden mb-4 border border-slate-700">
            <div
              className="bg-rose-500 h-full transition-all duration-300"
              style={{ width: `${(hp / maxHp) * 100}%` }}
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => adjustHp(-1)}
              className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 py-1 rounded text-xs font-bold"
            >
              -1 HP
            </button>
            <button
              onClick={() => adjustHp(1)}
              className="flex-1 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/50 text-rose-300 py-1 rounded text-xs font-bold"
            >
              +1 HP
            </button>
          </div>
        </div>

        {/* Stress Tracker */}
        <div className="bg-slate-950 border border-purple-500/30 rounded-lg p-4 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-purple-400">STRESS MARKS</span>
            <span className="text-sm font-bold text-purple-300">{stress} / {maxStress}</span>
          </div>
          <div className="flex gap-1 mb-4">
            {Array.from({ length: maxStress }).map((_, i) => (
              <div
                key={i}
                className={`h-4 w-full rounded-sm border border-purple-500/50 transition-colors ${
                  i < stress ? "bg-purple-500 shadow-[0_0_6px_rgba(168,85,247,0.5)]" : "bg-slate-800"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => adjustStress(-1)}
              className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 py-1 rounded text-xs font-bold"
            >
              Clear
            </button>
            <button
              onClick={() => adjustStress(1)}
              className="flex-1 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 text-purple-300 py-1 rounded text-xs font-bold"
            >
              Mark
            </button>
          </div>
        </div>

        {/* Armor Slots Tracker */}
        <div className="bg-slate-950 border border-blue-500/30 rounded-lg p-4 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-blue-400">ARMOR SLOTS</span>
            <span className="text-sm font-bold text-blue-300">{armorSlots} / {maxArmorSlots}</span>
          </div>
          <div className="flex gap-1 mb-4">
            {Array.from({ length: maxArmorSlots }).map((_, i) => (
              <div
                key={i}
                className={`h-4 w-full rounded-sm border border-blue-500/50 transition-colors ${
                  i < armorSlots ? "bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.5)]" : "bg-slate-800"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => adjustArmorSlots(-1)}
              className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 py-1 rounded text-xs font-bold"
            >
              Clear
            </button>
            <button
              onClick={() => adjustArmorSlots(1)}
              className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 text-blue-300 py-1 rounded text-xs font-bold"
            >
              Mark
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}