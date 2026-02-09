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

const stripeHighlights = [
  "Enterprise-grade control layer on top of Stripe",
  "Cloud-based SaaS with direct Stripe API key integration",
  "Syncs Stripe data to a local database for analytics",
  "Performs revenue, churn, and operational analysis",
  "Custom UI reporting can be developed on demand",
];

const stripeModules = [
  {
    title: "Dashboard and Financial Analytics",
    items: [
      "Real-time revenue, MRR, ARR, churn, and growth metrics",
      "Balance history and available vs pending funds",
      "Payout tracking and settlement timelines",
      "Transaction analytics for charges, refunds, disputes",
      "Exportable reports in CSV or PDF",
    ],
  },
  {
    title: "Multi-Account Stripe Management",
    items: [
      "Unlimited Stripe accounts with secure API key links",
      "Instant account context switching",
      "Consolidated and per-account analytics views",
    ],
  },
  {
    title: "Security and RBAC",
    items: [
      "Custom role creation with fine-grained permissions",
      "User invitations, deactivation, and audit logs",
      "SOC-aligned access controls",
    ],
  },
  {
    title: "Customer and Subscription Management",
    items: [
      "Centralized customer profiles and billing history",
      "Subscription create, update, pause, resume, cancel",
      "Coupons, promotions, credits, and balance adjustments",
    ],
  },
  {
    title: "Payments, Refunds, and Disputes",
    items: [
      "Charge creation, tracking, and failed payment visibility",
      "Full and partial refunds with status monitoring",
      "Dispute alerts, evidence workflow, and chargeback analytics",
    ],
  },
  {
    title: "Payouts, Transfers, and Bank Mapping",
    items: [
      "Payout scheduling and status tracking",
      "Settlement reporting and transfer visibility",
      "Bank account mapping across connected accounts",
    ],
  },
  {
    title: "API and Developer Platform",
    items: [
      "REST APIs with scoped API keys",
      "Webhook subscriptions and automation hooks",
      "Sandbox and test environments",
    ],
  },
  {
    title: "Database Sync and Analytics",
    items: [
      "Sync Stripe data to PostgreSQL or MySQL",
      "Real-time replication for core objects",
      "Historical data backfill and reliable pipelines",
    ],
  },
];

const stripeNonFunctional = [
  {
    title: "Security",
    items: [
      "API key encryption at rest",
      "Role-based access enforcement",
      "Secure authentication and session management",
      "Activity logging and audit trails",
    ],
  },
  {
    title: "Scalability and Performance",
    items: [
      "Supports high-volume transactions",
      "Horizontally scalable architecture",
      "Low-latency dashboard updates",
      "Optimized background sync processes",
    ],
  },
  {
    title: "Reliability",
    items: [
      "Automated data synchronization with retries",
      "Failure handling and alerting",
      "Graceful degradation during Stripe API downtime",
    ],
  },
];

export default function ProductsSection() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="space-y-8"
      >
        <motion.div
          variants={fadeUp}
          className="rounded-[28px] border border-indigo-300/20 bg-indigo-900/60 p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Stripe Management Platform
              </h3>
              <p className="mt-2 text-sm text-indigo-100/80">
                Enterprise-grade control layer that centralizes Stripe payment
                operations, analytics, security, and automation.
              </p>
            </div>
            <a
              href="https://stripe-solo.nikhiljahagirdar.com/auth/login"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 px-6 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-[0_0_30px_rgba(99,102,241,0.6)] transition hover:translate-y-[-1px]"
            >
              Visit Stripe Platform
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {stripeHighlights.map((highlight) => (
              <span
                key={highlight}
                className="animated-pill rounded-full border border-indigo-300/40 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_18px_rgba(99,102,241,0.45)]"
              >
                {highlight}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {stripeModules.map((module) => (
            <motion.div
              key={module.title}
              variants={fadeUp}
              className="rounded-[26px] border border-indigo-300/20 bg-gradient-to-br from-indigo-900/60 via-indigo-900/70 to-violet-900/60 p-6"
            >
              <h3 className="text-lg font-semibold text-white">
                {module.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-indigo-100/80">
                {module.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          className="rounded-[28px] border border-indigo-300/20 bg-indigo-900/60 p-7"
        >
          <h3 className="text-xl font-semibold text-white">
            Non-Functional Specifications
          </h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {stripeNonFunctional.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-indigo-300/20 bg-indigo-500/10 p-4"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-indigo-200/80">
                  {item.title}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-indigo-100">
                  {item.items.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-300" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
