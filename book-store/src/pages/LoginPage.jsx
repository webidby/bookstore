import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../store/authSlice";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [usernameInput, setUsernameInput] = useState("");
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    const trimmed = usernameInput.trim();
    if (trimmed) {
      dispatch(login({ username: trimmed }));
      navigate("/");
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  if (user && typeof user === "object" && typeof user.username === "string") {
    return (
      <div style={{ padding: "1rem" }}>
        <h2>Вы вошли как {user.username}</h2>
        <button onClick={handleLogout}>Выйти</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Вход</h2>
      <input
        type="text"
        placeholder="Введите имя пользователя"
        value={usernameInput}
        onChange={(e) => setUsernameInput(e.target.value)}
      />
      <button onClick={handleLogin} style={{ marginLeft: "0.5rem" }}>
        Войти
      </button>
    </div>
  );
};

export default LoginPage;
