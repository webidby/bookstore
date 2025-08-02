import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const BookDetailsPage = () => {
  const { isbn13 } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://api.itbook.store/1.0/books/${isbn13}`)
      .then((res) => setBook(res.data))
      .catch(() => setBook(null))
      .finally(() => setLoading(false));
  }, [isbn13]);

  if (loading) return <p>Загрузка...</p>;
  if (!book) return <p>Книга не найдена</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h1>{book.title}</h1>
      <p>{book.subtitle}</p>
      <img src={book.image} alt={book.title} style={{ maxWidth: "200px" }} />
      <p><strong>Цена:</strong> {book.price}</p>
      <p><strong>Автор:</strong> {book.authors}</p>
      <p><strong>Описание:</strong> {book.desc}</p>
      <a href={book.url} target="_blank" rel="noopener noreferrer">Открыть на itbook.store</a>
    </div>
  );
};

export default BookDetailsPage;
