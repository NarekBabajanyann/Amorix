// Footer.jsx

import AmorixIcon from "../Common/AmorixIcon";

export default function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t border-white/10
        bg-[#050505]
        px-6 py-16
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute left-1/2 top-0
          h-[400px] w-[400px]
          -translate-x-1/2
          rounded-full
          bg-pink-500/10
          blur-[140px]
        "
      />

      <div
        className="
          relative z-10
          mx-auto flex max-w-7xl
          flex-col gap-14
        "
      >

        {/* TOP */}
        <div
          className="
            flex flex-col gap-10

            md:flex-row
            md:items-center
            md:justify-between
          "
        >

          {/* LOGO + TEXT */}
          <div className="max-w-md">
            <div className="flex items-center gap-4">

              <AmorixIcon />

              <div className="flex flex-col">
                <span
                  className="
                    text-2xl
                    font-semibold
                    tracking-[0.25em]
                    text-white
                  "
                >
                  AMORIX
                </span>

                <span
                  className="
                    mt-1
                    text-[10px]
                    uppercase
                    tracking-[0.4em]
                    text-pink-300
                  "
                >
                  Custom Websites
                </span>
              </div>
            </div>

            <p
              className="
                mt-6
                text-sm
                leading-relaxed
                text-white/50
              "
            >
              We create emotional and fully custom websites
              for couples — elegant digital spaces designed
              to preserve memories and tell your story.
            </p>
          </div>

          {/* NAVIGATION */}
          <div
            className="
              flex flex-col gap-4
              text-sm tracking-wide

              sm:flex-row
              sm:gap-10
            "
          >
            <a
              href="#about"
              className="
                text-white/60
                transition-all duration-300
                hover:text-pink-300
              "
            >
              About
            </a>

            <a
              href="#templates"
              className="
                text-white/60
                transition-all duration-300
                hover:text-pink-300
              "
            >
              Designs
            </a>

            <a
              href="#pricing"
              className="
                text-white/60
                transition-all duration-300
                hover:text-pink-300
              "
            >
              Pricing
            </a>

            <a
              href="#contact"
              className="
                text-white/60
                transition-all duration-300
                hover:text-pink-300
              "
            >
              Contact
            </a>
          </div>
        </div>

        {/* BOTTOM */}
        <div
          className="
            flex flex-col gap-4
            border-t border-white/10
            pt-8

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p className="text-sm text-white/40">
            © 2026 Amorix. All rights reserved.
          </p>

          <p className="text-sm text-white/30">
            Crafted with love.
          </p>
        </div>
      </div>
    </footer>
  );
}