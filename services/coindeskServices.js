import axiosConfig from "../config/axiosConfig.js";


export const getAllCoins = async () => {
  // CoinDesk only provides BTC, but we can simulate multiple for now or extend with CoinGecko later
  const response = await axiosConfig.get("/data/all/coinlist?summary=true");
  return response.data;
};

export const getSelectedCoins = async (coins = [], currency = 'USD') => {
  if (coins.length === 0) return [];
  
  try {
    // Get current price data
    const priceResponse = await axiosConfig.get(`/data/pricemultifull?fsyms=${coins.join(',')}&tsyms=${currency}`);
    
    // Get coin metadata (for images)
    const metadataResponse = await axiosConfig.get("/data/all/coinlist?summary=true");
    
    const result = [];
    const priceData = priceResponse.data.RAW || {};
    const metadataData = metadataResponse.data.Data || {};
    
    // Process each requested coin
    for (const coin of coins) {
      const coinData = priceData[coin];
      const metadata = metadataData[coin];
      
      if (!coinData || !coinData[currency]) {
        result.push({
          symbol: coin,
          error: "Price data not available"
        });
        continue;
      }
      
      result.push({
        symbol: coin,
        price: coinData[currency].PRICE,
        change24h: coinData[currency].CHANGE24HOUR,
        changePercent24h: coinData[currency].CHANGEPCT24HOUR,
        direction: coinData[currency].CHANGEPCT24HOUR >= 0 ? 'up' : 'down',
        imageUrl: metadata?.ImageUrl || null
      });
    }
    
    return result;
  } catch (error) {
    console.error("Error fetching selected coins:", error.message);
    return { error: "Failed to fetch coin data" };
  }
};
