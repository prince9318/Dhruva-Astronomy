export default function RecentEvents() {
  return (
    <section className="mx-auto max-w-7xl px-6">
      {/* heading */}
      <div className="flex items-center justify-center gap-4">
        <span className="h-px w-12 bg-white/60"></span>
        <div className="font-['Modestic_Sans'] font-bold text-[25px] leading-[100%] tracking-[0.02em] text-white">
          RECENT EVENTS
        </div>
        <span className="h-px w-12 bg-white/60"></span>
      </div>

      {/* tall card – height kept as set */}
      <div className="mt-8 relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40 h-80 md:h-110">
        <img
          src="/nebula.jpg"
          alt="Nebula"
          className="h-full w-full object-cover"
        />

        {/* content box – right side, bottom */}
        <div className="absolute right-4 md:right-6 bottom-4 md:bottom-6 bg-white/80 text-neutral-900 backdrop-blur-md p-4 md:p-6 rounded-xl max-w-xs md:max-w-md">
          <div className="text-xs font-semibold">18/06/2023</div>
          <h3 className="mt-1 font-bold text-xl">TALK ON COSMIC NEBULA</h3>
          <p className="mt-3 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Augue duis etiam pulvinar
            duis interdum accumsan tempor bibendum amet.
          </p>
          <a
            href="#"
            className="mt-4 inline-block rounded-md bg-neutral-900 text-white px-5 py-2 text-sm font-semibold hover:bg-black/80"
          >
            Read More
          </a>
        </div>
      </div>
    </section>
  );
}
