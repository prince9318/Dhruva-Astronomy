export default function Homepage() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/bg-stars.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-10 pt-28 pb-24 grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT TEXT */}
        <div className="relative z-20 max-w-xl">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
            LET’S TRAVEL TO THE EDGE OF SPACE
          </h1>
          <p className="mt-6 text-gray-200 text-sm md:text-base">
            We are a group that loves to explore and learn new information
            related to our universe. Join us and explore.
          </p>
          <a
            href="#"
            className="inline-block mt-10 rounded-full bg-white px-6 md:px-8 py-3 text-sm font-semibold text-black"
          >
            DISCOVER MORE
          </a>
        </div>

        {/* RIGHT MOON */}
        <div className="relative z-10 hidden lg:flex justify-end mr-30">
          <img
            src="/moon.png"
            alt="moon"
            className="h-[75%] w-[75%] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
