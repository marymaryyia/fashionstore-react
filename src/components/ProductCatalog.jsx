import { useEffect, useMemo, useState } from 'react';
import { getProducts } from '../api/api';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

// --- Constants ---
const PAGE_SIZE = 8;

const WOMEN_CATEGORIES = ['womens-dresses', 'tops', 'womens-shoes', 'womens-bags', 'womens-jewellery'];
const MEN_CATEGORIES = ['mens-shirts', 'mens-shoes', 'mens-watches'];

const CATEGORY_LABELS = {
  all: 'ყველა კატეგორია',
  'mens-shirts': 'მამაკაცის პერანგები',
  'mens-shoes': 'მამაკაცის ფეხსაცმელი',
  'mens-watches': 'მამაკაცის საათები',
  'womens-dresses': 'ქალის კაბები',
  tops: 'ტოპები',
  'womens-shoes': 'ქალის ფეხსაცმელი',
  'womens-bags': 'ქალის ჩანთები',
  'womens-jewellery': 'სამკაული',
  sunglasses: 'სათვალეები',
};

const CONTROL_CLASS =
  'w-full border border-[#d5cabe] bg-[#F8F4ED] py-3.5 text-xs outline-none transition focus:border-[#741923]';

export default function ProductCatalog({ onAddToBag }) {
  // --- State ---
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('all');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // --- Data Fetching ---
  const loadProducts = async (signal) => {
    setLoading(true);
    setError('');

    try {
      const items = await getProducts(signal);
      setProducts(items);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'დაფიქსირდა შეცდომა.');
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);
    return () => controller.abort();
  }, []);

  // --- Filtering & Sorting ---
  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = products.filter((p) => {
      if (gender === 'women' && !WOMEN_CATEGORIES.includes(p.category)) return false;
      if (gender === 'men' && !MEN_CATEGORIES.includes(p.category)) return false;
      if (category !== 'all' && p.category !== category) return false;
      if (query && !`${p.title} ${p.description} ${p.category}`.toLowerCase().includes(query)) return false;
      return true;
    });

    if (sort === 'price-low') return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') return [...filtered].sort((a, b) => b.price - a.price);
    if (sort === 'name') return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    return filtered;
  }, [products, gender, category, search, sort]);

  const availableCategories = useMemo(
    () => Object.keys(CATEGORY_LABELS).filter((key) => key === 'all' || products.some((p) => p.category === key)),
    [products]
  );

  const shownProducts = filteredProducts.slice(0, visibleCount);

  const handleGenderChange = (value) => {
    setGender(value);
    setCategory('all');
    setVisibleCount(PAGE_SIZE);
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="api-products" className="scroll-mt-20 bg-[#eee5d8] px-[clamp(20px,4vw,56px)] py-16 md:py-24">
      <div className="mx-auto max-w-[1328px]">
        <div className="mb-9 flex flex-col justify-between gap-5 border-b border-[#d9d1c7] pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] tracking-[.25em] text-[#741923]">ICONIC SELECTION</p>
            <h2 className="text-3xl font-normal sm:text-4xl">კოლექცია</h2>
          </div>
          <p className="text-xs text-black/50">
            {loading ? 'იტვირთება...' : `${filteredProducts.length} პროდუქტი`}
          </p>
        </div>

        {/* --- Search & Filters --- */}
        <div className="mb-7 grid grid-cols-1 gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
          <label className="relative block">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-black/45">⌕</span>
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="ძიება..."
              className={`${CONTROL_CLASS} pl-11 pr-4`}
            />
          </label>

          <label className="relative block">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-black/45">☷</span>
            <select
              value={gender}
              onChange={(e) => handleGenderChange(e.target.value)}
              className={`${CONTROL_CLASS} appearance-none pl-10 pr-4`}
            >
              <option value="all">ყველა კოლექცია</option>
              <option value="women">ქალი</option>
              <option value="men">კაცი</option>
            </select>
          </label>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className={`${CONTROL_CLASS} px-4`}
          >
            <option value="featured">რეკომენდებული</option>
            <option value="price-low">ფასი: ზრდადობით</option>
            <option value="price-high">ფასი: კლებადობით</option>
            <option value="name">სახელით: A–Z</option>
          </select>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {availableCategories.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleCategoryChange(key)}
              className={`border px-4 py-2 text-[10px] transition ${
                category === key
                  ? 'border-[#741923] bg-[#741923] text-white'
                  : 'border-[#d5cabe] hover:border-[#741923]'
              }`}
            >
              {CATEGORY_LABELS[key]}
            </button>
          ))}
        </div>

        {/* --- Product Grid --- */}
        {loading && <Loader />}

        {!loading && error && <ErrorMessage message={error} onRetry={() => loadProducts()} />}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="py-20 text-center text-sm text-black/55">პროდუქტები ვერ მოიძებნა.</p>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {shownProducts.map((product) => (
                <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} />
              ))}
            </div>

            {visibleCount < filteredProducts.length && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  className="border border-[#101010] px-9 py-4 text-[10px] tracking-[.15em] transition hover:bg-[#101010] hover:text-white"
                >
                  მეტის ნახვა
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={(product) => {
          onAddToBag(product);
          setSelectedProduct(null);
        }}
      />
    </section>
  );
}