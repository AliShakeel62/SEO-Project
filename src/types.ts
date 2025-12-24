// src/types.ts

export interface KeywordData {
  keyword: string;
  density: number;
  relevanceScore: number;
  searchVolume: string; // Keeping it as string as per the mock data
  intent: "commercial" | "informational" | "navigational" | "transactional";
}
