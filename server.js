import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import coindeckRoutes from "./routes/coindeckRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/crypto", coindeckRoutes);

const PORT = process.env.PORT || 4000;

// Serve the client folder statically for previewing extension pages
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDir = path.join(__dirname, "../client");
app.use(express.static(clientDir));
const webDir = path.join(__dirname, "../web");
app.use("/web", express.static(webDir));

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
