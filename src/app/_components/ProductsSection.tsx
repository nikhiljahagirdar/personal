"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const heroPills = [
  "Launch in days, not months",
  "Stop revenue leakage early",
  "Recover failed payments faster",
  "Increase retention visibility",
  "Investor-ready growth metrics",
  "Single source of revenue truth",
];

const problemPoints = [
  "What is my true MRR vs recognized revenue?",
  "Which customer segments drive the highest LTV?",
  "Where is churn increasing and why?",
  "How do coupons impact long-term retention?",
  "Are payment failures affecting revenue growth?",
  "Which geographies are underperforming?",
];

const requirementPoints = [
  "Cross-object data correlation",
  "Historical normalization",
  "Event-driven analysis",
  "Advanced metric computation",
  "Business logic layered on top of Stripe raw data",
];

const syncedObjects = [
  "Customers",
  "Subscriptions",
  "Invoices",
  "Payment Intents",
  "Charges",
  "Refunds",
  "Payouts",
  "Coupons",
  "Events",
  "Tax Data",
];

const intelligenceViews = [
  "MRR growth rate (month-over-month)",
  "Cohort retention curves",
  "Churn segmentation",
  "Revenue breakdown by plan",
  "Payment failure recovery rate",
  "Coupon-driven revenue distortion",
  "LTV by acquisition channel",
  "Forecasted ARR trajectory",
];

const capabilities = [
  {
    title: "1. Intelligent Data Sync Engine",
    color:
      "from-cyan-500/20 via-blue-500/15 to-indigo-500/20 border-cyan-300/30",
    items: [
      "Real-time Stripe event synchronization",
      "Historical data backfill",
      "Webhook-driven updates",
      "Multi-account aggregation",
      "Idempotent syncing for accuracy",
      "Stripe data becomes structured and queryable",
    ],
  },
  {
    title: "2. SaaS Revenue Metrics Engine",
    color:
      "from-emerald-500/20 via-teal-500/15 to-cyan-500/20 border-emerald-300/30",
    items: [
      "MRR and ARR",
      "Expansion and contraction revenue",
      "Net and gross revenue retention",
      "Customer lifetime value and ARPU",
      "Churn rate and revenue cohorts",
      "Consistent financial logic across metrics",
    ],
  },
  {
    title: "3. Subscription Lifecycle Intelligence",
    color:
      "from-amber-500/20 via-orange-500/15 to-rose-500/20 border-amber-300/30",
    items: [
      "Trial to active to past due to canceled transitions",
      "Failed payment recovery trends",
      "Coupon lifecycle impact",
      "Upgrade and downgrade patterns",
      "Renewal risk indicators",
      "Behavior insight beyond simple status",
    ],
  },
  {
    title: "4. Payment Health Monitoring",
    color:
      "from-fuchsia-500/20 via-pink-500/15 to-rose-500/20 border-fuchsia-300/30",
    items: [
      "Payment intent success rates",
      "Refund frequency",
      "Chargeback trends",
      "Geographic payment failures",
      "Card expiration impact",
      "Revenue leak detection",
    ],
  },
  {
    title: "5. Financial Control and Audit Layer",
    color:
      "from-violet-500/20 via-indigo-500/15 to-sky-500/20 border-violet-300/30",
    items: [
      "Invoice-to-payment reconciliation",
      "Tax visibility by region",
      "Refund impact analysis",
      "Payout tracking",
      "Net vs gross revenue breakdown",
      "Operational transparency for finance teams",
    ],
  },
];

const builtFor = [
  {
    role: "SaaS Founders",
    note: "Make strategic decisions backed by accurate revenue insights.",
  },
  {
    role: "Finance Teams",
    note: "Reconcile data confidently with full audit traceability.",
  },
  {
    role: "Revenue Operations",
    note: "Understand customer lifecycle performance clearly.",
  },
  {
    role: "Investors and Advisors",
    note: "See structured, accurate growth metrics.",
  },
];

const whyBuilt = [
  "Eliminate spreadsheet dependency",
  "Provide consistent metric definitions",
  "Enable deeper financial visibility",
  "Support data-driven scaling",
  "Reduce revenue blind spots",
  "Make Stripe data truly actionable",
];

const nextMoves = [
  "Book a live product walkthrough",
  "Get a tailored ROI and KPI blueprint",
  "Request an implementation timeline",
  "See a sample executive dashboard",
  "Define your pricing and packaging strategy",
];

const blobTransition = {
  duration: 12,
  repeat: Number.POSITIVE_INFINITY,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
};

