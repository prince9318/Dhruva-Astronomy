const team = Array.from({ length: 18 });

const About = () => {
  return (
    <div className="text-white relative overflow-hidden">
      {/* ================= ABOUT SECTION ================= */}
      <section className="relative mt-10 px-6 md:px-40 pt-1 mr-0 md:mr-5">
        {/* ABOUT TITLE */}
        <h1 className="font-extrabold text-3xl md:text-4xl lg:text-6xl md:w-165 mb-12">
          ABOUT US.
        </h1>

        {/* LOGO + TEXT */}
        <div className="relative flex flex-col md:flex-row gap-10">
          {/* LOGO */}
          <img
            src="/logo-dhruva.png"
            alt="Dhruva Logo"
            className="w-55 md:w-83.75 md:h-92.5 object-contain"
          />

          {/* DESCRIPTION */}
          <p className="text-gray-300 text-sm leading-relaxed w-full md:w-170 whitespace-pre-line">
            Lorem ipsum dolor sit amet consectetur. Diam donec egestas est leo
            malesuada massa quisque vitae at. Aliquet scelerisque magna nulla
            aenean euismod sed. Adipiscing placerat quisque eu rhoncus
            consequat.Lorem ipsum dolor sit amet consectetur. Diam donec egestas
            est leo malesuada massa quisque vitae at. Aliquet scelerisque magna
            nulla aenean euismod sed. Adipiscing placerat quisque eu rhoncus
            consequat.Lorem ipsum dolor sit amet consectetur. Diam donec egestas
            est leo malesuada massa quisque vitae at. Aliquet scelerisque magna
            nulla aenean euismod sed. Adipiscing placerat quisque eu rhoncus
            consequat.Lorem ipsum dolor sit amet consectetur. Diam donec egestas
            est leo malesuada massa quisque vitae at. Aliquet scelerisque magna
            nulla aenean euismod sed. Adipiscing placerat quisque eu rhoncus
            consequat.Lorem ipsum dolor sit amet consectetur. Diam donec egestas
            est leo malesuada massa quisque vitae at. Aliquet scelerisque magna
            nulla aenean euismod sed. Adipiscing placerat quisque eu rhoncus
            consequat.
          </p>
        </div>

        {/* MOON IMAGE */}
        <img
          src="/moon.png"
          alt="Moon"
          className="hidden lg:block absolute w-89.75 h-89 top-100 -right-30"
        />
      </section>

      {/* ================= GROUP IMAGE ================= */}
      <section className="mt-35 md:mt-25">
        <img
          src="/group.jpg"
          alt="Group"
          className="w-full h-65 md:h-150 object-cover"
        />
      </section>

      {/* ================= TEAM SECTION ================= */}
      <section className="px-6 md:px-17.5 py-24 ml-0 md:ml-40 mr-0 md:mr-40">
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-16">
          TEAM LEADERS OF OUR CLUB
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-5">
          {team.map((_, index) => (
            <div
              key={index}
              className="group text-center transition-all duration-300 hover:scale-105"
            >
              <div className="overflow-hidden rounded-[20px] shadow-lg group-hover:shadow-cyan-400/30 transition-all">
                <img
                  src={`/team/${index + 1}.jpg`}
                  alt="Team Member"
                  className="w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <p className="mt-3 text-sm font-semibold">NAME</p>
              <p className="text-xs text-gray-400">POST</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
