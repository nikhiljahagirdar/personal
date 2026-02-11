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

export default function EducationSection() {
  const { education, certifications } = cvData;

  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-20 pt-10 sm:pt-12">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="grid gap-6 lg:grid-cols-2"
      >
        <motion.div
          variants={fadeUp}
          className="rounded-[28px] border border-violet-400/20 bg-indigo-900/70 p-7"
        >
          <h2 className="font-heading text-2xl text-white">Education</h2>
          <div className="mt-5 space-y-4">
            {education.map((item) => (
              <div key={item.degree} className="rounded-2xl bg-white/5 p-4">
                <p className="text-base text-indigo-200/80">{item.year}</p>
                <p className="text-base font-semibold text-white">
                  {item.degree}
                </p>
                <p className="text-base text-indigo-200/70">
                  {item.institution}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="rounded-[28px] border border-indigo-400/20 bg-indigo-900/70 p-7"
        >
          <h2 className="font-heading text-2xl text-white">Certifications</h2>
          <div className="mt-5 space-y-3">
            {certifications.map((item) => (
              <div key={item} className="rounded-2xl bg-indigo-500/10 p-4">
                <p className="text-base text-indigo-100">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}


