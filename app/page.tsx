"use client";

import { useEffect, useState, useRef } from "react";
import { CharacterHeader } from "@/components/CharacterHeader";
import { VitalStatsCard } from "@/components/VitalStatsCard";
import { TraitsCard } from "@/components/TraitsCard";
import { WeaponsAndArmorCard } from "@/components/WeaponsAndArmorCard";
import { DomainCardsCard } from "@/components/DomainCardsCard";
import { ClassAbilitiesCard } from "@/components/ClassAbilitiesCard";
import { ExperiencesCard } from "@/components/ExperiencesCard";
import { InventoryManager } from "@/components/InventoryManager";
import { CharacterBackgroundCard } from "@/components/CharacterBackgroundCard";
import { Character } from "@/types/character";
import { CurrencyManager } from "@/components/CurrencyManager";
import { AnchorNav } from "@/components/AnchorNav";
import { fetchPartyData, savePartyData } from "@/lib/api";

export default function PartyViewerPage() {
  const [party, setParty] = useState<Character[]>([]);
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const isInitialMount = useRef(true);

  // 1. Get currently selected character from party array
  const selectedCharacter = party.find((c) => c.id === selectedCharacterId) || party[0];

  // 2. Load Party Data on Mount
  useEffect(() => {
    async function loadData() {
      const data = await fetchPartyData();
      setParty(data);
      if (data.length > 0) {
        setSelectedCharacterId(data[0].id); // Default to first character
      }
      setIsLoading(false);
    }
    loadData();
  }, []);

  // 3. Auto-Save Effect (triggers whenever `party` updates)
  useEffect(() => {
    if (isInitialMount.current) {
      if (!isLoading) isInitialMount.current = false;
      return;
    }

    setSaveStatus("saving");

    const timeoutId = setTimeout(async () => {
      const success = await savePartyData(party);
      setSaveStatus(success ? "saved" : "error");

      if (success) {
        setTimeout(() => setSaveStatus("idle"), 2000);
      }
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [party, isLoading]);

  // 4. Helper Function: Supports both object updates OR functional updates: (c) => ({ ...c, hp: 10 })
  const updateSelectedCharacter = (
    update: Partial<Character> | ((prev: Character) => Character)
  ) => {
    if (!selectedCharacter) return;

    setParty((prevParty) =>
      prevParty.map((char) => {
        if (char.id !== selectedCharacter.id) return char;

        if (typeof update === "function") {
          return update(char);
        }
        return { ...char, ...update };
      })
    );
  };

  if (isLoading) return <div className="p-8 text-slate-100">Loading character sheets...</div>;

  if (!selectedCharacter) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <p className="text-rose-400 font-semibold">No character found.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Sync Status Badge (Top Right) */}
      <div className="flex justify-end items-center text-xs font-medium">
        {saveStatus === "saving" && (
          <span className="text-amber-400 animate-pulse flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
            <span className="h-2 w-2 rounded-full bg-amber-400"></span>
            Saving...
          </span>
        )}
        {saveStatus === "saved" && (
          <span className="text-emerald-400 flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            Saved
          </span>
        )}
        {saveStatus === "error" && (
          <span className="text-rose-400 flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
            <span className="h-2 w-2 rounded-full bg-rose-400"></span>
            Save failed
          </span>
        )}
      </div>

      <CharacterHeader
        characters={party}
        selectedId={selectedCharacter.id}
        onSelectCharacter={setSelectedCharacterId}
        selectedCharacter={selectedCharacter}
      />

      <TraitsCard traits={selectedCharacter.traits} />

      <VitalStatsCard
        character={selectedCharacter}
        onUpdate={updateSelectedCharacter}
      />

      <ExperiencesCard
        experiences={selectedCharacter.experiences}
        onAddExperience={(exp) =>
          updateSelectedCharacter((c) => ({
            ...c,
            experiences: [...c.experiences, { ...exp, id: `exp-${Date.now()}` }],
          }))
        }
        onRemoveExperience={(id) =>
          updateSelectedCharacter((c) => ({
            ...c,
            experiences: c.experiences.filter((exp) => exp.id !== id),
          }))
        }
      />

      <WeaponsAndArmorCard
        weapons={selectedCharacter.weapons}
        activeArmor={selectedCharacter.activeArmor}
        onAddWeapon={(w) =>
          updateSelectedCharacter((c) => ({
            ...c,
            weapons: [...c.weapons, { ...w, id: `wep-${Date.now()}` }],
          }))
        }
        onRemoveWeapon={(id) =>
          updateSelectedCharacter((c) => ({
            ...c,
            weapons: c.weapons.filter((w) => w.id !== id),
          }))
        }
        onUpdateArmor={(armor) =>
          updateSelectedCharacter((c) => ({ ...c, activeArmor: armor }))
        }
      />

      <ClassAbilitiesCard
        ancestryName={selectedCharacter.ancestry}
        communityName={selectedCharacter.community}
        className={selectedCharacter.class}
        subclass={selectedCharacter.subclass}
        ancestryAbilities={selectedCharacter.ancestryAbilities}
        communityAbilities={selectedCharacter.communityAbilities}
        classAbilities={selectedCharacter.classAbilities}
        hopeAbilities={selectedCharacter.hopeAbilities}
      />

      <DomainCardsCard
        cards={selectedCharacter.domainCards}
        onToggleVault={(id) =>
          updateSelectedCharacter((c) => ({
            ...c,
            domainCards: c.domainCards.map((card) =>
              card.id === id ? { ...card, isVaulted: !card.isVaulted } : card
            ),
          }))
        }
        onAddCard={(card) =>
          updateSelectedCharacter((c) => ({
            ...c,
            domainCards: [...c.domainCards, { ...card, id: `card-${Date.now()}` }],
          }))
        }
        onRemoveCard={(id) =>
          updateSelectedCharacter((c) => ({
            ...c,
            domainCards: c.domainCards.filter((card) => card.id !== id),
          }))
        }
      />

      <InventoryManager
        inventory={selectedCharacter.inventory}
        onAddItem={(item) =>
          updateSelectedCharacter((c) => ({
            ...c,
            inventory: [...c.inventory, { ...item, id: `inv-${Date.now()}` }],
          }))
        }
        onRemoveItem={(id) =>
          updateSelectedCharacter((c) => ({
            ...c,
            inventory: c.inventory.filter((item) => item.id !== id),
          }))
        }
      />

      <CurrencyManager
        currency={selectedCharacter.currency || { handfuls: 0, bags: 0, chests: 0 }}
        onUpdateCurrency={(updatedCurrency) =>
          updateSelectedCharacter((c) => ({
            ...c,
            currency: updatedCurrency,
          }))
        }
      />

      <CharacterBackgroundCard
        name={selectedCharacter.name}
        ancestry={selectedCharacter.ancestry}
        community={selectedCharacter.community}
        className={selectedCharacter.class}
        subclass={selectedCharacter.subclass}
        background={selectedCharacter.background}
        onUpdateBackground={(bg) =>
          updateSelectedCharacter((c) => ({ ...c, background: bg }))
        }
      />

      <AnchorNav />
    </main>
  );
}