import { createBook, createManyBooks, deleteBook, getAllBooks } from "../pkg/book/bookScheme.js";

export const createSingleBook = async (req, res) => {
    try {
        const { title, author, year, pages, genre } = req.body;

        if (!title || !author) {
            return res.status(400).json({
                status: "bad",
                error: "Title and author are required"
            });
        }

        const newBook = await createBook({ title, author, year, pages, genre });

        return res.status(200).json({
            status: "ok",
            data: { book: newBook }
        });
    }
    catch (err) {
        return res.status(500).json({
            status: "bad",
            error: err.message,
        });
    }
}

export const createMultipleBooks = async (req, res) => {
    try {
        const { books } = req.body;

        if (!Array.isArray(books) || books.length === 0) {
            return res.status(400).json({
                status: "bad",
                error: "Provide a non-empty 'books' array",
            });
        }

        const invalid = books.find((b) => !b.title || !b.author);
        if (invalid) {
            return res.status(400).json({
                status: "bad",
                error: "Each book must have at least 'title' and 'author'",
            });
        }

        const createdBooks = await createManyBooks(books);

        return res.status(201).json({
            status: "ok",
            data: { books: createdBooks },
        });
    } catch (err) {
        return res.status(500).json({
            status: "bad",
            error: err.message,
        });
    }
};

export const getAllBooksHandler = async (req, res) => {
    try {
        const books = await getAllBooks();
        return res.status(200).json({
            status: "ok",
            data: { books }
        });
    }
    catch (err) {
        return res.status(500).json({ status: "bad", error: err.message });
    }
};

export const deleteBookHandler = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await deleteBook(id);

        if (!deleted) {
            return res.status(404).json({
                status: "bad",
                error: "Book not found"
            });
        }

        return res.status(200).json({
            status: "ok",
            data: { id }
        });
    }
    catch (err) {
        return res.status(500).json({ status: "bad", error: err.message });
    }
}