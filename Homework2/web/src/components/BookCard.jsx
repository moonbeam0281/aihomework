export default function BookCard({ book, onDelete }) {
    const { _id, title, author, year, pages, genre } = book;

    const handleDeleteClick = () => {
        if (window.confirm(`Delete "${title}" by ${author}?`)) {
            onDelete(_id);
        }
    };

    return (
        <div className="book-card">
            <div className="book-main">
                <h3 className="book-title">{title}</h3>
                <p className="book-author">by {author}</p>
            </div>

            <div className="book-meta">
                {genre && <span className="book-tag">{genre}</span>}
                {year && <span className="book-tag">Year: {year}</span>}
                {pages && <span className="book-tag">{pages} pages</span>}
            </div>

            <div className="book-actions">
                <button className="btn-delete" onClick={handleDeleteClick}>
                    Delete
                </button>
            </div>
        </div>
    );
}
