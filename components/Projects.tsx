"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "AI Synapse HQ — Personal AI Operations",
    description: "Built a local-first operations dashboard that consolidates AI research, scheduled intelligence, task tracking, approval records and integration evidence. Nine reusable skills and five recurring automations are configured; the dashboard has a tested SQLite report importer, audit trail and loopback-only deployment. Automatic cloud report synchronization remains under development.",
    image: "",
    tech: ["Next.js", "TypeScript", "SQLite", "Tailwind CSS", "ChatGPT Skills", "Codex", "MCP"],
    github: "#",
    demo: "#",
    status: "Local MVP · Tested",
    caseStudy: "/projects/ai-synapse-hq",
  },
  {
    title: "Multilingual Editorial Automation",
    description: "Developing a human-reviewed news intelligence pipeline that connects article intake, classification, summarization, editorial image planning and multilingual translation. Tested image generation and cloud storage integration, with article identity preserved across processing stages. Full production publishing and language coverage remain under validation.",
    image: "",
    tech: ["n8n", "OpenRouter", "PostgreSQL", "Google Cloud", "Cloud Storage", "Structured Outputs"],
    github: "#",
    demo: "#",
    status: "Active Engineering · Components Tested",
    caseStudy: "/projects/editorial-automation",
  },
  {
    title: "Human-in-the-Loop Approval Portal",
    description: "Built and locally tested a Next.js approval interface for AI automation, with protected API requests, JSON validation and n8n webhook integration. Designed to keep editorial and other consequential decisions under human control; production authorization and full integration testing remain in scope.",
    image: "",
    tech: ["Next.js", "TypeScript", "REST APIs", "n8n", "Webhooks", "Human Review"],
    github: "#",
    demo: "#",
    status: "Local Prototype · Tested",
    caseStudy: "/projects/editorial-automation#human-review",
  },
  {
    title: "Multi-Agent Workflow with LangGraph",
    description:
      "A stateful multi-agent workflow built with LangGraph using a Planner → Worker → Reviewer architecture. The system uses explicit shared state, conditional routing, structured reviewer decisions, feedback-driven revision, and bounded escalation after consecutive reviewer rejections.",
    image: "/images/multi-agent-langgraph.png",
    tech: [
      "Python",
      "LangGraph",
      "LangChain",
      "OpenAI",
      "Multi-Agent Systems",
      "StateGraph",
      "Conditional Routing",
    ],
    github:
      "https://github.com/godswillmamus54-max/agenticx-multi-agent-langgraph",
    demo: "#",
    status: "AI Agents",
  },

  {
    title: "Tool-Using Research Agent",
    description:
      "A tool-using AI research agent built to answer research questions through external search and page-fetching tools. The system tracks evidence, produces source-grounded answers with citations, enforces hard execution limits, and handles tool failures gracefully.",
    image: "/images/research-agent.png",
    tech: [
      "Python",
      "LangGraph",
      "LangChain",
      "OpenAI",
      "Tool Calling",
      "Web Search",
      "Source Traceability",
    ],
    github:
      "https://github.com/godswillmamus54-max/agenticx-research-agent",
    demo: "#",
    status: "AI Agents",
  },

  {
    title: "RoofLead Rescue",
    description:
      "AI-powered lead recovery system for roofing businesses that analyzes stalled opportunities, applies deterministic scoring, generates personalized follow-up strategies, and produces recovery reports for sales teams.",
    image: "/images/rooflead-rescue.png",
    tech: [
      "n8n",
      "OpenAI",
      "AI Automation",
      "Lead Recovery",
      "Google Sheets",
      "Google Drive",
      "Gmail",
    ],
    github: "#",
    demo: "#",
    status: "Business Automation",
  },

  {
    title: "AI Customer Support Triage & Escalation System",
    description:
      "AI support automation that validates and deduplicates incoming requests, analyzes category, priority and sentiment, routes tickets by urgency, escalates critical cases through Slack, and logs processed requests.",
    image: "/images/customer-support-triage.png",
    tech: [
      "n8n",
      "OpenAI",
      "AI Agents",
      "Webhooks",
      "Slack",
      "Google Sheets",
    ],
    github:
      "https://github.com/godswillmamus54-max/ai-support-triage-escalation-n8n",
    demo: "#",
    status: "AI Automation",
  },

  {
    title: "AI Lead Qualification & Routing System",
    description:
      "AI-powered sales automation that captures and validates leads, detects duplicates, scores buying intent from 0–100, classifies opportunities as Hot, Warm or Cold, alerts sales teams, and stores qualification data.",
    image: "/images/lead-qualification.png",
    tech: [
      "n8n",
      "OpenAI",
      "Webhooks",
      "Slack",
      "Google Sheets",
      "JavaScript",
    ],
    github:
      "https://github.com/godswillmamus54-max/ai-lead-qualification-routing-system",
    demo: "#",
    status: "AI Automation",
  },

  {
    title: "AI Client Onboarding & Project Setup System",
    description:
      "End-to-end client onboarding automation that validates new client requests, uses AI to assess project requirements, creates onboarding tasks and project records, organizes client data, and sends team and client notifications.",
    image: "/images/client-onboarding.png",
    tech: [
      "n8n",
      "OpenAI",
      "AI Agents",
      "Google Drive",
      "Google Sheets",
      "Gmail",
      "Slack",
    ],
    github:
      "https://github.com/godswillmamus54-max/ai-client-onboarding-project-setup-n8n",
    demo: "#",
    status: "Workflow Automation",
  },

  {
    title: "AI Content Factory",
    description:
      "AI-powered content automation system that generates articles, social media content, AI images, and publishing workflows using OpenAI and n8n.",
    image: "/images/content-factory.png",
    tech: [
      "n8n",
      "OpenAI",
      "Google Sheets",
      "Automation",
    ],
    github:
      "https://github.com/godswillmamus54-max/AI-Content-Factory",
    demo: "#",
    status: "AI Automation",
  },

  {
    title: "AI Job Application Assistant",
    description:
      "Intelligent automation that analyzes job descriptions, generates tailored resumes and cover letters, organizes application data, and streamlines the job application process.",
    image: "/images/job-assistant.png",
    tech: [
      "n8n",
      "OpenAI",
      "AI",
      "Automation",
      "APIs",
    ],
    github:
      "https://github.com/godswillmamus54-max/AI-Job-Assistant",
    demo: "#",
    status: "Automation",
  },

  {
    title: "Production n8n Server",
    description:
      "Production-ready workflow automation infrastructure deployed on AWS using Docker, Nginx, HTTPS, Cloudflare, automated backups, monitoring, and secure reverse-proxy configuration.",
    image: "/images/n8n-dashboard.png",
    tech: [
      "AWS",
      "Docker",
      "Ubuntu",
      "Nginx",
      "Cloudflare",
      "n8n",
    ],
    github:
      "https://github.com/godswillmamus54-max/godswillai-n8n-production",
    demo: "https://godswillai.dev",
    status: "Cloud & DevOps",
  },

  {
    title: "Online Banking Demo",
    description:
      "Responsive online banking interface demonstrating authentication, dashboard design, account overview, transaction presentation, and modern financial UI patterns.",
    image: "/images/banking-ui.png",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    github: "#",
    demo: "#",
    status: "Web Development",
  },

  {
    title: "MT5 XAUUSD Automated Trading Agent",
    description:
      "A Python-based automated trading system for XAUUSD built around multi-timeframe market analysis, liquidity sweeps, break of structure, breaker blocks and retest execution. Includes a secured MetaTrader 5 bridge, demo-account safeguards, position management and configurable risk controls. Packaged and published; broker runtime validation is pending.",
    image: "/images/mt5-trading-agent.png",
    tech: [
      "Python",
      "MetaTrader 5",
      "FastAPI",
      "REST API",
      "Algorithmic Trading",
      "Risk Management",
      "Automation",
    ],
    github: "#",
    demo: "#",
    status: "Packaged • Validation Pending",
  },

  {
    title: "BillFlow – Business Invoicing Application",
    description:
      "A lightweight business invoicing and recurring invoice management application. Supports invoice creation, document management, payment tracking, recurring billing workflows and local data persistence.",
    image: "/images/billflow.png",
    tech: [
      "JavaScript",
      "HTML",
      "CSS",
      "Local Storage",
      "Invoice Management",
      "Recurring Billing",
    ],
    github: "https://github.com/godswillmamus54-max/BillFlow",
    demo: "#",
    status: "Completed",
  },

  {
    title: "ZenovoMovers – Moving & Logistics Marketplace",
    description:
      "A Nigeria-focused moving and logistics marketplace designed to connect customers with moving service providers. The platform aims to streamline service discovery, moving requests and logistics coordination. Currently under active development.",
    image: "/images/zenovo-movers.png",
    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Web Development",
      "Marketplace",
      "Logistics",
    ],
    github: "#",
    demo: "#",
    status: "Ongoing Development",
  },

];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Selected Work
          </p>

          <h2 className="text-5xl font-bold">
            Featured{" "}
            <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            AI agents, multi-agent systems, business automation,
            workflow engineering, API integrations, and cloud
            infrastructure built around practical real-world use cases.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid gap-10 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition duration-300 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} architecture`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-center bg-gradient-to-br from-slate-950 via-slate-800 to-cyan-950 px-8 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">System overview</p>
                    <p className="mt-4 text-2xl font-bold">{project.title}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.slice(0, 4).map((tech) => <span key={tech} className="rounded-lg border border-cyan-500/30 px-3 py-2 text-xs text-cyan-200">{tech}</span>)}
                    </div>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/90 to-transparent" />

                {/* Status */}
                <div className="absolute right-4 top-4 rounded-full bg-cyan-400 px-3 py-1 text-xs font-semibold text-slate-950 shadow-lg">
                  {project.status}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold leading-tight">
                  {project.title}
                </h3>

                <p className="mt-5 leading-8 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {(
                  ("caseStudy" in project && !!project.caseStudy) ||
                  project.github !== "#" ||
                  project.demo !== "#" ||
                  project.title.includes("BillFlow") ||
                  project.title.includes("MT5 XAUUSD Automated Trading Agent")
                ) && (
                  <div className="mt-8 flex flex-wrap gap-6">
                    {"caseStudy" in project && project.caseStudy && (
                      <a href={project.caseStudy} className="flex items-center gap-2 font-medium text-cyan-400 transition hover:text-cyan-300">
                        <FaExternalLinkAlt /> Case Study
                      </a>
                    )}
                    {project.github !== "#" && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-medium text-cyan-400 transition hover:text-cyan-300"
                      >
                        <FaGithub />
                        Source Code
                      </a>
                    )}

                    {project.demo !== "#" && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-medium text-cyan-400 transition hover:text-cyan-300"
                      >
                        <FaExternalLinkAlt />
                        Live Demo
                      </a>
                    )}

                    {project.title.includes("BillFlow") && (
                      <a
                        href="/projects/billflow"
                        className="flex items-center gap-2 font-medium text-cyan-400 transition hover:text-cyan-300"
                      >
                        <FaExternalLinkAlt />
                        Case Study
                      </a>
                    )}

                    {project.title.includes("MT5 XAUUSD Automated Trading Agent") && (
                      <a
                        href="/projects/mt5-trading-agent"
                        className="flex items-center gap-2 font-medium text-cyan-400 transition hover:text-cyan-300"
                      >
                        <FaExternalLinkAlt />
                        Case Study
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}