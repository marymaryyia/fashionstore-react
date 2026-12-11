// --- Category Data ---
const WOMEN_CATEGORIES = [
  ['ქურთუკი', '/women/outwear-woman.png'],
  ['სვიტერი', '/women/sweater-woman.png'],
  ['ჯინსები', '/women/jeans-woman.png'],
  ['კაბები', '/women/dress-woman.png'],
  ['აქსესუარები', '/women/accessories-woman.png'],
];

const MEN_CATEGORIES = [
  ['ქურთუკი', '/men/outwear-man.png'],
  ['სვიტერი', '/men/sweater-man.png'],
  ['ჯინსები', '/men/jeans-man.png'],
  ['პერანგები', '/men/shirt-man.png'],
  ['აქსესუარები', '/men/accessories-man.png'],
];

// --- Category Row ---
function CategoryRow({ title, items, id }) {
  return (
    <div id={id} className="mb-14 scroll-mt-24 last:mb-0">
      <div className="mb-8 flex items-end justify-between border-b border-[#d9d1c7] pb-4">
        <h2 className="text-3xl font-normal">{title}</h2>
        <a href="#api-products" className="text-[10px] tracking-[.12em] hover:text-[#6e0f26]">
          ყველა პროდუქტი →
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
        {items.map(([name, image]) => (
          <a
            key={name}
            href="#api-products"
            className="group block border border-transparent p-2 transition-colors duration-300 hover:border-[#6e0f26]"
          >
            <div className="flex aspect-[4/5] items-center justify-center overflow-hidden">
              <img
                src={image}
                alt={`${title} — ${name}`}
                loading="lazy"
                className="h-full w-full object-contain p-3 transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between gap-2 pt-4">
              <h3 className="text-xs">{name}</h3>
              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#6e0f26]">
                →
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function CategorySection() {
  return (
    <section id="categories" className="mx-auto max-w-[1440px] px-[clamp(20px,4vw,56px)] py-14 md:py-20">
      <CategoryRow title="ქალი" items={WOMEN_CATEGORIES} id="women-products" />
      <CategoryRow title="კაცი" items={MEN_CATEGORIES} id="men-products" />
    </section>
  );
}