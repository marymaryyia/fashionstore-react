export default function ProductCard({ product, onSelect }) {
  return (
    <button type="button" onClick={() => onSelect(product)} className="group text-left">
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-white/60 p-5">
        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
        />

        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EBDD] opacity-0 transition group-hover:opacity-100"
        >
          ↗
        </span>

        {product.discountPercentage > 0 && (
          <span className="absolute left-3 top-3 bg-[#741923] px-2 py-1 text-[9px] tracking-wider text-white">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>

      <div className="flex items-start justify-between gap-3 pt-3">
        <div>
          <h3 className="line-clamp-2 text-xs leading-5">{product.title}</h3>
          <p className="mt-1 text-[10px] capitalize text-black/45">
            {product.category.replaceAll('-', ' ')}
          </p>
        </div>
        <span className="whitespace-nowrap text-xs">${product.price.toFixed(2)}</span>
      </div>
    </button>
  );
}