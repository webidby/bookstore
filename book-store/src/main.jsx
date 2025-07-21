import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BookProvider } from "./context/BookContext";
import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <BookProvider>
        <App />
      </BookProvider>
    </AuthProvider>
  </React.StrictMode>
);