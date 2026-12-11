import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const CATEGORIES = ['Mobiles', 'Laptops', 'Audio', 'Wearables', 'Accessories', 'Home Tech'];
const BRANDS = ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Sony', 'Nothing'];

export default function Navbar() {
  const { user, logoutUser, cartCount } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [brandOpen, setBrandOpen] = useState(false);
  const [cartDelta, setCartDelta] = useState(0);
  const prevCountRef = useRef(cartCount);
  const navigate = useNavigate();

  useEffect(() => {
    const prev = prevCountRef.current;
    prevCountRef.current = cartCount;
    if (cartCount > prev) {
      setCartDelta(cartCount - prev);
      const timer = setTimeout(() => setCartDelta(0), 1200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [cartCount]);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
    setMenuOpen(false);
  };

  return (
    <header className="nova-header">
      {/* Top Tier: Brand, Search, Account, Cart */}
      <div className="nova-top-bar">
        <div className="container">
          <div className="nova-top-row">
            <Link to="/" className="nova-brand-link">
              <span className="nova-brand-mark">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </span>
              <span className="nova-brand-text">
                NOVA <span className="nova-brand-accent">STORE</span>
              </span>
            </Link>

            <form onSubmit={handleSearch} className="nova-search-form">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control nova-search-input"
                  placeholder="Search for products, brands and more..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="btn nova-btn-primary px-3" type="submit" aria-label="Search">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </button>
              </div>
            </form>

            <div className="nova-header-actions">
              {user ? (
                <div className="nova-user-box">
                  <span className="nova-user-greeting" title={user.name}>
                    Hi, {user.name.split(' ')[0]}
                  </span>
                  <button onClick={() => logoutUser(true)} className="btn btn-outline-secondary nova-logout-btn">
                    Logout
                  </button>
                </div>
              ) : (
                <Link to="/login" className="nova-login-link">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a56db" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span className="nova-login-label">Login</span>
                </Link>
              )}

              <Link to="/cart" className={`nova-cart-btn ${cartDelta > 0 ? 'is-highlighted' : ''}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                <span className="nova-cart-label">Cart</span>
                <span className={`nova-cart-badge ${cartDelta > 0 ? 'is-highlighted' : ''}`}>
                  {cartCount}
                </span>
                {cartDelta > 0 && <span className="nova-cart-delta">+{cartDelta}</span>}
              </Link>

              <button
                className="btn btn-outline-secondary nova-menu-toggle"
                type="button"
                aria-label="Toggle navigation"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Second Tier: Categories Button + Navigation Links */}
      <nav className={`nova-subnav ${menuOpen ? 'is-open' : ''}`}>
        <div className="container nova-subnav-inner">
          <div className="position-relative">
            <button
              type="button"
              className="btn nova-btn-primary nova-cat-btn"
              onClick={() => {
                setCatOpen((prev) => !prev);
                setBrandOpen(false);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <span>Categories</span>
            </button>
            {catOpen && (
              <div className="dropdown-menu show nova-dropdown-menu">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="dropdown-item nova-dropdown-item"
                    onClick={() => {
                      setCatOpen(false);
                      setMenuOpen(false);
                    }}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <ul className="nova-nav-list">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nova-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/shop"
                className={({ isActive }) => `nova-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                Shop
              </NavLink>
            </li>
            <li>
              <Link
                to="/shop?sort=price_asc"
                className="nova-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Deals
              </Link>
            </li>
            <li>
              <Link
                to="/shop?sort=rating"
                className="nova-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                New Arrivals
              </Link>
            </li>
            <li className="position-relative">
              <button
                type="button"
                className="nova-nav-link"
                onClick={() => {
                  setBrandOpen((prev) => !prev);
                  setCatOpen(false);
                }}
              >
                Brands &#9662;
              </button>
              {brandOpen && (
                <div className="dropdown-menu show nova-dropdown-menu">
                  {BRANDS.map((brand) => (
                    <Link
                      key={brand}
                      to={`/shop?brand=${encodeURIComponent(brand)}`}
                      className="dropdown-item nova-dropdown-item"
                      onClick={() => {
                        setBrandOpen(false);
                        setMenuOpen(false);
                      }}
                    >
                      {brand}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          </ul>

          <div className="nova-promo-wrap">
            <span className="nova-promo-pill">
              Use code NOVA5000 for &#8377;5,000 OFF
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}
