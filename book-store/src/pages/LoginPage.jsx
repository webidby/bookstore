import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../redux/authSlice";

const LoginPage = () => {
  const dispatch = useDispatch();
  const { isAuth, user } = useSelector((state) => state.auth);

  const handleLogin = () => dispatch(login("test_user"));
  const handleLogout = () => dispatch(logout());

  return (
    <div>
      <h2>Авторизация</h2>
      {isAuth ? (
        <>
          <p>Вы вошли как: {user.username}</p>
          <button onClick={handleLogout}>Выйти</button>
        </>
      ) : (
        <button onClick={handleLogin}>Войти</button>
      )}
    </div>
  );
};

export default LoginPage;