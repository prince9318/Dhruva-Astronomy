export default function Podcast() {
  return (
    <div className="min-h-screen bg-[url('/bg-stars.jpg')] bg-cover bg-center text-white">
      {/* ================= HERO TITLE ================= */}

      <section className="flex justify-center px-6">
        <h1 className="text-6xl md:text-[140px] font-extrabold tracking-widest leading-none">
          P
          <span className="inline-block align-middle mx-2 md:mx-4">
            <img
              src="/moon.png"
              alt="moon"
              className="w-12 md:w-28 inline-block"
            />
          </span>
          DCAST
        </h1>
      </section>

      {/* ================= PODCAST HERO CAROUSEL ================= */}
      <section className="relative max-w-325 mx-auto mt-14 px-6">
        {/* CARD */}
        <div
          className="group relative overflow-hidden"
          style={{ height: "400px", borderRadius: "40px" }}
        >
          <img
            src="/podcost-1.jpg"
            alt="podcast"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* DARK HOVER OVERLAY */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition" />

          {/* YOUTUBE LABEL */}
          <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 flex items-center gap-2 text-sm">
            <span className="text-red-500">▶</span>
            <span className="opacity-90">Available on YouTube</span>
          </div>
        </div>
      </section>

      <section className="relative max-w-325 mx-auto mt-14 px-6">
        {/* CARD */}
        <div
          className="group relative overflow-hidden"
          style={{ height: "400px", borderRadius: "40px" }}
        >
          <img
            src="/podcost-2.jpg"
            alt="podcast"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* DARK HOVER OVERLAY */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition" />

          {/* YOUTUBE LABEL */}
          <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 flex items-center gap-2 text-sm">
            <span className="text-red-500">▶</span>
            <span className="opacity-90">Available on YouTube</span>
          </div>
        </div>
      </section>

      {/* ================= PODCAST OF THE WEEK ================= */}
      <section className="max-w-325 mx-auto mt-28 px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
        <h2 className="text-4xl md:text-6xl font-extrabold uppercase leading-tight">
          Podcast of <br /> the Week
        </h2>

        <div className="max-w-md">
          <p className="text-sm text-gray-300 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Diam donec egestas est leo
            malesuada massa quisque vitae at. Aliquet scelerisque magna nulla
            aenean euismod sed. Adipiscing placerat quisque eu rhoncus
            consequat.
          </p>

          <button className="mt-8 border border-white px-6 py-2 rounded-full flex items-center gap-2 hover:bg-white hover:text-black transition">
            Learn More ↗
          </button>
        </div>
      </section>

      {/* ================= PODCAST LIST ================= */}
      <section className="max-w-325 mx-auto mt-30 px-6 grid grid-cols-1 md:grid-flow-col md:grid-rows-2 gap-8 md:gap-x-32 md:gap-y-24 mb-40">
        {/* ---------- 1 ---------- */}
        <div className="group">
          <div className="flex items-center gap-6">
            <span className="text-2xl font-bold opacity-80 w-12">01.</span>
            <img
              src="/thumb-1.jpg"
              className="w-24 h-24 rounded-2xl object-cover group-hover:scale-105 transition"
            />
            <div>
              <p className="font-semibold uppercase tracking-wide">
                SPACEBUZZ EP.1
              </p>
              <p className="text-xs text-gray-400 mt-1">#SPACE #ASTRONOMY</p>
            </div>
          </div>
          <div className="mt-8 h-px bg-white/40 w-full" />
        </div>

        {/* ---------- 2 ---------- */}
        <div className="group">
          <div className="flex items-center gap-6">
            <span className="text-2xl font-bold opacity-80 w-12">02.</span>
            <img
              src="/thumb-2.jpg"
              className="w-24 h-24 rounded-2xl object-cover group-hover:scale-105 transition"
            />
            <div>
              <p className="font-semibold uppercase tracking-wide">
                SPACEBUZZ EP.2
              </p>
              <p className="text-xs text-gray-400 mt-1">#COSMOS #ASTRONOMY</p>
            </div>
          </div>
          <div className="mt-8 h-px bg-white/40 w-full" />
        </div>

        {/* ---------- 3 ---------- */}
        <div className="group">
          <div className="flex items-center gap-6">
            <span className="text-2xl font-bold opacity-80 w-12">03.</span>
            <img
              src="/thumb-3.jpg"
              className="w-24 h-24 rounded-2xl object-cover group-hover:scale-105 transition"
            />
            <div>
              <p className="font-semibold uppercase tracking-wide">
                SPACEBUZZ EP.3
              </p>
              <p className="text-xs text-gray-400 mt-1">
                #ASTRONAUT #ASTRONOMY
              </p>
            </div>
          </div>
          <div className="mt-8 h-px bg-white/40 w-full" />
        </div>

        {/* ---------- 4 ---------- */}
        <div className="group">
          <div className="flex items-center gap-6">
            <span className="text-2xl font-bold opacity-80 w-12">04.</span>
            <img
              src="/thumb-4.jpg"
              className="w-24 h-24 rounded-2xl object-cover group-hover:scale-105 transition"
            />
            <div>
              <p className="font-semibold uppercase tracking-wide">
                SPACEBUZZ EP.4
              </p>
              <p className="text-xs text-gray-400 mt-1">#SPACE #ASTRONOMY</p>
            </div>
          </div>
          <div className="mt-8 h-px bg-white/40 w-full" />
        </div>
      </section>
    </div>
  );
}
