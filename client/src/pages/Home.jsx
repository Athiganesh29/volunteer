import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { HiArrowRight, HiArrowUpRight } from "react-icons/hi2";

const stats = [
  { value: "500+", label: "Verified volunteers" },
  { value: "2,000+", label: "Requests served" },
  { value: "98%", label: "Satisfaction rate" },
  { value: "24/7", label: "Emergency support" },
];

const features = [
  { k: "01", title: "OTP-secure access", desc: "Server-generated one-time passcodes replace passwords, removing the most common vector for account takeover." },
  { k: "02", title: "Geospatial matching", desc: "Requests are matched to the nearest verified volunteer using MongoDB 2dsphere geolocation indexing." },
  { k: "03", title: "Priority scheduling", desc: "Emergencies move to the front through an intelligent priority-weighted queue — help when minutes matter." },
  { k: "04", title: "Trust scoring", desc: "Dynamic scores rank volunteers by completions, ratings and reliability, surfacing the most dependable help." },
  { k: "05", title: "Recurring care", desc: "Schedule weekly groceries or monthly medicine delivery once; cron jobs handle the rest automatically." },
  { k: "06", title: "Quiet notifications", desc: "Calm, real-time alerts for emergencies, status changes and reminders — informative, never noisy." },
];

const steps = [
  { num: "01", title: "Register & verify", desc: "Create an account and confirm your identity with OTP-based secure authentication." },
  { num: "02", title: "Create a request", desc: "Raise a request for medicine, hospital, grocery or emergency help, and set its priority." },
  { num: "03", title: "Get matched", desc: "The system finds and assigns the nearest verified volunteer using live geolocation." },
  { num: "04", title: "Track & review", desc: "Follow progress in real time, then leave a rating once the task is complete." },
];

const roles = [
  {
    label: "For those in need",
    role: "User",
    items: [
      "Create & prioritise service requests",
      "Set Normal, Urgent or Emergency priority",
      "Track request status in real time",
      "Rate and review after completion",
      "Schedule recurring medicine & grocery care",
    ],
  },
  {
    label: "For helpers",
    role: "Volunteer",
    items: [
      "See nearby requests by priority",
      "Accept and complete assigned tasks",
      "Build a trust score through reliability",
      "Receive calm push notifications",
      "Climb the reliability leaderboard",
    ],
  },
  {
    label: "For operators",
    role: "Admin",
    items: [
      "Verify & approve volunteer sign-ups",
      "Monitor system activity and analytics",
      "Manage trust scores and feedback",
      "Block misused accounts instantly",
      "Access the full request dashboard",
    ],
  },
];

