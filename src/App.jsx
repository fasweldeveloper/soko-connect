
import React, { useMemo, useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "African Ankara Dress",
    category: "Fashion",
    price: 2500,
    oldPrice: 3200,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700",
    location: "Nairobi, Kenya",
    rating: 4.8
  },
  {
    id: 2,
    name: "Traditional Maasai Necklace",
    category: "Accessories",
    price: 1200,
    oldPrice: 1500,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700",
    location: "Kajiado, Kenya",
    rating: 4.9
  },
  {
    id: 3,
    name: "African Handmade Basket",
    category: "Home",
    price: 1800,
    oldPrice: 2200,
    image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=700",
    location: "Ghana",
    rating: 4.7
  },
  {
    id: 4,
    name: "Leather Handmade Sandals",
    category: "Fashion",
    price: 2000,
    oldPrice: 2500,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700",
    location: "Mombasa, Kenya",
    rating: 4.6
  },
  {
    id: 5,
    name: "African Wood Carving",
    category: "Art",
    price: 3500,
    oldPrice: 4000,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=700",
    location: "Tanzania",
    rating: 4.8
  },
  {
    id: 6,
    name: "Handwoven African Bag",
    category: "Accessories",
    price: 1600,
    oldPrice: 2000,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    location: "Uganda",
    rating: 4.7
  },
  {
    id: 7,
    name: "African Coffee Beans",
    category: "Food",
    price: 950,
    oldPrice: 1200,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=700",
    location: "Kiambu, Kenya",
    rating: 4.9
  },
  {
    id: 8,
    name: "Traditional African Artwork",
    category: "Art",
    price: 2800,
    oldPrice: 3500,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=700",
    location: "Nigeria",
    rating: 4.8
  }
];

const categories = [
  { name: "All", icon: "🌍" },
  { name: "Fashion", icon: "👗" },
  { name: "Accessories", icon: "💍" },
  { name: "Home", icon: "🏡" },
  { name: "Art", icon: "🎨" },
  { name: "Food", icon: "☕" }
];

