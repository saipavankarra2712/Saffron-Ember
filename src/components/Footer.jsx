export default function Footer({ onOpenCart }) {
  return (
    <footer id="footer" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand" aria-label="Saffron and Ember Home">
              <span className="brand-mark" aria-hidden="true">
                🔥
              </span>
              <span className="brand-text">
                <strong>Saffron &amp; Ember</strong>
                <small>Wood-Fired Kitchen</small>
              </span>
            </a>
            <p className="footer-desc">
              Crafted fresh to order using 48-hour fermented dough, local farm
              produce, and slow-simmered broths.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#menu">Signature Menu</a>
              </li>
              <li>
                <a href="#story">Our Story</a>
              </li>
              <li>
                <a href="#contact">Contact Us</a>
              </li>
              <li>
                <button
                  id="footerCartBtn"
                  type="button"
                  className="footer-link-btn"
                  onClick={onOpenCart}
                >
                  Open Cart Menu
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Hours &amp; Delivery</h4>
            <ul>
              <li>Mon – Thu: 11:00 AM – 10:30 PM</li>
              <li>Fri – Sun: 11:00 AM – 11:30 PM</li>
              <li>Avg. Delivery: 25 mins</li>
              <li>Free delivery on orders $35+</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Visit &amp; Contact</h4>
            <ul>
              <li>142 Hearthstone Avenue</li>
              <li>
                <a href="tel:+15552348910">+1 (555) 234-8910</a>
              </li>
              <li>
                <a href="mailto:hello@saffronandember.com">
                  hello@saffronandember.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Saffron &amp; Ember. All rights reserved.</p>
          <p>Freshly prepared • Hot &amp; sealed delivery</p>
        </div>
      </div>
    </footer>
  );
}
