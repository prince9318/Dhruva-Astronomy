export default function Explore() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 text-white">
      {/* heading */}

      <div className="flex items-center justify-center gap-4">
        <span className="h-px w-12 bg-white/60"></span>

        <div className="font-['Modestic_Sans'] font-bold text-[25px] leading-[100%] tracking-[0.02em] text-white">
          KNOW MORE ABOUT US HERE
        </div>

        <span className="h-px w-12 bg-white/60"></span>
      </div>

      {/* Main content */}
      <div className="mt-15 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-center">
        {/* Logo */}
        <div className="flex justify-center">
          <img
            src="/logo-dhruva.png"
            alt="Dhruva"
            className="h-56 w-56 object-contain"
          />
        </div>

        {/* Text content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
            WE ARE CLUB THAT LEARN, SHARE AND EXPLORE
            <br />
            EVERYTHING RELATED TO OUR UNIVERSE.
          </h2>

          <p className="mt-5 max-w-xl font-['LEMON_MILK'] font-normal text-[20px] leading-[120%] tracking-[0.02em] uppercase text-white/80">
            DHRUVA IS A COLLEGE CLUB, WE WORK TOWARD INCREASING KNOWLEDGE ABOUT
            SPACE, COSMOS AND EVERYTHING WE ARE STILL LEARNING ABOUT. WE SHARE
            AND LEARN TOGETHER.
          </p>
        </div>
      </div>
    </section>
  );
}
