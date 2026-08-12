import Navbar from "./Navbar";

const RESOURCES = [
  ["Guide", "How to create a calm, focused weekly planning ritual", "A practical framework for deciding what matters and building momentum every week."],
  ["Template", "Project launch plan", "Give your next launch a clear home, from first brief through to retro."],
  ["Guide", "A better way to run team meetings", "Simple steps for conversations that end with clarity and action."],
  ["Help centre", "Getting started with Nova", "Learn the basics of projects, tasks, views, and collaboration."],
];

export default function ResourcesPage() {
  return <div className="min-h-screen bg-slate-50 text-slate-900"><Navbar /><main><section className="bg-white px-5 py-24 sm:px-8 sm:py-32"><div className="mx-auto max-w-4xl text-center"><p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">Nova resources</p><h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">Make work work better.</h1><p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">Guides, templates, and practical ideas for building a more focused team.</p></div></section><section className="mx-auto max-w-5xl px-5 py-16 sm:px-8"><div className="space-y-4">{RESOURCES.map(([type, title, description]) => <article key={title} className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-indigo-200 hover:shadow-lg"><p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">{type}</p><h2 className="mt-3 text-2xl font-bold transition group-hover:text-indigo-700">{title}</h2><p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{description}</p><button className="mt-5 text-sm font-bold text-indigo-700">Read more &rarr;</button></article>)}</div></section></main></div>;
}
