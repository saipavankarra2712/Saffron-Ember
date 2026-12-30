import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import CartDrawer from "./components/CartDrawer";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import StorySection from "./components/StorySection";
import Toast from "./components/Toast";
import {
  LIKES_STORAGE_KEY,
  MENU_ITEMS,
  STORAGE_KEY,
  loadStorageObject,
  saveStorageObject
} from "./data/menuItems";

export default function App() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [cart, setCart] = useState(() => loadStorageObject(STORAGE_KEY));
  const [likes, setLikes] = useState(() =>
    loadStorageObject(LIKES_STORAGE_KEY)
  );
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [toast, setToast] = useState({
    visible: false,
    message: "Added to Cart Menu"
  });

  const toastTimerRef = useRef(null);
  const pulseTimerRef = useRef(null);

  useEffect(() => {
    saveStorageObject(STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    saveStorageObject(LIKES_STORAGE_KEY, likes);
  }, [likes]);

  useEffect(() => {
    return () => {
      clearTimeout(toastTimerRef.current);
      clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  }, []);

  const triggerCartPulse = useCallback(() => {
    setCartPulse(false);
    clearTimeout(pulseTimerRef.current);
    requestAnimationFrame(() => {
      setCartPulse(true);
      pulseTimerRef.current = setTimeout(() => {
        setCartPulse(false);
      }, 450);
    });
  }, []);

  const likesCount = useMemo(
    () => Object.values(likes).filter(Boolean).length,
    [likes]
  );

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const dish = MENU_ITEMS.find((item) => item.id === id);
        return dish && qty > 0 ? { dish, qty } : null;
      })
      .filter(Boolean);
  }, [cart]);

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries]
  );

  const filteredDishes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MENU_ITEMS.filter((dish) => {
      const matchesCategory =
        category === "all" ||
        (category === "favorites"
          ? Boolean(likes[dish.id])
          : dish.category === category);
      const matchesVeg = !vegOnly || dish.veg;
      const matchesQuery =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        dish.description.toLowerCase().includes(query) ||
        dish.category.toLowerCase().includes(query);
      return matchesCategory && matchesVeg && matchesQuery;
    });
  }, [category, search, vegOnly, likes]);

  const handleOpenCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);

  const handleCloseCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const handleAddToCart = useCallback(
    (dishId) => {
      const dish = MENU_ITEMS.find((item) => item.id === dishId);
      if (!dish) return;

      setOrderPlaced(false);
      if ((cart[dishId] || 0) <= 0) {
        setCart((prev) => ({ ...prev, [dishId]: 1 }));
        triggerCartPulse();
        showToast(`${dish.name} added to Cart Menu`);
      } else {
        setIsCartOpen(true);
      }
    },
    [cart, showToast, triggerCartPulse]
  );

  const handleUpdateQty = useCallback((dishId, delta) => {
    setCart((prev) => {
      const nextQty = (prev[dishId] || 0) + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[dishId];
        return next;
      }
      return { ...prev, [dishId]: nextQty };
    });
  }, []);

  const handleRemoveFromCart = useCallback((dishId) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[dishId];
      return next;
    });
  }, []);

  const handleToggleLike = useCallback(
    (dishId) => {
      const dish = MENU_ITEMS.find((item) => item.id === dishId);
      if (!dish) return;

      setLikes((prev) => {
        const next = { ...prev };
        if (next[dishId]) {
          delete next[dishId];
          showToast(`Removed ${dish.name} from Liked`);
        } else {
          next[dishId] = true;
          showToast(`Liked ${dish.name}`);
        }
        return next;
      });
    },
    [showToast]
  );

  const handleClearCart = useCallback(() => {
    setCart({});
    setOrderPlaced(false);
  }, []);

  const handleCheckout = useCallback(() => {
    if (cartCount === 0) return;
    setCart({});
    setOrderPlaced(true);
  }, [cartCount]);

  const handleStartNewOrder = useCallback(() => {
    setOrderPlaced(false);
    setIsCartOpen(false);
  }, []);

  const handleResetFilters = useCallback(() => {
    setCategory("all");
    setSearch("");
    setVegOnly(false);
  }, []);

  return (
    <>
      <Header
        search={search}
        onSearchChange={setSearch}
        cartCount={cartCount}
        isCartOpen={isCartOpen}
        onOpenCart={handleOpenCart}
        cartPulse={cartPulse}
      />

      <main id="top">
        <Hero cartCount={cartCount} onOpenCart={handleOpenCart} />

        <MenuSection
          dishes={filteredDishes}
          category={category}
          onSelectCategory={setCategory}
          vegOnly={vegOnly}
          onToggleVegOnly={setVegOnly}
          likes={likes}
          likesCount={likesCount}
          cart={cart}
          onAddToCart={handleAddToCart}
          onToggleLike={handleToggleLike}
          onResetFilters={handleResetFilters}
        />

        <StorySection />

        <ContactSection onNotify={showToast} />
      </main>

      <Footer onOpenCart={handleOpenCart} />

      <Toast
        visible={toast.visible}
        message={toast.message}
        onViewCart={() => {
          setToast((prev) => ({ ...prev, visible: false }));
          handleOpenCart();
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        entries={cartEntries}
        totalCount={cartCount}
        orderPlaced={orderPlaced}
        likes={likes}
        onClose={handleCloseCart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onToggleLike={handleToggleLike}
        onClearCart={handleClearCart}
        onCheckout={handleCheckout}
        onStartNewOrder={handleStartNewOrder}
      />
    </>
  );
}
