import { cohere } from "./aiConfig.js";
import { getAllBooks } from "../pkg/book/bookScheme.js"

export const chatWithAi = async (prompt) => {
    try {
        const response = await cohere.v2.chat({
            model: process.env.COHERE_MODEL,
            messages: [{ role: "user", content: prompt }],
            temperature: 0.1
        });

        return {
            status: "ok",
            response: response.message.content[0].text
        }
    }
    catch (err) {
        return {
            status: "bad",
            error: err.message
        }
    }
}

export const chatWithAiBooks = async (prompt) => {
    try {
        const books = await getAllBooks();

        const context = books.map((b) => `title${b.title}, author:${b.author}, year:${b.year} pages:${b.pages}, genre:${b.genre}\n`);

        const response = await cohere.v2.chat({
            model: process.env.COHERE_MODEL,
            messages: [
                {
                    role: "user",
                    content: `You are a helpful librarian. Answer questions using only the book catalog I provide. If a book isn't in the catalog, say you don't know.`.trim()
                },
                {
                    role: "user",
                    content: `BOOK CATALOG:\n${context}`
                },
                {
                    role: "user",
                    content: `QUESTION: ${prompt}`
                }
            ],
            temperature: 0.1
        });

        return {
            status: "ok",
            response: response.message.content[0].text
        }

    }
    catch (err) {
        return {
            status: "bad",
            error: err.message
        }
    }
}