import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import BookCard from "../components/BookCard.jsx";

export default function Library() {
    const { token, API_URL } = useAuth();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // form state
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [year, setYear] = useState("");
    const [pages, setPages] = useState("");
    const [genre, setGenre] = useState("");

    // fetch all books on mount
    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true);
            setError("");
            try {
                const res = await fetch(`${API_URL}/api/books`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await res.json();

                if (!res.ok || data.status !== "ok") {
                    throw new Error(data.error || "Failed to fetch books");
                }

                setBooks(data.data.books || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchBooks();
        }
    }, [API_URL, token]);

    const handleAddBook = async (e) => {
        e.preventDefault();
        setError("");

        if (!title.trim() || !author.trim()) {
            setError("Title and author are required.");
            return;
        }

        try {
            const res = await fetch(`${API_URL}/api/book`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title,
                    author,
                    year: year ? Number(year) : undefined,
                    pages: pages ? Number(pages) : undefined,
                    genre,
                }),
            });

            const data = await res.json();

            if (!res.ok || data.status !== "ok") {
                throw new Error(data.error || "Failed to add book");
            }

            const newBook = data.data.book;
            setBooks((prev) => [newBook, ...prev]);

            setTitle("");
            setAuthor("");
            setYear("");
            setPages("");
            setGenre("");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteBook = async (id) => {
        setError("");
        try {
            const res = await fetch(`${API_URL}/api/books/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (!res.ok || data.status !== "ok") {
                throw new Error(data.error || "Failed to delete book");
            }

            setBooks((prev) => prev.filter((b) => b._id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="page library-page">
            <h2>Your Library</h2>

            <form className="book-form" onSubmit={handleAddBook}>
                <h3>Add a new book</h3>
                {error && <p className="error-text">{error}</p>}

                <div className="book-form-grid">
                    <label>
                        Title
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Author
                        <input
                            type="text"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Year
                        <input
                            type="number"
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            min="0"
                        />
                    </label>

                    <label>
                        Pages
                        <input
                            type="number"
                            value={pages}
                            onChange={(e) => setPages(e.target.value)}
                            min="1"
                        />
                    </label>

                    <label>
                        Genre
                        <input
                            type="text"
                            value={genre}
                            onChange={(e) => setGenre(e.target.value)}
                        />
                    </label>
                </div>

                <button type="submit">Add Book</button>
            </form>

            <hr style={{ margin: "1.5rem 0", borderColor: "#334155" }} />

            {loading ? (
                <p>Loading books...</p>
            ) : books.length === 0 ? (
                <p>You don't have any books yet. Add one above!</p>
            ) : (
                <div className="book-list">
                    {books.map((book) => (
                        <BookCard key={book._id} book={book} onDelete={handleDeleteBook} />
                    ))}
                </div>
            )}
        </div>
    );
}
