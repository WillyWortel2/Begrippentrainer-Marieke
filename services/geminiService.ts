import type { WordDefinition } from "../types";

export async function getWordDefinition(word: string): Promise<WordDefinition> {
  try {
    const response = await fetch('/.netlify/functions/getDefinition', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ word }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to fetch definition from server.');
    }

    const data: WordDefinition = await response.json();
    return data;
    
  } catch (error) {
    console.error("Error fetching word definition:", error);
    // Re-throw a more user-friendly error message
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    throw new Error("An unknown error occurred.");
  }
}
