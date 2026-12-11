import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';

const CATEGORIES = [
  {
    name: 'Mobiles',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    name: 'Laptops',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <line x1="2" y1="20" x2="22" y2="20" />
      </svg>
    ),
  },
  {
    name: 'Audio',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
  {
    name: 'Wearables',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="6" y="6" width="12" height="12" rx="3" />
        <path d="M9 6V3h6v3M9 18v3h6v-3" />
      </svg>
    ),
  },
  {
    name: 'Accessories',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 22v-5" />
        <path d="M9 8V2M15 8V2" />
        <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
      </svg>
    ),
  },
  {
    name: 'Home Tech',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="5" y="4" width="14" height="16" rx="4" />
        <circle cx="12" cy="14" r="3" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [wishlist, setWishlist] = useState({});

  useEffect(() => {
    apiRequest('/products?featured=true&limit=4')
      .then((data) => {
        setFeatured(data.products || []);
        setLoadError('');
      })
      .catch((err) => {
        setFeatured([]);
        setLoadError(err.message || 'Unable to load products.');
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleWish = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="container my-4">
      {/* Hero Banner */}
      <section className="nova-hero mb-5">
        <div className="row align-items-center g-4">
          <div className="col-md-7">
            <span className="nova-hero-badge">New Tech Collection 2026</span>
            <h1 className="nova-hero-title">Upgrade Your Tech Lifestyle</h1>
            <p className="nova-hero-subtitle">
              Latest laptops, flagship smartphones, studio audio, accessories and more at exclusive prices.
            </p>
            <div className="nova-hero-actions">
              <Link to="/shop" className="btn nova-btn-primary px-4 py-2">
                Shop Now &rarr;
              </Link>
              <Link to="/shop?sort=price_asc" className="btn nova-btn-secondary px-4 py-2">
                Explore Deals
              </Link>
            </div>
          </div>
          <div className="col-md-5 text-center">
            <div className="nova-hero-img-frame">
              <img
                src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80&fm=webp"
                alt="Tech Lifestyle"
                className="img-fluid nova-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <div className="nova-section-header">
        <div>
          <h4 className="nova-section-title">Shop by Category</h4>
          <p className="nova-section-sub">Browse gadgets curated for your daily setup</p>
        </div>
        <Link to="/shop" className="nova-link-primary">View All &rarr;</Link>
      </div>

      <div className="row g-3 mb-5">
        {CATEGORIES.map((cat) => (
          <div key={cat.name} className="col-6 col-md-4 col-lg-2">
            <Link
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="nova-category-card card h-100"
            >
              <div>
                <span className="nova-cat-icon">{cat.icon}</span>
              </div>
              <div className="nova-cat-name">{cat.name}</div>
            </Link>
          </div>
        ))}
      </div>

      {/* Featured Products */}
      <div className="nova-section-header">
        <div>
          <h4 className="nova-section-title">Featured Products</h4>
          <p className="nova-section-sub">Customer favorites and top-rated essentials</p>
        </div>
        <Link to="/shop" className="nova-link-primary">View All &rarr;</Link>
      </div>

      {loadError && (
        <div className="alert alert-warning py-2 small">
          Could not load featured products ({loadError}). Make sure the backend server is running.
        </div>
      )}

      {loading ? (
        <div className="row g-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="col-6 col-md-3">
              <div className="nova-card p-3 placeholder-glow nova-skeleton-card">
                <div className="placeholder col-12 h-50 rounded mb-3"></div>
                <div className="placeholder col-8 mb-2"></div>
                <div className="placeholder col-5"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="row g-3">
          {featured.map((product) => {
            const discountPct =
              product.original_price && Number(product.original_price) > Number(product.price)
                ? Math.round(
                    ((Number(product.original_price) - Number(product.price)) / Number(product.original_price)) * 100
                  )
                : 0;

            return (
              <div key={product.id} className="col-6 col-md-3">
                <Link to={`/product/${product.id}`} className="nova-card card h-100 text-decoration-none position-relative">
                  <div className="nova-card-overlay">
                    {discountPct > 0 ? (
                      <span className="nova-discount-pill">{discountPct}% OFF</span>
                    ) : (
                      <span></span>
                    )}
                    <button
                      type="button"
                      aria-label="Wishlist"
                      onClick={(e) => toggleWish(e, product.id)}
                      className={`nova-wishlist-btn ${wishlist[product.id] ? 'liked' : ''}`}
                    >
                      &#9829;
                    </button>
                  </div>

                  <div className="nova-img-stage mb-2">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="nova-product-thumb"
                      onError={(e) => {
                        e.target.src = '/login-hero.webp';
                      }}
                    />
                  </div>

                  <div className="card-body pt-1 pb-2 px-2 d-flex flex-column">
                    <div className="nova-card-brand">{product.brand}</div>
                    <h6 className="nova-card-title text-truncate">{product.name}</h6>
                    <div className="nova-price-row">
                      <span className="nova-price-primary">
                        &#8377;{Number(product.price).toLocaleString('en-IN')}
                      </span>
                      {product.original_price && (
                        <span className="nova-price-strike">
                          &#8377;{Number(product.original_price).toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <div className="nova-rating-text mt-auto">
                      &#9733; {product.rating}{' '}
                      <span className="nova-rating-count">({Number(product.reviews_count).toLocaleString()})</span>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
