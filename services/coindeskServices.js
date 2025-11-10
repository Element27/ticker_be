import axiosConfig from "../config/axiosConfig.js";


export const getAllCoins = async (currency = 'USD') => {
  try {
    // Get all coins metadata
    const metadataResponse = await axiosConfig.get("/data/all/coinlist?summary=true");
    
    if (!metadataResponse.data || !metadataResponse.data.Data) {
      return { error: "No data available" };
    }
    
    const coins = Object.values(metadataResponse.data.Data);
    const coinSymbols = coins.slice(0, 50).map(coin => coin.Symbol); // Limit to first 50 coins
    
    // Get price data for these coins
    const priceResponse = await axiosConfig.get(`/data/pricemultifull?fsyms=${coinSymbols.join(',')}&tsyms=${currency}`);
    
    const result = [];
    const priceData = priceResponse.data.RAW || {};
    
    // Process each coin with standardized format
    for (const coin of coins.slice(0, 50)) {
      const coinData = priceData[coin.Symbol];
      
      if (!coinData || !coinData[currency]) {
        result.push({
          symbol: coin.Symbol,
          id: coin.Id || "",
          name: coin.FullName || "",
          price: 0,
          change24h: 0,
          changePercent24h: 0,
          direction: 'up',
          imageUrl: coin.ImageUrl ? `https://www.cryptocompare.com${coin.ImageUrl}` : null
        });
        continue;
      }
      
      result.push({
        symbol: coin.Symbol,
        id: coin.Id || "",
        name: coin.FullName || "",
        price: coinData[currency].PRICE,
        change24h: coinData[currency].CHANGE24HOUR,
        changePercent24h: coinData[currency].CHANGEPCT24HOUR,
        direction: coinData[currency].CHANGEPCT24HOUR >= 0 ? 'up' : 'down',
        imageUrl: coin.ImageUrl ? `https://www.cryptocompare.com${coin.ImageUrl}` : null
      });
    }
    
    return result;
  } catch (error) {
    console.error("Error fetching all coins:", error.message);
    return { error: "Failed to fetch all coins data" };
  }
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
          id: metadata?.Id || "",
          name: metadata?.FullName || "",
          price: 0,
          change24h: 0,
          changePercent24h: 0,
          direction: 'up',
          imageUrl: metadata?.ImageUrl ? `https://www.cryptocompare.com${metadata.ImageUrl}` : null
        });
        continue;
      }
      
      result.push({
        symbol: coin,
        id: metadata?.Id || "",
        name: metadata?.FullName || "",
        price: coinData[currency].PRICE,
        change24h: coinData[currency].CHANGE24HOUR,
        changePercent24h: coinData[currency].CHANGEPCT24HOUR,
        direction: coinData[currency].CHANGEPCT24HOUR >= 0 ? 'up' : 'down',
        imageUrl: metadata?.ImageUrl ? `https://www.cryptocompare.com${metadata.ImageUrl}` : null
      });
    }
    
    return result;
  } catch (error) {
    console.error("Error fetching selected coins:", error.message);
    return { error: "Failed to fetch coin data" };
  }
};

export const getTopVolumeCoins = async (limit = 20, currency = 'USD') => {
  try {
    // Get top volume coins data
    const response = await axiosConfig.get(`/data/top/totalvolfull?limit=${limit}&tsym=${currency}`);
    
    if (!response.data || !response.data.Data) {
      return { error: "No data available" };
    }
    
    // Structure the output with standardized format
    const result = response.data.Data.map(coin => {
      const coinInfo = coin.CoinInfo || {};
      const rawData = coin.RAW?.[currency] || {};
      
      return {
        symbol: coinInfo.Name || "",
        id: coinInfo.Id || "",
        name: coinInfo.FullName || "",
        price: rawData.PRICE || 0,
        change24h: rawData.CHANGE24HOUR || 0,
        changePercent24h: rawData.CHANGEPCT24HOUR || 0,
        direction: (rawData.CHANGEPCT24HOUR || 0) >= 0 ? 'up' : 'down',
        imageUrl: coinInfo.ImageUrl ? `https://www.cryptocompare.com${coinInfo.ImageUrl}` : null
      };
    });
    
    return result;
  } catch (error) {
    console.error("Error fetching top volume coins:", error.message);
    return { error: "Failed to fetch top volume coins data" };
  }
};
