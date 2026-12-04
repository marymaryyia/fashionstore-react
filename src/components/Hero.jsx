export default function Hero() {
  return (
    <section id="home" className="flex h-[calc(100svh-68px)] min-h-[560px] bg-transparent max-md:h-auto max-md:min-h-0 max-md:flex-col" aria-label="ქალის და მამაკაცის კოლექციები">
      <a href="#categories" className="group/panel relative block flex-1 overflow-hidden text-white transition-[flex] duration-[900ms] hover:flex-[1.7] max-md:h-[56svh] max-md:min-h-[340px] max-md:flex-none">
        <img src="/img1.jpg" alt="ქალის ICONIC კოლექცია" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover/panel:scale-[1.04]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <span className="absolute bottom-8 left-8 inline-flex border border-white/80 px-6 py-3 text-[10px] tracking-[.2em] transition-all group-hover/panel:bg-white group-hover/panel:text-black">ქალის კოლექცია</span>
      </a>
      <a href="#categories" className="group/panel relative block flex-1 overflow-hidden text-white transition-[flex] duration-[900ms] hover:flex-[1.7] max-md:h-[56svh] max-md:min-h-[340px] max-md:flex-none">
        <img src="/img2.jpg" alt="მამაკაცის ICONIC კოლექცია" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[center_10%] transition-transform duration-700 group-hover/panel:scale-[1.04]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <span className="absolute bottom-8 right-8 inline-flex border border-white/80 px-6 py-3 text-[10px] tracking-[.2em] transition-all group-hover/panel:bg-white group-hover/panel:text-black">კაცის კოლექცია</span>
      </a>
    </section>
  );
}
