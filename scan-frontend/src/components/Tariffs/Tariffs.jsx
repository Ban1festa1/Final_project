import "./Tariffs.css";
import picBeginner from "../../assets/tariff-beginner.svg";
import picPro from "../../assets/tariff-pro.svg";
import picBusiness from "../../assets/tariff-business.svg";

const data = [
  {
    id: "beginner",
    headColor: "#FFB64F",
    title: "Beginner",
    sub: "Для небольшого исследования",
    price: "799 ₽",
    old: "1 200 ₽",
    per: "или 150 ₽/мес. при рассрочке на 24 мес.",
    list: ["Безлимитная история запросов", "Безопасная сделка", "Поддержка 24/7"],
    ctaText: "Перейти в личный кабинет",
    ctaKind: "ghost",
    badge: "Текущий тариф",
    icon: picBeginner,
  },
  {
    id: "pro",
    headColor: "#7CE3E1",
    title: "Pro",
    sub: "Для HR и фрилансеров",
    price: "1 299 ₽",
    old: "2 600 ₽",
    per: "или 279 ₽/мес. при рассрочке на 24 мес.",
    list: ["Все пункты тарифа Beginner", "Экспорт истории", "Рекомендации по приоритетам"],
    ctaText: "Подробнее",
    ctaKind: "primary",
    icon: picPro,
  },
  {
    id: "business",
    headColor: "#000000",
    title: "Business",
    sub: "Для корпоративных клиентов",
    price: "2 379 ₽",
    old: "3 700 ₽",
    per: "",
    list: ["Все пункты тарифа Pro", "Безлимитное количество запросов", "Приоритетная поддержка"],
    ctaText: "Подробнее",
    ctaKind: "primary",
    icon: picBusiness,
  },
];

export default function Tariffs() {
  return (
    <section className="tariffs">
      <div className="container">
        <h2 className="tariffs__title">НАШИ ТАРИФЫ</h2>

        <div className="tariffs__grid">
          {data.map((t) => (
            <article
              key={t.id}
              className={`tariff ${t.id === "business" ? "is-dark" : ""}`}
            >
              <div className="tariff__head" style={{ background: t.headColor }}>
                <h3 className="tariff__name">{t.title}</h3>
                <p className="tariff__sub">{t.sub}</p>
                <img className="tariff__pic" src={t.icon} alt="" />
              </div>

              <div className="tariff__body">
                {t.badge && <span className="tariff__badge">{t.badge}</span>}

                <div className="tariff__prices">
                  <span className="tariff__price">{t.price}</span>
                  {t.old && <s className="tariff__old">{t.old}</s>}
                </div>

                {t.per && <p className="tariff__per">{t.per}</p>}

                <div className="tariff__list">
                  {t.list.map((li, i) => (
                    <div key={i} className="tariff__li">
                      {li}
                    </div>
                  ))}
                </div>

                <div className="tariff__btn-wrap">
                  <button
                    className={`tariff__btn ${t.ctaKind === "primary" ? "is-primary" : "is-ghost"
                      }`}
                  >
                    {t.ctaText}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
