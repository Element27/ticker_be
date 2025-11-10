import express from "express";
import { fetchAllCoins, fetchSelectedCoins, fetchTopVolumeCoins } from "../controllers/coindeckController.js";


const coindeckRoutes = express.Router();

coindeckRoutes.get("/all", fetchAllCoins);
coindeckRoutes.get("/selected", fetchSelectedCoins);
coindeckRoutes.get("/top-volume", fetchTopVolumeCoins);

export default coindeckRoutes;
