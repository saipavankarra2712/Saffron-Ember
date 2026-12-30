import { useState } from "react";
import { formatPrice, getDishFallbackImage } from "../data/menuItems";
import { CheckIcon, HeartIcon, PlusIcon } from "./Icons";

export default function DishCard({
  dish,
  qty,
  liked,
  onAddToCart,
  onToggleLike
}) {
  const [imgSrc, setImgSrc] = useState(dish.image);
  const added = qty > 0;
  const buttonLabel = added ? (qty > 1 ? `Added (${qty})` : "Added") : "Add to Cart";

  return (
    <article className="dish-card" data-dish-id={dish.id}>
      <div className="dish-media">
        <img
          src={imgSrc}
          alt={dish.name}
          loading="lazy"
          onError={() => setImgSrc(getDishFallbackImage(dish.id, dish.name))}
        />
        <span className="dish-tag">{dish.tag}</span>
        {dish.veg && <span className="dish-veg">Veg</span>}
      </div>

      <div className="dish-body">
        <div className="dish-meta">
          <span>
            {dish.category} • {dish.prepTime}
          </span>
          <span className="dish-rating">★ {dish.rating}</span>
        </div>

        <h3 className="dish-title">{dish.name}</h3>
        <p className="dish-desc">{dish.description}</p>

        <div className="dish-footer">
          <span className="dish-price">{formatPrice(dish.price)}</span>
          <div className="dish-actions">
            <button
              type="button"
              className={`like-btn${liked ? " is-liked" : ""}`}
              aria-pressed={liked}
              aria-label={liked ? `Unlike ${dish.name}` : `Like ${dish.name}`}
              onClick={() => onToggleLike(dish.id)}
            >
              <HeartIcon filled={liked} />
              <span>{liked ? "Liked" : "Like"}</span>
            </button>

            <button
              type="button"
              className={`add-cart-btn${added ? " is-added" : ""}`}
              aria-pressed={added}
              onClick={() => onAddToCart(dish.id)}
            >
              {added ? <CheckIcon /> : <PlusIcon />}
              <span>{buttonLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
