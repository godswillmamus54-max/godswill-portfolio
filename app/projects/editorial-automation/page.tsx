import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Multilingual Editorial Automation & Human Review",
  description: "An anonymized engineering case study of editorial automation, image handling, structured content and human approval.",
};
const stages=[
["Intake & classification","Process news-source records and classify article relevance, country and topic; preserve source links and article identity."],
["Structured editorial processing","Produce summaries and key points with source limitations and review status; avoid treating generated text as verified evidence."],
["Image planning & storage","Prefer original or appropriately licensed imagery; use clearly conceptual AI illustrations where suitable. A generation and cloud upload component was tested with article identity retained in the merged output."],
["Translation preparation","Prepare article metadata, title, summary and key points for supported-language translation. Complete language coverage and translation quality remain under validation."],
["Human review","Use a protected approval interface and structured review records before publication. End-to-end production publishing is still being validated."],
];
export default function CaseStudy(){return <main className="min-h-screen bg-slate-950 px-6 py-16 text-white"><div className="mx-auto max-w-6xl">
<Link href="/#projects" className="text-sm text-cyan-400 hover:text-cyan-300">← Back to projects</Link>
<p className="mt-12 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">Professional engineering · Anonymized case study</p>
<h1 className="mt-4 max-w-4xl text-4xl font-bold md:text-6xl">Multilingual Editorial Automation</h1>
<p className="mt-5 max-w-3xl text-xl leading-8 text-gray-300">Contributing to a review-first AI news and content processing system connecting source intake, classification, media, multilingual preparation and editorial decisions.</p>
<div className="mt-8 flex flex-wrap gap-3">{["n8n","OpenRouter","Google Cloud","Docker Compose","Caddy","Managed PostgreSQL","Cloud Storage","Next.js"].map(t=><span key={t} className="rounded-full bg-cyan-500/10 px-4 py-2 text-cyan-300">{t}</span>)}</div>
<h2 className="mt-16 text-3xl font-bold">Pipeline responsibilities</h2>
<div className="mt-6 space-y-4">{stages.map(([title,desc],i)=><article key={title} className="flex gap-5 rounded-xl border border-slate-800 bg-slate-900 p-6"><span className="text-2xl font-bold text-cyan-400">0{i+1}</span><div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 leading-7 text-gray-300">{desc}</p></div></article>)}</div>
<section id="human-review" className="scroll-mt-10 mt-16 rounded-xl border border-cyan-500/30 bg-slate-900 p-8"><p className="text-xs uppercase tracking-widest text-cyan-400">Related project · Local prototype tested</p><h2 className="mt-3 text-3xl font-bold">Human-in-the-Loop Approval Portal</h2><p className="mt-4 leading-8 text-gray-300">Built a Next.js and TypeScript review interface with protected API requests, JSON validation and n8n webhook integration. Local interface testing was completed; full production authorization, deployment and publishing behavior require further verification.</p><p className="mt-4 leading-8 text-gray-300">The design separates automated content processing from human decisions and preserves explicit review states instead of assuming approval.</p></section>
<h2 className="mt-16 text-3xl font-bold">Engineering evidence</h2>
<div className="mt-6 grid gap-5 md:grid-cols-2">{[["Infrastructure","Configured containerized n8n on a Google Cloud VM with Caddy and HTTPS; managed PostgreSQL is part of the integration architecture."],["Image component","Tested AI image generation through a model provider and upload to cloud object storage, with article identity carried into subsequent processing."],["Approval interface","Local prototype tested with protected API access, structured request validation and webhook integration."],["Current limitations","Production source approval, complete multilingual quality checks and end-to-end publication are ongoing. No claim of a completed production rollout."]].map(([title,desc])=><article key={title} className="rounded-xl border border-slate-800 bg-slate-900 p-6"><h3 className="text-xl font-semibold text-cyan-300">{title}</h3><p className="mt-3 leading-7 text-gray-300">{desc}</p></article>)}</div>
<p className="mt-8 text-sm leading-7 text-gray-400">This case study describes engineering responsibilities at a high level. Client identity, internal source code, infrastructure details, credentials and unpublished content are not disclosed.</p>
</div></main>;}
