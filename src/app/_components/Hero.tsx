"use client";

import { motion } from "framer-motion";
import { cvData } from "../../lib/cvData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

export default function Hero() {
  const { personalInformation, headline, profileSummary } = cvData;

  return (
    <section className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center gap-10 px-6 pb-16 pt-16">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="flex flex-col gap-6"
      >
        <motion.div variants={fadeUp} className="inline-flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-400 to-violet-400 shadow-[0_0_20px_rgba(129,140,248,0.9)]" />
          <span className="text-sm uppercase tracking-[0.35em] text-indigo-200/80">
            Portfolio
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-heading text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          <span className="block text-transparent bg-clip-text animated-name">
            {personalInformation.fullName}
          </span>
          <span className="block text-xl font-semibold text-indigo-200/80 sm:text-2xl lg:text-3xl">
            {headline}
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="max-w-3xl text-base leading-relaxed text-slate-200/90 sm:text-lg"
        >
          {profileSummary}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex flex-wrap items-center gap-4 text-sm text-indigo-100/80"
        >
          <span className="rounded-full border border-indigo-400/40 bg-indigo-500/10 px-4 py-2">
            {personalInformation.location}
          </span>
          <span className="rounded-full border border-indigo-400/40 bg-indigo-500/10 px-4 py-2">
            {personalInformation.email}
          </span>
          <span className="rounded-full border border-indigo-400/40 bg-indigo-500/10 px-4 py-2">
            {personalInformation.phone}
          </span>
          <span className="rounded-full border border-indigo-300/30 bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 bg-[length:200%_200%] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-50 shadow-[0_0_25px_rgba(99,102,241,0.6)] animate-[bg-pan_8s_linear_infinite]">
            Payment Gateways: Razorpay + Stripe
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
