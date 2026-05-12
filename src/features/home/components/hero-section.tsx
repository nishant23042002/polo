"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/animations/presets";

export function HeroSection() {
  return (
    <section className="relative flex h-screen w-full flex-col justify-end overflow-hidden pb-12 md:pb-20">
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero-BgVa2Ow0.jpg"
          alt="Model in a cream polo against architectural concrete"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,24,21,0.22),transparent_35%,rgba(26,24,21,0.48))]" />
      </motion.div>

      <div className="relative z-10 px-6 text-[var(--ivory)] md:px-12">
        <motion.span
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7 }}
          className="mb-6 block text-[10px] uppercase tracking-[0.4em] opacity-80"
        >
          Drop 01 - Winter 2026
        </motion.span>
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.08 }}
          className="font-editorial mb-10 text-[14vw] leading-[0.85] tracking-tighter md:text-[8vw]"
        >
          The Modern <br />
          <span className="italic md:ml-32">Uniform.</span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.18 }}
          className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-sm text-sm leading-relaxed opacity-85">
            Architectural minimalism meets Japanese textile innovation. A polo engineered for
            the global citizen of 2026.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href="#collection" className="button-solid">
              Shop Collection
            </a>
            <a href="#lookbook" className="button-outline">
              Lookbook
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 right-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[var(--ivory)] opacity-70 md:right-12">
        <span>Scroll</span>
        <span className="block h-px w-12 bg-current" />
      </div>
    </section>
  );
}
