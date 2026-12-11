import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="nova-footer">
      <div className="container">
        <div className="row g-4 nova-footer-grid">
          {/* Brand Column */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="nova-brand-link mb-3">
              <span className="nova-brand-mark">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </span>
              <span className="fw-bold fs-5 text-white">NOVA STORE</span>
            </Link>
            <p className="nova-footer-desc">
              Your trusted destination for flagship smartphones, laptops, studio audio, wearables, and smart home tech at unbeatable value.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <span className="nova-footer-badge">100% Genuine Tech</span>
              <span className="nova-footer-badge">Free Express Delivery</span>
              <span className="nova-footer-badge">Secure JWT Checkout</span>
            </div>
          </div>

          {/* Shop Links */}
          <div className="col-6 col-lg-2 col-md-3">
            <h6 className="nova-footer-heading">Shop</h6>
            <ul className="nova-footer-links">
              <li><Link to="/shop">All Products</Link></li>
              <li><Link to="/shop?category=Mobiles">Mobiles</Link></li>
              <li><Link to="/shop?category=Laptops">Laptops</Link></li>
              <li><Link to="/shop?category=Audio">Audio</Link></li>
              <li><Link to="/shop?category=Wearables">Wearables</Link></li>
              <li><Link to="/shop?category=Accessories">Accessories</Link></li>
            </ul>
          </div>

          {/* Account & Deals */}
          <div className="col-6 col-lg-3 col-md-3">
            <h6 className="nova-footer-heading">Customer Care</h6>
            <ul className="nova-footer-links">
              <li><Link to="/login">Sign In / Register</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/orders">My Orders</Link></li>
              <li><Link to="/shop?sort=price_asc">Best Deals</Link></li>
              <li><Link to="/shop?sort=rating">Top Rated Tech</Link></li>
              <li><Link to="/shop?category=Home%20Tech">Home Tech</Link></li>
            </ul>
          </div>

          {/* Support & Promo */}
          <div className="col-lg-3 col-md-12">
            <h6 className="nova-footer-heading">Support &amp; Offers</h6>
            <p className="small text-secondary mb-2">
              Email: <span className="text-light">support@novastore.in</span>
            </p>
            <p className="small text-secondary mb-3">
              Helpline: <span className="text-light">+91 80 4567 8900</span>
            </p>
            <div className="nova-footer-promo">
              <div className="small fw-semibold text-white mb-1">Festive Tech Offer</div>
              <div className="nova-footer-promo-text">
                Apply coupon <strong className="text-white">NOVA5000</strong> at checkout for &#8377;5,000 off orders above &#8377;10,000.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="nova-footer-bottom">
          <div>&copy; {new Date().getFullYear()} NOVA STORE. All rights reserved.</div>
          <div className="d-flex align-items-center gap-2">
            <span>Accepted Payments:</span>
            <span className="nova-footer-badge">UPI</span>
            <span className="nova-footer-badge">Cards</span>
            <span className="nova-footer-badge">NetBanking</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
