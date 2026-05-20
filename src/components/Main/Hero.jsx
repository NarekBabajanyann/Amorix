// Hero.jsx

import { motion } from "framer-motion";

import coupleHorizontal from "../../assets/main-page/amorix-herosection-photo-1.jpg";
import coupleVertical from "../../assets/main-page/amorix-herosection-photo-2.jpg";

export default function Hero() {
  return (
    <section
      className="
        relative
        flex min-h-screen items-center justify-center
        overflow-hidden
        bg-[#050505]
        px-6
        pt-40
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute left-1/2 top-0
          h-[650px] w-[650px]
          -translate-x-1/2
          rounded-full
          bg-pink-500/15
          blur-[120px]
        "
      />

      {/* GRID */}
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
          bg-[size:80px_80px]
          [mask-image:radial-gradient(circle_at_center,black,transparent_90%)]
        "
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center">

        {/* SMALL TEXT */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mb-6
            rounded-full
            border border-pink-400/20
            bg-pink-500/10
            px-5 py-2
            text-xs uppercase tracking-[0.35em]
            text-pink-200
            backdrop-blur-xl
          "
        >
          Custom Couple Websites
        </motion.span>

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            max-w-5xl
            text-5xl
            font-semibold
            leading-[1.1]
            tracking-[-0.04em]
            text-white

            md:text-7xl
          "
        >
          Beautiful websites
          <br />

          crafted for
          <span className="text-pink-300"> your story</span>
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-8
            max-w-2xl
            text-base
            leading-relaxed
            text-white/60

            md:text-lg
          "
        >
          We create fully custom websites for couples —
          elegant, emotional and personalized digital
          experiences designed to reflect your relationship,
          memories and unique story.
        </motion.p>

        {/* ROMANTIC IMAGES */}
        <div
          className="
            relative mt-16
            flex w-full max-w-5xl
            items-center justify-center
          "
        >

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -4,
            }}
            className="
              relative
              -mr-6
              w-[45%]
              will-change-transform

              sm:w-[320px]
              md:w-[380px]
            "
          >
            <img
              src={coupleHorizontal}
              alt="Couple"
              className="
                h-[220px]
                w-full
                rounded-[35px]
                border border-white/10
                object-cover
                shadow-[0_0_30px_rgba(0,0,0,0.25)]

                sm:h-[260px]
                md:h-[300px]
              "
            />

            {/* GLOW */}
            <div
              className="
                absolute inset-0
                rounded-[35px]
                bg-pink-500/10
                blur-xl
                -z-10
              "
            />
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -4,
            }}
            className="
              relative
              z-10
              w-[38%]
              will-change-transform

              sm:w-[250px]
              md:w-[300px]
            "
          >
            <img
              src={coupleVertical}
              alt="Couple"
              className="
                h-[320px]
                w-full
                rounded-[45px]
                border border-white/10
                object-cover
                shadow-[0_0_35px_rgba(0,0,0,0.3)]

                sm:h-[420px]
                md:h-[500px]
              "
            />

            {/* GLOW */}
            <div
              className="
                absolute inset-0
                rounded-[45px]
                bg-pink-500/10
                blur-xl
                -z-10
              "
            />
          </motion.div>
        </div>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-14 flex flex-col gap-4 sm:flex-row"
        >

          <motion.a
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.98,
            }}
            href="#templates"
            className="
              rounded-full
              bg-pink-500
              px-8 py-4
              text-sm font-medium tracking-wide text-white
              transition-colors duration-300
              hover:bg-pink-400
            "
          >
            View Designs
          </motion.a>

          <motion.a
            whileHover={{
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.98,
            }}
            href="#contact"
            className="
              rounded-full
              border border-white/10
              bg-white/5
              px-8 py-4
              text-sm font-medium tracking-wide text-white
              backdrop-blur-xl
              transition-colors duration-300
              hover:border-pink-300/30
              hover:bg-pink-500/10
            "
          >
            Order Website
          </motion.a>
        </motion.div>

        {/* STATS */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-24
            grid grid-cols-1 gap-8
            text-center

            sm:grid-cols-3
          "
        >
          <div>
            <h3 className="text-3xl font-semibold text-white">
              100%
            </h3>

            <p className="mt-2 text-sm tracking-wide text-white/50">
              Custom Design
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-semibold text-white">
              24/7
            </h3>

            <p className="mt-2 text-sm tracking-wide text-white/50">
              Personal Support
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-semibold text-white">
              ∞
            </h3>

            <p className="mt-2 text-sm tracking-wide text-white/50">
              Love Memories
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}