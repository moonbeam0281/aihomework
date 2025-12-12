import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDb } from "./pkg/db/dbConfig.js";
import { login, signup } from "./handlers/authHandler.js";
import { expressjwt } from "express-jwt";
import { handleChatBooksRequest, handleChatRequest } from "./AISystem/aiControler.js"
import { logger } from "./middleware/logger.js";
import { createMultipleBooks, createSingleBook, deleteBookHandler, getAllBooksHandler } from "./handlers/bookHandler.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    expressjwt({
        algorithms: ["HS256"],
        secret: process.env.JWT_SECRET
    }).unless({
        path: ["/api/test", "/api/auth/signup", "/api/auth/login"]
    })
);
app.use(logger);

app.get("/api/test", (req, res) => {
    res.json({
        message: "Server is running",
        time: new Date()
    })
});

app.get("/api/me", (req, res) => {
    return res.status(200).json({
        status: "ok",
        user: req.auth
    })
});

app.post("/api/chatai", handleChatRequest);
app.post("/api/chatai/books", handleChatBooksRequest);

app.post("/api/auth/login", login);
app.post("/api/auth/signup", signup);

app.post("/api/book", createSingleBook);
app.post("/api/books", createMultipleBooks);

app.get("/api/books", getAllBooksHandler);
app.delete("/api/books/:id", deleteBookHandler);

const port = process.env.PORT || 5000;

const startListener = async () => {
    await connectDb();
    app.listen(port, () => {
        console.log(`Server running on port http://localhost:${port}/`);
    });
}

startListener();