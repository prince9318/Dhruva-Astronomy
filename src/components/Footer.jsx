export default function Footer() {
  return (
    <>
      <div className="text-center font-['LEMON_MILK'] font-bold text-[20px] leading-[100%] tracking-[0.02em] text-white/95">
        “ASTRONOMY COMPELS THE SOUL TO LOOK UPWARDS AND LEADS US FROM THIS WORLD
        TO ANOTHER”
      </div>

      <footer className="relative mt-10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between text-[13px] text-white/65">
          <div className="flex items-center gap-2 hover:text-white/90 transition">
            <span>💬</span>
            <span>Let&apos;s chat</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-white/60">
            {["Home", "Experts", "About us", "Podcasts", "Contacts"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-white/90 transition outline-none focus:outline-none focus:ring-0"
                >
                  {item}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-2 hover:text-white/90 transition">
            <span>✉</span>
            <span>info@logoipsum.com</span>
          </div>
        </div>
      </footer>
    </>
  );
}
