import axios from 'axios';

// Configure API endpoint - replace with your API Gateway URL after deployment
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://your-api-gateway-url.execute-api.region.amazonaws.com/prod';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// AI Assistant Service
export const askAI = async (question, context) => {
  try {
    const response = await api.post('/', {
      question,
      context
    });
    return response.data;
  } catch (error) {
    console.error('AI API Error:', error);
    throw new Error(error.response?.data?.message || 'Failed to get AI response');
  }
};

// Market Data Service (using mock data for hackathon)
export const getMarketData = async (productContext) => {
  // In production, this would call a real API
  // For hackathon, return mock data
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        product: productContext.product,
        location: productContext.location,
        currentPrice: {
          min: 2500,
          max: 3200,
          modal: 2850
        },
        unit: 'per quintal',
        lastUpdated: new Date().toISOString(),
        source: 'AGMARKNET',
        confidence: 0.85,
        historicalTrends: generateMockTrends()
      });
    }, 500);
  });
};

// Fairness Analysis Service
export const analyzeFairness = async (productContext, price) => {
  const marketData = await getMarketData(productContext);
  const modalPrice = marketData.currentPrice.modal;
  const deviation = ((price - modalPrice) / modalPrice) * 100;
  
  let verdict = 'fair';
  if (deviation < -15) verdict = 'below_market';
  else if (deviation > 15) verdict = 'above_market';
  
  return {
    inputPrice: price,
    marketPrice: marketData.currentPrice,
    verdict,
    deviation: deviation.toFixed(2),
    confidence: 0.85,
    explanation: generateFairnessExplanation(verdict, deviation, modalPrice),
    negotiationTips: verdict === 'below_market' ? generateNegotiationTips() : null,
    regionalFactors: ['Seasonal demand', 'Local supply conditions']
  };
};

// Helper functions
function generateMockTrends() {
  const trends = [];
  const basePrice = 2850;
  for (let i = 30; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    trends.push({
      date: date.toISOString().split('T')[0],
      price: basePrice + (Math.random() - 0.5) * 400
    });
  }
  return trends;
}

function generateFairnessExplanation(verdict, deviation, modalPrice) {
  if (verdict === 'fair') {
    return `This price is within fair market range. The current modal price is ₹${modalPrice} per quintal, and your price is ${Math.abs(deviation).toFixed(1)}% ${deviation > 0 ? 'above' : 'below'} market rate.`;
  } else if (verdict === 'below_market') {
    return `This price is ${Math.abs(deviation).toFixed(1)}% below the current market rate of ₹${modalPrice} per quintal. Consider negotiating for a better price.`;
  } else {
    return `This price is ${Math.abs(deviation).toFixed(1)}% above the current market rate of ₹${modalPrice} per quintal. This may be acceptable for premium quality or urgent demand.`;
  }
}

function generateNegotiationTips() {
  return [
    'Show current market rates from multiple sources',
    'Highlight the quality and freshness of your product',
    'Mention transportation costs if applicable',
    'Be willing to negotiate but know your minimum acceptable price'
  ];
}

export default api;
