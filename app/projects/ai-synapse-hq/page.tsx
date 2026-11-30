import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Synapse HQ — Local AI Operations Dashboard",
  description: "Case study of a tested local-first AI operations dashboard with structured reporting, SQLite, human oversight and reusable AI skills.",
};
const capabilities = [
  ["Report library","Structured JSON import with input validation, identity-based deduplication, conflict detection and persistent records."],
  ["Operations tracking","Local task and approval records with status changes and audit events. Decisions do not automatically trigger external actions."],
  ["Reusable AI skills","Nine configured skills covering orchestration, engineering, automation, research, QA, computer operations, business, project management and data analysis."],
  ["Scheduled intelligence","Five configured recurring services for technology, career, business, product updates and project reviews. First delivery and automatic synchronization are not yet verified."],
  ["Connected development","Verified repository metadata access and controlled Windows file creation, editing, read-back and PowerShell execution."],
  ["Local-first deployment","Next.js, TypeScript, Tailwind CSS and SQLite, served on a loopback-only address with request-origin checks."],
];
const evidence = [
  ["Database tests","3 of 3 passed"],
  ["Production build and TypeScript","Passed"],
  ["Local HTTP and SQLite creation","Verified"],
  ["Live report import and replay","One report, one audit event"],
  ["Loopback binding and missing-origin write rejection","Verified"],
  ["Cloud-to-local report synchronization","Pending"],
];
export default function CaseStudy(){
return <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
<div className="mx-auto max-w-6xl">
<Link href="/#projects" className="text-sm text-cyan-400 hover:text-cyan-300">← Back to projects</Link>
<p className="mt-12 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">Independent project · November 2026</p>
<h1 className="mt-4 text-4xl font-bold md:text-6xl">AI Synapse HQ</h1>
<p className="mt-5 max-w-3xl text-xl leading-8 text-gray-300">A personal AI operations dashboard designed to consolidate reports, tasks, approval decisions and evidence of execution without exposing a local development environment publicly.</p>
<div className="mt-10 grid gap-4 sm:grid-cols-3">{[["9","Reusable skills"],["5","Configured schedules"],["3/3","Database tests passed"]].map(([value,label])=><div key={label} className="rounded-xl border border-slate-700 bg-slate-900 p-6"><strong className="text-4xl text-cyan-400">{value}</strong><p className="mt-2 text-gray-300">{label}</p></div>)}</div>
<h2 className="mt-16 text-3xl font-bold">System architecture</h2>
<div className="mt-6 grid gap-3 md:grid-cols-4">{["AI-assisted assignments & scheduled reports","Validated report import","SQLite + audit records","Local operations dashboard"].map((step,i)=><div key={step} className="rounded-xl border border-cyan-500/30 bg-slate-900 p-5"><p className="text-xs text-cyan-400">0{i+1}</p><p className="mt-2 font-semibold">{step}</p></div>)}</div>
<p className="mt-3 text-sm text-gray-400">Current report import is manual or file-based; automatic scheduled delivery is a planned integration, not a live feature.</p>
<h2 className="mt-16 text-3xl font-bold">Implemented capabilities</h2>
<div className="mt-6 grid gap-5 md:grid-cols-2">{capabilities.map(([title,desc])=><article key={title} className="rounded-xl border border-slate-800 bg-slate-900 p-6"><h3 className="text-xl font-semibold text-cyan-300">{title}</h3><p className="mt-3 leading-7 text-gray-300">{desc}</p></article>)}</div>
<h2 className="mt-16 text-3xl font-bold">Validation and limitations</h2>
<div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">{evidence.map(([test,result])=><div key={test} className="flex flex-wrap justify-between gap-2 border-b border-slate-800 py-4 last:border-0"><span>{test}</span><span className="text-cyan-300">{result}</span></div>)}</div>
<p className="mt-6 leading-8 text-gray-400">Skill behavior was evaluated using isolated fixtures; live connector checks are separate. The skills are reusable instructions, not independently running agents. Integration status is an audit snapshot, and automatic startup, cloud synchronization and external approval execution are not implemented in this MVP. Source and dashboard are private.</p>
</div></main>;
}