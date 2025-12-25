const events = [
  {
    id: 1,
    title: "Talk on Dark Matter",
    date: "18/06/2023",
    description:
      "Lorem ipsum dolor sit amet consectetur. Augue duis etiam pulvinar duis interdum accumsan tempor bibendum amet. Lorem ipsum dolor sit amet consectetur. Augue duis etiam pulvinar duis interdum accumsan tempor bibendum amet. Lorem ipsum dolor sit amet consectetur.",
    image: "/events/event-1.jpg",
  },
  {
    id: 2,
    title: "Astronauts we know",
    date: "18/06/2023",
    description:
      "Lorem ipsum dolor sit amet consectetur. Augue duis etiam pulvinar duis interdum accumsan tempor bibendum amet. Lorem ipsum dolor sit amet consectetur. Augue duis etiam pulvinar duis interdum accumsan tempor bibendum amet. Lorem ipsum dolor sit amet consectetur.",
    image: "/events/event-2.jpg",
  },
];

const Events = () => {
  return (
    <div className="relative text-white">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-10 pt-20">
        <div className="relative mx-auto max-w-7xl">
          <img
            src="/events/event-hero.jpg"
            alt="Hero"
            className="h-75 w-full rounded-lg object-cover md:h-105"
          />

          <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-10">
            <h1 className="text-3xl font-extrabold md:text-4xl lg:text-6xl">
              OUR STARGAZERS
              <br />
              SPECTACLE
            </h1>
            <p className="mt-4 text-sm tracking-widest md:text-base">
              A JOURNEY THROUGH THE COSMOS
            </p>
          </div>
        </div>
      </section>

      {/* ================= RECENT EVENTS ================= */}
      <section className="relative mt-30 overflow-visible px-10">
        {/* Title */}
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-white/60" />
          <div className="font-['Modestic_Sans'] text-[25px] font-bold leading-[100%] tracking-[0.02em]">
            RECENT EVENTS
          </div>
          <span className="h-px w-12 bg-white/60" />
        </div>

        {/* Floating Moon */}
        <img
          src="/moon.png"
          alt="Moon"
          className="absolute left-20 hidden w-80 opacity-90 lg:block"
        />

        {/* EVENTS */}
        <div className="relative z-10 mx-auto mt-25 max-w-6xl space-y-52">
          {events.map((event, index) => {
            const isReversed = index === 1;

            return (
              <div
                key={event.id}
                className={`relative flex items-center justify-center ${
                  isReversed ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Background Image */}
                <div className="w-full md:w-225">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-75 w-full object-cover md:h-112.5"
                  />
                </div>

                {/* Event Card */}
                <div
                  className={`absolute bottom-6 bg-[#cfcaca] p-6 text-black shadow-xl md:bottom-13 md:w-137.5 md:p-10 ${
                    isReversed ? "left-4 md:left-10" : "right-4 md:right-10"
                  }`}
                >
                  <p className="mb-1 text-xs">{event.date}</p>
                  <h3 className="mb-4 text-2xl font-bold uppercase">
                    {event.title}
                  </h3>
                  <p className="mb-3 text-sm leading-relaxed">
                    {event.description}
                  </p>
                  <button className="border border-black px-4 py-1 text-xs transition hover:bg-black hover:text-white">
                    Learn More
                  </button>
                </div>

                {/* Event Index */}
                <span
                  className={`absolute -top-12 text-xl font-bold ${
                    isReversed ? "left-0" : "right-0"
                  }`}
                >
                  #{event.id}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="mt-32 px-10">
        <div className="mb-35 grid grid-cols-2 gap-6 md:grid-cols-5">
          {[
            "/events/gallery-1.jpg",
            "/events/gallery-2.jpg",
            "/events/gallery-3.jpg",
            "/events/gallery-4.jpg",
            "/events/gallery-5.jpg",
          ].map((src, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl border border-white/20 transition-all duration-500 hover:border-cyan-400/70 hover:shadow-lg hover:shadow-cyan-400/20"
            >
              <img
                src={src}
                alt=""
                className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Events;
