import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-transparent border-none shadow-none outline-none">
      <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo-dhruva.png"
            alt="Dhruva"
            className="h-8 w-8 rounded-full ring-2 ring-white/20"
          />
          <div className="font-bold text-lg tracking-wide">
            DHRUVA{" "}
            <span className="block text-xs font-light">ASTRONOMY CLUB</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <NavLink to="/" className="hover:text-white/90">
            HOME
          </NavLink>
          <NavLink to="/events" className="hover:text-white/90">
            EVENTS
          </NavLink>
          <NavLink to="/podcast" className="hover:text-white/90">
            PODCAST
          </NavLink>
          <NavLink to="/about" className="hover:text-white/90">
            ABOUT
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-md">
          <nav className="flex flex-col items-center gap-4 py-4 text-sm">
            <NavLink
              to="/"
              className="hover:text-white/90"
              onClick={() => setIsMenuOpen(false)}
            >
              HOME
            </NavLink>
            <NavLink
              to="/events"
              className="hover:text-white/90"
              onClick={() => setIsMenuOpen(false)}
            >
              EVENTS
            </NavLink>
            <NavLink
              to="/podcast"
              className="hover:text-white/90"
              onClick={() => setIsMenuOpen(false)}
            >
              PODCAST
            </NavLink>
            <NavLink
              to="/about"
              className="hover:text-white/90"
              onClick={() => setIsMenuOpen(false)}
            >
              ABOUT
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
