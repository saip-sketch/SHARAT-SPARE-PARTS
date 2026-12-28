
import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  Wrench,
  Truck,
  Headphones,
  ArrowUpRight,
  Zap,
} from "lucide-react";

import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import BikeBrandNav from "./components/BikeBrandNav";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import PopularBrands from "./components/PopularBrands";
import FlashSale from "./components/FlashSale";
import Footer from "./components/Footer";
import "./App.css";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Quality you can trust",
    text: "Parts selected for reliability",
  },
  {
    icon: Wrench,
    title: "Fitment assistance",
    text: "Find the right part for your bike",
  },
  {
    icon: Truck,
    title: "Delivery across India",
    text: "Convenient doorstep delivery",
  },
  {
    icon: Headphones,
    title: "We're here to help",
    text: "Support when you need it",
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All Bikes");
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const scrollToProducts = useCallback(() => {
    const productSection = document.querySelector(".sale-section");

    if (productSection) {
      productSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, []);

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const addToCart = (product) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);

      if (exists) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });

    setNotice(`${product.name} added to cart`);
    window.setTimeout(() => setNotice(""), 2200);
  };

  const changeQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
    setSelectedModel("");
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedBrand("All Bikes");
    setSelectedModel("");
    setSelectedCategory("All Categories");

    requestAnimationFrame(() => {
      scrollToProducts();
    });
  };

  return (
    <>
      <AnnouncementBar />

      <Header
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
      />

      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={scrollToProducts}
      />

      <BikeBrandNav
        selectedBrand={selectedBrand}
        setSelectedBrand={handleBrandChange}
        selectedModel={selectedModel}
        setSelectedModel={setSelectedModel}
      />

      <main className="storefront">
        <Hero />

        <Categories
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <section className="garage-promo">
          <div className="garage-promo-inner">
            <div className="garage-promo-copy">
              <span className="garage-kicker">
                <Zap size={14} /> THE SHARAT DIFFERENCE
              </span>

              <h2>
                BUILT FOR THE RIDE.
                <br />
                <span>READY FOR EVERY ROAD.</span>
              </h2>

              <p>
                From everyday essentials to performance upgrades,
                find the parts that keep your motorcycle moving.
              </p>

              <button
                className="garage-cta"
                type="button"
                onClick={scrollToProducts}
              >
                Explore parts <ArrowUpRight size={17} />
              </button>
            </div>

            <div className="garage-promo-art">
              <div className="garage-orbit garage-orbit-one" />
              <div className="garage-orbit garage-orbit-two" />
              <div className="garage-art-number">01</div>
              <div className="garage-art-caption">
                <span>RIDE MORE.</span>
                <strong>WORRY LESS.</strong>
              </div>
            </div>
          </div>

          <div className="garage-promo-bottom">
            <span>PARTS FOR YOUR MACHINE</span>
            <span>MADE FOR THE JOURNEY</span>
            <span>SHARAT SPARE PARTS</span>
          </div>
        </section>

        <PopularBrands setSelectedBrand={handleBrandChange} />

        <FlashSale
          search={search}
          selectedBrand={selectedBrand}
          selectedModel={selectedModel}
          selectedCategory={selectedCategory}
          addToCart={addToCart}
          clearFilters={clearFilters}
        />

        <section className="benefits-section">
          <div className="benefits-heading">
            <span>THE SHARAT PROMISE</span>
            <h2>More than just spare parts.</h2>
          </div>

          <div className="benefits-grid">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                className="benefit-card"
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
              >
                <div className="benefit-icon">
                  <Icon size={23} />
                </div>

                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <motion.button
        className="floating-cart"
        onClick={() => setCartOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Open cart, ${cartCount} items`}
      >
        <ShoppingCart size={20} />
        <span>Cart</span>
        <b>{cartCount}</b>
      </motion.button>

      <AnimatePresence>
        {cartOpen && (
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          >
            <motion.div
              className="cart-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="cart-panel-heading">
                <div>
                  <h2>Your Cart</h2>
                  <span>{cartCount} items in your cart</span>
                </div>

                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close cart"
                >
                  <X size={22} />
                </button>
              </div>

              {cart.length === 0 ? (
                <motion.div
                  className="cart-empty"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <ShoppingCart size={42} />
                  <h3>Your cart is empty</h3>
                  <p>Looks like you haven't added any bike parts yet.</p>

                  <button
                    className="primary-button"
                    type="button"
                    onClick={() => setCartOpen(false)}
                  >
                    Continue Shopping
                  </button>
                </motion.div>
              ) : (
                <>
                  <div className="cart-list">
                    {cart.map((item) => (
                      <motion.div
                        className="cart-row"
                        key={item.id}
                        layout
                      >
                        <img src={item.image} alt={item.name} />

                        <div className="cart-row-info">
                          <strong>{item.name}</strong>

                          <span>
                            ₹{item.price.toLocaleString("en-IN")}
                          </span>

                          <div className="quantity-buttons">
                            <button
                              type="button"
                              onClick={() => changeQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>

                            <b>{item.quantity}</b>

                            <button
                              type="button"
                              onClick={() => changeQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>

                        <div className="cart-row-actions">
                          <strong>
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </strong>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="cart-summary">
                    <div className="cart-total">
                      <span>Subtotal</span>
                      <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                    </div>

                    <p>
                      Shipping and taxes will be calculated at checkout.
                    </p>

                    <button
                      className="checkout-button"
                      type="button"
                      onClick={() =>
                        alert("Checkout functionality will be connected in a later phase.")
                      }
                    >
                      Continue to Checkout
                    </button>

                    <button
                      className="continue-shopping"
                      type="button"
                      onClick={() => setCartOpen(false)}
                    >
                      Continue Shopping
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {notice && (
          <motion.div
            className="success-toast"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            <Check size={17} />
            <span>{notice}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
