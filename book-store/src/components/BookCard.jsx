import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addBookmark, removeBookmark } from "../store/bookmarksSlice";
import { addToCart, removeFromCart } from "../store/cartSlice";
import "./BookCard.css";

const BookCard = ({ book }) => {
  const dispatch = useDispatch();
  const bookmarks = useSelector((state) => state.bookmarks.items);
  const cart = useSelector((state) => state.cart.items);

  const isBookmarked = bookmarks.includes(book.isbn13);
  const isInCart = cart.includes(book.isbn13);

  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.subtitle}</p>
      <Link to={`/book/${book.isbn13}`}>Подробнее</Link>
      <div className="actions">
        <button onClick={() => {
          isBookmarked
            ? dispatch(removeBookmark(book.isbn13))
            : dispatch(addBookmark(book.isbn13));
        }}>
          {isBookmarked ? "Удалить из закладок" : "🔖"}
        </button>
        <button onClick={() => {
          isInCart
            ? dispatch(removeFromCart(book.isbn13))
            : dispatch(addToCart(book.isbn13));
        }}>
          {isInCart ? "Удалить из корзины" : "🛒"}
        </button>
      </div>
    </div>
  );
};

export default BookCard;
