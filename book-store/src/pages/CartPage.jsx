import { useSelector } from "react-redux";
import BookGrid from "../components/BookGrid";

const CartPage = () => {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div>
      <h1>Корзина</h1>
      <BookGrid isbnList={cartItems} />
    </div>
  );
};

export default CartPage;
