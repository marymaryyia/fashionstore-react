import { useState } from 'react';

const INPUT_CLASS =
  'w-full rounded-xl border border-[#101010]/50 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#741923]';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <section id="contact" className="bg-[#F3EBDD] px-5 py-20 text-[#101010] sm:px-8 lg:px-14 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-24">
        {/* --- Contact Form --- */}
        <div className="rounded-2xl border border-[#101010]/40 p-6 sm:p-9 lg:p-10">
          <h2 className="mb-12 text-2xl font-medium sm:text-3xl">მოგვწერე</h2>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-3 block text-sm font-medium">
                  სახელი *
                </label>
                <input id="contact-name" name="name" required placeholder="სახელი" className={INPUT_CLASS} />
              </div>

              <div>
                <label htmlFor="contact-phone" className="mb-3 block text-sm font-medium">
                  ტელეფონი
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="+995 XXX XXX XXX"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-3 block text-sm font-medium">
                ელფოსტა *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="name@example.com"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-3 block text-sm font-medium">
                შეტყობინება *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                placeholder="შეტყობინება..."
                className={`${INPUT_CLASS} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="min-w-[190px] rounded-full bg-[#101010] px-9 py-4 text-sm text-white transition duration-300 hover:bg-[#741923]"
            >
              გაგზავნა <span className="ml-3">↗</span>
            </button>

            {submitted && (
              <p role="status" className="text-xs text-[#741923]">
                შეტყობინება გაიგზავნა.
              </p>
            )}
          </form>
        </div>

        {/* --- Contact Info --- */}
        <div className="pt-2 lg:pt-8">
          <h2 className="mb-10 text-5xl font-medium tracking-tight sm:text-6xl">კონტაქტი</h2>

          <div className="mb-10">
            <h3 className="mb-3 text-lg font-semibold">გაქვს შეკითხვა?</h3>
            <p className="max-w-md text-sm leading-7 text-black/65">მოგვწერე და მალე გიპასუხებთ.</p>
          </div>

          <div className="mb-7">
            <h3 className="mb-5 text-sm font-semibold">სამუშაო საათები</h3>
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-black/60">ორშაბათი – პარასკევი</span>
              <span className="font-medium">10:00 – 18:00</span>
            </div>
          </div>

          <div className="ml-auto mt-8 h-[260px] w-full max-w-[800px] overflow-hidden bg-white sm:h-[300px]">
            <img
              src="/contactimg.png"
              loading="lazy"
              alt="ICONIC კოლექცია"
              className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}