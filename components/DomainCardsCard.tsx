"use client";

import React, { useState } from "react";
import { DomainCard } from "@/types/character";

interface DomainCardsCardProps {
  cards: DomainCard[];
  onToggleVault: (id: string) => void;
  onAddCard: (card: Omit<DomainCard, "id">) => void;
  onRemoveCard: (id: string) => void;
}

export function DomainCardsCard({
  cards,
  onToggleVault,
  onRemoveCard,
}: DomainCardsCardProps) {
  const [activeTab, setActiveTab] = useState<"active" | "vault">("active");


  const activeCards = cards.filter((c) => !c.isVaulted);
  const vaultedCards = cards.filter((c) => c.isVaulted);

  const displayedCards = activeTab === "active" ? activeCards : vaultedCards;


  return (
    <div id="domain-cards" className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      
      {/* --- Header & Tab Navigation --- */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-lg font-bold text-amber-400">Domain Cards & Abilities</h3>
          <p className="text-xs text-slate-400">Manage active loadout abilities and vault storage.</p>
        </div>

        <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700 self-start">
          <button
            onClick={() => setActiveTab("active")}
            className={`px-3 py-1 rounded-md text-xs font-bold transition ${
              activeTab === "active"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Active ({activeCards.length}/2)
          </button>
          <button
            onClick={() => setActiveTab("vault")}
            className={`px-3 py-1 rounded-md text-xs font-bold transition ${
              activeTab === "vault"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Vault ({vaultedCards.length})
          </button>
        </div>
      </div>

      {/* --- Cards Display Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayedCards.length === 0 ? (
          <div className="col-span-2 py-8 text-center border border-dashed border-slate-800 rounded-lg">
            <p className="text-sm text-slate-500 italic">
              {activeTab === "active"
                ? "No active domain cards equipped."
                : "No cards stored in your vault."}
            </p>
          </div>
        ) : (
          displayedCards.map((card) => (
            <div
              key={card.id}
              className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-amber-500/40 transition shadow-md"
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 mr-2">
                      {card.domain}
                    </span>
                    <span className="text-[10px] text-slate-400">Lvl {card.level}</span>
                    <h4 className="text-base font-bold text-slate-100 mt-1">{card.name}</h4>
                  </div>
                  <span className="text-xs font-semibold bg-slate-800 text-purple-300 border border-purple-500/30 px-2 py-1 rounded">
                    Cost: {card.recallCost}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">{card.description}</p>
              </div>

              <div className="flex justify-between items-center border-t border-slate-800/80 pt-3">
                <button
                  onClick={() => onToggleVault(card.id)}
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition"
                >
                  {card.isVaulted ? "Move to Active Loadout" : "Move to Vault"}
                </button>
               
              </div>
            </div>
          ))
        )}
      </div>

    

    </div>
  );
}