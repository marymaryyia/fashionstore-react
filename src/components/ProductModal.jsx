import { useEffect } from 'react';

export default function ProductModal({ product, onClose, onAddToBag }) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;
  return <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div role="dialog" aria-modal="true" aria-labelledby="product-title" className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#F3EBDD] md:grid-cols-2">
      <button onClick={onClose} aria-label="დახურვა" className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EBDD]"><span className="text-2xl">×</span></button>
      <div className="flex min-h-[300px] items-center justify-center bg-white p-8"><img src={product.images?.[0] || product.thumbnail} alt={product.title} className="max-h-[440px] w-full object-contain" /></div>
      <div className="flex flex-col justify-center p-7 sm:p-10">
        <p className="mb-3 text-[10px] uppercase tracking-[.2em] text-[#741923]">{product.category.replaceAll('-', ' ')}</p>
        <h2 id="product-title" className="mb-4 text-2xl">{product.title}</h2>
        <p className="mb-4 text-xl">${product.price.toFixed(2)}</p>
        <div className="mb-5 flex items-center gap-2 text-xs text-black/60"><span className="text-[#741923]">★</span> {product.rating} / 5 · {product.stock} მარაგში</div>
        <p className="mb-8 text-sm leading-7 text-black/65">{product.description}</p>
        <button onClick={() => onAddToBag(product)} className="flex items-center justify-center gap-3 bg-[#101010] px-6 py-4 text-xs tracking-wider text-white transition hover:bg-[#741923]"><span aria-hidden="true">♧</span> ჩანთაში დამატება</button>
      </div>
    </div>
  </div>;
}
