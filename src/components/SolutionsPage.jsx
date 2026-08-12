import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const SOLUTIONS = [
  ["Product teams", "Turn ideas into clear plans, align cross-functional work, and ship with confidence."],
  ["Marketing teams", "Keep campaigns, creative work, and launch timelines organised in one shared space."],
  ["Startups", "Move quickly without losing focus. Build the habits and systems that support healthy growth."],
  ["Operations", "Bring recurring processes, team requests, and key decisions into simple reliable workflows."],
];

export default function SolutionsPage() {
  return <div className="min-h-screen bg-white text-slate-900"><Navbar /><main><section className="bg-gradient-to-br from-indigo-700 via-violet-700 to-slate-950 px-5 py-24 text-center text-white sm:px-8 sm:py-32"><p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-200">Nova solutions</p><h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">A better way to work, for every kind of team.</h1><p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-indigo-100">Create a workspace that fits the work you do—without adding complexity.</p></section><section className="mx-auto max-w-7xl px-5 py-20 sm:px-8"><div className="grid gap-6 md:grid-cols-2">{SOLUTIONS.map(([team, text], index) => <article key={team} className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-xl"><span className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">For {team}</span><h2 className="mt-4 text-3xl font-bold">Build momentum, together.</h2><p className="mt-4 max-w-lg leading-relaxed text-slate-600">{text}</p><Link to="/products" className="mt-7 inline-block text-sm font-bold text-indigo-700 underline underline-offset-4">Find the right plan</Link><div className={`mt-10 h-2 rounded-full ${index % 2 ? "bg-violet-400" : "bg-indigo-400"}`} /></article>)}</div></section></main></div>;
}
