const PANELS = [
  {
    image: '/img1.jpg',
    alt: 'ქალის ICONIC კოლექცია',
    label: 'ქალის კოლექცია',
    imagePosition: 'object-center',
    labelPosition: 'left-8',
  },
  {
    image: '/img2.jpg',
    alt: 'მამაკაცის ICONIC კოლექცია',
    label: 'კაცის კოლექცია',
    imagePosition: 'object-[center_10%]',
    labelPosition: 'right-8',
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="ქალის და მამაკაცის კოლექციები"
      className="flex flex-col md:h-[calc(100svh-68px)] md:min-h-[560px] md:flex-row"
    >
      {PANELS.map(({ image, alt, label, imagePosition, labelPosition }) => (
        <a
          key={label}
          href="#categories"
          className="group relative block h-[56svh] min-h-[340px] overflow-hidden text-white md:h-auto md:min-h-0 md:flex-1 md:transition-[flex] md:duration-[900ms] md:hover:flex-[1.7]"
        >
          <img
            src={image}
            alt={alt}
            fetchPriority="high"
            className={`absolute inset-0 h-full w-full object-cover ${imagePosition} transition-transform duration-700 group-hover:scale-105`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <span
            className={`absolute bottom-8 ${labelPosition} inline-flex border border-white/80 px-6 py-3 text-[10px] tracking-[.2em] transition-colors group-hover:bg-white group-hover:text-black`}
          >
            {label}
          </span>
        </a>
      ))}
    </section>
  );
}