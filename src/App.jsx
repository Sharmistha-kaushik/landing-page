import "./App.css";

export default function App() {
  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">ShopEase</h2>
        <ul className="nav-links">
          <li>Home</li>
          <li>Shop</li>
          <li>Offers</li>
          <li>Contact</li>
        </ul>
        <button className="cart-btn">🛒 Cart</button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Discover The Best Deals</h1>
          <p>
            Shop latest fashion, electronics and daily essentials at unbeatable
            prices.
          </p>
          <button className="shop-btn">Shop Now</button>
        </div>
        <div className="hero-img">
          <img src="https://images.unsplash.com/photo-1521335629791-ce4aec67dd47" />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <h2>Popular Categories</h2>
        <div className="category-box">
          <div className="category-card">👕 Fashion</div>
          <div className="category-card">📱 Electronics</div>
          <div className="category-card">🏠 Home</div>
          <div className="category-card">🧴 Beauty</div>
          <div className="category-card">👟 Footwear</div>
          <div className="category-card">🎧 Accessories</div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products">
        <h2>Trending Products</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1519744792095-2f2205e87b6f" />
            <h3>Stylish Shoes</h3>
            <p>₹2,999</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8" />
            <h3>Smart Watch</h3>
            <p>₹4,999</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1585386959984-a4155228f36d" />
            <h3>Headphones</h3>
            <p>₹1,999</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1503602642458-232111445657" />
            <h3>Backpack</h3>
            <p>₹1,499</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>

      {/* OFFER BANNER */}
      <section className="offer">
        <h2>🔥 Mega Sale – Up to 50% Off</h2>
        <p>Limited time offers on top brands</p>
        <button className="shop-btn">Grab Deals</button>
      </section>

      {/* BRANDS */}
      <section className="brands">
        <h2>Top Brands</h2>
        <div className="brand-logos">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/24/Adidas_logo.png" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Samsung_Logo.svg" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-box">
          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>Best shopping experience! Fast delivery.</p>
            <h4>- Rahul</h4>
          </div>
          <div className="testimonial-card">
            ⭐⭐⭐⭐☆
            <p>Great prices and quality products.</p>
            <h4>- Anjali</h4>
          </div>
          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>Highly recommended platform.</p>
            <h4>- Aman</h4>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Subscribe for Offers</h2>
        <p>Get updates about new deals & discounts</p>
        <div className="newsletter-box">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 ShopEase | All Rights Reserved</p>
      </footer>
    </div>
  );
}
