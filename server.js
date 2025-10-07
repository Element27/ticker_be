import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import coindeckRoutes from "./routes/coindeckRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/crypto", coindeckRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
