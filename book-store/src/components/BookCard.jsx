import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addBookmark, removeBookmark } from "../store/bookmarksSlice";
import { addToCart, removeFromCart } from "../store/cartSlice";

const BookCard = ({ book }) => {
  const dispatch = useDispatch();
  const bookmarks = useSelector((state) => state.bookmarks.items);
  const cart = useSelector((state) => state.cart.items);

  const isBookmarked = bookmarks.includes(book.isbn13);
  const isInCart = cart.includes(book.isbn13);

  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "1rem",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      backgroundColor: "#f9f9f9",
      height: "100%",
      gap: "0.5rem"
    }}>
      <img src={book.image} alt={book.title} style={{ width: "100px" }} />
      <h3 style={{ fontSize: "1rem", textAlign: "center" }}>{book.title}</h3>
      <p style={{ fontSize: "0.9rem", textAlign: "center", flexGrow: 1 }}>{book.subtitle}</p>
      <Link to={`/book/${book.isbn13}`} style={{ color: "blue" }}>Подробнее</Link>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
        <button onClick={() => {
          isBookmarked
            ? dispatch(removeBookmark(book.isbn13))
            : dispatch(addBookmark(book.isbn13));
        }}>
          {isBookmarked ? "Удалить из закладок" : "В закладки 🔖"}
        </button>
        <button onClick={() => {
          isInCart
            ? dispatch(removeFromCart(book.isbn13))
            : dispatch(addToCart(book.isbn13));
        }}>
          {isInCart ? "Удалить из корзины" : "В корзину 🛒"}
        </button>
      </div>
    </div>
  );
};

export default BookCard;
