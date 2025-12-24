// src/Services/apiService.ts
import mockData from '../utils/mockdata';

const API_DELAY = 1500;

const apiService = {
  analyzeKeywords: async (data: { topic: string; country: string }) => {
    await new Promise(resolve => setTimeout(resolve, API_DELAY));

    const response = {
      success: true,
      data: mockData[data.topic] || mockData['default']
    };

    return response;
  }
};

export default apiService;
