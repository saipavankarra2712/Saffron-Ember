import { CATEGORIES } from "../data/menuItems";
import DishCard from "./DishCard";

export default function MenuSection({
  dishes,
  category,
  onSelectCategory,
  vegOnly,
  onToggleVegOnly,
  likes,
  likesCount,
  cart,
  onAddToCart,
  onToggleLike,
  onResetFilters
}) {
  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">Today&apos;s Selection</span>
            <h2>Signature Menu</h2>
          </div>

          <div className="filter-controls">
            <div
              className="category-pills"
              role="tablist"
              aria-label="Food Categories"
            >
              {CATEGORIES.map((cat) => {
                const isActive = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`pill${isActive ? " active" : ""}`}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(cat.id)}
                  >
                    {cat.id === "favorites" ? (
                      <>
                        ♥ Liked (
                        <span id="favoritesCount">{likesCount}</span>)
                      </>
                    ) : (
                      cat.label
                    )}
                  </button>
                );
              })}
            </div>

            <label className="veg-toggle">
              <input
                id="vegOnlyToggle"
                type="checkbox"
                checked={vegOnly}
                onChange={(event) => onToggleVegOnly(event.target.checked)}
              />
              <span>Veg Only</span>
            </label>
          </div>
        </div>

        {dishes.length > 0 ? (
          <div id="menuGrid" className="menu-grid" aria-live="polite">
            {dishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                qty={cart[dish.id] || 0}
                liked={Boolean(likes[dish.id])}
                onAddToCart={onAddToCart}
                onToggleLike={onToggleLike}
              />
            ))}
          </div>
        ) : (
          <div id="emptyMenuState" className="empty-menu">
            <p>
              No dishes matched your filter. Try clearing the search or
              switching categories.
            </p>
            <button
              id="resetFiltersBtn"
              type="button"
              className="btn btn-outline"
              onClick={onResetFilters}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
