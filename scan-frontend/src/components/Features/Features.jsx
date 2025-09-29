import "./Features.css";
import feature1 from "../../assets/feature1.svg";
import feature2 from "../../assets/feature2.svg";
import feature3 from "../../assets/feature3.svg";

export default function Features() {
  const items = [
    {
      icon: feature1,
      text: "Высокая и оперативная скорость обработки заявки",
    },
    {
      icon: feature2,
      text: "Огромная комплексная база данных, обеспечивающая объективный ответ на запрос",
    },
    {
      icon: feature3,
      text: "Защита конфиденциальных сведений, не подлежащих разглашению по федеральному законодательству",
    },
  ];

  return (
    <section className="features">
      <div className="container">
        <h2 className="features__title">ПОЧЕМУ ИМЕННО МЫ</h2>

        <div className="features__carousel">
          <button className="features__arrow features__arrow--left">‹</button>

          <div className="features__list">
            {items.map((item, i) => (
              <div className="features__card" key={i}>
                <img
                  src={item.icon}
                  alt=""
                  className="features__icon"
                />
                <p className="features__text">{item.text}</p>
              </div>
            ))}
          </div>

          <button className="features__arrow features__arrow--right">›</button>
        </div>
      </div>
    </section>
  );
}
