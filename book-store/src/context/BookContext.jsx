import { createContext, useContext, useState, useEffect } from "react";

const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedBookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setBookmarks(savedBookmarks);
    setCart(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToBookmarks = (book) => {
    if (!bookmarks.find((b) => b.isbn13 === book.isbn13)) {
      setBookmarks([...bookmarks, book]);
    }
  };

  const removeFromBookmarks = (isbn13) => {
    setBookmarks(bookmarks.filter((b) => b.isbn13 !== isbn13));
  };

  const addToCart = (book) => {
    if (!cart.find((b) => b.isbn13 === book.isbn13)) {
      setCart([...cart, book]);
    }
  };

  const removeFromCart = (isbn13) => {
    setCart(cart.filter((b) => b.isbn13 !== isbn13));
  };

  return (
    <BookContext.Provider
      value={{
        bookmarks,
        addToBookmarks,
        removeFromBookmarks,
        cart,
        addToCart,
        removeFromCart,
      }}
    >
      {children}
    </BookContext.Provider>
  );
};

export const useBookContext = () => useContext(BookContext);