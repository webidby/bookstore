import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import BookPage from "./pages/BookPage";

const App = () => {
  return (
    <Router>
      <Header />
      <main style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book/:isbn13" element={<BookPage />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;