import React from "react";
import visaLogo from "../assets/logo_visa.jpg";
import masterCardLogo from "../assets/logo_mastercard.webp";
import "../css/style.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="site-name">RageLine MotorSport</div>

        <div className="payments">
          <img src={visaLogo} alt="Visa" />
          <img src={masterCardLogo} alt="Mastercard" />
        </div>
      </div>

      <div className="footer-right">
        <p>Cliquea Aquí para enterarte de todo y ser parte de esta comunidad.</p>
        <form id="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter Email" required />
          <button type="submit">Unete a la escuderia</button>
        </form>
      </div>
    </footer>
  );
};

export default Footer;
