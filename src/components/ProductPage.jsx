import Navbar from "./Navbar";

// These plans match the collaborative workspace message used on HomePage.jsx.
const PLANS = [
  {
    name: "Starter",
    description: "For individuals who want a calmer, more organised way to work.",
    price: "$0",
    note: "Free forever",
    features: ["Up to 3 active projects", "Personal task space", "Basic templates", "7-day activity history"],
  },
  {
    name: "Team",
    description: "For teams that need a shared place to plan, collaborate, and deliver.",
    price: "$12",
    note: "Per member / month",
    popular: true,
    features: ["Unlimited projects", "Team collaboration", "Custom workflows", "Unlimited activity history", "Priority support"],
  },
  {
    name: "Scale",
    description: "For growing organisations that need control, visibility, and support.",
    price: "Custom",
    note: "Built for your organisation",
    features: ["Everything in Team", "Advanced permissions", "Workspace analytics", "SSO and admin controls", "Dedicated success manager"],
  },
];

const COMPARISON_ROWS = [
  ["Projects", "3 active", "Unlimited", "Unlimited"],
  ["Team members", "1", "Unlimited", "Unlimited"],
  ["Custom workflows", "—", "Included", "Included"],
  ["Workspace analytics", "—", "—", "Included"],
];

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main id="products">
        <section className="bg-slate-950 px-5 pb-24 pt-36 text-center text-white sm:px-8 sm:pt-44">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">Plans that grow with you</p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">The right space for your best work.</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">Start simply, then add the tools, structure, and support your team needs as you grow.</p>
          </div>
        </section>

        <section className="mx-auto -mt-12 max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <article key={plan.name} className={`relative flex flex-col rounded-3xl border bg-white p-7 shadow-xl sm:p-8 ${plan.popular ? "border-indigo-500 ring-4 ring-indigo-100" : "border-slate-200"}`}>
                {plan.popular && <span className="absolute right-6 top-6 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Most popular</span>}
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Nova {plan.name}</p>
                <h2 className="mt-4 text-3xl font-bold">{plan.name}</h2>
                <p className="mt-3 min-h-14 leading-relaxed text-slate-600">{plan.description}</p>
                <div className="mt-8"><span className="text-5xl font-bold tracking-tight">{plan.price}</span><p className="mt-2 text-sm text-slate-500">{plan.note}</p></div>
                <a href="#contact" className={`mt-8 rounded-xl px-5 py-3.5 text-center text-sm font-bold transition ${plan.popular ? "bg-indigo-600 text-white hover:bg-indigo-500" : "bg-slate-900 text-white hover:bg-indigo-600"}`}>{plan.name === "Scale" ? "Talk to sales" : "Start for free"}</a>
                <ul className="mt-8 space-y-4 border-t border-slate-200 pt-7 text-sm text-slate-700">
                  {plan.features.map((feature) => <li key={feature} className="flex gap-3"><span className="font-bold text-indigo-600">✓</span>{feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Compare plans</p><h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Choose the pace that fits your team.</h2></div>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-left text-sm"><thead className="bg-slate-50 text-slate-900"><tr><th className="px-6 py-4 font-bold">Feature</th><th className="px-6 py-4 font-bold">Starter</th><th className="px-6 py-4 font-bold text-indigo-700">Team</th><th className="px-6 py-4 font-bold">Scale</th></tr></thead><tbody>{COMPARISON_ROWS.map((row) => <tr key={row[0]} className="border-t border-slate-200"><td className="px-6 py-4 font-semibold">{row[0]}</td><td className="px-6 py-4 text-slate-600">{row[1]}</td><td className="px-6 py-4 text-slate-600">{row[2]}</td><td className="px-6 py-4 text-slate-600">{row[3]}</td></tr>)}</tbody></table>
          </div>
        </section>

        <section id="contact" className="bg-indigo-600 px-5 py-20 text-center text-white sm:px-8"><p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-200">Made for meaningful progress</p><h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">Bring your team’s best work into focus.</h2><a href="mailto:hello@nova.example" className="mt-8 inline-block rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:-translate-y-0.5 hover:bg-indigo-50">Contact our team</a></section>
      </main>
    </div>
  );
}
