import { useEffect, useRef, useState } from "react";
import "./Results.css";

import resultsHero from "../../assets/results_hero.png";
import doc1 from "../../assets/doc_card_1.png";
import doc2 from "../../assets/doc_card_2.png";

export default function Results() {
  const [loading, setLoading] = useState(true);

  const vpRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const buckets = [
    { key: "2021-09-10", period: "10.09.2021", total: 5, risk: 0 },
    { key: "2021-09-13", period: "13.09.2021", total: 2, risk: 0 },
    { key: "2021-09-17", period: "17.09.2021", total: 6, risk: 0 },
    { key: "2021-09-20", period: "20.09.2021", total: 8, risk: 2 },
    { key: "2021-10-12", period: "12.10.2021", total: 1, risk: 0 },
    { key: "2021-10-15", period: "15.10.2021", total: 10, risk: 2 },
    { key: "2021-10-16", period: "16.10.2021", total: 4, risk: 0 },
    { key: "2021-10-17", period: "17.10.2021", total: 3, risk: 0 },
  ];

  const docs = [
    {
      id: 1,
      date: "13.09.2021",
      source: "Комсомольская правда KP.RU",
      title: "Скиллфактори – лучшая онлайн-школа для будущих айтишников",
      tag: "Технические новости",
      img: doc1,
      text:
        "СкиллFactory — школа для всех, кто хочет изменить свою карьеру и жизнь. С 2016 года обучение прошло 20 000+ человек из 40 стран и 4 континентов, самому взрослому студенту сейчас 86 лет. Выпускники работают в Сбере, Cisco, Bayer, Nvidia, МТС, Ростелекоме, Mail.ru, Яндексе, Озон и других топовых компаниях.",
      words: "2 543 слова",
    },
    {
      id: 2,
      date: "15.10.2021",
      source: "VC.RU",
      title:
        "Работа в Data Science в 2022 году: тренды, навыки и обзор специализаций",
      tag: "Технические новости",
      img: doc2,
      text:
        "Data Scientist — это специалист, который работает с большими массивами данных, чтобы с их помощью решить задачи бизнеса. Простая линейная регрессия, нелинейные методы, глубокое обучение — всё это инструменты для извлечения пользы из данных.",
      words: "3 233 слова",
    },
  ];

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const vp = vpRef.current;
    if (!vp) return;

    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = vp;
      setCanLeft(scrollLeft > 0);
      setCanRight(scrollLeft + clientWidth < scrollWidth - 1);
    };

    update();
    vp.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      vp.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [loading]);

  const scrollCols = (dir) => {
    const vp = vpRef.current;
    if (!vp) return;
    const cell = vp.querySelector(".hist__cell");
    const step = cell ? cell.getBoundingClientRect().width : 140;
    vp.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="results">
      <div className="container">
        <div className="res-hero">
          <div>
            <h1 className="res-hero__title">ИЩЕМ. СКОРО БУДУТ РЕЗУЛЬТАТЫ</h1>
            <p className="res-hero__lead">
              Поиск может занять некоторое время, просим сохранять терпение.
            </p>
          </div>
          <img className="res-hero__img" src={resultsHero} alt="" />
        </div>

        <div className="hist">
          <h2 className="hist__title">ОБЩАЯ СВОДКА</h2>
          <div className="hist__hint">Найдено 4 221 вариантов</div>

          <div className="hist__bar">
            <div className="hist__tabs">
              <div className="hist__tab">Период</div>
              <div className="hist__tab">Всего</div>
              <div className="hist__tab">Риски</div>
            </div>

            {loading ? (
              <div className="hist__loading">
                <div className="hist__spinner" />
                Загружаем данные
              </div>
            ) : (
              <div className="hist__viewport" ref={vpRef}>
                <div className="hist__row">
                  {buckets.map((b) => (
                    <div className="hist__cell" key={b.key}>
                      <div className="hist__period">{b.period}</div>
                      <div className="hist__num">{b.total}</div>
                      <div className="hist__num">{b.risk}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              className="hist__nav hist__nav--left"
              onClick={() => scrollCols(-1)}
              disabled={!canLeft}
              aria-label="Назад"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <path
                  d="M6 2 3.5 5 6 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              className="hist__nav hist__nav--right"
              onClick={() => scrollCols(1)}
              disabled={!canRight}
              aria-label="Вперёд"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <path
                  d="M4 2 6.5 5 4 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="docs">
          <h3 className="docs__title">СПИСОК ДОКУМЕНТОВ</h3>

          <div className="docs__grid">
            {docs.map((d) => (
              <article className="doc-card" key={d.id}>
                <div className="doc-card__meta">
                  <span>{d.date}</span>
                  <a href="#" target="_blank" rel="noreferrer">
                    {d.source}
                  </a>
                </div>

                <h4 className="doc-card__title">{d.title}</h4>

                <span className="doc-card__tag">{d.tag}</span>
                <img className="doc-card__img" src={d.img} alt="" />

                <p className="doc-card__text">{d.text}</p>

                <div className="doc-card__footer">
                  <button className="doc-card__btn">Читать в источнике</button>
                  <span className="doc-card__words">{d.words}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="docs__more">
            <button>Показать больше</button>
          </div>
        </div>
      </div>
    </section>
  );
}
