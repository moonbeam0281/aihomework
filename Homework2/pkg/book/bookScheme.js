import mongoose from "mongoose";

const bookScheme = new mongoose.Schema({
    title: {
        type: String,
        require: true,
        trim: true,
        minlength: 1
    },
    author: {
        type: String,
        trim: true,
        minlength: 1
    },
    year: {
        type: Number,
        min: 0
    },
    pages: {
        type: Number,
        min: 1
    },
    genre: {
        type: String,
        trim: true
    },
    createdAt: {
        type: Date,
        default: () => Date.now(),
    }
});


const Book = mongoose.model("Book", bookScheme);

export default Book;

export const createBook = async (data) => {
    const book = new Book(data);
    return await book.save();
}

export const createManyBooks = async (bookArr) => await Book.insertMany(bookArr);

export const getAllBooks = async () => await Book.find();

export const deleteBook = async(id) => await Book.findByIdAndDelete(id);
