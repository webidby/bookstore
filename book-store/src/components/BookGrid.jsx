import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "./BookCard";
import "./BookGrid.css";

const BookGrid = ({ isbnList }) => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true);
            setError(null);
            try {
                const promises = isbnList.map((isbn) =>
                    axios.get(`https://api.itbook.store/1.0/books/${isbn}`).then(res => res.data)
                );
                const results = await Promise.all(promises);
                setBooks(results);
            } catch (err) {
                setError("Ошибка загрузки книг");
                setBooks([]);
            } finally {
                setLoading(false);
            }
        };

        if (isbnList.length > 0) fetchBooks();
        else setBooks([]);
    }, [isbnList]);

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p>{error}</p>;
    if (isbnList.length === 0) return <p>Нет книг</p>;

    return (
        <div className="book-grid">
            {books.map((book) => (
                <BookCard key={book.isbn13} book={book} />
            ))}
        </div>
    );
};

export default BookGrid;
