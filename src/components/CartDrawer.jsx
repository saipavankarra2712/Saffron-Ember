import { useEffect, useRef, useState } from "react";
import { formatPrice, getDishFallbackImage } from "../data/menuItems";
import { CloseIcon, HeartIcon } from "./Icons";

function CartItemRow({
  dish,
  qty,
  liked,
  onToggleLike,
  onRemove,
  onUpdateQty
}) {
  const [imgSrc, setImgSrc] = useState(dish.image);

  return (
    <div className="cart-item" data-cart-id={dish.id}>
      <img
        src={imgSrc}
        alt={dish.name}
        onError={() => setImgSrc(getDishFallbackImage(dish.id, dish.name))}
      />
      <div className="cart-item-info">
        <div className="cart-item-top">
          <div>
            <p className="cart-item-title">{dish.name}</p>
            <span className="cart-item-price">
              {formatPrice(dish.price)} each
            </span>
          </div>
          <div className="cart-item-actions">
            <button
              type="button"
              className={`cart-like-btn${liked ? " is-liked" : ""}`}
              aria-pressed={liked}
              aria-label={liked ? `Unlike ${dish.name}` : `Like ${dish.name}`}
              onClick={() => onToggleLike(dish.id)}
            >
              <HeartIcon filled={liked} />
              <span>{liked ? "Liked" : "Like"}</span>
            </button>

            <button
              type="button"
              className="remove-item-btn"
              aria-label={`Remove ${dish.name} from cart`}
              onClick={() => onRemove(dish.id)}
            >
              Remove
            </button>
          </div>
        </div>

        <div className="cart-item-controls">
          <div className="qty-stepper">
            <button
              type="button"
              className="qty-btn"
              aria-label={`Decrease quantity of ${dish.name}`}
              onClick={() => onUpdateQty(dish.id, -1)}
            >
              −
            </button>
            <span className="qty-value">{qty}</span>
            <button
              type="button"
              className="qty-btn"
              aria-label={`Increase quantity of ${dish.name}`}
              onClick={() => onUpdateQty(dish.id, 1)}
            >
              +
            </button>
          </div>
          <span className="cart-line-total">
            {formatPrice(dish.price * qty)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function CartDrawer({
  isOpen,
  entries,
  totalCount,
  orderPlaced,
  likes,
  onClose,
  onUpdateQty,
  onRemove,
  onToggleLike,
  onClearCart,
  onCheckout,
  onStartNewOrder
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const subtotal = entries.reduce(
    (sum, { dish, qty }) => sum + dish.price * qty,
    0
  );
  const delivery = subtotal >= 35 ? 0 : 2.99;
  const total = subtotal + delivery;

  return (
    <>
      <div
        id="cartBackdrop"
        className="cart-backdrop"
        hidden={!isOpen}
        onClick={onClose}
      />

      <aside
        id="cartDrawer"
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cartDrawerTitle"
        hidden={!isOpen}
      >
        <div className="cart-header">
          <div>
            <h2 id="cartDrawerTitle">Cart Menu</h2>
            <p id="cartSubtitle" className="cart-subtitle">
              {totalCount === 1
                ? "1 item selected"
                : `${totalCount} items selected`}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            id="closeCartBtn"
            type="button"
            className="icon-btn"
            aria-label="Close Cart Menu"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div id="cartItemsContainer" className="cart-body">
          {orderPlaced ? (
            <div className="order-confirmation">
              <div style={{ fontSize: "2.3rem" }} aria-hidden="true">
                🎉
              </div>
              <h3>Order Confirmed!</h3>
              <p>
                Our kitchen has fired up your order. Fresh food will arrive in
                ~25 minutes.
              </p>
              <button
                id="startNewOrderBtn"
                type="button"
                className="btn btn-primary"
                style={{ marginTop: "0.75rem" }}
                onClick={onStartNewOrder}
              >
                Order More Dishes
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon" aria-hidden="true">
                🍽️
              </div>
              <h3>Your Cart Menu is empty</h3>
              <p>
                Click <strong>Add to Cart</strong> on any dish and it will
                appear right here.
              </p>
            </div>
          ) : (
            entries.map(({ dish, qty }) => (
              <CartItemRow
                key={dish.id}
                dish={dish}
                qty={qty}
                liked={Boolean(likes[dish.id])}
                onToggleLike={onToggleLike}
                onRemove={onRemove}
                onUpdateQty={onUpdateQty}
              />
            ))
          )}
        </div>

        {!orderPlaced && entries.length > 0 && (
          <div id="cartFooter" className="cart-footer">
            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal</span>
                <span id="cartSubtotal">{formatPrice(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span id="cartDelivery">
                  {delivery === 0 ? "Free" : formatPrice(delivery)}
                </span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span id="cartTotal">{formatPrice(total)}</span>
              </div>
            </div>

            <div className="cart-actions">
              <button
                id="clearCartBtn"
                type="button"
                className="btn btn-ghost"
                onClick={onClearCart}
              >
                Clear Cart
              </button>
              <button
                id="checkoutBtn"
                type="button"
                className="btn btn-primary btn-full"
                onClick={onCheckout}
              >
                Place Order
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
