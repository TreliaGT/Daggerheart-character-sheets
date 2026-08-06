"use client";

import React, { useState } from "react";
import { Weapon, ArmorItem } from "@/types/character";

interface WeaponsAndArmorCardProps {
  weapons: Weapon[];
  activeArmor: ArmorItem;
  onAddWeapon: (weapon: Omit<Weapon, "id">) => void;
  onRemoveWeapon: (id: string) => void;
  onUpdateArmor: (armor: ArmorItem) => void;
}

export function WeaponsAndArmorCard({
  weapons,
  activeArmor,
  onAddWeapon,
  onRemoveWeapon,
  onUpdateArmor,
}: WeaponsAndArmorCardProps) {
  // New Weapon Form State
  const [name, setName] = useState("");
  const [type, setType] = useState<Weapon["type"]>("Primary");
  const [range, setRange] = useState<Weapon["range"]>("Melee");
  const [damageDice, setDamageDice] = useState("d8");
  const [damageType, setDamageType] = useState<Weapon["damageType"]>("Physical");
  const [trait, setTrait] = useState<Weapon["trait"]>("Strength");
  const [feature, setFeature] = useState("");

  const handleWeaponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddWeapon({
      name: name.trim(),
      type,
      range,
      damageDice: damageDice.trim(),
      damageType,
      trait,
      feature: feature.trim() || undefined,
    });

    setName("");
    setFeature("");
  };

  return (
    <div id="weapons-armor" className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      
      {/* Section Header */}
      <div className="border-b border-slate-800 pb-3">
        <h3 className="text-lg font-bold text-amber-400">Equipped Gear & Weapons</h3>
        <p className="text-xs text-slate-400">Active weapon profiles, attack traits, and equipped armor.</p>
      </div>

      {/* --- Active Armor Banner --- */}
      <div className="bg-slate-950 border border-blue-500/30 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/40 px-2 py-0.5 rounded">
              Equipped Armor
            </span>
            <h4 className="text-base font-bold text-slate-100">{activeArmor.name}</h4>
          </div>
          {activeArmor.feature && (
            <p className="text-xs text-slate-400 mt-1">Feature: <span className="text-slate-300 font-medium">{activeArmor.feature}</span></p>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="text-center bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">Armor Score</span>
            <span className="text-lg font-bold text-blue-300">+{activeArmor.baseArmorScore}</span>
          </div>
          <div className="text-center bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">Max Slots</span>
            <span className="text-lg font-bold text-blue-300">{activeArmor.maxArmorSlots}</span>
          </div>
        </div>
      </div>

      {/* --- Active Weapons Grid --- */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Weapons</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {weapons.map((w) => (
            <div
              key={w.id}
              className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-amber-500/40 transition shadow-md"
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 mr-2">
                      {w.type}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">{w.range}</span>
                    <h5 className="text-base font-bold text-slate-100 mt-1">{w.name}</h5>
                  </div>
                  <span className="text-xs font-bold bg-slate-800 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-md">
                    {w.trait} Roll
                  </span>
                </div>

                <div className="flex items-center gap-3 my-3 bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                  <div className="text-center flex-1 border-r border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-semibold">DAMAGE</span>
                    <span className="text-sm font-bold text-rose-400">{w.damageDice}</span>
                  </div>
                  <div className="text-center flex-1">
                    <span className="text-[10px] text-slate-400 block font-semibold">TYPE</span>
                    <span className="text-sm font-bold text-slate-200">{w.damageType}</span>
                  </div>
                </div>

                {w.feature && (
                  <p className="text-xs text-slate-400 mb-2">
                    <span className="font-semibold text-slate-300">Feature:</span> {w.feature}
                  </p>
                )}
              </div>

              <div className="text-right border-t border-slate-800/80 pt-2">
                <button
                  onClick={() => onRemoveWeapon(w.id)}
                  className="text-xs text-slate-500 hover:text-rose-400 transition"
                >
                  Delete Weapon
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Add New Weapon Form --- */}
      <form onSubmit={handleWeaponSubmit} className="border-t border-slate-800 pt-4 space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Add New Weapon</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <input
            type="text"
            placeholder="Weapon Name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="sm:col-span-4 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as Weapon["type"])}
            className="sm:col-span-2 bg-slate-800 border border-slate-700 rounded-lg px-2 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="Primary">Primary</option>
            <option value="Secondary">Secondary</option>
          </select>
          <select
            value={range}
            onChange={(e) => setRange(e.target.value as Weapon["range"])}
            className="sm:col-span-3 bg-slate-800 border border-slate-700 rounded-lg px-2 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="Melee">Melee</option>
            <option value="Very Close">Very Close</option>
            <option value="Close">Close</option>
            <option value="Far">Far</option>
            <option value="Very Far">Very Far</option>
          </select>
          <select
            value={trait}
            onChange={(e) => setTrait(e.target.value as Weapon["trait"])}
            className="sm:col-span-3 bg-slate-800 border border-slate-700 rounded-lg px-2 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="Agility">Agility</option>
            <option value="Strength">Strength</option>
            <option value="Finesse">Finesse</option>
            <option value="Instinct">Instinct</option>
            <option value="Presence">Presence</option>
            <option value="Knowledge">Knowledge</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <input
            type="text"
            placeholder="Damage Dice (e.g. d10+3)..."
            value={damageDice}
            onChange={(e) => setDamageDice(e.target.value)}
            className="sm:col-span-4 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <select
            value={damageType}
            onChange={(e) => setDamageType(e.target.value as Weapon["damageType"])}
            className="sm:col-span-3 bg-slate-800 border border-slate-700 rounded-lg px-2 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="Physical">Physical</option>
            <option value="Magic">Magic</option>
          </select>
          <input
            type="text"
            placeholder="Feature (Optional e.g. Reliable)..."
            value={feature}
            onChange={(e) => setFeature(e.target.value)}
            className="sm:col-span-3 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button
            type="submit"
            className="sm:col-span-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2 px-3 rounded-lg text-xs transition"
          >
            Add Weapon
          </button>
        </div>
      </form>

    </div>
  );
}