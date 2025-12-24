// src/utils/mockData.js
// src/utils/mockData.js
import type { KeywordData } from "../types";
const mockData :Record<string, KeywordData[]> = {
  "sustainable fashion": [
    {
      keyword: "sustainable fashion brands",
      density: 4.2,
      relevanceScore: 92,
      searchVolume: "12,000",
      intent: "commercial"
    },
    {
      keyword: "eco friendly clothing",
      density: 3.8,
      relevanceScore: 88,
      searchVolume: "8,400",
      intent: "informational"
    },
    {
      keyword: "ethical fashion",
      density: 3.5,
      relevanceScore: 85,
      searchVolume: "6,700",
      intent: "informational"
    },
    {
      keyword: "sustainable clothing materials",
      density: 3.1,
      relevanceScore: 82,
      searchVolume: "4,500",
      intent: "informational"
    },
    {
      keyword: "sustainable fashion trends",
      density: 2.9,
      relevanceScore: 78,
      searchVolume: "3,200",
      intent: "informational"
    },
    {
      keyword: "buy sustainable fashion",
      density: 2.7,
      relevanceScore: 75,
      searchVolume: "2,800",
      intent: "transactional"
    }
  ],
  "digital marketing": [
    {
      keyword: "digital marketing strategies",
      density: 4.5,
      relevanceScore: 95,
      searchVolume: "14,500",
      intent: "informational"
    },
    {
      keyword: "social media marketing",
      density: 4.1,
      relevanceScore: 90,
      searchVolume: "12,300",
      intent: "informational"
    },
    {
      keyword: "content marketing",
      density: 3.9,
      relevanceScore: 87,
      searchVolume: "9,800",
      intent: "informational"
    },
    {
      keyword: "SEO marketing",
      density: 3.7,
      relevanceScore: 85,
      searchVolume: "8,200",
      intent: "informational"
    },
    {
      keyword: "digital marketing agency",
      density: 3.4,
      relevanceScore: 80,
      searchVolume: "6,700",
      intent: "commercial"
    },
    {
      keyword: "digital marketing courses",
      density: 3.0,
      relevanceScore: 75,
      searchVolume: "5,400",
      intent: "transactional"
    }
  ],
  "default": [
    {
      keyword: "example keyword 1",
      density: 3.5,
      relevanceScore: 80,
      searchVolume: "5,000",
      intent: "informational"
    },
    {
      keyword: "example keyword 2",
      density: 3.0,
      relevanceScore: 75,
      searchVolume: "4,200",
      intent: "commercial"
    },
    {
      keyword: "example keyword 3",
      density: 2.8,
      relevanceScore: 70,
      searchVolume: "3,800",
      intent: "informational"
    }
  ]
};

export default mockData;