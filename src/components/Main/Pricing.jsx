// Pricing.jsx

import { motion } from "framer-motion";

const pricingCards = [
  {
    title: "Waiting Calendars",
    price: "20,000 — 80,000 AMD",
    description:
      "Romantic countdown websites for army waiting, long-distance relationships and meaningful reunions.",
    features: [
      "Custom countdown systems",
      "Photos & memories",
      "Romantic atmosphere",
      "Personalized design",
    ],
  },

  {
    title: "Simple Couple Websites",
    price: "20,000 — 50,000 AMD",
    description:
      "Elegant websites with photos, stories, emotions and beautiful minimal romantic design.",
    features: [
      "Custom design",
      "Photo galleries",
      "Relationship story",
      "Responsive layout",
    ],
  },

  {
    title: "Advanced Couple Projects",
    price: "50,000 — 150,000 AMD",
    description:
      "More advanced romantic websites with relationship timers, interactive elements and unique experiences.",
    features: [
      "Relationship calendars",
      "Interactive sections",
      "Animations & effects",
      "Advanced personalization",
    ],
  },

  {
    title: "Fully Custom Websites",
    price: "100,000 — 600,000 AMD",
    description:
      "Completely unique projects designed entirely around your ideas, vision and custom functionality.",
    features: [
      "Unlimited creativity",
      "Fully custom structure",
      "Unique functionality",
      "Premium experience",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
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
          left-1/2
          top-0
          h-[700px]
          w-[700px]
          -translate-x-1/2
          rounded-full
          bg-pink-500/10
          blur-[160px]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >

          <span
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
            "
          >
            Pricing
          </span>

          <h2
            className="
              mt-8
              text-4xl
              font-semibold
              leading-[1.1]
              tracking-[-0.04em]
              text-white

              md:text-6xl
            "
          >
            Flexible pricing for
            <span className="text-pink-300"> every story</span>
          </h2>

          <p
            className="
              mt-8
              text-base
              leading-relaxed
              text-white/60

              md:text-lg
            "
          >
            Every Amorix project is individually crafted,
            which means pricing depends on complexity,
            functionality and level of customization.
          </p>
        </motion.div>

        {/* CARDS */}
        <div
          className="
            mt-24
            grid
            gap-8

            md:grid-cols-2
          "
        >
          {pricingCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -8,
                scale: 1.015,
              }}
              className="
                group
                relative
                overflow-hidden

                rounded-[36px]
                border border-white/10
                bg-white/[0.03]

                p-8
                backdrop-blur-xl

                transition-all
                duration-200
                ease-out

                hover:border-pink-300/20
                hover:bg-pink-500/[0.05]
              "
            >

              {/* CARD GLOW */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  transition-opacity
                  duration-200

                  group-hover:opacity-100
                "
              >
                <div
                  className="
                    absolute
                    left-1/2
                    top-1/2
                    h-[220px]
                    w-[220px]
                    -translate-x-1/2
                    -translate-y-1/2
                    rounded-full
                    bg-pink-500/10
                    blur-[80px]
                  "
                />
              </div>

              <div className="relative z-10">

                <h3 className="text-3xl font-semibold text-white">
                  {card.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-4xl
                    font-semibold
                    tracking-[-0.04em]
                    text-pink-300
                  "
                >
                  {card.price}
                </p>

                <p
                  className="
                    mt-6
                    text-base
                    leading-relaxed
                    text-white/55
                  "
                >
                  {card.description}
                </p>

                {/* FEATURES */}
                <div className="mt-10 flex flex-col gap-4">
                  {card.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <div
                        className="
                          h-2
                          w-2
                          rounded-full
                          bg-pink-300
                        "
                      />

                      <p className="text-sm text-white/65">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM TEXT */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className="
            mt-20
            text-center
            text-base
            leading-relaxed
            text-white/45
          "
        >
          To explore template-based projects and pricing,
          visit the{" "}

          <a
            href="#templates"
            className="
              text-pink-300
              transition-all
              duration-300

              hover:text-pink-200
              hover:underline
            "
          >
            Templates
          </a>

          {" "}section.
        </motion.p>

      </div>
    </section>
  );
}