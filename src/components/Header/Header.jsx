// Header.jsx
import { useEffect, useState } from "react";
import HeaderNavButton from "./HeaderNavButton";
import AmorixIcon from "../Common/AmorixIcon";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // SCROLL ANIMATION
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 z-50 w-full border-b border-white/10
        bg-black/30 backdrop-blur-xl
        shadow-[0_0_30px_rgba(0,0,0,0.35)]
        transition-all duration-500

        ${
          scrolled
            ? "rounded-b-[15px]"
            : "rounded-bl-[15%]"
        }
      `}
    >
      <div
        className={`
          mx-auto flex max-w-7xl items-center justify-between px-6
          transition-all duration-500

          ${
            scrolled
              ? "h-20"
              : "h-35"
          }
        `}
      >

        {/* LOGO */}
        <a
          href="/"
          className="
            flex items-center gap-3
            transition-all duration-300
            hover:scale-[1.02]
          "
        >
          <AmorixIcon />

          <div className="flex flex-col leading-none">
            <span className="text-2xl font-semibold tracking-[0.25em] text-white">
              AMORIX
            </span>

            <span className="mt-1 text-[10px] uppercase tracking-[0.4em] text-pink-300">
              Custom Websites
            </span>
          </div>
        </a>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-10 md:flex">
          <HeaderNavButton text="About" link="#about" />
          <HeaderNavButton text="Templates" link="#templates" />
          <HeaderNavButton text="Pricing" link="#pricing" />

          <a
            href="#contact"
            className="
              rounded-full border border-pink-400/40
              bg-pink-500/10
              px-5 py-2
              text-sm tracking-wide text-pink-200
              transition-all duration-300
              hover:bg-pink-500/20
              hover:shadow-[0_0_20px_rgba(236,72,153,0.4)]
              hover:scale-105
              active:scale-95
            "
          >
            Contact
          </a>
        </nav>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1 md:hidden"
        >
          <span
            className={`
              h-[2px] w-6 bg-white
              transition-all duration-300
              ${
                menuOpen
                  ? "translate-y-[6px] rotate-45"
                  : ""
              }
            `}
          />

          <span
            className={`
              h-[2px] w-6 bg-white
              transition-all duration-300
              ${
                menuOpen
                  ? "opacity-0"
                  : ""
              }
            `}
          />

          <span
            className={`
              h-[2px] w-6 bg-white
              transition-all duration-300
              ${
                menuOpen
                  ? "-translate-y-[6px] -rotate-45"
                  : ""
              }
            `}
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          overflow-hidden
          transition-all duration-500
          md:hidden

          ${
            menuOpen
              ? "max-h-96 opacity-100 border-t border-white/10"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div className="flex flex-col gap-6 bg-black/90 px-6 py-6 backdrop-blur-xl">
          <HeaderNavButton text="About" link="#about" />
          <HeaderNavButton text="Templates" link="#templates" />
          <HeaderNavButton text="Pricing" link="#pricing" />

          <a
            href="#contact"
            className="
              rounded-full bg-pink-500
              px-5 py-3
              text-center text-white
              transition-all duration-300
              hover:bg-pink-400
            "
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}