const Home = () => {
  const { user } = useAuth();

  const dashHref =
    user?.role === "admin" ? "/admin/dashboard" :
    user?.role === "volunteer" ? "/volunteer/dashboard" :
    "/user/dashboard";

  return (
    <div className="bg-canvas overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative">
        <div className="container-xl pt-24 pb-20 sm:pt-32 sm:pb-28">
          <p className="eyebrow animate-fade-up">
            <span className="inline-block w-6 h-px bg-slate-300" />
            Volunteer Care Network
          </p>

          <h1 className="mt-8 font-display font-light text-ink tracking-tightest leading-[0.98] text-5xl sm:text-7xl lg:text-[5.5rem] max-w-4xl animate-fade-up" style={{ animationDelay: "0.05s" }}>
            Care, reimagined<br className="hidden sm:block" />
            <span className="italic text-slate-400"> for everyone.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg sm:text-xl text-slate-500 font-light leading-relaxed animate-fade-up" style={{ animationDelay: "0.12s" }}>
            Nearby, verified volunteers for medicine delivery, hospital assistance
            and daily care — matched in minutes, secured with OTP authentication.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            {!user ? (
              <>
                <Link to="/register" className="btn-xl btn-primary group">
                  Get started
                  <HiArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link to="/login" className="link-underline text-sm">
                  Sign in
                </Link>
              </>
            ) : (
              <Link to={dashHref} className="btn-xl btn-primary group">
                Go to dashboard
                <HiArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>

          <div className="mt-16 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-400 font-light animate-fade-up" style={{ animationDelay: "0.28s" }}>
            {["OTP secured", "Geolocation matching", "Priority queue", "Real-time tracking"].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-teal-700" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS — ruled band ── */}
      <section className="border-y border-slate-200">
        <div className="container-xl">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-200">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-12 ${i % 2 === 1 ? "pl-8" : "pl-0 lg:pl-8"} ${i === 0 ? "lg:pl-0" : ""}`}>
                <dt className="font-display text-4xl sm:text-5xl font-light text-ink tracking-tightest">{s.value}</dt>
                <dd className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="section">
        <div className="container-xl">
          <div className="max-w-2xl">
            <p className="eyebrow">Platform</p>
            <h2 className="section-title mt-5">Built for reliability and trust.</h2>
            <p className="section-subtitle mt-6">
              Every detail is engineered to make care dependable — from how people sign in
              to how the right volunteer arrives at the right moment.
            </p>
          </div>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
            {features.map((f) => (
              <div key={f.k} className="group p-8 sm:p-10 border-b border-r border-slate-200 transition-colors duration-300 hover:bg-white">
                <span className="font-display text-sm text-slate-300 group-hover:text-teal-700 transition-colors">{f.k}</span>
                <h3 className="mt-6 font-display text-2xl font-light text-ink tracking-tight">{f.title}</h3>
                <p className="mt-3 text-sm text-slate-500 font-light leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section bg-white border-y border-slate-200">
        <div className="container-xl">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-xl">
              <p className="eyebrow">The process</p>
              <h2 className="section-title mt-5">From request to relief,<br />in four steps.</h2>
            </div>
            {!user && (
              <Link to="/register" className="link-underline text-sm self-start lg:self-auto">
                Start now <HiArrowUpRight />
              </Link>
            )}
          </div>

          <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
            {steps.map((s) => (
              <li key={s.num} className="bg-white p-8 sm:p-10">
                <span className="font-display text-3xl font-light text-slate-300">{s.num}</span>
                <hr className="rule my-6" />
                <h3 className="font-display text-xl font-light text-ink tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm text-slate-500 font-light leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── ROLES ── */}
      <section className="section">
        <div className="container-xl">
          <div className="max-w-2xl">
            <p className="eyebrow">Three roles</p>
            <h2 className="section-title mt-5">One shared mission.</h2>
            <p className="section-subtitle mt-6">
              Every participant has a clear purpose. Together they form a reliable,
              accountable network of care.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-10">
            {roles.map((r) => (
              <div key={r.role} className="pt-8 border-t-2 border-ink">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{r.label}</p>
                <h3 className="mt-2 font-display text-3xl font-light text-ink tracking-tight">{r.role}</h3>
                <ul className="mt-8 space-y-4">
                  {r.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-600 font-light">
                      <span className="mt-2 w-1 h-1 rounded-full bg-teal-700 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA — single dark moment ── */}
      <section className="bg-hero-gradient text-white">
        <div className="container-xl py-28 sm:py-36 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-white/40">Join the network</p>
          <h2 className="mt-8 font-display font-light tracking-tightest leading-[1.02] text-4xl sm:text-6xl">
            Ready to make<br />
            <span className="italic text-white/60">a difference?</span>
          </h2>
          <p className="mt-8 max-w-md mx-auto text-white/60 font-light leading-relaxed">
            Whether you need help or want to give it — join today and become part
            of a trusted circle of care.
          </p>

          {!user && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
              <Link to="/register" className="btn-xl bg-white text-ink hover:bg-white/90 hover:-translate-y-0.5 transition-all">
                Become a volunteer <HiArrowRight />
              </Link>
              <Link to="/register" className="text-sm text-white/70 hover:text-white relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-white after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300">
                I need help
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
