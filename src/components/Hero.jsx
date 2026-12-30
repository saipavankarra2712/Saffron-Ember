import { useState } from "react";
import { MENU_ITEMS, getDishFallbackImage } from "../data/menuItems";

const FEATURED_DISH = MENU_ITEMS[0];

export default function Hero({ cartCount, onOpenCart }) {
  const [imgSrc, setImgSrc] = useState(FEATURED_DISH.image);

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Freshly Prepared • Delivered in 25 mins</span>
          <h1>Crafted from fire, served warm to your table.</h1>
          <p className="hero-subtitle">
            Explore chef-crafted wood-fired pizzas, smash burgers, slow-simmered
            ramen, and decadent desserts. Click <strong>Add to Cart</strong> on
            any dish to build your order in the Cart Menu.
          </p>
          <div className="hero-ctas">
            <a href="#menu" className="btn btn-primary">
              Explore Full Menu
            </a>
            <button
              id="heroCartBtn"
              type="button"
              className="btn btn-outline"
              onClick={onOpenCart}
            >
              Open Cart Menu (<span id="heroCartCount">{cartCount}</span>)
            </button>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>4.9 ★</dt>
              <dd>2,400+ local reviews</dd>
            </div>
            <div>
              <dt>25 min</dt>
              <dd>Avg. hot delivery</dd>
            </div>
            <div>
              <dt>Free</dt>
              <dd>Delivery over $35</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual">
          <div className="hero-image-card">
            <img
              src={imgSrc}
              alt="Wood-fired Margherita artisan pizza with fresh basil"
              className="hero-img"
              onError={() =>
                setImgSrc(
                  getDishFallbackImage(
                    "pizza-margherita",
                    "Wood-Fired Margherita"
                  )
                )
              }
            />
            <div className="floating-pill top-left">
              <span className="dot" /> Kitchen Open Now
            </div>
            <div className="floating-pill bottom-right">
              <strong>Chef&apos;s Favorite</strong>
              <span>Wood-Fired Margherita • $16.50</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
