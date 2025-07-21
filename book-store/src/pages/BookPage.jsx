import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useBookContext } from "../context/BookContext";

const BookPage = () => {
  const { isbn13 } = useParams();
  const [book, setBook] = useState(null);
  const { addToBookmarks, addToCart } = useBookContext();

  useEffect(() => {
    axios.get(`https://api.itbook.store/1.0/books/${isbn13}`)
      .then((res) => setBook(res.data));
  }, [isbn13]);

  if (!book) return <div>Загрузка...</div>;

  return (
    <div>
      <h1>{book.title}</h1>
      <img src={book.image} alt={book.title} />
      <p>{book.subtitle}</p>
      <p><strong>Цена:</strong> {book.price}</p>
      <p>{book.desc}</p>

      <button onClick={() => addToBookmarks(book)}>🔖 В закладки</button>
      <button onClick={() => addToCart(book)}>🛒 В корзину</button>
    </div>
  );
};

export default BookPage;