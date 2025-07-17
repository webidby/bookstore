import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../redux/cartSlice";

const CartPage = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Корзина</h2>
      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <ul>
            {cart.map((book) => (
              <li key={book.isbn13}>
                {book.title}
                <button onClick={() => dispatch(removeFromCart(book.isbn13))}>Удалить</button>
              </li>
            ))}
          </ul>
          <button onClick={() => dispatch(clearCart())}>Очистить корзину</button>
        </>
      )}
    </div>
  );
};

export default CartPage;