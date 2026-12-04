import { useState } from 'react';

const links = [
  ['მთავარი', '#home'], ['კოლექცია', '#categories'],
  ['ჩვენ შესახებ', '#about'], ['კონტაქტი', '#contact']
];

export default function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-[#f7f4ef]/80 shadow-[0_4px_24px_rgba(70,50,35,0.06)] backdrop-blur-2xl">
      <div className="relative flex h-[68px] items-center justify-between px-[clamp(20px,4vw,56px)] max-md:h-[62px]">
        <a href="#home" aria-label="ICONIC მთავარი გვერდი" onClick={closeMenu}>
          <img src="/logo4.png" alt="ICONIC Fashion Store" className="h-[50px] w-auto max-md:h-[46px]" />
        </a>
        <nav aria-label="მთავარი ნავიგაცია" className="hidden items-center gap-[clamp(20px,3vw,44px)] text-[11px] tracking-[.08em] md:flex">
          {links.map(([label, href]) => <a key={href} href={href} className="transition-colors hover:text-[#6e0f26]">{label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#api-products" aria-label="კალათა" className="relative flex h-10 w-10 items-center justify-center">
            <span aria-hidden="true" className="text-xl">♧</span>
            {cartCount > 0 && <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#741923] px-1 text-[9px] text-white">{cartCount}</span>}
          </a>
          <button type="button" aria-label={menuOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="flex h-10 w-10 items-center justify-center md:hidden">
            {menuOpen ? <span className="text-2xl">×</span> : <span className="text-2xl">☰</span>}
          </button>
        </div>
        {menuOpen && <nav aria-label="მობილური ნავიგაცია" className="absolute right-4 top-[calc(100%+8px)] z-50 flex min-w-[220px] flex-col gap-5 border border-white/60 bg-[#f7f4ef]/95 px-7 py-6 text-[12px] tracking-[.1em] shadow-xl md:hidden">
          {links.map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="hover:text-[#6e0f26]">{label}</a>)}
        </nav>}
      </div>
    </header>
  );
}
