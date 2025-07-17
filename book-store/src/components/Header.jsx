import { Link } from "react-router-dom";

const Header = () => (
  <header style={{ padding: "1rem", background: "#eee" }}>
    <nav>
      <Link to="/">🏠 Главная</Link>{" | "}
      <Link to="/bookmarks">🔖 Закладки</Link>{" | "}
      <Link to="/cart">🛒 Корзина</Link>{" | "}
      <Link to="/login">🔐 Войти</Link>
    </nav>
  </header>
);

export default Header;