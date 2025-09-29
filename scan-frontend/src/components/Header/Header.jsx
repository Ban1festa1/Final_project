import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../store/auth.jsx";
import logo from "../../assets/Scan_logo.svg";
import userPic from "../../assets/user.png";
import "./Header.css";

export default function Header() {
  const { isAuth, user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="header">
      <div className="container header__row">
        <Link to="/" className="header__brand">
          <img src={logo} alt="СКАН" className="header__logo" />
        </Link>

        <nav className="header__nav">
          <NavLink to="/" end className="header__link">Главная</NavLink>
          <NavLink to="/tariffs" className="header__link">Тарифы</NavLink>
          <NavLink to="/faq" className="header__link">FAQ</NavLink>
        </nav>

        <div className="header__right">
          {isAuth ? (
            <>
              <div className="header__limits">
                <div className="header__limits-top">
                  Использовано компаний <span className="header__num header__num--black">34</span>
                </div>
                <div className="header__limits-bottom">
                  Лимит по компаниям <span className="header__num header__num--green">100</span>
                </div>
              </div>

              <div className="header__profile">
                <div className="header__usertext">
                  <div className="header__name">{user?.name || "Пользователь"}</div>
                  <button type="button" className="header__logout" onClick={onLogout}>
                    Выйти
                  </button>
                </div>
                <img src={userPic} alt="Аватар" className="header__avatar" />
              </div>
            </>
          ) : (
            <div className="header__auth">
              <Link to="/register" className="header__register">Зарегистрироваться</Link>
              <span className="header__divider" />
              <Link to="/login" className="header__login">Войти</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
