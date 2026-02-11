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

export default function CoreOverviewSection() {
  const { personalInformation, coreCompetencies } = cvData;

  return (
    <section className="relative mx-auto max-w-6xl space-y-10 px-6 pb-20 pt-10 sm:pt-12">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="grid gap-6 md:grid-cols-2"
      >
        <motion.div
          variants={fadeUp}
          className="rounded-[28px] border border-indigo-500/30 bg-gradient-to-br from-indigo-900/40 via-indigo-900/60 to-blue-900/40 p-8 shadow-[0_20px_60px_rgba(30,64,175,0.35)]"
        >
          <h2 className="font-heading text-2xl text-white">Core Competencies</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {coreCompetencies.map((item) => (
              <span
                key={item}
                className="rounded-full border border-violet-400/40 bg-violet-500/10 px-4 py-2 text-base text-violet-100"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="rounded-[28px] border border-indigo-500/30 bg-gradient-to-br from-indigo-900/40 via-indigo-900/60 to-blue-900/40 p-8 shadow-[0_20px_60px_rgba(30,64,175,0.35)]"
        >
          <h2 className="font-heading text-2xl text-white">Quick Facts</h2>
          <div className="mt-6 space-y-4 text-base text-indigo-100/80">
            <div className="flex items-center justify-between">
              <span>Visa</span>
              <span className="font-semibold text-indigo-100">
                {personalInformation.visa.type}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Valid Until</span>
              <span className="font-semibold text-indigo-100">
                {personalInformation.visa.validUntil}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Focus</span>
              <span className="font-semibold text-indigo-100">
                SaaS + Cloud Platforms
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Experience</span>
              <span className="font-semibold text-indigo-100">
                18+ years
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

