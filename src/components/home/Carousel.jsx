import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/gallery1.jpg",
  "/gallery2.jpg",
  "/gallery3.jpg",
  "/gallery4.jpg",
  "/gallery5.jpg",
];

const transition = {
  duration: 0.9,
  ease: [0.25, 0.1, 0.25, 1],
};

export default function Carousel() {
  const [index, setIndex] = useState(2);
  const [direction, setDirection] = useState(0);

  const paginate = (dir) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + images.length) % images.length);
  };

  return (
    <section className="mx-auto mt-24 max-w-7xl px-6 pb-36 text-white">
      {/* Heading */}
      <div className="flex items-center justify-center gap-4">
        <span className="h-px w-12 bg-white/60" />

        <div className="font-['Modestic_Sans'] text-[25px] font-bold leading-[100%] tracking-[0.02em]">
          WHAT&apos;S IT LIKE WHEN WE HAVE EVENTS
        </div>

        <span className="h-px w-12 bg-white/60" />
      </div>

      {/* Carousel */}
      <div className="relative flex h-80 items-center justify-center overflow-visible md:h-130">
        {/* Left stack (far) */}
        <motion.img
          src={images[(index - 2 + images.length) % images.length]}
          className="absolute left-[2%] h-50 w-35 rounded-3xl object-cover opacity-30 md:left-[4%] md:h-75 md:w-55"
          transition={transition}
        />

        {/* Left stack (near) */}
        <motion.img
          src={images[(index - 1 + images.length) % images.length]}
          className="absolute left-[8%] h-60 w-40 rounded-3xl object-cover opacity-55 md:left-[14%] md:h-90 md:w-65"
          transition={transition}
        />

        {/* Center image */}
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={index}
            src={images[index]}
            className="relative z-10 h-70 w-70 rounded-[36px] object-cover shadow-2xl md:h-105 md:w-170"
            initial={{ x: direction > 0 ? 80 : -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction > 0 ? -80 : 80, opacity: 0 }}
            transition={transition}
          />
        </AnimatePresence>

        {/* Right stack (near) */}
        <motion.img
          src={images[(index + 1) % images.length]}
          className="absolute right-[8%] h-60 w-40 rounded-3xl object-cover opacity-55 md:right-[14%] md:h-90 md:w-65"
          transition={transition}
        />

        {/* Right stack (far) */}
        <motion.img
          src={images[(index + 2) % images.length]}
          className="absolute right-[2%] h-50 w-35 rounded-3xl object-cover opacity-30 md:right-[4%] md:h-75 md:w-55"
          transition={transition}
        />

        {/* Controls */}
        <div className="absolute -bottom-16 left-1/2 flex -translate-x-1/2 items-center gap-4 rounded-full border border-white/10 px-4 py-3 backdrop-blur-md text-white/40 md:-bottom-20 md:gap-6 md:px-6 md:py-4">
          <button
            onClick={() => paginate(-1)}
            className="transition hover:text-white"
          >
            ←
          </button>

          <div className="flex gap-2">
            {images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${
                  i === index ? "bg-purple-500" : "bg-white/30"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            className="transition hover:text-white"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
