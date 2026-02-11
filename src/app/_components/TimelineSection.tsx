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

export default function TimelineSection() {
  const { workExperience } = cvData;

  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-20 pt-10 sm:pt-12">
      <motion.div
        initial="visible"
        animate="visible"
        variants={stagger}
        className="space-y-8"
      >
        <div>
          <p className="text-base uppercase tracking-[0.35em] text-indigo-300/80">
            Timeline
          </p>
          <h2 className="font-heading text-3xl text-transparent bg-gradient-to-r from-violet-200 via-indigo-200 to-cyan-200 bg-clip-text">
            Experience Journey
          </h2>
        </div>

        <div className="relative space-y-6">
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-indigo-400/50 via-violet-400/30 to-transparent" />
          {workExperience.map((job, index) => (
            <motion.div
              key={`${job.company}-${index}`}
              variants={fadeUp}
              className="relative ml-2 rounded-[26px] border border-indigo-400/20 bg-gradient-to-br from-indigo-900/70 via-indigo-900/60 to-violet-900/70 p-6 pl-12"
            >
              <span className="absolute left-3 top-6 h-5 w-5 rounded-full border border-indigo-300 bg-indigo-500/40 shadow-[0_0_20px_rgba(129,140,248,0.6)]" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {job.role}
                  </h3>
                  <p className="text-base text-indigo-200/80">
                    {job.company} {job.location ? `- ${job.location}` : ""}
                  </p>
                </div>
                <span className="rounded-full border border-indigo-300/30 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-100">
                  {job.duration}
                </span>
              </div>
              {job.responsibilities && (
                <ul className="mt-4 space-y-2 text-base text-slate-200/90">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}


