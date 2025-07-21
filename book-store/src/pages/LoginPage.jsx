import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const LoginPage = () => {
  const { user, login, logout } = useAuth();
  const [input, setInput] = useState("");

  return (
    <div>
      <h2>Авторизация</h2>
      {user ? (
        <>
          <p>Привет, {user.username}</p>
          <button onClick={logout}>Выйти</button>
        </>
      ) : (
        <>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Имя пользователя"
          />
          <button onClick={() => login(input.trim())}>Войти</button>
        </>
      )}
    </div>
  );
};

export default LoginPage;