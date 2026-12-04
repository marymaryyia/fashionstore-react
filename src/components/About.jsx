const photos = [5, 2, 12, 8, 11, 4, 9, 1, 7, 3, 10, 6];
export default function About() {
  return <section id="about" className="min-h-[750px] overflow-hidden bg-[#741923]">
    <div className="grid min-h-[750px] grid-cols-1 md:grid-cols-2">
      <div className="relative flex min-h-[560px] items-center justify-center overflow-hidden px-8 py-16 text-[#F3EBDD]">
        <div className="absolute left-8 top-8 text-[10px] tracking-[0.35em]">ბრენდის შესახებ</div>
        <h2 className="origin-center rotate-[-90deg] whitespace-nowrap text-[clamp(3.25rem,12vw,4.75rem)] font-semibold leading-none tracking-[-0.06em] md:text-[110px]">ICONIC</h2>
        <div className="absolute bottom-10 left-8 right-8"><p className="max-w-[270px] text-[11px] leading-6 tracking-[0.12em]">თანამედროვე არჩევანი, გამორჩეული დეტალები და სტილი, რომელიც ყოველდღიურობას განსაკუთრებულს ხდის.</p></div>
      </div>
      <div className="flex items-center justify-center bg-white px-3 py-8 sm:px-5 md:py-10"><div className="grid w-full max-w-[680px] grid-cols-4 gap-[5px]">
        {photos.map((number) => <div key={number} className="aspect-square overflow-hidden bg-white"><img src={`/about/about-${number}.jpg`} alt="ICONIC კოლექცია" loading="lazy" className="h-full w-full object-contain" /></div>)}
        {['/men/sweater-man.png', '/women/jeans-woman.png', '/women/outwear-woman.png', '/women/dress-woman.png'].map((src) => <div key={src} className="aspect-square overflow-hidden bg-white"><img src={src} alt="ICONIC კოლექცია" loading="lazy" className="h-full w-full object-contain" /></div>)}
      </div></div>
    </div>
  </section>;
}
