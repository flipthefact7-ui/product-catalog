
import { useState } from "react";
import ProductCard from "./components/ProductCard";
import products from "./data/products";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [lastAdded, setLastAdded] = useState("");

  function handleAddToCart(productTitle) {
    setCartCount((count) => count + 1);
    setLastAdded(productTitle);
  }

  return (
    <div className="store">

      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">C</span>
          <span>CvSU<span className="brand-light">Store</span></span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>

        <div className="cart-indicator">
          <span>🛒</span>
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">YOUR EVERYDAY ESSENTIALS</span>

            <h1>
              Find what you need.
              <span> Shop with ease.</span>
            </h1>

            <p>
              Discover useful products for your studies,
              workspace, and everyday lifestyle.
            </p>

            <a href="#products" className="hero-button">
              Explore Products →
            </a>
          </div>

          <div className="hero-decoration">
            <div className="hero-circle">
              <span>CVSU</span>
              <strong>MINI<br />STORE</strong>
              <small>SHOP SMARTER.</small>
            </div>
          </div>
        </section>

        <section className="products-section" id="products">

          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR COLLECTION</span>
              <h2>Featured Products</h2>
              <p>Everything you need, in one place.</p>
            </div>

            <span className="product-total">
              {products.length} Products
            </span>
          </div>

          <div className="cart-message">
            <div className="cart-message-icon">🛍️</div>

            <div>
              <strong>
                {cartCount === 0
                  ? "Your cart is empty."
                  : `Items added to cart: ${cartCount}`}
              </strong>

              <p>
                {cartCount === 0
                  ? "Start exploring and add your favorite products."
                  : `Last added: ${lastAdded}`}
              </p>
            </div>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={product.price}
                category={product.category}
                inStock={product.inStock}
                image={product.image}
                onAddToCart={handleAddToCart}
              >
                {product.badge && (
                  <span className={`badge ${product.badge.toLowerCase()}`}>
                    {product.badge}
                  </span>
                )}
              </ProductCard>
            ))}
          </div>

        </section>

        <section className="about-section" id="about">
          <span className="eyebrow">ABOUT OUR STORE</span>
          <h2>Simple shopping. Better everyday essentials.</h2>
          <p>
            CvSU Mini Store is a sample product catalog
            developed using React components and props.
          </p>
        </section>
      </main>

      <footer className="footer">
        <strong>CvSU Store</strong>
        <span>Mini Product Catalog | Application Development</span>
      </footer>

    </div>
  );
}

export default App;
