"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/niloufar-dev",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 .5C5.65.5.5 5.66.5 12.02c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.02 11.02 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.77.12 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.53 11.53 0 0 0 23.5 12.02C23.5 5.66 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/niloufar_dev",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm10.25 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/niloufar-mohammadi-a0b2503ab",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M6.5 8.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM5 10h3v9H5v-9Zm5 0h2.88v1.23h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V19h-3v-4.1c0-.98-.02-2.24-1.36-2.24-1.37 0-1.58 1.07-1.58 2.17V19h-3v-9Z" />
      </svg>
    ),
  },
];

export default function ProfileCard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-13 right-6 z-70">
      <motion.button
        layout
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 rounded-full border border-violet-300/30 bg-[#171321] p-2 text-white shadow-xl"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-expanded={open}
        aria-label="Meet the creator"
      >
        <div className="relative md:h-20 md:w-20 h-12 w-12 shrink-0 rounded-full p-0.75">
        
          <div
            className="absolute inset-0 rounded-full animate-spin"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, #8B5CF6 90deg, #EC4899 180deg, #C4B5FD 270deg, transparent 360deg)",
              filter: "drop-shadow(0 0 5px #EC4899)",
              animationDuration: "3s",
            }}
          />

          
          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[#171321]">
            <Image
              src="/prof.png"
              alt="Niloufar"
              fill
              sizes="80px"
              quality={100}
              className="object-cover"
            />
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden whitespace-nowrap pr-3 text-xs font-medium"
            >
              Meet the creator
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute  bottom-20 md:bottom-28 right-0 w-[min(400px,calc(100vw-2.5rem))] overflow-hidden rounded-3xl border border-violet-300/20 bg-[#171321] p-5 text-white shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-18 w-18 overflow-hidden rounded-full border-2 border-pink-400">
                <Image
                  src="/prof.png"
                  alt="Niloufar"
                  fill
                  sizes="126px"
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="text-xl font-bold">Niloufar</h3>
                <p className="text-xs text-violet-300">Front-End Developer</p>
              </div>
            </div>

            <p className="mt-5 border-t border-white/10 pt-4 text-sm text-gray-300">
              The creative mind behind TaskFlow.
            </p>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-[10px] tracking-widest text-violet-300">
                LET'S CONNECT
              </span>

              <div className="flex gap-3">
                {socials.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ y: -4, scale: 1.15 }}
                    className="text-violet-300 transition-colors hover:text-pink-400"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="absolute right-4 top-4 text-pink-400">
              <ArrowUpRight size={17} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
