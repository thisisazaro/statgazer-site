"use client";

import React from "react";
import { motion } from "framer-motion";
import Script from "next/script";

// --- Small helpers ---
const Section = ({ id, title, subtitle, children }: any) => (
  <section id={id} className="relative max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
    <div className="mb-10">
      <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-sm md:text-base text-white/70 max-w-3xl">{subtitle}</p>
      )}
    </div>
    {children}
  </section>
);

const Pill = ({ children }: any) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs md:text-sm text-white/80 backdrop-blur-0">
    {children}
  </span>
);

const Card = ({ children, className = "" }: any) => (
  <div className={`group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12)] transition-all ${className}`}>
    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-white/[0.06] to-transparent transition-opacity" />
    <div className="relative z-10">{children}</div>
  </div>
);

const Bullet = ({ children }: any) => (
  <li className="flex items-start gap-3 text-sm md:text-base">
    <span className="mt-1 size-2 rounded-full bg-white/60" />
    <span className="text-white/90">{children}</span>
  </li>
);

const StripeBuyButton = (props: any) =>
  React.createElement("stripe-buy-button", props);


// --- Main Component ---
export default function StatGazerLanding() {
  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden bg-slate-950 text-white"
      style={{
        backgroundImage:
          "radial-gradient(30% 40% at 70% 0%, rgba(76,110,245,0.35), transparent), radial-gradient(30% 40% at 0% 0%, rgba(0,212,255,0.25), transparent)",
        backgroundColor: "#0b0f18",
      }}
    >
      <BackgroundDecor />

      {/* NAV */}
      <header className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-white/5">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-10 py-4">
          <a href="#top" className="flex items-center gap-2">
            <Logo />
            <span className="text-sm md:text-base tracking-wide font-semibold">StatGazer</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#education" className="hover:text-white transition">
              Education
            </a>
            <a href="#research" className="hover:text-white transition">
              Research
            </a>
            <a href="#it" className="hover:text-white transition">
              Blockchain & AI
            </a>
            <a href="#ruma" className="hover:text-white transition">
              RUMA
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#consult"
              className="hidden md:inline-flex rounded-xl border border-white/15 px-4 py-2 text-sm hover:bg-white/10 transition"
            >
              Book a Consultation
            </a>
            <a
              href="#buy"
              className="inline-flex rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-semibold hover:bg-white/90 transition"
            >
              Buy Access
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <motion.section
        id="top"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-6xl px-6 md:px-10 pt-16 md:pt-28 pb-8 md:pb-16"
      >
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Pill>
            <span className="size-1.5 rounded-full bg-emerald-400" />
            New York • Global
          </Pill>
          <Pill>Education • Research • Blockchain</Pill>
        </div>
        <h1 className="text-3xl md:text-6xl/tight font-semibold tracking-[-0.02em]">
          Building with data, rigor, and real-world impact
        </h1>
        <p className="mt-4 md:mt-6 max-w-2xl text-sm md:text-lg text-white/70">
          StatGazer LLC, founded by Evgenii Azarov — Data Scientist, Financial Engineer, and Educator. We deliver high‑impact
          education and applied research in Data Science, Economics, and Programming.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#consult"
            className="rounded-2xl bg-white text-slate-900 px-5 py-3 text-sm md:text-base font-semibold hover:bg-white/90 transition"
          >
            Book a Consultation
          </a>
          <a
            href="#buy"
            className="rounded-2xl border border-white/15 px-5 py-3 text-sm md:text-base hover:bg-white/10 transition"
          >
            Buy Access
          </a>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <StatTile title="Financial Engineering" note="Derivatives, pricing, risk" />
          <StatTile title="Advanced Econometrics" note="Time series, regimes, causal" />
          <StatTile title="Blockchain & Web3" note="Smart contracts, tokenomics" />
        </div>
      </motion.section>

      {/* CAPABILITIES */}
      <Section
        id="education"
        title="Education & Training"
        subtitle="Intense, practical programs taught by practitioners. Tailored for executives, analysts, and engineers."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Data Science Bootcamps</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Hands-on pipelines with Python & R</Bullet>
              <Bullet>ML foundations, MLOps fundamentals</Bullet>
              <Bullet>Project-based outcomes</Bullet>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Game Theory & Economics</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Strategic interaction & mechanism design</Bullet>
              <Bullet>Market design and auction basics</Bullet>
              <Bullet>Behavioral & experimental insights</Bullet>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Econometrics & Statistics</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Time-series, panel, causal inference</Bullet>
              <Bullet>Probability theory, hypothesis testing</Bullet>
              <Bullet>Forecast evaluation, risk metrics</Bullet>
            </ul>
          </Card>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Programming</h3>
            <p className="mt-3 text-white/70">R / Python / SQL / Java with software engineering best practices.</p>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Machine Learning Foundations</h3>
            <p className="mt-3 text-white/70">From linear models to deep learning—grounded, math-first.</p>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Custom Workshops</h3>
            <p className="mt-3 text-white/70">Private cohorts, curriculum design, and executive education.</p>
          </Card>
        </div>
      </Section>

      <Section id="research" title="Research & Modeling" subtitle="Applied econometrics and quant research for investment firms and data-driven companies.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Time Series & Econometric Analysis</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Regime switches, structural breaks</Bullet>
              <Bullet>VAR/SVAR, state-space, Bayesian</Bullet>
              <Bullet>Nowcasting & scenario design</Bullet>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Custom Financial Modeling</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Pricing, stress-testing, risk</Bullet>
              <Bullet>Backtests with leakage-safe design</Bullet>
              <Bullet>Forecasting with ML pipelines</Bullet>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Quant Trading Algorithms</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Alpha research & feature stores</Bullet>
              <Bullet>Execution design & slippage control</Bullet>
              <Bullet>Monitoring & post-trade analytics</Bullet>
            </ul>
          </Card>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Research‑as‑a‑Service</h3>
            <p className="mt-3 text-white/70">Dedicated research pods that embed with your team.</p>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Risk Assessment via ML</h3>
            <p className="mt-3 text-white/70">Probabilistic forecasts, VaR/ES, model risk governance.</p>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Reporting & Communication</h3>
            <p className="mt-3 text-white/70">Clear executive summaries and reproducible code notebooks.</p>
          </Card>
        </div>
      </Section>

      <Section id="it" title="IT & Blockchain Solutions" subtitle="Full‑stack delivery—smart contracts, tokenomics, data pipelines, and custom AI/ML infrastructure.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Blockchain Apps & Smart Contracts</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Solana • Ethereum • TON</Bullet>
              <Bullet>Auditable, upgrade‑aware patterns</Bullet>
              <Bullet>Security first development</Bullet>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Tokenomics & Web3 Strategy</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Mechanism & incentive design</Bullet>
              <Bullet>Governance & DAO playbooks</Bullet>
              <Bullet>Liquidity & market frameworks</Bullet>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Data Pipelines & AI/ML Infra</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Streaming ETL, feature stores</Bullet>
              <Bullet>Deployment, evaluation, monitoring</Bullet>
              <Bullet>Privacy & compliance by design</Bullet>
            </ul>
          </Card>
        </div>
      </Section>

      {/* CTA: Book & Buy */}
      <Section
      id="consult"
      title="Book a Consultation"
      subtitle="Let’s scope your goals and assemble a plan in a focused 45–60 minute call."
      >
        <Card className="grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-6">
            <div>
                <h3 className="text-xl font-semibold">One-on-one or team session</h3>
                <p className="mt-2 text-white/70 leading-relaxed max-w-2xl">
                We’ll review your needs across education, research, and product delivery — then propose a path with clear milestones.
                </p>
                </div>
                <div className="justify-self-start md:justify-self-end">
                    <a href="mailto:hello@statgazer.com"
                    className="inline-flex items-center justify-center rounded-2xl bg-white text-slate-900 px-5 py-3 font-semibold hover:bg-white/90 transition"
                    >
                        Book via Email
                        </a>
                        </div>
                        </Card>
                        </Section>


      <Section
  id="buy"
  title="Buy Access"
  subtitle="Secure instant access to premium sessions, resources, or workshops."
>
  <Card className="grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-6">
    <div>
      <h3 className="text-xl font-semibold">Instant Access</h3>
      <p className="mt-2 text-white/70 leading-relaxed max-w-2xl">
        Use this link to purchase a consultation or training slot, or to join a limited-seat workshop.
      </p>
    </div>

    <div className="justify-self-start md:justify-self-end">
      <a
        href="https://buy.stripe.com/9B6aEXbLDbBhgAN0W33ks00"  /* ← замените на ваш Payment Link */
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-2xl bg-white text-slate-900 px-5 py-3 font-semibold hover:bg-white/90 transition"
      >
        Buy Access
      </a>
    </div>
  </Card>
</Section>




      {/* RUMA Project */}
      <Section
        id="ruma"
        title="Project Spotlight: RUMA"
        subtitle="Developed by the StatGazer Technologies team — RUMA is a modern platform for landlords and tenants who already found each other and want a seamless way to manage the lease."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Core Features</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>Dual‑role profiles (Tenant / Landlord)</Bullet>
              <Bullet>Connect via secure joining code</Bullet>
              <Bullet>Firestore‑backed data with role‑aware views</Bullet>
              <Bullet>Document upload (PDF / images) & tracking</Bullet>
              <Bullet>Notifications, activity log, and auditability</Bullet>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg md:text-xl font-semibold">Tech Stack</h3>
            <ul className="mt-4 space-y-2">
              <Bullet>SwiftUI (iOS) • Firebase Auth, Firestore</Bullet>
              <Bullet>Cloud Messaging & Analytics integration</Bullet>
              <Bullet>Scalable rules for multi‑tenant security</Bullet>
              <Bullet>Roadmap: Payments, e‑signing, maintenance flows</Bullet>
            </ul>
            <a
              href="https://ruma.rent"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-semibold hover:bg-white/90 transition"
            >
              Visit ruma.rent
            </a>
          </Card>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="relative border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <Logo />
              <span className="text-sm font-semibold">StatGazer LLC</span>
            </div>
            <p className="mt-3 text-sm text-white/70">Headquartered in New York. Operating globally.</p>
          </div>
          <div className="text-sm space-y-2">
            <div className="font-semibold text-white">Explore</div>
            <ul className="mt-2 space-y-2 text-white/70">
              <li>
                <a href="#education" className="hover:text-white">
                  Education & Training
                </a>
              </li>
              <li>
                <a href="#research" className="hover:text-white">
                  Research & Modeling
                </a>
              </li>
              <li>
                <a href="#it" className="hover:text-white">
                  IT & Blockchain
                </a>
              </li>
              <li>
                <a href="#ruma" className="hover:text-white">
                  RUMA Project
                </a>
              </li>
            </ul>
          </div>
          <div className="text-sm space-y-2">
            <div className="font-semibold text-white">Get in touch</div>
            <ul className="mt-2 space-y-2 text-white/70">
              <li>
                <a href="mailto:hello@statgazer.com" className="hover:text-white">
                  hello@statgazer.com
                </a>
              </li>
              <li>
                <a href="#consult" className="hover:text-white">
                  Book a Consultation
                </a>
              </li>
              <li>
                <a href="#buy" className="hover:text-white">
                  Buy Access
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="px-6 md:px-10 pb-10 text-xs text-white/50 max-w-6xl mx-auto">
          © {new Date().getFullYear()} StatGazer LLC. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function StatTile({ title, note }: { title: string; note: string }) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <h3 className="text-base md:text-lg font-semibold">{title}</h3>
        {/* decorative mark */}
        <span aria-hidden className="inline-block h-3 w-3 rounded-sm bg-white/30" />
      </div>
      <p className="mt-2 text-white/70 text-sm">{note}</p>
    </Card>
  );
}

