import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom"; 
import "./Search.css";

import illu from "../../assets/illustration_loops.png";
import doc from "../../assets/Document.svg";
import folders from "../../assets/Folders.svg";

const inn10 = /^\d{10}$/;

export default function Search() {
  const [inn, setInn] = useState("");
  const [tone, setTone] = useState("any");
  const [limit, setLimit] = useState("");
  const [dateStart, setDateStart] = useState("");
  const [dateEnd, setDateEnd] = useState("");
  const [flags, setFlags] = useState({
    fullness: true,
    business: true,
    mainRole: true,
    riskOnly: false,   
    techNews: false,     
    announcements: true,
    digests: false,
  });

  const nav = useNavigate(); 

  const today = new Date().toISOString().slice(0, 10);

  const valid = useMemo(() => {
    const okInn = inn10.test(inn);
    const okLimit = !limit || (+limit >= 1 && +limit <= 1000);
    const okDates =
      (!dateStart && !dateEnd) ||
      (dateStart &&
        dateEnd &&
        dateStart <= dateEnd &&
        dateStart <= today &&
        dateEnd <= today);
    return okInn && okLimit && okDates;
  }, [inn, limit, dateStart, dateEnd, today]);

  function submit(e) {
    e.preventDefault();
    if (!valid) return;

    const payload = {
      inn,
      tone,
      limit: +limit || 100,
      dateStart,
      dateEnd,
      flags,
    };

    nav("/results", { state: { payload } });
  }

  return (
    <section className="search">
      <div className="container search__wrap">
        <div className="search__text">
          <h1 className="search__title">
            НАЙДИТЕ НЕОБХОДИМЫЕ <br /> ДАННЫЕ В ПАРУ КЛИКОВ.
          </h1>
          <p className="search__subtitle">
            Задайте параметры поиска. <br />
            Чем больше заполните, тем точнее поиск
          </p>
        </div>

        <img className="search__doc" src={doc} alt="Документ" />
        <img className="search__folders" src={folders} alt="Папки" />

        <div className="search__grid">
          <div className="search__card">
            <form className="search__form" onSubmit={submit} noValidate>
              <div className="search__cols">
                <div className="search__col">
                  <label className="field">
                    <span className="field__label">
                      ИНН компании <b className="req">*</b>
                    </span>
                    <input
                      className={`input ${inn && !inn10.test(inn) ? "is-error" : ""}`}
                      placeholder="10 цифр"
                      value={inn}
                      inputMode="numeric"
                      onChange={(e) =>
                        setInn(e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                    />
                    {inn && !inn10.test(inn) && (
                      <span className="field__error">Введите 10 цифр</span>
                    )}
                  </label>

                  <label className="field">
                    <span className="field__label">Тональность</span>
                    <div className="select">
                      <select
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        aria-label="Тональность"
                      >
                        <option value="any">Любая</option>
                        <option value="positive">Позитивная</option>
                        <option value="negative">Негативная</option>
                      </select>
                    </div>
                  </label>

                  <label className="field">
                    <span className="field__label">Количество документов в выдаче</span>
                    <input
                      className={`input ${limit && (+limit < 1 || +limit > 1000) ? "is-error" : ""
                        }`}
                      placeholder="От 1 до 1000"
                      inputMode="numeric"
                      value={limit}
                      onChange={(e) =>
                        setLimit(e.target.value.replace(/\D/g, "").slice(0, 4))
                      }
                    />
                    {limit && (+limit < 1 || +limit > 1000) && (
                      <span className="field__error">Диапазон 1–1000</span>
                    )}
                  </label>

                  <div className="dates">
                    <label className="field">
                      <span className="field__label">Дата начала</span>
                      <input
                        type="date"
                        className="input"
                        max={today}               // ⬅️
                        value={dateStart}
                        onChange={(e) => setDateStart(e.target.value)}
                      />
                    </label>

                    <label className="field">
                      <span className="field__label">Дата конца</span>
                      <input
                        type="date"
                        className={`input ${dateStart && dateEnd && dateEnd < dateStart ? "is-error" : ""
                          }`}
                        max={today}               // ⬅️
                        value={dateEnd}
                        onChange={(e) => setDateEnd(e.target.value)}
                      />
                    </label>
                  </div>
                </div>

                <div className="search__col">
                  <Check
                    label="Признак максимальной полноты"
                    checked={flags.fullness}
                    onChange={(v) => setFlags({ ...flags, fullness: v })}
                  />
                  <Check
                    label="Упоминания в бизнес-контексте"
                    checked={flags.business}
                    onChange={(v) => setFlags({ ...flags, business: v })}
                  />
                  <Check
                    label="Главная роль в публикации"
                    checked={flags.mainRole}
                    onChange={(v) => setFlags({ ...flags, mainRole: v })}
                  />
                  <Check label="Публикации только с риск-факторами" disabled />
                  <Check label="Включать технические новости рынков" disabled />
                  <Check
                    label="Включать анонсы и календари"
                    checked={flags.announcements}
                    onChange={(v) => setFlags({ ...flags, announcements: v })}
                  />
                  <Check
                    label="Включать сводки новостей"
                    checked={flags.digests}
                    onChange={(v) => setFlags({ ...flags, digests: v })}
                  />
                </div>
              </div>

              <p className="search__hint">* Обязательные к заполнению поля</p>

              <button className="search__btn" type="submit" disabled={!valid}>
                Поиск
              </button>
            </form>
          </div>

          <div className="search__illu">
            <img src={illu} alt="Иллюстрация" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Check({ label, checked, onChange, disabled }) {
  return (
    <label className={`check ${disabled ? "is-disabled" : ""}`}>
      <input
        type="checkbox"
        checked={!!checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span />
      {label}
    </label>
  );
}
