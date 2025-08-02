import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";

const HomePage = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get("https://api.itbook.store/1.0/new")
      .then((res) => {
        setBooks(res.data.books);
      })
      .catch((err) => {
        console.error("Ошибка при загрузке книг:", err);
      });
  }, []);

  return (
    <div>
      <h1>Новые книги</h1>
      {books.length === 0 ? (
        <p>Книги не найдены</p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "55px",
          padding: "1rem"
        }}>
          {books.map((book) => (
            <BookCard key={book.isbn13} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
