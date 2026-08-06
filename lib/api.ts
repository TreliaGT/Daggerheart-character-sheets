import { Character } from "@/types/character";
import { INITIAL_CHARACTERS } from "@/data/characters";

// Match this key with $secretKey in your public/save.php
const API_SECRET_KEY = "YOUR_SECRET_PASSPHRASE";

/**
 * Loads party data from the server.
 * Tries /data/party.json first with a timestamp parameter to prevent browser caching.
 * Falls back to INITIAL_CHARACTERS if no saved file exists yet.
 */
export async function fetchPartyData(): Promise<Character[]> {
  try {
    const response = await fetch(`/data/party.json?t=${Date.now()}`, {
      cache: "no-store",
    });

    if (response.ok) {
      const partyData = await response.json();
      if (Array.isArray(partyData) && partyData.length > 0) {
        return partyData;
      }
    }
  } catch (error) {
    console.warn("No saved /data/party.json found on server. Loading initial defaults.", error);
  }

  return INITIAL_CHARACTERS;
}

/**
 * Persists the current party array to /save.php on the server.
 */
export async function savePartyData(partyData: Character[]): Promise<boolean> {
  try {
    const response = await fetch("/save.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Secret-Key": API_SECRET_KEY,
      },
      body: JSON.stringify(partyData),
    });

    if (!response.ok) {
      throw new Error(`Server returned HTTP status ${response.status}`);
    }

    const result = await response.json();
    return result.success === true;
  } catch (error) {
    console.error("Failed to persist party data to save.php:", error);
    return false;
  }
}