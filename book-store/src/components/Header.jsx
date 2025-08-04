import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const bookmarks = useSelector((state) => state.bookmarks.items || []);
  const cart = useSelector((state) => state.cart.items || []);
  const user = useSelector((state) => state.auth.user);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="header">
      <Link to="/" className="logo">📚</Link>
      <button className="menu-button" onClick={toggleMenu}>☰</button>
      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link to="/bookmarks" onClick={() => setMenuOpen(false)}>
          🔖 Закладки ({bookmarks.length})
        </Link>
        <Link to="/cart" onClick={() => setMenuOpen(false)}>
          🛒 Корзина ({cart.length})
        </Link>
        <Link to="/login" onClick={() => setMenuOpen(false)}>
          {user?.username || "🔐 Войти"}
        </Link>
      </nav>
    </header>
  );
};

export default Header;
