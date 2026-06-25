import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div>
        <div className="footer-logo">🐛 A1 Pest Control</div>
        <p className="footer-desc">Delhi NCR's trusted pest management experts since 2010. Licensed, insured, and guaranteed.</p>
        <div className="footer-contact">
          <a href="tel:09911428592">📞 099114 28592</a>
          <a href="mailto:admin@a1pestcontrol.in">✉️ admin@a1pestcontrol.in</a>
        </div>
      </div>

      <div>
        <h4>Quick Links</h4>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/booking">Book Appointment</Link></li>
          <li><Link to="/reviews">Customer Reviews</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </div>

      <div>
        <h4>Our Services</h4>
        <ul>
          <li><Link to="/services/cockroach-control">Cockroach Control</Link></li>
          <li><Link to="/services/termite-treatment">Termite Treatment</Link></li>
          <li><Link to="/services/bed-bug-control">Bed Bug Control</Link></li>
          <li><Link to="/services/mosquito-control">Mosquito Control</Link></li>
          <li><Link to="/services/rodent-control">Rodent Control</Link></li>
        </ul>
      </div>

      <div>
        <h4>Service Areas</h4>
        <ul>
          <li>Delhi</li>
          <li>Noida</li>
          <li>Gurugram</li>
          <li>Faridabad</li>
          <li>Ghaziabad</li>
        </ul>
        <div className="footer-hours">
          <h4>Hours</h4>
          <p>Mon–Sat: 8 AM – 8 PM</p>
          <p>Sunday: 9 AM – 5 PM</p>
        </div>
      </div>
    </div>

    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} A1 Pest Control. All rights reserved.</p>
      <p>Licensed Pest Control Operator | Delhi NCR</p>
    </div>
  </footer>
);

export default Footer;
