// src/services/apiService.js
import mockData from '../utils/mockdata';

// Simulated API delay
const API_DELAY = 1500;

const apiService = {
  analyzeKeywords: async (data: any) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, API_DELAY));
    
    // In a real implementation, this would be an actual API call
    // For now, we'll return mock data based on the topic
    const response = {
      success: true,
      data: mockData[data.topic] || mockData.default
    };
    
    return response;
  }
};

export default apiService;