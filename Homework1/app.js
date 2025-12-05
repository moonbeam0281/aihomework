import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const port = process.env.PORT || "3000";

const app = express();

app.use(express.json());
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const getData = async () => {
    const filePath = path.join(__dirname, "data.json");
    const content = await readFile(filePath, "utf-8");
    return JSON.parse(content);
};

app.get("/api/data", async (req, res) => {
    try {
        const data = await getData();
        res.json({
            ok: true,
            data
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({
            ok: false,
            data: []
        });
    }
});


app.listen(port, () => {
    console.log(`Listening on port http://localhost:${port}/`);
});