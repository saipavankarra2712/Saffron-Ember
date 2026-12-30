export default function Toast({ visible, message, onViewCart }) {
  return (
    <div
      id="toast"
      className={`toast${visible ? " show" : ""}`}
      role="status"
      aria-live="polite"
    >
      <span id="toastMessage">{message}</span>
      <button
        id="toastViewCartBtn"
        type="button"
        className="toast-link"
        onClick={onViewCart}
      >
        View Cart Menu
      </button>
    </div>
  );
}
