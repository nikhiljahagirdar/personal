"use client";

import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { cvData } from "../../lib/cvData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactSection() {
  const { personalInformation } = cvData;
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = (formData.get("name") as string)?.trim() ?? "";
    const email = (formData.get("email") as string)?.trim() ?? "";
    const company = (formData.get("company") as string)?.trim() ?? "";
    const message = (formData.get("message") as string)?.trim() ?? "";

    const subject = encodeURIComponent(
      `New inquiry from ${name || "Website Visitor"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name || "N/A"}`,
        `Email: ${email || "N/A"}`,
        `Company: ${company || "N/A"}`,
        "",
        "Message:",
        message || "N/A",
      ].join("\n")
    );

    window.location.href = `mailto:${personalInformation.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-10 sm:pt-12">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        className="rounded-[32px] border border-indigo-400/30 bg-gradient-to-r from-indigo-500/10 via-violet-500/15 to-blue-500/10 p-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="font-heading text-3xl text-white">Let’s build</h2>
            <p className="mt-4 text-base text-indigo-100/80">
              Reach out for executive-level architecture, SaaS platforms, and
              digital transformation.
            </p>
            <div className="mt-6 space-y-3 text-base">
              <div className="rounded-2xl border border-indigo-300/30 bg-indigo-500/10 px-4 py-3 text-indigo-100">
                {personalInformation.email}
              </div>
              <div className="rounded-2xl border border-indigo-300/30 bg-indigo-500/10 px-4 py-3 text-indigo-100">
                {personalInformation.phone}
              </div>
              <div className="rounded-2xl border border-indigo-300/30 bg-indigo-500/10 px-4 py-3 text-indigo-100">
                {personalInformation.location}
              </div>
            </div>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm uppercase tracking-[0.25em] text-indigo-200/80">
                Name
              </label>
              <input
                name="name"
                type="text"
                placeholder="Your name"
                required
                className="mt-2 w-full rounded-2xl border border-indigo-300/30 bg-indigo-900/50 px-4 py-3 text-base text-white placeholder:text-indigo-200/60 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
              />
            </div>
            <div>
              <label className="text-sm uppercase tracking-[0.25em] text-indigo-200/80">
                Email
              </label>
              <input
                name="email"
                type="email"
                placeholder="you@company.com"
                required
                className="mt-2 w-full rounded-2xl border border-indigo-300/30 bg-indigo-900/50 px-4 py-3 text-base text-white placeholder:text-indigo-200/60 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
              />
            </div>
            <div>
              <label className="text-sm uppercase tracking-[0.25em] text-indigo-200/80">
                Company
              </label>
              <input
                name="company"
                type="text"
                placeholder="Company name"
                className="mt-2 w-full rounded-2xl border border-indigo-300/30 bg-indigo-900/50 px-4 py-3 text-base text-white placeholder:text-indigo-200/60 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
              />
            </div>
            <div>
              <label className="text-sm uppercase tracking-[0.25em] text-indigo-200/80">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell me about your project"
                required
                className="mt-2 w-full rounded-2xl border border-indigo-300/30 bg-indigo-900/50 px-4 py-3 text-base text-white placeholder:text-indigo-200/60 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 px-6 py-3 text-base font-semibold uppercase tracking-[0.3em] text-white shadow-[0_0_30px_rgba(99,102,241,0.6)] transition hover:translate-y-[-1px]"
            >
              Send Message
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}


