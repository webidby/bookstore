import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const BookmarksPage = () => {
  const bookmarks = useSelector((state) => state.bookmarks);

  if (bookmarks.length === 0) return <p>Нет закладок</p>;

  return (
    <div>
      <h2>Закладки</h2>
      <ul>
        {bookmarks.map((book) => (
          <li key={book.isbn13}>
            <Link to={`/book/${book.isbn13}`}>{book.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookmarksPage;