import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function CartAddedModal() {
  const { addedPopup, closeAddedPopup, cartCount } = useStore();
  const navigate = useNavigate();

  if (!addedPopup) return null;

  const { product, quantity } = addedPopup;

  const handleGoToCart = () => {
    closeAddedPopup();
    navigate('/cart');
  };

  return (
    <div className="nova-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cart-added-title">
      <div className="nova-modal-card">
        <div className="nova-success-badge">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h4 id="cart-added-title" className="nova-modal-title">
          Added to Cart!
        </h4>

        <div className="nova-added-preview">
          <div className="nova-img-stage p-2 border flex-shrink-0">
            <img
              src={product.image_url}
              alt={product.name}
              className="nova-added-thumb"
              onError={(e) => {
                e.target.src = '/login-hero.webp';
              }}
            />
          </div>
          <div className="text-start min-w-0">
            <div className="fw-bold text-dark text-truncate">{product.name}</div>
            <div className="small text-muted">
              Qty: {quantity} &middot; &#8377;{Number(product.price).toLocaleString('en-IN')}
            </div>
            <div className="small fw-semibold text-primary mt-1">
              Cart now has {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </div>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row gap-2">
          <button
            type="button"
            onClick={closeAddedPopup}
            className="btn nova-btn-secondary flex-fill py-2"
          >
            Continue Shopping
          </button>
          <button
            type="button"
            onClick={handleGoToCart}
            className="btn nova-btn-primary flex-fill py-2"
          >
            Go to Cart &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
