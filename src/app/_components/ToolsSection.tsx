"use client";

import { motion } from "framer-motion";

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

const tools = [
  {
    title: "Payment Gateways",
    items: ["Stripe", "Razorpay", "Subscription Billing"],
  },
  {
    title: "Cloud + DevSecOps",
    items: ["CI/CD Pipelines", "Observability", "Security Checks"],
  },
  {
    title: "Data + Analytics",
    items: ["Revenue Intelligence", "Stripe Metrics", "BI Dashboards"],
  },
  {
    title: "AI Automation",
    items: ["LLM Integrations", "Chatbots", "Workflow Automation"],
  },
];

export default function ToolsSection() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-20 pt-10 sm:pt-12">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="space-y-8"
      >
        <motion.div variants={fadeUp}>
          <p className="text-base uppercase tracking-[0.35em] text-indigo-300/80">
            Tools
          </p>
          <h2 className="font-heading text-3xl text-white">
            Platform Toolkit
          </h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2">
          {tools.map((tool) => (
            <motion.div
              key={tool.title}
              variants={fadeUp}
              className="rounded-[26px] border border-indigo-400/20 bg-gradient-to-br from-indigo-900/60 via-indigo-900/70 to-violet-900/60 p-6"
            >
              <h3 className="text-lg font-semibold text-white">
                {tool.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {tool.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-indigo-300/30 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-100"
                  >
                    {item}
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