const App = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.location.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [activeCategory, search, sort]);

  const addToCart = (product) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });

    setCartOpen(true);
    setCheckout(false);
  };

  const updateQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((previous) => previous.filter((item) => item.id !== id));
  };

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const formatPrice = (price) =>
    "KSh " + price.toLocaleString("en-KE");

  return (
    <div className="app">

      {/* TOP ANNOUNCEMENT */}
      <div className="announcement">
        🌍 Discover Africa. Shop Africa. Support African Businesses.
      </div>

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon">S</span>
          SOKO<span>CONNECT</span>
        </a>

        <nav className={menuOpen ? "nav-links show" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
        </nav>

        <div className="nav-actions">
          <button
            className="favorite-nav"
            onClick={() => {
              setActiveCategory("All");
              setSearch("");
              document.getElementById("shop").scrollIntoView();
            }}
          >
            ♡ <span>{favorites.length}</span>
          </button>

          <button className="cart-button" onClick={() => setCartOpen(true)}>
            🛒 Cart <span className="cart-count">{cartCount}</span>
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">THE HOME OF AFRICAN PRODUCTS</span>

          <h1>
            Discover Africa.
            <br />
            <span>Shop Without Limits.</span>
          </h1>

          <p>
            Explore unique African fashion, handmade crafts, traditional
            products and more. Connect with local sellers and support
            African businesses.
          </p>

          <div className="hero-buttons">
            <a href="#shop" className="primary-button">Explore Marketplace →</a>
            <a href="#categories" className="secondary-button">Browse Categories</a>
          </div>

          <div className="hero-stats">
            <div><strong>8+</strong><span>Products</span></div>
            <div><strong>6</strong><span>Categories</span></div>
            <div><strong>100%</strong><span>African Spirit</span></div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1000"
            alt="African fashion marketplace"
          />
          <div className="floating-card">
            <span>🌍</span>
            <div>
              <strong>Made in Africa</strong>
              <small>Supporting local sellers</small>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits">
        <div><span>🚚</span><div><strong>Reliable Shopping</strong><small>Shop with confidence</small></div></div>
        <div><span>🌱</span><div><strong>Support Local</strong><small>Empower African sellers</small></div></div>
        <div><span>💳</span><div><strong>Easy Payments</strong><small>Convenient checkout</small></div></div>
        <div><span>⭐</span><div><strong>Unique Products</strong><small>Discover African culture</small></div></div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE OUR MARKETPLACE</span>
            <h2>Shop by Category</h2>
          </div>
          <p>Find something special for every lifestyle.</p>
        </div>

        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category.name}
              className={
                activeCategory === category.name
                  ? "category-card active"
                  : "category-card"
              }
              onClick={() => {
                setActiveCategory(category.name);
                document.getElementById("shop").scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              <span>{category.icon}</span>
              <strong>{category.name}</strong>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Explore Our Products</h2>
          </div>
          <p>Quality products from African sellers.</p>
        </div>

        <div className="shop-controls">
          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search products or locations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        <div className="active-filter">
          Showing: <strong>{activeCategory}</strong>
          <span>{filteredProducts.length} products found</span>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />

                <span className="product-label">African Choice</span>

                <button
                  className={
                    favorites.includes(product.id)
                      ? "heart-button liked"
                      : "heart-button"
                  }
                  onClick={() => toggleFavorite(product.id)}
                >
                  {favorites.includes(product.id) ? "♥" : "♡"}
                </button>
              </div>

              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-location">📍 {product.location}</p>

                <div className="rating">★ {product.rating} <span>(Customer rating)</span></div>

                <div className="product-bottom">
                  <div className="prices">
                    <strong>{formatPrice(product.price)}</strong>
                    <del>{formatPrice(product.oldPrice)}</del>
                  </div>

                  <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                  >
                    + Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="empty-products">
            <span>🔍</span>
            <h3>No products found</h3>
            <p>Try another search or category.</p>
            <button onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}>
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* SELLER BANNER */}
      <section className="seller-banner">
        <div>
          <span className="eyebrow">GROW YOUR BUSINESS</span>
          <h2>Are You an African Seller?</h2>
          <p>
            Bring your products to the digital marketplace.
            Connect with customers and grow your business across Africa.
          </p>
          <button onClick={() => alert("Seller registration will be available soon!")}>
            Become a Seller →
          </button>
        </div>
        <div className="seller-icon">🛍️</div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <span className="eyebrow">OUR MISSION</span>
        <h2>Connecting Africa Through Commerce.</h2>
        <p>
          SOKO CONNECT is an African marketplace concept designed to bring
          African sellers and customers together. We celebrate African
          creativity, culture, entrepreneurship and locally made products.
        </p>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <div>
          <h2>Stay Connected to Africa.</h2>
          <p>Discover new products, sellers and marketplace updates.</p>
        </div>
        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Thank you for subscribing!");
          e.target.reset();
        }}>
          <input type="email" placeholder="Enter your email address" required />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div>
            <a href="#home" className="logo footer-logo">
              <span className="logo-icon">S</span>
              SOKO<span>CONNECT</span>
            </a>
            <p>Discover Africa. Shop Africa. Connect Africa.</p>
          </div>

          <div>
            <h4>Marketplace</h4>
            <a href="#shop">All Products</a>
            <a href="#categories">Categories</a>
            <a href="#about">About Us</a>
          </div>

          <div>
            <h4>Customer Support</h4>
            <a href="#about">Contact Us</a>
            <a href="#about">Help Center</a>
            <a href="#about">Shopping Information</a>
          </div>

          <div>
            <h4>Follow Us</h4>
            <p>Facebook · Instagram · TikTok</p>
          </div>
        </div>

        <div className="copyright">
          © 2026 SOKO CONNECT. Celebrating African Businesses.
        </div>
      </footer>

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <div>
                <h2>{checkout ? "Order Summary" : "Your Shopping Cart"}</h2>
                <p>{cartCount} items in your cart</p>
              </div>
              <button onClick={() => {
                setCartOpen(false);
                setCheckout(false);
              }}>✕</button>
            </div>

            {checkout ? (
              <div className="checkout-content">
                <div className="checkout-icon">🛍️</div>
                <h3>Ready to place your order?</h3>
                <p>This is a frontend demonstration. No real payment will be processed.</p>
                <div className="checkout-total">
                  <span>Order Total</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
                <button className="checkout-button" onClick={() => {
                  alert("Demo checkout completed! Connect a backend and payment gateway to accept real orders.");
                  setCart([]);
                  setCartOpen(false);
                  setCheckout(false);
                }}>
                  Complete Demo Order
                </button>
                <button className="continue-button" onClick={() => setCheckout(false)}>
                  Back to Cart
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.length === 0 ? (
                    <div className="empty-cart">
                      <span>🛒</span>
                      <h3>Your cart is empty</h3>
                      <p>Explore our products and start shopping.</p>
                      <button onClick={() => setCartOpen(false)}>
                        Continue Shopping
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div className="cart-item" key={item.id}>
                        <img src={item.image} alt={item.name} />
                        <div className="cart-item-info">
                          <h4>{item.name}</h4>
                          <strong>{formatPrice(item.price)}</strong>

                          <div className="quantity">
                            <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                          </div>
                        </div>
                        <button
                          className="remove-button"
                          onClick={() => removeFromCart(item.id)}
                        >
                          ✕
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="cart-footer">
                    <div className="cart-total">
                      <span>Subtotal</span>
                      <strong>{formatPrice(total)}</strong>
                    </div>
                    <p>Delivery fees calculated separately.</p>
                    <button className="checkout-button" onClick={() => setCheckout(true)}>
                      Proceed to Checkout →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
