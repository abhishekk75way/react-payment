import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

import router from "./routes/payment.route";


const app = express();

// ✅ Middleware order matters
app.use(cors({ origin: "*" }));
app.use(express.json()); // parses JSON body

// Mount routes
app.use("/api", router);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));