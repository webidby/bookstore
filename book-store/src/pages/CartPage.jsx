import { useBookContext } from "../context/BookContext";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { cart, removeFromCart } = useBookContext();

  return (
    <div>
      <h1>🛒 Корзина</h1>
      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <ul>
          {cart.map((book) => (
            <li key={book.isbn13}>
              <Link to={`/book/${book.isbn13}`}>{book.title}</Link>
              <button onClick={() => removeFromCart(book.isbn13)}>Удалить</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CartPage;