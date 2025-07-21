import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user } = useAuth();

  return (
    <header style={{ padding: "1rem", background: "#eee" }}>
      <nav>
        <Link to="/">🏠 Главная</Link> |{" "}
        <Link to="/bookmarks">🔖 Закладки</Link> |{" "}
        <Link to="/cart">🛒 Корзина</Link> |{" "}
        <Link to="/login">🔐 {user ? user.username : "Войти"}</Link>
      </nav>
    </header>
  );
};

export default Header;