export default function ProductsSection() {
  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden px-6 pb-20 pt-10 sm:pt-12">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-28 top-10 h-56 w-56 rounded-full bg-linear-to-r from-cyan-500/35 to-blue-500/25 blur-3xl"
        animate={{ x: [0, 35, -12], y: [0, -30, 18], scale: [1, 1.1, 0.95] }}
        transition={blobTransition}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-0 top-44 h-64 w-64 rounded-full bg-linear-to-r from-emerald-500/25 to-fuchsia-500/20 blur-3xl"
        animate={{ x: [0, -40, 15], y: [0, 20, -18], scale: [1, 1.12, 0.96] }}
        transition={{ ...blobTransition, duration: 14 }}
      />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="relative space-y-8"
      >
        <motion.div
          variants={fadeUp}
          className="rounded-[30px] border border-white/20 bg-linear-to-br from-slate-900/80 via-indigo-900/60 to-cyan-900/40 p-7 shadow-[0_22px_60px_rgba(12,74,110,0.35)]"
        >
          <Link
            href="https://stripe-solo.nikhiljahagirdar.com/auth/login"
            target="_blank"
            rel="noreferrer"
            className="mb-5 inline-flex items-center justify-center rounded-full border border-white/30 bg-linear-to-r from-fuchsia-500 via-violet-500 to-cyan-400 px-6 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-[0_0_30px_rgba(217,70,239,0.45)] transition hover:translate-y-[-1px]"
          >
            Book Strategy Call
          </Link>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">
            Stripe Sync and Revenue Intelligence Platform
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
            Turn Stripe Data Into Predictable Revenue Growth
          </h3>
          <p className="mt-4 text-base leading-7 text-slate-100/85">
            Stripe is excellent for processing payments. But high-growth SaaS
            teams need more than transaction logs. They need fast, accurate
            answers that protect revenue, improve retention, and support better
            board-level decisions.
          </p>
          <p className="mt-3 text-base leading-7 text-slate-100/80">
            This platform transforms raw Stripe events into a decision engine
            your founders, finance leaders, and revenue teams can act on
            immediately.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {heroPills.map((pill) => (
              <span
                key={pill}
                className="animated-pill rounded-full border border-white/45 px-4 py-2 text-sm font-semibold text-white"
              >
                {pill}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 140, damping: 16 }}
            className="group relative overflow-hidden rounded-[26px] border border-rose-300/40 bg-gradient-to-br from-rose-800/55 via-orange-700/45 to-amber-600/45 p-7 shadow-[0_16px_45px_rgba(244,63,94,0.3)]"
          >
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-rose-300/25 blur-2xl"
              animate={{ x: [0, -12, 8], y: [0, 10, -6], scale: [1, 1.08, 0.96] }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -left-10 bottom-2 h-28 w-28 rounded-full bg-amber-200/20 blur-2xl"
              animate={{ x: [0, 8, -10], y: [0, -10, 8], scale: [1, 0.95, 1.05] }}
              transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />
            <div className="relative">
              <h3 className="text-2xl font-semibold text-rose-50">Why Teams Lose Revenue</h3>
            </div>
            <p className="relative mt-4 text-lg leading-8 text-rose-50/95">
              Operational dashboards show activity, but they rarely show what is
              silently hurting growth. Revenue teams need cause-and-effect
              insight, not disconnected data points.
            </p>
            <ul className="relative mt-5 space-y-2 text-lg text-rose-50/95">
              {problemPoints.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-3 h-2 w-2 rounded-full bg-rose-200 shadow-[0_0_14px_rgba(251,113,133,0.9)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className="relative mt-6 grid gap-2 text-base text-amber-50/95 sm:grid-cols-2">
              {requirementPoints.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-amber-200/35 bg-amber-300/20 px-3 py-2 backdrop-blur-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="relative mt-6 text-lg font-semibold text-amber-50">
              If you cannot see leakage and churn patterns early, growth slows
              before you notice.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 140, damping: 16 }}
            className="group relative overflow-hidden rounded-[26px] border border-cyan-200/40 bg-gradient-to-br from-cyan-700/45 via-blue-700/50 to-indigo-700/55 p-7 shadow-[0_16px_45px_rgba(6,182,212,0.32)]"
          >
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -left-8 -top-10 h-36 w-36 rounded-full bg-cyan-200/25 blur-2xl"
              animate={{ x: [0, 12, -8], y: [0, -8, 10], scale: [1, 1.09, 0.96] }}
              transition={{ duration: 8.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-10 bottom-0 h-32 w-32 rounded-full bg-indigo-200/20 blur-2xl"
              animate={{ x: [0, -8, 10], y: [0, 8, -6], scale: [1, 0.96, 1.08] }}
              transition={{ duration: 9.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />
            <div className="relative">
              <h3 className="text-2xl font-semibold text-cyan-50">How We Drive Revenue Clarity</h3>
            </div>
            <p className="relative mt-4 text-lg leading-8 text-cyan-50/95">
              We add a revenue intelligence layer on top of Stripe that
              correlates billing, payments, customer behavior, and lifecycle
              transitions into one reliable growth model.
            </p>
            <div className="relative mt-5 flex flex-wrap gap-2">
              {syncedObjects.map((obj) => (
                <span
                  key={obj}
                  className="rounded-full border border-cyan-100/40 bg-cyan-300/20 px-3 py-1 text-base font-medium text-cyan-50 backdrop-blur-sm"
                >
                  {obj}
                </span>
              ))}
            </div>
            <p className="relative mt-6 text-lg font-medium text-cyan-50/95">
              Instead of fragmented reports, you get clear actions to improve
              conversion, retention, and net revenue retention.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="rounded-[28px] border border-violet-300/30 bg-linear-to-r from-violet-900/35 via-fuchsia-900/20 to-sky-900/20 p-7"
        >
          <p className="text-sm uppercase tracking-[0.28em] text-violet-200/80">
            What Makes This Different
          </p>
          <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
            Stripe shows activity. We show what to do next.
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
              <p className="text-base font-medium text-violet-100">
                Stripe tells you what happened.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
              <p className="text-base font-medium text-cyan-100">
                We show where growth comes from and where margin is leaking.
              </p>
              <ul className="mt-3 grid gap-2 text-sm text-cyan-50/90 sm:grid-cols-2">
                {intelligenceViews.map((view) => (
                  <li
                    key={view}
                    className="rounded-xl border border-cyan-200/25 bg-cyan-400/10 px-3 py-2"
                  >
                    {view}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-4 text-base font-semibold text-white/95">
            This is revenue intelligence built to increase growth confidence.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {capabilities.map((capability) => (
            <motion.div
              key={capability.title}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`rounded-[24px] border bg-gradient-to-br p-6 shadow-[0_16px_40px_rgba(15,23,42,0.35)] ${capability.color}`}
            >
              <h3 className="text-lg font-semibold text-white">
                {capability.title}
              </h3>
              <ul className="mt-4 space-y-2 text-base text-slate-50/90">
                {capability.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/90" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            variants={fadeUp}
            className="rounded-[26px] border border-emerald-300/30 bg-gradient-to-br from-emerald-900/30 via-teal-900/25 to-cyan-900/25 p-6"
          >
            <h3 className="text-xl font-semibold text-emerald-100">
              Who This Platform Is Built For
            </h3>
            <div className="mt-4 grid gap-3">
              {builtFor.map((segment) => (
                <div
                  key={segment.role}
                  className="rounded-2xl border border-emerald-200/20 bg-emerald-400/10 p-4"
                >
                  <p className="text-base font-semibold text-emerald-50">
                    {segment.role}
                  </p>
                  <p className="mt-1 text-base text-emerald-50/85">{segment.note}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="rounded-[26px] border border-sky-300/30 bg-gradient-to-br from-sky-900/30 via-indigo-900/25 to-violet-900/25 p-6"
          >
            <h3 className="text-xl font-semibold text-sky-100">Why We Built It</h3>
            <p className="mt-3 text-base text-sky-50/85">
              As SaaS companies scale, spreadsheets break, manual exports become
              unreliable, and revenue interpretation drifts across teams.
            </p>
            <ul className="mt-4 space-y-2 text-base text-sky-50/90">
              {whyBuilt.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-base font-medium text-white/95">
              Stripe is infrastructure. We are the intelligence layer above it.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="rounded-[30px] border border-white/20 bg-gradient-to-br from-slate-900/85 via-fuchsia-900/20 to-cyan-900/25 p-7"
        >
          <h3 className="text-xl font-semibold text-white">Vision</h3>
          <p className="mt-3 text-base leading-7 text-slate-100/90">
            The long-term vision is to become the Revenue Control Center for
            Stripe-powered businesses: not just dashboards or charts, but a
            structured, reliable, scalable financial analytics foundation.
          </p>
          <div className="mt-5 rounded-2xl border border-fuchsia-300/30 bg-fuchsia-500/10 p-4">
            <p className="text-base text-fuchsia-50">
              Stripe processes payments. We turn Stripe data into revenue
              intelligence.
            </p>
          </div>
          <h4 className="mt-6 text-base font-semibold uppercase tracking-[0.22em] text-cyan-100/85">
            Next Move Options
          </h4>
          <ul className="mt-3 grid gap-2 text-base text-slate-100/90 sm:grid-cols-2">
            {nextMoves.map((move) => (
              <li
                key={move}
                className="rounded-xl border border-cyan-200/20 bg-cyan-500/10 px-3 py-2"
              >
                {move}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}

