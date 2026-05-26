import { motion, AnimatePresence } from "framer-motion";

export default function ContactModal({ isOpen, setIsOpen }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-md"
          />

          {/* MODAL */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              fixed left-1/2 top-1/2 z-[100]
              w-[92%] max-w-md
              -translate-x-1/2 -translate-y-1/2

              rounded-[38px]
              border border-white/10
              bg-[#0a0a0a]/95

              p-8
              shadow-[0_0_70px_rgba(0,0,0,0.55)]
              backdrop-blur-2xl
            "
          >
            {/* CLOSE */}
            <button
              onClick={() => setIsOpen(false)}
              className="
                absolute right-5 top-5
                flex h-10 w-10 items-center justify-center
                rounded-full border border-white/10
                bg-white/5 text-white/60
                transition-all duration-300
                hover:bg-white/10 hover:text-white
              "
            >
              ✕
            </button>

            {/* HEADER */}
            <div className="text-center">
              <span className="inline-block rounded-full border border-pink-400/20 bg-pink-500/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-pink-200">
                Contact Amorix
              </span>

              <h2 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white">
                Choose a platform
              </h2>

              <p className="mt-4 text-sm text-white/50">
                Contact us in the way that feels most comfortable for you
              </p>
            </div>

            {/* OPTIONS */}
            <div className="mt-10 flex flex-col gap-4">

              <ContactItem
                href="https://wa.me/+37444246646"
                title="WhatsApp"
                desc="Fast direct communication"
                icon={<WhatsAppIcon />}
                glow="hover:border-green-400/30 hover:bg-green-500/10"
              />

              <ContactItem
                href="https://t.me/Narek_Babajanyan"
                title="Telegram"
                desc="Message us anytime"
                icon={<TelegramIcon />}
                glow="hover:border-sky-400/30 hover:bg-sky-500/10"
              />

              <ContactItem
                href="https://instagram.com/amor1x__"
                title="Instagram"
                desc="Visual & social contact"
                icon={<InstagramIcon />}
                glow="hover:border-pink-400/30 hover:bg-pink-500/10"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ---------------- ITEM ---------------- */

function ContactItem({ href, title, desc, icon, glow }) {
  return (
    <a
      href={href}
      target="_blank"
      className={`
        group flex items-center gap-4
        rounded-[24px]
        border border-white/10
        bg-white/[0.03]
        px-6 py-5

        transition-all duration-300
        hover:-translate-y-1
        ${glow}
      `}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
        {icon}
      </div>

      <div className="flex flex-col">
        <h3 className="text-white group-hover:text-white">
          {title}
        </h3>
        <p className="mt-1 text-sm text-white/40">
          {desc}
        </p>
      </div>
    </a>
  );
}

/* ---------------- ICONS ---------------- */

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 block"
      fill="none"
    >
      {/* OUTER */}
      <path
        fill="#25D366"
        d="M12 2a10 10 0 00-8.64 15.06L2 22l5-1.32A10 10 0 1012 2z"
      />

      {/* PHONE (original stable shape, only slight optical centering via group) */}
      <g transform="translate(-0.2 -0.2)">
        <path
          fill="white"
          d="M16.2 13.7c-.2-.1-1.2-.6-1.4-.7-.2-.1-.4-.1-.6.1l-.6.7c-.2.2-.4.2-.7.1a6.7 6.7 0 01-3.2-2.8c-.2-.3 0-.5.1-.6l.5-.6c.1-.2.1-.4 0-.6l-.6-1.4c-.2-.3-.4-.3-.6-.3h-.5c-.2 0-.5.1-.7.3-.7.7-1 1.7-.9 2.7.1 1 .6 2 1.4 3.1 1.5 2.1 3.7 3.4 6 3.8.9.2 1.8.1 2.5-.3.3-.2.5-.4.6-.7v-.5c0-.2-.1-.4-.3-.5z"
        />
      </g>
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-sky-400">
      <path d="M21.8 4.6 3.6 11.8c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.1.8.7.8.4 0 .6-.2.9-.5l2.1-2.1 4.4 3.3c.8.5 1.4.2 1.6-.7l3-14.3c.3-1.3-.4-2-1.8-1.3zM9.7 13.9l8.9-5.6c.4-.2.7 0 .4.3l-7.1 6.5-.3 3.7-1.9-4.9z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-pink-400">
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm-5 4.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm0 2A2.5 2.5 0 1 1 9.5 13 2.5 2.5 0 0 1 12 10.5zm5.8-3.6a1.2 1.2 0 1 0 1.2 1.2 1.2 1.2 0 0 0-1.2-1.2z"/>
    </svg>
  );
}