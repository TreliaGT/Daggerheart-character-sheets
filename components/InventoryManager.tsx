"use client";

import React, { useState } from "react";
import { InventoryItem } from "@/types/character";

interface InventoryManagerProps {
  inventory: InventoryItem[];
  onAddItem: (item: Omit<InventoryItem, "id">) => void;
  onRemoveItem: (id: string) => void;
}

export function InventoryManager({
  inventory,
  onAddItem,
  onRemoveItem,
}: InventoryManagerProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<InventoryItem["category"]>("Gear");
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddItem({ name: name.trim(), category, quantity: Math.max(1, quantity) });
    setName("");
    setQuantity(1);
  };

  return (
    <div id="inventory" className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <h3 className="text-lg font-bold text-slate-200">Inventory & Gear</h3>
        <span className="text-xs text-slate-400">{inventory.length} items listed</span>
      </div>

      {/* Add Item Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <input
          type="text"
          placeholder="Item name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="sm:col-span-5 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as InventoryItem["category"])}
          className="sm:col-span-3 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          <option value="Weapon">Weapon</option>
          <option value="Armor">Armor</option>
          <option value="Potion">Potion</option>
          <option value="Gear">Gear</option>
          <option value="Misc">Misc</option>
        </select>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
          className="sm:col-span-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <button
          type="submit"
          className="sm:col-span-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2 px-4 rounded-lg text-sm transition"
        >
          Add Item
        </button>
      </form>

      {/* Item List */}
      <div className="space-y-2">
        {inventory.length === 0 ? (
          <p className="text-sm text-slate-500 italic py-4 text-center">
            No items in inventory.
          </p>
        ) : (
          inventory.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-slate-800/60 border border-slate-700/60 rounded-lg px-4 py-2.5 hover:border-slate-600 transition"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs bg-slate-700 text-slate-300 font-medium px-2 py-0.5 rounded">
                  {item.category}
                </span>
                <span className="text-sm font-medium text-slate-200">{item.name}</span>
                {item.quantity > 1 && (
                  <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                    x{item.quantity}
                  </span>
                )}
              </div>
              <button
                onClick={() => onRemoveItem(item.id)}
                className="text-slate-500 hover:text-rose-400 text-xs font-semibold px-2 py-1 rounded hover:bg-rose-500/10 transition"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}