"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Character } from "@/types/character";

export function usePartyStorage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const isInitialMount = useRef(true);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // 1. Fetch party data from the local JSON API on initial load
  useEffect(() => {
    async function loadParty() {
      try {
        const response = await fetch("/api/characters", { cache: "no-store" });
        if (!response.ok) throw new Error("Failed to fetch characters");
        const data: Character[] = await response.json();
        setCharacters(data);
      } catch (err) {
        console.error("Failed to load party from server:", err);
      } finally {
        setIsLoading(false);
      }
    }

    loadParty();
  }, []);

  // 2. Function to save party data back to /api/characters
  const persistParty = useCallback(async (updatedParty: Character[]) => {
    setSaveStatus("saving");
    try {
      const response = await fetch("/api/characters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedParty),
      });

      if (!response.ok) throw new Error("Save request failed");
      setSaveStatus("saved");

      // Reset indicator back to idle after 2 seconds
      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch (err) {
      console.error("Failed to save party:", err);
      setSaveStatus("error");
    }
  }, []);

  // 3. Automatically trigger a debounced save whenever `characters` state changes
  useEffect(() => {
    // Skip saving on initial page render
    if (isInitialMount.current) {
      if (!isLoading) {
        isInitialMount.current = false;
      }
      return;
    }

    // Reset timer if user makes another change within 1 second
    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    // Auto-save 1 second after the last change
    debounceTimer.current = setTimeout(() => {
      persistParty(characters);
    }, 1000);

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [characters, isLoading, persistParty]);

  return {
    characters,
    setCharacters,
    isLoading,
    saveStatus,
  };
}