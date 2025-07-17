import { useEffect, useState } from "react";
import { getNewBooks } from "../api/bookAPI";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getNewBooks().then((res) => setBooks(res.data.books));
  }, []);

  return (
    <div>
      <h1>📚 Новые релизы</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {books.map((book) => (
          <div key={book.isbn13} style={{ border: "1px solid #ccc", padding: "1rem", width: "200px" }}>
            <img src={book.image} alt={book.title} style={{ maxWidth: "100%" }} />
            <h3>{book.title}</h3>
            <Link to={`/book/${book.isbn13}`}>Подробнее</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;