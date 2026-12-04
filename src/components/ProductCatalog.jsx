import { useEffect, useMemo, useState } from 'react';
import { getProducts } from '../api/api';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

const categoryLabels = {
  all: 'ყველა კატეგორია',
  'mens-shirts': 'მამაკაცის პერანგები', 'mens-shoes': 'მამაკაცის ფეხსაცმელი', 'mens-watches': 'მამაკაცის საათები',
  'womens-dresses': 'ქალის კაბები', tops: 'ტოპები', 'womens-shoes': 'ქალის ფეხსაცმელი',
  'womens-bags': 'ქალის ჩანთები', 'womens-jewellery': 'სამკაული', sunglasses: 'სათვალეები'
};

export default function ProductCatalog({ onAddToBag }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('all');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [visibleCount, setVisibleCount] = useState(8);

  const loadProducts = async (signal) => {
    setLoading(true);
    setError('');
    try {
      const items = await getProducts(signal);
      setProducts(items);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message || 'დაფიქსირდა შეცდომა.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);
    return () => controller.abort();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (gender === 'women') result = result.filter((p) => ['womens-dresses', 'tops', 'womens-shoes', 'womens-bags', 'womens-jewellery'].includes(p.category));
    if (gender === 'men') result = result.filter((p) => ['mens-shirts', 'mens-shoes', 'mens-watches'].includes(p.category));
    if (category !== 'all') result = result.filter((p) => p.category === category);
    if (search.trim()) result = result.filter((p) => `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(search.trim().toLowerCase()));
    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sort === 'name') result.sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [products, gender, category, search, sort]);

  const categories = Object.keys(categoryLabels).filter((key) => key === 'all' || products.some((p) => p.category === key));
  const shownProducts = filteredProducts.slice(0, visibleCount);

  const changeGender = (value) => { setGender(value); setCategory('all'); setVisibleCount(8); };
  const changeCategory = (value) => { setCategory(value); setVisibleCount(8); };

  return <section id="api-products" className="scroll-mt-20 bg-[#eee5d8] px-[clamp(20px,4vw,56px)] py-16 md:py-24">
    <div className="mx-auto max-w-[1328px]">
      <div className="mb-9 flex flex-col justify-between gap-5 border-b border-[#d9d1c7] pb-6 md:flex-row md:items-end">
        <div><p className="mb-3 text-[10px] tracking-[.25em] text-[#741923]">THE ICONIC SELECTION</p><h2 className="text-3xl font-normal sm:text-4xl">აღმოაჩინე კოლექცია</h2><p className="mt-3 max-w-xl text-xs leading-6 text-black/55">შეარჩიე შენი სტილი — დაათვალიერე პროდუქტები, მოძებნე სასურველი ნივთი და გაფილტრე კოლექცია.</p></div>
        <p className="text-xs text-black/50">{loading ? 'იტვირთება...' : `${filteredProducts.length} პროდუქტი`}</p>
      </div>

      <div className="mb-7 grid grid-cols-1 gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
        <label className="relative block"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-black/45">⌕</span><input value={search} onChange={(e) => { setSearch(e.target.value); setVisibleCount(8); }} placeholder="პროდუქტის ძიება..." className="w-full border border-[#d5cabe] bg-[#F8F4ED] py-3.5 pl-11 pr-4 text-xs outline-none transition focus:border-[#741923]" /></label>
        <label className="relative"><span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-black/45">☷</span><select value={gender} onChange={(e) => changeGender(e.target.value)} className="w-full appearance-none border border-[#d5cabe] bg-[#F8F4ED] px-4 py-3.5 pl-10 text-xs outline-none focus:border-[#741923]"><option value="all">ქალის და კაცის კოლექცია</option><option value="women">ქალის კოლექცია</option><option value="men">კაცის კოლექცია</option></select></label>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="w-full border border-[#d5cabe] bg-[#F8F4ED] px-4 py-3.5 text-xs outline-none focus:border-[#741923]"><option value="featured">დალაგება: რეკომენდებული</option><option value="price-low">ფასი: დაბლიდან მაღლისკენ</option><option value="price-high">ფასი: მაღლიდან დაბლისკენ</option><option value="name">სახელით: A–Z</option></select>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">{categories.map((key) => <button key={key} onClick={() => changeCategory(key)} className={`border px-4 py-2 text-[10px] transition ${category === key ? 'border-[#741923] bg-[#741923] text-white' : 'border-[#d5cabe] bg-transparent hover:border-[#741923]'}`}>{categoryLabels[key]}</button>)}</div>

      {loading && <Loader />}
      {!loading && error && <ErrorMessage message={error} onRetry={() => { const controller = new AbortController(); loadProducts(controller.signal); }} />}
      {!loading && !error && filteredProducts.length === 0 && <div className="py-20 text-center text-sm text-black/55">შედეგები ვერ მოიძებნა. შეცვალე ძიების სიტყვა ან ფილტრი.</div>}
      {!loading && !error && filteredProducts.length > 0 && <>
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">{shownProducts.map((product) => <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} />)}</div>
        {visibleCount < filteredProducts.length && <div className="mt-12 text-center"><button onClick={() => setVisibleCount((count) => count + 8)} className="border border-[#101010] px-9 py-4 text-[10px] tracking-[.15em] transition hover:bg-[#101010] hover:text-white">მეტის ნახვა</button></div>}
      </>}
    </div>
    <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToBag={(product) => { onAddToBag(product); setSelectedProduct(null); }} />
  </section>;
}
