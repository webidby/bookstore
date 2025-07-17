import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getBookByIsbn } from "../api/bookAPI";

const BookPage = () => {
  const { isbn13 } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    getBookByIsbn(isbn13).then((res) => setBook(res.data));
  }, [isbn13]);

  if (!book) return <div>Загрузка...</div>;

  return (
    <div>
      <h1>{book.title}</h1>
      <img src={book.image} alt={book.title} />
      <p>{book.subtitle}</p>
      <p><strong>Цена:</strong> {book.price}</p>
      <p><strong>Описание:</strong> {book.desc}</p>
      <a href={book.url} target="_blank" rel="noreferrer">Перейти к книге</a>
    </div>
  );
};

export default BookPage;