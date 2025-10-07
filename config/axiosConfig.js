import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const axiosConfig = axios.create({
  baseURL: `${process.env.COINDESK_BASE_URL}/`,
  headers: {
    "Authorization": `Bearer ${process.env.COINDESK_API_KEY}`,
  },
});

export default axiosConfig;
