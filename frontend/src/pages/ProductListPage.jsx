import { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useStore } from '../context/StoreContext';

const ALL_CATEGORIES = ['Mobiles', 'Laptops', 'Audio', 'Wearables', 'Accessories', 'Home Tech'];
const ALL_BRANDS = [
  'Apple',
  'Samsung',
  'OnePlus',
  'Xiaomi',
  'Realme',
  'Nothing',
  'Dell',
  'HP',
  'Lenovo',
  'ASUS',
  'Sony',
  'Bose',
  'JBL',
  'Sennheiser',
  'Amazfit',
  'Anker',
  'Logitech',
  'Keychron',
  'Belkin',
  'Amazon',
  'Google',
  'Philips',
  'TP-Link',
];

const ITEMS_PER_PAGE = 6;

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [wishlist, setWishlist] = useState({});
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { user, fetchCart, showAddedPopup } = useStore();
  const navigate = useNavigate();

  const search = searchParams.get('search') || '';
  const selectedCategory = searchParams.get('category') || '';
  const selectedBrand = searchParams.get('brand') || '';
  const maxPrice = searchParams.get('maxPrice') || '150000';
  const minRating = searchParams.get('rating') || '';
  const sort = searchParams.get('sort') || 'popularity';
  const currentPage = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (selectedCategory) params.set('category', selectedCategory);
    if (selectedBrand) params.set('brand', selectedBrand);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (minRating) params.set('rating', minRating);
    if (sort) params.set('sort', sort);
    params.set('page', String(currentPage));
    params.set('limit', String(ITEMS_PER_PAGE));

    apiRequest(`/products?${params.toString()}`)
      .then((data) => {
        setProducts(data.products || []);
        setTotal(data.total || 0);
        setTotalPages(Math.max(1, data.totalPages || 1));
      })
      .catch(() => {
        setProducts([]);
        setTotal(0);
        setTotalPages(1);
      })
      .finally(() => setLoading(false));
  }, [search, selectedCategory, selectedBrand, maxPrice, minRating, sort, currentPage]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  };

  const goToPage = (pageNumber) => {
    const next = new URLSearchParams(searchParams);
    if (pageNumber <= 1) next.delete('page');
    else next.set('page', String(pageNumber));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = async (product) => {
    if (!user) {
      navigate('/login', { state: { message: 'Please sign in to add items to your cart.' } });
      return;
    }
    setErrorMsg('');
    try {
      await apiRequest('/cart', {
        method: 'POST',
        body: JSON.stringify({ product_id: product.id, quantity: 1 }),
      });
      await fetchCart();
      showAddedPopup(product, 1);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <div className="container my-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small mb-0">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none">Home</Link>
          </li>
          <li className="breadcrumb-item active fw-semibold text-dark">
            {selectedCategory || (search ? `Search: "${search}"` : 'All Products')}
          </li>
        </ol>
      </nav>

      {errorMsg && <div className="alert alert-danger py-2 px-3 small">{errorMsg}</div>}

      <div className="row g-4">
        <div className="col-12 d-md-none">
          <button
            type="button"
            className="btn btn-outline-primary w-100 fw-semibold d-flex justify-content-between align-items-center"
            onClick={() => setFiltersOpen((prev) => !prev)}
          >
            <span>Filters &amp; Categories</span>
            <span>{filtersOpen ? 'Hide ▲' : 'Show ▼'}</span>
          </button>
        </div>

        <aside className={`col-md-3 ${filtersOpen ? 'd-block' : 'd-none d-md-block'}`}>
          <div className="nova-panel nova-filter-panel">
            <div className="nova-filter-header">
              <h6 className="fw-bold mb-0">Filters</h6>
              <button
                className="btn btn-link btn-sm p-0 nova-link-primary"
                onClick={() => setSearchParams({})}
              >
                Clear All
              </button>
            </div>

            <div className="mb-4">
              <div className="nova-filter-label">Category</div>
              <div className="form-check mb-1">
                <input
                  className="form-check-input"
                  type="radio"
                  name="category"
                  id="cat-all"
                  checked={selectedCategory === ''}
                  onChange={() => updateFilter('category', '')}
                />
                <label className="form-check-label small" htmlFor="cat-all">All Categories</label>
              </div>
              {ALL_CATEGORIES.map((cat) => (
                <div key={cat} className="form-check mb-1">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="category"
                    id={`cat-${cat}`}
                    checked={selectedCategory === cat}
                    onChange={() => updateFilter('category', cat)}
                  />
                  <label className="form-check-label small" htmlFor={`cat-${cat}`}>{cat}</label>
                </div>
              ))}
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="nova-filter-label mb-0">Max Price</span>
                <span className="small fw-bold text-primary">
                  &#8377;{Number(maxPrice).toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                className="form-range"
                min="2000"
                max="150000"
                step="1000"
                value={maxPrice}
                onChange={(e) => updateFilter('maxPrice', e.target.value)}
              />
              <div className="nova-range-labels">
                <span>&#8377;2,000</span>
                <span>&#8377;1,50,000</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="nova-filter-label d-block">Brand</label>
              <select
                className="form-select form-select-sm"
                value={selectedBrand}
                onChange={(e) => updateFilter('brand', e.target.value)}
              >
                <option value="">All Brands</option>
                {ALL_BRANDS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="nova-filter-label d-block">Rating</label>
              <select
                className="form-select form-select-sm"
                value={minRating}
                onChange={(e) => updateFilter('rating', e.target.value)}
              >
                <option value="">Any Rating</option>
                <option value="4.5">4.5 &#9733; &amp; above</option>
                <option value="4.0">4.0 &#9733; &amp; above</option>
              </select>
            </div>
          </div>
        </aside>

        <section className="col-md-9">
          <div className="nova-panel nova-sort-bar">
            <div>
              <h5 className="fw-bold mb-0">
                {selectedCategory || 'All Products'}{' '}
                <span className="text-muted fs-6 fw-normal">({total} Products)</span>
              </h5>
              {search && (
                <div className="small text-muted">
                  Showing results for &ldquo;{search}&rdquo;{' '}
                  <button
                    className="btn btn-link btn-sm p-0 text-decoration-none"
                    onClick={() => updateFilter('search', '')}
                  >
                    (clear)
                  </button>
                </div>
              )}
            </div>
            <select
              className="form-select form-select-sm w-auto"
              value={sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
            >
              <option value="popularity">Sort by: Popularity</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {loading ? (
            <div className="text-center py-5 text-muted">Loading products...</div>
          ) : products.length === 0 ? (
            <div className="nova-panel p-5 text-center">
              <h6 className="fw-bold mb-2">No products found</h6>
              <p className="text-muted small mb-3">Try adjusting your price range, brand, or search keyword.</p>
              <button className="btn nova-btn-primary btn-sm px-4" onClick={() => setSearchParams({})}>
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="row g-3">
                {products.map((p) => {
                  const discountPct =
                    p.original_price && Number(p.original_price) > Number(p.price)
                      ? Math.round(((Number(p.original_price) - Number(p.price)) / Number(p.original_price)) * 100)
                      : 0;

                  return (
                    <div key={p.id} className="col-sm-6 col-lg-4">
                      <div className="nova-card card h-100 position-relative">
                        <div className="nova-card-overlay">
                          {discountPct > 0 ? (
                            <span className="nova-discount-pill">{discountPct}% OFF</span>
                          ) : (
                            <span></span>
                          )}
                          <button
                            type="button"
                            aria-label="Wishlist"
                            onClick={() => setWishlist((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                            className={`nova-wishlist-btn ${wishlist[p.id] ? 'liked' : ''}`}
                          >
                            &#9829;
                          </button>
                        </div>

                        <Link to={`/product/${p.id}`} className="nova-img-stage mb-2 d-block">
                          <img
                            src={p.image_url}
                            alt={p.name}
                            className="nova-list-thumb"
                            onError={(e) => {
                              e.target.src = '/login-hero.webp';
                            }}
                          />
                        </Link>

                        <div className="card-body d-flex flex-column pt-1 pb-2 px-2">
                          <div className="nova-card-brand">{p.brand}</div>
                          <Link to={`/product/${p.id}`} className="text-decoration-none">
                            <h6 className="nova-card-title text-truncate">{p.name}</h6>
                          </Link>
                          <div className="nova-price-row">
                            <span className="nova-price-primary">
                              &#8377;{Number(p.price).toLocaleString('en-IN')}
                            </span>
                            {p.original_price && (
                              <span className="nova-price-strike">
                                &#8377;{Number(p.original_price).toLocaleString('en-IN')}
                              </span>
                            )}
                          </div>
                          <div className="nova-rating-text mb-3">
                            &#9733; {p.rating}{' '}
                            <span className="nova-rating-count">({Number(p.reviews_count).toLocaleString()})</span>
                          </div>
                          <button
                            onClick={() => handleAddToCart(p)}
                            className="btn nova-btn-primary btn-sm mt-auto w-100 py-2"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <nav className="nova-pagination" aria-label="Product pagination">
                  <button
                    type="button"
                    className="nova-page-nav"
                    disabled={currentPage <= 1}
                    onClick={() => goToPage(currentPage - 1)}
                  >
                    &lsaquo; Previous
                  </button>

                  {pageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`nova-page-num ${num === currentPage ? 'active' : ''}`}
                      onClick={() => goToPage(num)}
                    >
                      {num}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="nova-page-nav"
                    disabled={currentPage >= totalPages}
                    onClick={() => goToPage(currentPage + 1)}
                  >
                    Next &rsaquo;
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
