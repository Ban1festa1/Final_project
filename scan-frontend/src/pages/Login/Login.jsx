import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/auth.jsx";
import "./Login.css";

import lockIcon from "../../assets/lock.svg";
import peopleImg from "../../assets/illustration_lock.png";

const phoneMask =
  /^\+7\s?\d{3}\s?\d{3}\s?\d{2}\s?\d{2}$|^7\d{10}$|^8\d{10}$/;

export default function Login() {
  const navigate = useNavigate();
  const auth = useAuth();

  const [tab, setTab] = useState("login");
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState({ phone: "", pass: "" });

  const canSubmit = useMemo(
    () => phoneMask.test(phone.trim()) && pass.trim().length >= 5,
    [phone, pass]
  );

  function validate() {
    const e = { phone: "", pass: "" };
    if (!phoneMask.test(phone.trim())) e.phone = "Введите корректные данные";
    if (pass.trim().length < 5) e.pass = "Минимум 5 символов";
    setErrors(e);
    return !e.phone && !e.pass;
  }

  function onSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;

    const okPhone = "+7 912 653 21 42";
    const okPass = "password";

    if (phone.replace(/\s/g, "") !== okPhone.replace(/\s/g, "")) {
      setErrors({ phone: "Введите корректные данные", pass: "" });
      return;
    }
    if (pass !== okPass) {
      setErrors({ phone: "", pass: "Неправильный пароль" });
      return;
    }

    auth.login({ name: "Алексей А.", phone: okPhone });

    navigate("/", { replace: true });
  }

  return (
    <section className="login">
      <div className="container login__row">
        <div className="login__left">
          <h1 className="login__title">
            ДЛЯ ОФОРМЛЕНИЯ ПОДПИСКИ НА ТАРИФ, НЕОБХОДИМО
            <br /> АВТОРИЗОВАТЬСЯ.
          </h1>
          <img
            src={peopleImg}
            alt="Люди с ключом"
            className="login__illustration"
          />
        </div>

        <div className="login__card">
          <img src={lockIcon} alt="" className="login__lock" />

          <div className="login__tabs">
            <button
              className={`login__tab ${tab === "login" ? "is-active" : ""}`}
              onClick={() => setTab("login")}
              type="button"
            >
              Войти
            </button>
            <button
              className={`login__tab ${tab === "register" ? "is-active" : ""}`}
              onClick={() => setTab("register")}
              type="button"
            >
              Зарегистрироваться
            </button>
          </div>

          {tab === "login" ? (
            <form className="login__form" onSubmit={onSubmit} noValidate>
              <label className="login__label">
                Логин или номер телефона:
                <input
                  type="text"
                  className={`login__input ${errors.phone ? "is-error" : ""}`}
                  placeholder="+7 912 653 21 42"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onBlur={validate}
                />
                {errors.phone && (
                  <span className="login__error">{errors.phone}</span>
                )}
              </label>

              <label className="login__label">
                Пароль:
                <input
                  type="password"
                  className={`login__input ${errors.pass ? "is-error" : ""}`}
                  placeholder="Введите пароль"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  onBlur={validate}
                />
                {errors.pass && (
                  <span className="login__error">{errors.pass}</span>
                )}
              </label>

              <button type="submit" className="login__btn" disabled={!canSubmit}>
                Войти
              </button>

              <a href="#" className="login__restore">
                Восстановить пароль
              </a>

              <div className="login__socials">
                <button type="button" className="login__social">Google</button>
                <button type="button" className="login__social">Facebook</button>
                <button type="button" className="login__social">Яндекс</button>
              </div>
            </form>
          ) : (
            <div style={{ padding: "8px 0", color: "#6b6b6b" }}>
              Заглушка регистрации.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