function Logo() {
  // Abstract tech mark: rounded hexagon with an internal "spark" path
  return (
    <div className="relative">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        {/* outer hexagon */}
        <path
          d="M16 2.5 26.5 8.5v15L16 29.5 5.5 23.5v-15L16 2.5Z"
          stroke="url(#grad1)"
          strokeWidth="1.6"
          fill="none"
        />
        {/* inner spark / pulse */}
        <path
          d="M8.8 16h5l2.2-4 2.2 8 2.2-4h3"
          stroke="url(#grad2)"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
        />
        <defs>
          <linearGradient id="grad1" x1="0" y1="0" x2="32" y2="32">
            <stop stopColor="#8ee3ff" />
            <stop offset="1" stopColor="#9aa8ff" />
          </linearGradient>
          <linearGradient id="grad2" x1="32" y1="0" x2="0" y2="32">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#8ee3ff" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function BackgroundDecor() {
  return (
    <>
      {/* subtle noise */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-[0.15]"
        style={{ backgroundImage: `url('data:image/svg+xml;utf8,${encodeURIComponent(noiseSvg)}')` }}
      />
      {/* starfield */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Starfield />
      </div>
      {/* top glow */}
      <div className="pointer-events-none fixed -top-32 left-1/2 -translate-x-1/2 h-64 w-[60rem] -z-10 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),transparent_60%)] blur-2xl" />
    </>
  );
}

const noiseSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'>
  <filter id='n'>
    <feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/>
    <feColorMatrix type='saturate' values='0'/>
    <feComponentTransfer>
      <feFuncA type='linear' slope='0.08'/>
    </feComponentTransfer>
  </filter>
  <rect width='100%' height='100%' filter='url(%23n)'/>
</svg>`;

function Starfield() {
  const stars = Array.from({ length: 140 }).map((_, i) => ({
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 100}%`,
    size: (i % 7) ? 1 : 2,
    delay: (i % 11) * 0.4,
  }));
  return (
    <div className="absolute inset-0">
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white/80 animate-pulse"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}
    </div>
  );
}
