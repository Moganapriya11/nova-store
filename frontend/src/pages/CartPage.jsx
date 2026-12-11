import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useStore } from '../context/StoreContext';

export default function CartPage() {
  const { user, cartItems, fetchCart } = useStore();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = setTimeout(() => setFeedback(null), 3000);
    return () => clearTimeout(timer);
  }, [feedback]);

  if (!user) {
    return (
      <div className="container my-5">
        <div className="nova-panel nova-auth-prompt-card">
          <h4 className="fw-bold mb-2">Please sign in to view your cart</h4>
          <p className="text-muted small mb-4">Your saved items and checkout details are synced to your account.</p>
          <Link to="/login" className="btn nova-btn-primary px-4 py-2">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const discount = couponApplied && subtotal >= 10000 ? 5000 : 0;
  const total = Math.max(0, subtotal - discount);

  const removeItem = async (item) => {
    try {
      await apiRequest(`/cart/${item.id}`, { method: 'DELETE' });
      await fetchCart();
      setFeedback({ type: 'warning', text: `Removed "${item.name}" from your cart.` });
    } catch (err) {
      setFeedback({ type: 'danger', text: err.message });
    }
  };

  const updateQty = async (item, newQty) => {
    if (newQty < 1) {
      await removeItem(item);
      return;
    }
    try {
      await apiRequest(`/cart/${item.id}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity: newQty }),
      });
      await fetchCart();
      if (newQty > item.quantity) {
        setFeedback({ type: 'success', text: `Added 1 more "${item.name}" (Qty: ${newQty}).` });
      } else {
        setFeedback({ type: 'info', text: `Updated "${item.name}" quantity to ${newQty}.` });
      }
    } catch (err) {
      setFeedback({ type: 'danger', text: err.message });
    }
  };

  const applyCoupon = (e) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'NOVA5000' && subtotal >= 10000) {
      setCouponApplied(true);
      setFeedback({ type: 'success', text: 'Coupon NOVA5000 applied! ₹5,000 off your order.' });
    } else {
      setCouponApplied(false);
      setFeedback({
        type: 'warning',
        text: 'Invalid coupon or minimum order ₹10,000 not met. Try NOVA5000.',
      });
    }
  };

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      const res = await apiRequest('/cart/checkout', {
        method: 'POST',
        body: JSON.stringify({ coupon_code: discount > 0 ? 'NOVA5000' : null }),
      });
      setOrderSuccess(res);
      setCouponApplied(false);
      setFeedback(null);
      await fetchCart();
    } catch (err) {
      setFeedback({ type: 'danger', text: err.message });
    } finally {
      setCheckingOut(false);
    }
  };

  if (orderSuccess) {
    const purchasedItems = orderSuccess.items || [];
    return (
      <div className="container my-5">
        <div className="nova-panel nova-order-success-card">
          <div className="nova-success-badge">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="text-success fw-bold mb-1">Order Confirmed!</h2>
          <p className="text-muted small mb-0">
            Order ID: <strong>#{orderSuccess.orderId}</strong> &middot; Status:{' '}
            <span className="text-success fw-semibold">Confirmed</span>
          </p>

          <div className="nova-receipt-box">
            <div className="small fw-bold text-uppercase text-muted mb-2">Purchased Items</div>
            {purchasedItems.map((item, idx) => (
              <div key={`${item.product_id}-${idx}`} className="nova-receipt-row">
                <div className="d-flex align-items-center gap-2 min-w-0">
                  <div className="nova-img-stage p-1 border flex-shrink-0">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="nova-receipt-thumb"
                      onError={(e) => {
                        e.target.src = '/login-hero.webp';
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="small fw-bold text-dark text-truncate">{item.name}</div>
                    <div className="small text-muted">
                      {item.selected_color} &middot; {item.selected_storage} &middot; Qty: {item.quantity}
                    </div>
                  </div>
                </div>
                <div className="small fw-bold text-dark flex-shrink-0">
                  &#8377;{(Number(item.price) * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))}

            <div className="pt-2">
              <div className="d-flex justify-content-between small text-secondary mb-1">
                <span>Subtotal</span>
                <span>&#8377;{Number(orderSuccess.subtotal ?? orderSuccess.total).toLocaleString('en-IN')}</span>
              </div>
              {Number(orderSuccess.discount) > 0 && (
                <div className="d-flex justify-content-between small text-success mb-1">
                  <span>Discount (NOVA5000)</span>
                  <span>-&#8377;{Number(orderSuccess.discount).toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="d-flex justify-content-between small text-secondary mb-2">
                <span>Delivery</span>
                <span className="text-success fw-semibold">Free</span>
              </div>
              <div className="d-flex justify-content-between fw-bold text-dark pt-2 border-top">
                <span>Total Paid</span>
                <span>&#8377;{Number(orderSuccess.total).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
            <Link to="/orders" className="btn nova-btn-secondary px-4 py-2">
              View My Orders
            </Link>
            <button onClick={() => navigate('/shop')} className="btn nova-btn-primary px-4 py-2">
              Continue Shopping &rarr;
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small mb-0">
          <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
          <li className="breadcrumb-item active fw-semibold text-dark">Cart</li>
        </ol>
      </nav>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h4 className="fw-bold mb-0">
          My Cart <span className="text-muted fs-6 fw-normal">({totalCount} {totalCount === 1 ? 'Item' : 'Items'})</span>
        </h4>
        <Link to="/orders" className="nova-link-primary">
          My Orders &rarr;
        </Link>
      </div>

      {feedback && (
        <div
          className={`alert alert-${feedback.type} py-2 px-3 small fw-semibold nova-floating-toast`}
          role="status"
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            className="btn-close btn-sm"
            aria-label="Close notification"
            onClick={() => setFeedback(null)}
          ></button>
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="nova-panel p-5 text-center">
          <p className="text-muted mb-3">Your shopping cart is empty.</p>
          <Link to="/shop" className="btn nova-btn-primary px-4 py-2">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="nova-panel p-3 p-md-4 mb-3">
              {cartItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`nova-cart-row ${index < cartItems.length - 1 ? 'nova-cart-row-divider' : ''}`}
                >
                  <div className="nova-cart-item-info">
                    <div className="nova-img-stage p-2 border flex-shrink-0">
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="nova-cart-thumb"
                        onError={(e) => {
                          e.target.src = '/login-hero.webp';
                        }}
                      />
                    </div>
                    <div className="min-w-0">
                      <Link to={`/product/${item.product_id}`} className="text-decoration-none text-dark">
                        <h6 className="nova-card-title text-truncate">{item.name}</h6>
                      </Link>
                      <div className="small text-muted">
                        {item.selected_color} &middot; {item.selected_storage}
                      </div>
                    </div>
                  </div>

                  <div className="nova-cart-item-actions">
                    <div className="nova-qty-stepper">
                      <button
                        type="button"
                        className="btn btn-sm px-2 fw-bold"
                        title={item.quantity <= 1 ? 'Remove from cart' : 'Decrease quantity'}
                        onClick={() => updateQty(item, item.quantity - 1)}
                      >
                        &minus;
                      </button>
                      <span className="fw-bold px-2 small">{item.quantity}</span>
                      <button
                        type="button"
                        className="btn btn-sm px-2 fw-bold"
                        title="Increase quantity"
                        onClick={() => updateQty(item, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <div className="nova-cart-line-price">
                      &#8377;{(Number(item.price) * item.quantity).toLocaleString('en-IN')}
                    </div>

                    <button
                      type="button"
                      aria-label="Remove item"
                      className="btn btn-outline-danger btn-sm rounded-3"
                      onClick={() => removeItem(item)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={applyCoupon} className="nova-panel p-3 p-md-4">
              <label className="form-label fw-bold small mb-2">
                Have a coupon? <span className="text-muted fw-normal">(Try NOVA5000 on orders &#8805; &#8377;10,000)</span>
              </label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control nova-search-input"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />
                <button className="btn nova-btn-primary px-4" type="submit">
                  Apply
                </button>
              </div>
            </form>
          </div>

          <div className="col-lg-4">
            <div className="nova-panel p-4">
              <h5 className="fw-bold mb-3">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2 small">
                <span className="text-secondary">Subtotal ({totalCount} items)</span>
                <span className="fw-semibold">&#8377;{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 small text-success">
                <span>Discount</span>
                <span className="fw-semibold">-&#8377;{discount.toLocaleString('en-IN')}</span>
              </div>
              <div className="d-flex justify-content-between mb-3 small">
                <span className="text-secondary">Delivery</span>
                <span className="text-success fw-semibold">Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                <span>Total</span>
                <span>&#8377;{total.toLocaleString('en-IN')}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                className="btn nova-btn-primary w-100 py-2 mb-3"
              >
                {checkingOut ? 'Placing Order...' : 'Proceed to Checkout →'}
              </button>
              <div className="nova-secure-box">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="2"
                  className="flex-shrink-0 mt-1"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
                <div>
                  <div className="fw-semibold text-dark">Secure Checkout</div>
                  <div>Your payment information is safe with us.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
