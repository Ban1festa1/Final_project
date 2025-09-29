import "./Footer.css";
import footerLogo from "../../assets/Scan_logo_footer.svg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div className="footer__brand">
          <img className="footer__logo" src={footerLogo} alt="СКАН" />
        </div>

        <address className="footer__contacts">
          <div>г. Москва, Цветной б-р, 40</div>
          <div>+7 495 771 21 11</div>
          <div>info@scan.ru</div>
          <div className="footer__copy">Copyright, 2022</div>
        </address>
      </div>
    </footer>
  );
}
