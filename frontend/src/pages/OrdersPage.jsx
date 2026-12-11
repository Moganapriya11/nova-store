import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';
import { useStore } from '../context/StoreContext';

export default function OrdersPage() {
  const { user } = useStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    apiRequest('/cart/orders')
      .then((data) => {
        setOrders(data.orders || []);
        setError('');
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <div className="container my-5">
        <div className="nova-panel nova-auth-prompt-card">
          <h4 className="fw-bold mb-2">Please sign in to view your orders</h4>
          <p className="text-muted small mb-4">Your past purchases and order receipts are saved to your account.</p>
          <Link to="/login" className="btn nova-btn-primary px-4 py-2">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small mb-0">
          <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
          <li className="breadcrumb-item active fw-semibold text-dark">My Orders</li>
        </ol>
      </nav>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold mb-0">My Orders</h4>
        <Link to="/shop" className="nova-link-primary">Continue Shopping &rarr;</Link>
      </div>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {loading ? (
        <div className="text-center py-5 text-muted">Loading your orders...</div>
      ) : orders.length === 0 ? (
        <div className="nova-panel p-5 text-center">
          <p className="text-muted mb-3">You haven&apos;t placed any orders yet.</p>
          <Link to="/shop" className="btn nova-btn-primary px-4 py-2">
            Start Shopping
          </Link>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="nova-panel nova-order-card">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-2 mb-2 border-bottom">
              <div>
                <span className="fw-bold text-dark">Order #{order.id}</span>
                <span className="text-muted small ms-2">
                  {new Date(order.created_at).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <span className="badge bg-success-subtle text-success rounded-pill px-2 py-1">
                  {order.status}
                </span>
                <span className="fw-bold text-primary">
                  &#8377;{Number(order.total_amount).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {order.items.map((item, idx) => (
              <div key={`${order.id}-${item.product_id}-${idx}`} className="nova-receipt-row">
                <div className="d-flex align-items-center gap-3 min-w-0">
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
                    <Link to={`/product/${item.product_id}`} className="text-decoration-none text-dark">
                      <div className="small fw-bold text-truncate">{item.name}</div>
                    </Link>
                    <div className="small text-muted">
                      Qty: {item.quantity} &times; &#8377;{Number(item.price_at_purchase).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
                <div className="small fw-bold text-dark flex-shrink-0">
                  &#8377;{(Number(item.price_at_purchase) * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))}

            {Number(order.discount_amount) > 0 && (
              <div className="small text-success pt-2 text-end">
                Discount applied ({order.coupon_code || 'Coupon'}): -&#8377;
                {Number(order.discount_amount).toLocaleString('en-IN')}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
