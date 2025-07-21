import { useBookContext } from "../context/BookContext";
import { Link } from "react-router-dom";

const BookmarksPage = () => {
  const { bookmarks, removeFromBookmarks } = useBookContext();

  return (
    <div>
      <h1>🔖 Закладки</h1>
      {bookmarks.length === 0 ? (
        <p>Нет закладок</p>
      ) : (
        <ul>
          {bookmarks.map((book) => (
            <li key={book.isbn13}>
              <Link to={`/book/${book.isbn13}`}>{book.title}</Link>
              <button onClick={() => removeFromBookmarks(book.isbn13)}>Удалить</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BookmarksPage;