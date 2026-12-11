import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useStore } from '../context/StoreContext';

const SWATCH_CLASS_MAP = {
  Blue: 'nova-swatch--blue',
  Black: 'nova-swatch--black',
  'Onyx Black': 'nova-swatch--onyx-black',
  'Silky Black': 'nova-swatch--silky-black',
  Midnight: 'nova-swatch--midnight',
  Pink: 'nova-swatch--pink',
  Silver: 'nova-swatch--silver',
  'Fluid Silver': 'nova-swatch--fluid-silver',
  'Space Grey': 'nova-swatch--space-grey',
  'Dark Grey': 'nova-swatch--dark-grey',
  White: 'nova-swatch--white',
  'Glacier White': 'nova-swatch--glacier-white',
  Starlight: 'nova-swatch--starlight',
  'Rose Gold': 'nova-swatch--rose-gold',
  'Cobalt Violet': 'nova-swatch--cobalt-violet',
  'Amber Yellow': 'nova-swatch--amber-yellow',
  'Flowy Emerald': 'nova-swatch--flowy-emerald',
  'Jade Green': 'nova-swatch--jade-green',
  'Razor Green': 'nova-swatch--razor-green',
  Charcoal: 'nova-swatch--charcoal',
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, fetchCart, showAddedPopup } = useStore();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedStorage, setSelectedStorage] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiRequest(`/products/${id}`)
      .then((data) => {
        setProduct(data);
        const colors = typeof data.colors === 'string' ? JSON.parse(data.colors) : data.colors || ['Default'];
        const storages = typeof data.storages === 'string' ? JSON.parse(data.storages) : data.storages || ['Standard'];
        setSelectedColor(colors[0] || 'Default');
        setSelectedStorage(storages[0] || 'Standard');
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = async (goToCart = false) => {
    if (!user) {
      navigate('/login', { state: { message: 'Please sign in to add items to your cart.' } });
      return;
    }
    setErrorMsg('');
    try {
      await apiRequest('/cart', {
        method: 'POST',
        body: JSON.stringify({
          product_id: product.id,
          quantity,
          selected_color: selectedColor,
          selected_storage: selectedStorage,
        }),
      });
      await fetchCart();
      if (goToCart) {
        navigate('/cart');
      } else {
        showAddedPopup(product, quantity);
      }
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  if (loading) return <div className="container my-5 text-center text-muted">Loading product...</div>;
  if (!product) return <div className="container my-5 alert alert-danger">Product not found.</div>;

  const specs = typeof product.specs === 'string' ? JSON.parse(product.specs) : product.specs || [];
  const colors = typeof product.colors === 'string' ? JSON.parse(product.colors) : product.colors || [];
  const storages = typeof product.storages === 'string' ? JSON.parse(product.storages) : product.storages || [];
  const discountPct =
    product.original_price && Number(product.original_price) > Number(product.price)
      ? Math.round(((Number(product.original_price) - Number(product.price)) / Number(product.original_price)) * 100)
      : 0;

  return (
    <div className="container my-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small mb-0">
          <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
          <li className="breadcrumb-item">
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="text-decoration-none">
              {product.category}
            </Link>
          </li>
          <li className="breadcrumb-item active fw-semibold text-dark">{product.name}</li>
        </ol>
      </nav>

      {errorMsg && <div className="alert alert-danger py-2 px-3 small">{errorMsg}</div>}

      <div className="nova-panel nova-detail-card">
        <div className="row g-4 align-items-start">
          <div className="col-md-5">
            <div className="nova-img-stage p-4 border">
              <img
                src={product.image_url}
                alt={product.name}
                className="img-fluid nova-detail-img"
                onError={(e) => {
                  e.target.src = '/login-hero.webp';
                }}
              />
            </div>
          </div>

          <div className="col-md-7">
            <div className="small fw-semibold text-primary mb-1">{product.brand}</div>
            <h2 className="nova-detail-title">
              {product.name}{' '}
              {selectedStorage && selectedStorage !== 'Standard' && (
                <span className="text-muted fw-semibold fs-5">({selectedStorage})</span>
              )}
            </h2>

            <div className="d-flex align-items-center gap-2 mb-3 small">
              <span className="text-warning fw-semibold">&#9733; {product.rating}</span>
              <span className="text-muted">({Number(product.reviews_count).toLocaleString()} Reviews)</span>
            </div>

            <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
              <span className="nova-detail-price">
                &#8377;{Number(product.price).toLocaleString('en-IN')}
              </span>
              {product.original_price && (
                <span className="text-muted text-decoration-line-through fs-6">
                  &#8377;{Number(product.original_price).toLocaleString('en-IN')}
                </span>
              )}
              {discountPct > 0 && (
                <span className="badge bg-success px-2 py-1 fw-semibold">{discountPct}% OFF</span>
              )}
            </div>

            {specs.length > 0 && (
              <ul className="small text-secondary mb-4 ps-3">
                {specs.map((s, idx) => (
                  <li key={idx} className="mb-1">{s}</li>
                ))}
              </ul>
            )}

            {colors.length > 0 && (
              <div className="mb-3">
                <div className="fw-semibold small mb-2">
                  Color: <span className="text-primary">{selectedColor}</span>
                </div>
                <div className="d-flex gap-2 flex-wrap align-items-center">
                  {colors.map((c) => {
                    const swatchMod = SWATCH_CLASS_MAP[c];
                    return swatchMod ? (
                      <button
                        key={c}
                        type="button"
                        title={c}
                        aria-label={c}
                        onClick={() => setSelectedColor(c)}
                        className={`nova-swatch ${swatchMod} ${selectedColor === c ? 'selected' : ''}`}
                      />
                    ) : (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSelectedColor(c)}
                        className={`btn btn-sm rounded-pill ${
                          selectedColor === c ? 'nova-btn-primary' : 'btn-outline-secondary'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {storages.length > 0 && (
              <div className="mb-3">
                <div className="fw-semibold small mb-2">Storage:</div>
                <div className="d-flex gap-2 flex-wrap">
                  {storages.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedStorage(s)}
                      className={`btn btn-sm px-3 fw-semibold ${
                        selectedStorage === s ? 'nova-btn-primary' : 'btn-outline-secondary'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-4">
              <div className="fw-semibold small mb-2">Quantity:</div>
              <div className="nova-qty-stepper">
                <button
                  type="button"
                  className="btn btn-sm px-3 fw-bold"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  &minus;
                </button>
                <span className="px-3 fw-bold">{quantity}</span>
                <button
                  type="button"
                  className="btn btn-sm px-3 fw-bold"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-3">
              <button onClick={() => handleAdd(false)} className="btn nova-btn-primary px-4 py-2">
                Add to Cart
              </button>
              <button onClick={() => handleAdd(true)} className="btn btn-outline-primary px-4 py-2 fw-semibold">
                Buy Now
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-top">
          <ul className="nav nav-tabs flex-nowrap overflow-auto mb-3 nova-detail-tabs">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'description' ? 'active fw-bold text-primary' : 'text-secondary'}`}
                onClick={() => setActiveTab('description')}
              >
                Description
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'specs' ? 'active fw-bold text-primary' : 'text-secondary'}`}
                onClick={() => setActiveTab('specs')}
              >
                Specifications
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'reviews' ? 'active fw-bold text-primary' : 'text-secondary'}`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews ({Number(product.reviews_count).toLocaleString()})
              </button>
            </li>
          </ul>

          {activeTab === 'description' && (
            <p className="nova-detail-copy mb-0">{product.description}</p>
          )}
          {activeTab === 'specs' && (
            <ul className="mb-0 text-secondary">
              {specs.length > 0 ? specs.map((s, idx) => <li key={idx} className="mb-1">{s}</li>) : <li>Standard specifications included.</li>}
            </ul>
          )}
          {activeTab === 'reviews' && (
            <div className="text-secondary small">
              Rated <strong className="text-dark">{product.rating} / 5.0</strong> across{' '}
              <strong className="text-dark">{Number(product.reviews_count).toLocaleString()}</strong> verified customer reviews.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
