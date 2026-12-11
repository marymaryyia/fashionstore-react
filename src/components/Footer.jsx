const NAV_LINKS = [
  ['მთავარი', '#home'],
  ['კოლექცია', '#categories'],
  ['ჩვენ შესახებ', '#about'],
  ['კონტაქტი', '#contact'],
];

export default function Footer() {
  return (
    <footer className="bg-[#101010] px-5 py-12 text-white sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <a href="#home" className="inline-block self-start">
            <img src="/iconic_logo_beige.png" alt="ICONIC" className="max-h-[55px] max-w-[180px] object-contain" />
          </a>

          <div>
            <h3 className="mb-6 text-xs font-medium text-white/45">ნავიგაცია</h3>
            <nav className="flex flex-col items-start gap-4 text-sm text-white/80">
              {NAV_LINKS.map(([label, href]) => (
                <a key={href} href={href} className="transition hover:text-[#c78a91]">
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-6 text-xs font-medium text-white/45">ელფოსტა</h3>
            <a href="mailto:iconicshop@gmail.com" className="text-sm text-white/80 transition hover:text-white">
              iconicshop@gmail.com
            </a>
          </div>

          <div>
            <h3 className="mb-6 text-xs font-medium text-white/45">სამუშაო საათები</h3>
            <div className="space-y-3 text-sm text-white/80">
              <p>ორშაბათი – პარასკევი</p>
              <p className="text-white/50">10:00 – 18:00</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="text-[10px] tracking-wide text-white/40">© 2026 ICONIC. ყველა უფლება დაცულია.</p>
          <a href="#home" className="text-xs text-white/60 transition hover:text-white">
            ზემოთ დაბრუნება ↑
          </a>
        </div>
      </div>
    </footer>
  );
}