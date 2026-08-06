"use client";

import React from "react";
import { Currency } from "@/types/character";

interface CurrencyManagerProps {
  currency: Currency;
  onUpdateCurrency: (currency: Currency) => void;
}

export function CurrencyManager({ currency, onUpdateCurrency }: CurrencyManagerProps) {
  const { handfuls = 0, bags = 0, chests = 0 } = currency || {};

  // Convert everything to baseline handfuls for easy conversion math
  const updateAmount = (handfulDelta: number, bagDelta: number, chestDelta: number) => {
    let totalHandfuls = handfuls + handfulDelta;
    let totalBags = bags + bagDelta;
    let totalChests = chests + chestDelta;

    // Convert excess handfuls to bags
    if (totalHandfuls >= 10) {
      totalBags += Math.floor(totalHandfuls / 10);
      totalHandfuls %= 10;
    } else if (totalHandfuls < 0 && (totalBags > 0 || totalChests > 0)) {
      // Borrow from bags if handfuls go below 0
      if (totalBags > 0) {
        totalBags -= 1;
        totalHandfuls += 10;
      }
    }

    // Convert excess bags to chests
    if (totalBags >= 10) {
      totalChests += Math.floor(totalBags / 10);
      totalBags %= 10;
    } else if (totalBags < 0 && totalChests > 0) {
      // Borrow from chests if bags go below 0
      totalChests -= 1;
      totalBags += 10;
    }

    // Clamp values to non-negative
    onUpdateCurrency({
      handfuls: Math.max(0, totalHandfuls),
      bags: Math.max(0, totalBags),
      chests: Math.max(0, totalChests),
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 shadow-md">
      <div className="flex justify-between items-center border-b border-slate-800 pb-2">
        <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wide flex items-center gap-2">
          <span>💰</span> Wealth & Gold
        </h3>
        <span className="text-xs text-slate-500">10 Handfuls = 1 Bag | 10 Bags = 1 Chest</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {/* Handfuls */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-3 text-center space-y-2">
          <span className="text-xs font-semibold text-slate-400 block">Handfuls</span>
          <div className="text-2xl font-extrabold text-amber-200">{handfuls}</div>
          <div className="flex justify-center gap-1">
            <button
              onClick={() => updateAmount(-1, 0, 0)}
              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded text-xs"
            >
              -
            </button>
            <button
              onClick={() => updateAmount(1, 0, 0)}
              className="px-2 py-0.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded text-xs"
            >
              +
            </button>
          </div>
        </div>

        {/* Bags */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-3 text-center space-y-2">
          <span className="text-xs font-semibold text-slate-400 block">Bags</span>
          <div className="text-2xl font-extrabold text-amber-400">{bags}</div>
          <div className="flex justify-center gap-1">
            <button
              onClick={() => updateAmount(0, -1, 0)}
              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded text-xs"
            >
              -
            </button>
            <button
              onClick={() => updateAmount(0, 1, 0)}
              className="px-2 py-0.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded text-xs"
            >
              +
            </button>
          </div>
        </div>

        {/* Chests */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-3 text-center space-y-2">
          <span className="text-xs font-semibold text-slate-400 block">Chests</span>
          <div className="text-2xl font-extrabold text-amber-500">{chests}</div>
          <div className="flex justify-center gap-1">
            <button
              onClick={() => updateAmount(0, 0, -1)}
              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded text-xs"
            >
              -
            </button>
            <button
              onClick={() => updateAmount(0, 0, 1)}
              className="px-2 py-0.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded text-xs"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}