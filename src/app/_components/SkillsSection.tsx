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

export default function SkillsSection() {
  const { technicalSkills } = cvData;

  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-20 pt-10 sm:pt-12">
      <motion.div
        initial="visible"
        animate="visible"
        variants={stagger}
        className="space-y-10"
      >
        <motion.div variants={fadeUp} className="flex items-end justify-between">
          <div>
            <p className="text-base uppercase tracking-[0.35em] text-indigo-300/80">
              Skills
            </p>
            <h2 className="font-heading text-3xl text-white">
              Technical Arsenal
            </h2>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {Object.entries(technicalSkills).map(([group, skills]) => (
            <motion.div
              key={group}
              variants={fadeUp}
              className="rounded-[26px] border border-white/10 bg-indigo-900/60 p-7 shadow-[0_18px_50px_rgba(15,23,42,0.5)]"
            >
              <h3 className="text-lg font-semibold text-indigo-200">
                {group.replace(/([A-Z])/g, " $1")}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}


