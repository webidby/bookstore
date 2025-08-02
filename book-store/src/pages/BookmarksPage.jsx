import { useSelector } from "react-redux";
import BookGrid from "../components/BookGrid";

const BookmarksPage = () => {
  const bookmarks = useSelector((state) => state.bookmarks.items);

  return (
    <div>
      <h1>Закладки</h1>
      <BookGrid isbnList={bookmarks} />
    </div>
  );
};

export default BookmarksPage;
