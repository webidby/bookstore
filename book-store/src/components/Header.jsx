import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const bookmarks = useSelector((state) => state.bookmarks.items || []);
  const cart = useSelector((state) => state.cart.items || []);
  const user = useSelector((state) => state.auth.user);

  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem",
      backgroundColor: "#333",
      color: "#fff"
    }}>
      <Link to="/" style={{ textDecoration: "none", color: "#fff", fontSize: "1.5rem" }}>📚 Book Store</Link>
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link to="/bookmarks" style={{ color: "#fff" }}>🔖 Закладки ({bookmarks.length})</Link>
        <Link to="/cart" style={{ color: "#fff" }}>🛒 Корзина ({cart.length})</Link>
        <Link to="/login" style={{ color: "#fff" }}>
          {user && typeof user === "object" && typeof user.username === "string"
            ? user.username
            : "🔐 Войти"}
        </Link>
      </nav>
    </header>
  );
};

export default Header;
