import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import couplePhoto from "../../assets/main-page/amorix-about-section.jpg";

export default function AboutSection() {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    amount: 0.35,
  });

  const [hasBeenOut, setHasBeenOut] = useState(false);

  useEffect(() => {
    if (!isInView) {
      setHasBeenOut(true);
    }
  }, [isInView]);

  const animate = isInView && hasBeenOut;

  return (
    <section
      ref={ref}
      id="about"
      className="
        relative
        overflow-hidden
        bg-[#050505]
        px-6
        py-32
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute
          right-0
          top-1/2
          h-[500px]
          w-[500px]
          -translate-y-1/2
          rounded-full
          bg-pink-500/10
          blur-[120px]
        "
      />

      {/* GRID */}
      <div
        className="
          relative z-10
          mx-auto
          grid
          max-w-7xl
          gap-20

          lg:grid-cols-2
          lg:items-center
        "
      >

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={
            animate
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 70 }
          }
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          {/* LABEL */}
          <motion.span
            initial={{ opacity: 0, y: 25 }}
            animate={
              animate
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 25 }
            }
            transition={{
              duration: 0.7,
            }}
            className="
              inline-block
              rounded-full
              border border-pink-400/20
              bg-pink-500/10
              px-5 py-2
              text-xs
              uppercase
              tracking-[0.35em]
              text-pink-200
              backdrop-blur-xl
            "
          >
            About Amorix
          </motion.span>

          {/* TITLE */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={
              animate
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 40 }
            }
            transition={{
              duration: 0.9,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-8
              text-4xl
              font-semibold
              leading-[1.05]
              tracking-[-0.04em]
              text-white

              md:text-6xl
            "
          >
            More than just
            <span className="text-pink-300"> websites</span>
          </motion.h2>

          {/* TEXT */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={
              animate
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 30 }
            }
            transition={{
              duration: 0.9,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-8
              max-w-xl
              text-base
              leading-relaxed
              text-white/60

              md:text-lg
            "
          >
            Amorix creates elegant custom websites for couples —
            emotional digital spaces designed to preserve memories,
            celebrate relationships and tell every story in a
            beautiful, cinematic and deeply personal way.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={
              animate
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 30 }
            }
            transition={{
              duration: 0.9,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-6
              max-w-xl
              text-base
              leading-relaxed
              text-white/50
            "
          >
            Every project is crafted individually with attention
            to atmosphere, design and emotion — creating something
            timeless, romantic and truly unique for each couple.
          </motion.p>

          {/* FEATURES */}
          <div
            className="
              mt-12
              grid
              gap-6

              sm:grid-cols-2
            "
          >

            {/* CARD 1 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={
                animate
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 40 }
              }
              transition={{
                duration: 0.8,
                delay: 0.28,
              }}
              whileHover={{
                y: -6,
                scale: 1.01,
              }}
              className="
                rounded-[30px]
                border border-white/10
                bg-white/[0.03]
                p-6
                backdrop-blur-xl
                transition-all
                duration-300
              "
            >
              <h3 className="text-lg font-medium text-white">
                Fully Custom
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/50">
                Every website is individually designed
                for each unique relationship and story.
              </p>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={
                animate
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 40 }
              }
              transition={{
                duration: 0.8,
                delay: 0.36,
              }}
              whileHover={{
                y: -6,
                scale: 1.01,
              }}
              className="
                rounded-[30px]
                border border-white/10
                bg-white/[0.03]
                p-6
                backdrop-blur-xl
                transition-all
                duration-300
              "
            >
              <h3 className="text-lg font-medium text-white">
                Romantic Design
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/50">
                Elegant visuals with cinematic atmosphere
                and emotional storytelling.
              </p>
            </motion.div>

          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={
            animate
              ? { opacity: 1, x: 0 }
              : { opacity: 0, x: 50 }
          }
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative flex justify-center"
        >

          {/* ANIMATED GLOW */}
          <motion.div
            animate={
              animate
                ? {
                    scale: [1, 1.08, 1],
                    opacity: [0.16, 0.28, 0.16],
                    x: [0, 12, 0],
                    y: [0, -12, 0],
                  }
                : {}
            }
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              inset-0
              rounded-[40px]
              bg-pink-500/20
              blur-[90px]
            "
          />

          {/* IMAGE */}
          <motion.img
            animate={
              animate
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 25 }
            }
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            whileHover={{
              y: -4,
            }}
            src={couplePhoto}
            alt="Couple"
            className="
              relative z-10
              h-[500px]
              w-full
              max-w-[420px]
              rounded-[40px]
              border border-white/10
              object-cover
              shadow-[0_0_40px_rgba(0,0,0,0.35)]
            "
          />

          {/* FLOATING CARD */}
          <motion.div
            animate={
              animate
                ? {
                    y: [0, -8, 0],
                  }
                : {}
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              bottom-[-30px]
              left-[-20px]
              z-20

              rounded-[30px]
              border border-white/10
              bg-black/50
              px-6
              py-5
              backdrop-blur-xl
            "
          >
            <p
              className="
                text-sm
                uppercase
                tracking-[0.3em]
                text-pink-300
              "
            >
              Emotional
            </p>

            <h3
              className="
                mt-2
                text-2xl
                font-semibold
                text-white
              "
            >
              Storytelling
            </h3>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}