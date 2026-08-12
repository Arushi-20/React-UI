import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const FEATURES = [
  ["Plan with clarity", "Create projects, break work into focused tasks, and keep every priority visible."],
  ["Work together", "Bring conversations, files, and decisions into the same shared workspace."],
  ["Shape your workflow", "Use flexible views and simple custom workflows that suit how your team works."],
  ["See real progress", "Stay informed with clear activity history and a shared view of what is moving forward."],
  ["Start from templates", "Begin quickly with practical templates for launches, planning, and team rituals."],
  ["Keep work connected", "Give every task the context it needs so no important detail gets lost."],
];

export default function FeaturesPage() {
  return <div className="min-h-screen bg-white text-slate-900"><Navbar /><main><section className="bg-slate-950 px-5 py-24 text-center text-white sm:px-8 sm:py-32"><p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">Nova features</p><h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Everything your team needs to do meaningful work.</h1><p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">Thoughtful tools that make work feel clearer, calmer, and easier to move forward.</p></section><section className="mx-auto max-w-7xl px-5 py-20 sm:px-8"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{FEATURES.map(([title, text], index) => <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-xl hover:shadow-indigo-100/50"><span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-100 font-bold text-indigo-700">0{index + 1}</span><h2 className="mt-6 text-xl font-bold">{title}</h2><p className="mt-3 leading-relaxed text-slate-600">{text}</p></article>)}</div></section><section className="bg-indigo-600 px-5 py-20 text-center text-white sm:px-8"><h2 className="text-3xl font-bold sm:text-5xl">Make every project feel possible.</h2><Link to="/products" className="mt-8 inline-block rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-700">Explore plans</Link></section></main></div>;
}
