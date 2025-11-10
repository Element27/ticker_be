import { getAllCoins, getSelectedCoins, getTopVolumeCoins } from "../services/coindeskServices.js";


let cache = null;
let cacheTime = 0;

export const fetchAllCoins = async (req, res) => {
  try {
    const now = Date.now();
    if (cache && now - cacheTime < 60000) {
      return res.json(cache);
    }

    const data = await getAllCoins();
    cache = data;
    cacheTime = now;

    res.json(data);
  } catch (err) {
    console.error("Error fetching all coins:", err.message);
    res.status(500).json({ error: "Failed to fetch all coins" });
  }
};

export const fetchSelectedCoins = async (req, res) => {
  try {
    const coinsParam = req.query.coins;
    
    if (!coinsParam) {
      return res.status(400).json({ error: "coins query parameter is required" });
    }
    
    const coins = coinsParam.split(',');
    
    const data = await getSelectedCoins(coins);
    res.json(data);
  } catch (err) {
    console.error("Error fetching selected coins:", err.message);
    res.status(500).json({ error: "Failed to fetch selected coins" });
  }
};

export const fetchTopVolumeCoins = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const currency = req.query.currency || 'USD';
    
    const data = await getTopVolumeCoins(limit, currency);
    res.json(data);
  } catch (err) {
    console.error("Error fetching top volume coins:", err.message);
    res.status(500).json({ error: "Failed to fetch top volume coins" });
  }
};
