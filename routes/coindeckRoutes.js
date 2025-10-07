import express from "express";
import { fetchAllCoins, fetchSelectedCoins } from "../controllers/coindeckController.js";


const coindeckRoutes = express.Router();

coindeckRoutes.get("/all", fetchAllCoins);
coindeckRoutes.get("/selected", fetchSelectedCoins);

export default coindeckRoutes;
