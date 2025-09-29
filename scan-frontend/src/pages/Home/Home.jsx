import "./Home.css";
import mainImg from "../../assets/main.png";
import illustration from "../../assets/illustration.png";

import Features from "../../components/Features/Features";
import Tariffs from "../../components/Tariffs/Tariffs";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/auth.jsx";

export default function Home() {
  const nav = useNavigate();
  const { isAuth } = useAuth();

  function goSearch() {
    if (isAuth) nav("/search");
    else nav("/login");
  }

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <h1 className="hero__title">
              СЕРВИС ПО ПОИСКУ <br />
              ПУБЛИКАЦИЙ <br />
              О КОМПАНИИ <br />
              ПО ЕГО ИНН
            </h1>

            <p className="hero__subtitle">
              Комплексный анализ публикаций, получение данных <br />
              в формате PDF на электронную почту.
            </p>

            <button className="hero__cta" onClick={goSearch}>
              Запросить данные
            </button>
          </div>

          <div className="hero__image-wrap">
            <img
              className="hero__image"
              src={mainImg}
              alt="Иллюстрация сервиса"
            />
          </div>
        </div>
      </section>

      <Features />

      <section className="illustration">
        <div className="container">
          <img
            className="illustration__img"
            src={illustration}
            alt="Мужчина с галочкой"
          />
        </div>
      </section>

      <Tariffs />
    </>
  );
}
