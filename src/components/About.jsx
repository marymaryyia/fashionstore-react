const GALLERY_IMAGES = [
  ...[5, 2, 12, 8, 11, 4, 9, 1, 7, 3, 10, 6].map((n) => `/about/about-${n}.jpg`),
  '/men/sweater-man.png',
  '/women/jeans-woman.png',
  '/women/outwear-woman.png',
  '/women/dress-woman.png',
];

export default function About() {
  return (
    <section id="about" className="grid min-h-[750px] grid-cols-1 overflow-hidden bg-[#741923] md:grid-cols-2">
      {/* --- Brand Statement --- */}
      <div className="relative flex min-h-[560px] items-center justify-center overflow-hidden px-8 py-16 text-[#F3EBDD]">
        <span className="absolute left-8 top-8 text-[10px] tracking-[0.35em]">ბრენდის შესახებ</span>
        <h2 className="origin-center -rotate-90 whitespace-nowrap text-[clamp(3.25rem,12vw,4.75rem)] font-semibold leading-none tracking-[-0.06em] md:text-[110px]">
          ICONIC
        </h2>
        <p className="absolute bottom-10 left-8 right-8 max-w-[270px] text-[11px] leading-6 tracking-[0.12em]">
          თანამედროვე სილუეტები და დეტალები ყოველდღიური სტილისთვის.
        </p>
      </div>

      {/* --- Photo Grid --- */}
      <div className="flex items-center justify-center bg-white px-3 py-8 sm:px-5 md:py-10">
        <div className="grid w-full max-w-[680px] grid-cols-4 gap-[5px]">
          {GALLERY_IMAGES.map((src) => (
            <div key={src} className="aspect-square overflow-hidden bg-white">
              <img src={src} alt="ICONIC კოლექცია" loading="lazy" className="h-full w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}