"use client";

import { useState, useEffect, useRef, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  RotateCcw,
  Terminal as TerminalIcon,
  Layers,
  CornerDownLeft,
  ArrowRight,
  Activity,
} from "lucide-react";
import { personalInfo, skills, projects } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

interface ArchitectureStep {
  id: string;
  label: string;
  subtitle: string;
  tech: string;
  latency: string;
  role: string;
  pattern: string;
  throughput: string;
}

interface ArchitectureScenario {
  id: string;
  name: string;
  badge: string;
  description: string;
  steps: ArchitectureStep[];
}

const scenarios: ArchitectureScenario[] = [
  {
    id: "ai-agent",
    name: "Autonomous AI Agent Loop",
    badge: "AI & LLM Systems",
    description: "Self-correcting prompt orchestration, tool execution, and context persistence.",
    steps: [
      {
        id: "prompt",
        label: "User Prompt Ingest",
        subtitle: "Client Session",
        tech: "Next.js 15 • WebSocket / SSE",
        latency: "< 12ms",
        role: "Captures natural language query and hydrates user session context.",
        pattern: "Streaming Token Pipeline",
        throughput: "2,500 conn/s",
      },
      {
        id: "planner",
        label: "Intent & Tool Planner",
        subtitle: "Orchestration Engine",
        tech: "Gemini API • Custom DAG",
        latency: "~240ms",
        role: "Decomposes complex requests into deterministic execution sub-tasks.",
        pattern: "ReAct / Thought-Action-Observation",
        throughput: "Concurrency Pool",
      },
      {
        id: "sandbox",
        label: "Sandboxed Tool Runner",
        subtitle: "Execution Isolation",
        tech: "Node.js VM • Isolated Context",
        latency: "18ms",
        role: "Executes code evaluation, database lookups, or API external fetching.",
        pattern: "Strict Process Isolation",
        throughput: "Stateless Worker Pool",
      },
      {
        id: "synthesis",
        label: "Verified Synthesis",
        subtitle: "Final Output Stream",
        tech: "Server-Sent Events • Markdown Parser",
        latency: "< 35ms",
        role: "Validates schema compliance, formats markdown, and streams result to user.",
        pattern: "Idempotent Response Cache",
        throughput: "Sub-50ms TTFT",
      },
    ],
  },
  {
    id: "scalable-api",
    name: "High-Throughput REST & Data Pipeline",
    badge: "Backend Engineering",
    description: "Sub-50ms API routing, token-bucket rate limiting, and relational ACID storage.",
    steps: [
      {
        id: "gateway",
        label: "Edge API Gateway",
        subtitle: "Request Routing",
        tech: "Next.js Edge / Express Router",
        latency: "< 6ms",
        role: "Handles SSL termination, CORS policies, and request payload normalization.",
        pattern: "Reverse Proxy & Load Balancing",
        throughput: "12,000 req/s",
      },
      {
        id: "ratelimit",
        label: "Auth & Rate Limiter",
        subtitle: "Security Boundary",
        tech: "Redis In-Memory • Token Bucket",
        latency: "< 3ms",
        role: "Enforces IP rate limits, validates JWT bearer signatures, and blocks abuse.",
        pattern: "Sliding Window Counter",
        throughput: "45,000 ops/s",
      },
      {
        id: "orm",
        label: "Prisma Query Engine",
        subtitle: "Type-Safe Data Layer",
        tech: "Prisma ORM • Connection Pool",
        latency: "5–8ms",
        role: "Translates typed domain models into parameterized SQL with connection pooling.",
        pattern: "Repository Pattern & Prepared Statements",
        throughput: "Pooled 50 Max Conn",
      },
      {
        id: "postgres",
        label: "PostgreSQL Replica",
        subtitle: "Relational Persistence",
        tech: "Supabase Hosted Postgres 16",
        latency: "< 14ms",
        role: "Executes queries across indexed tables guaranteeing strict ACID transactions.",
        pattern: "B-Tree Indexes & Foreign Key Constraints",
        throughput: "Write-Ahead Logging",
      },
    ],
  },
  {
    id: "event-broker",
    name: "Asynchronous Queue Broker",
    badge: "Distributed Systems",
    description: "Decoupled background processing, worker clusters, and fault-tolerant retry policies.",
    steps: [
      {
        id: "producer",
        label: "Event Producer",
        subtitle: "Fast Ingestion API",
        tech: "Node.js REST Endpoint",
        latency: "< 8ms ACK",
        role: "Receives high-velocity event streams, returns instant 202 Accepted, queues event.",
        pattern: "Fire-and-Forget Ingestion",
        throughput: "8,000 events/s",
      },
      {
        id: "queue",
        label: "Distributed Queue",
        subtitle: "Message Buffer",
        tech: "Redis BullMQ / Kafka Topics",
        latency: "< 2ms publish",
        role: "Buffers messages in memory with disk persistence to absorb burst traffic.",
        pattern: "FIFO Order & Backpressure Handling",
        throughput: "30,000 msgs/s",
      },
      {
        id: "worker",
        label: "Worker Node Cluster",
        subtitle: "Background Processing",
        tech: "Autonomous Node.js Workers",
        latency: "Async background",
        role: "Processes jobs, generates emails/reports, and executes heavy calculations.",
        pattern: "Exponential Backoff & Retries",
        throughput: "Auto-scaled instances",
      },
      {
        id: "audit",
        label: "Audit Log & DLQ",
        subtitle: "Dead-Letter Reliability",
        tech: "PostgreSQL Event Store",
        latency: "Batch commit",
        role: "Records successful job state transitions and stores failed jobs in DLQ.",
        pattern: "Event Sourcing & Dead-Letter Queue",
        throughput: "Immutable Log",
      },
    ],
  },
];

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export function SystemsLab() {
  const [activeTab, setActiveTab] = useState<"architecture" | "terminal">("architecture");

  // Architecture Explorer state
  const [activeScenarioId, setActiveScenarioId] = useState<string>("ai-agent");
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulatedStep, setSimulatedStep] = useState<number | null>(null);
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([]);

  const scenario = scenarios.find((s) => s.id === activeScenarioId) || scenarios[0];
  const activeStep = scenario.steps[activeStepIndex] || scenario.steps[0];

  // Terminal state
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "welcome",
      output: (
        <div className="space-y-1 text-xs">
          <p className="text-white font-semibold">Rudra Pahune Developer Shell v2.1.0</p>
          <p className="text-white/60">
            Type <span className="text-white font-mono underline">help</span> to inspect available system commands.
          </p>
        </div>
      ),
    },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setActiveStepIndex(0);
    setSimulatedStep(null);
    setIsSimulating(false);
    setTelemetryLogs([]);
  }, [activeScenarioId]);

  useEffect(() => {
    const onSwitchTab = (e: Event) => {
      const custom = e as CustomEvent<"architecture" | "terminal">;
      if (custom.detail) setActiveTab(custom.detail);
    };
    window.addEventListener("switch-lab-tab", onSwitchTab);
    return () => window.removeEventListener("switch-lab-tab", onSwitchTab);
  }, []);

  useEffect(() => {
    if (terminalBodyRef.current && history.length > 1) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setTelemetryLogs([`[${new Date().toLocaleTimeString()}] Initializing pipeline: ${scenario.name}`]);

    let stepIdx = 0;
    setSimulatedStep(0);
    setActiveStepIndex(0);

    const interval = setInterval(() => {
      stepIdx++;
      if (stepIdx < scenario.steps.length) {
        const current = scenario.steps[stepIdx];
        setSimulatedStep(stepIdx);
        setActiveStepIndex(stepIdx);
        setTelemetryLogs((prev) => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] [${current.latency}] → ${current.label} (${current.pattern})`,
        ]);
      } else {
        setTelemetryLogs((prev) => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] ✓ Execution pipeline verified (200 OK).`,
        ]);
        setIsSimulating(false);
        setSimulatedStep(null);
        clearInterval(interval);
      }
    }, 800);
  };

  const handleCommand = (cmdStr: string) => {
    const raw = cmdStr.trim();
    const cmd = raw.toLowerCase();
    if (!raw) return;

    setCommandHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);

    let output: React.ReactNode;
    switch (cmd) {
      case "help":
        output = (
          <div className="space-y-1.5 text-xs font-mono">
            <p className="text-white/60">Available commands:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-1.5 gap-x-4 text-white/90">
              <div><span className="text-white font-bold">about</span> — Background</div>
              <div><span className="text-white font-bold">skills</span> — Tech stack</div>
              <div><span className="text-white font-bold">projects</span> — Work</div>
              <div><span className="text-white font-bold">github</span> — GitHub</div>
              <div><span className="text-white font-bold">contact</span> — Reach out</div>
              <div><span className="text-white font-bold">whoami</span> — Context</div>
              <div><span className="text-white font-bold">date</span> — Local time</div>
              <div><span className="text-white font-bold">clear</span> — Reset</div>
            </div>
          </div>
        );
        break;
      case "about":
        output = (
          <div className="space-y-1.5 text-xs font-mono leading-relaxed">
            <p className="text-white font-semibold">{personalInfo.name} — {personalInfo.headline}</p>
            <p className="text-white/70">{personalInfo.shortBio}</p>
            <p className="text-white/90">
              {personalInfo.education.degree} @ {personalInfo.education.institution} (Exp: {personalInfo.education.expectedGraduation})
            </p>
          </div>
        );
        break;
      case "skills":
        output = (
          <div className="space-y-2 text-xs font-mono">
            {skills.categories.map((cat) => (
              <div key={cat.name} className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                <span className="text-white font-semibold min-w-[175px]">{cat.name}:</span>
                <span className="text-white/75">{cat.items.map((i) => i.name).join(", ")}</span>
              </div>
            ))}
          </div>
        );
        break;
      case "projects":
        output = (
          <div className="space-y-2 text-xs font-mono">
            {projects.filter((p) => p.status !== "Planned").map((p) => (
              <div key={p.id} className="p-3 border border-white/15 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold">{p.title}</span>
                  <span className="text-[10px] text-white/60 uppercase">{p.status}</span>
                </div>
                <p className="text-white/70">{p.description}</p>
                <p className="text-white/50 text-[11px]">Stack: {p.tech.join(" • ")}</p>
              </div>
            ))}
          </div>
        );
        break;
      case "github":
        output = (
          <div className="text-xs font-mono space-y-1">
            <p className="text-white">
              GitHub:{" "}
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="underline">
                {siteConfig.links.github}
              </a>
            </p>
            <p className="text-white/65">Handle: @{siteConfig.github.username}</p>
          </div>
        );
        break;
      case "contact":
        output = (
          <div className="text-xs font-mono space-y-1 text-white/80">
            <p>Email: {siteConfig.links.email.replace("mailto:", "")}</p>
            <p>LinkedIn: {siteConfig.links.linkedin}</p>
          </div>
        );
        break;
      case "whoami":
        output = <p className="text-xs font-mono text-white/70">guest@rudrapahune: inspecting distributed systems &amp; applied AI.</p>;
        break;
      case "date":
        output = <p className="text-xs font-mono text-white/70">{new Date().toString()}</p>;
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      default:
        output = (
          <p className="text-xs font-mono text-white/70">
            Command not recognized: <span className="text-white font-bold">{raw}</span>. Type <span className="text-white underline">help</span>.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: raw, output }]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[commandHistory.length - 1 - nextIdx] || "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[commandHistory.length - 1 - nextIdx] || "");
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <section id="architecture" className="section-padding relative border-b border-[var(--border-subtle)]">
      {/* Preserve #terminal anchor for smooth scrolling */}
      <div id="terminal" className="sr-only" aria-hidden="true" />

      <div className="container-wide">
        <SectionHeading
          number="03"
          label="Scene 03 / Interactive Workbench"
          title="Systems & Shell"
          description="Simulate backend execution flows or query verified portfolio metadata via the interactive shell."
        />

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex border border-[#A5A5A5] dark:border-[#A5A5A5]/30 bg-surface p-1">
            <button
              onClick={() => setActiveTab("architecture")}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer",
                activeTab === "architecture"
                  ? "bg-[#141413] text-[#F4F2ED] dark:bg-[#5F2E1B] dark:text-[#F4F2ED] font-medium"
                  : "text-muted hover:text-foreground"
              )}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>01 / Architecture Blueprint</span>
            </button>
            <button
              onClick={() => setActiveTab("terminal")}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer",
                activeTab === "terminal"
                  ? "bg-[#141413] text-[#F4F2ED] dark:bg-[#5F2E1B] dark:text-[#F4F2ED] font-medium"
                  : "text-muted hover:text-foreground"
              )}
            >
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>02 / Developer Shell</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "architecture" ? (
            <motion.div
              key="arch"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="border border-[var(--border-subtle)] bg-surface"
            >
              {/* Scenario Selector Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 sm:p-5 border-b border-[var(--border-subtle)] bg-background/50">
                <div className="flex flex-wrap gap-2">
                  {scenarios.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveScenarioId(s.id)}
                      className={cn(
                        "px-3.5 py-2 font-mono text-xs transition-colors border cursor-pointer",
                        activeScenarioId === s.id
                          ? "bg-foreground text-background border-foreground"
                          : "bg-surface text-muted border-[var(--border-subtle)] hover:text-foreground hover:border-foreground/40"
                      )}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={runSimulation}
                    disabled={isSimulating}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#5F2E1B] text-[#F4F2ED] font-mono text-xs uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{isSimulating ? "Tracing..." : "Simulate Flow"}</span>
                  </button>
                  {telemetryLogs.length > 0 && !isSimulating && (
                    <button
                      onClick={() => setTelemetryLogs([])}
                      className="p-2 border border-[var(--border-subtle)] text-muted hover:text-foreground cursor-pointer"
                      aria-label="Reset trace"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Pipeline Nodes Grid */}
              <div className="p-5 sm:p-8 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {scenario.steps.map((step, idx) => {
                    const isSelected = activeStepIndex === idx;
                    const isPulsing = simulatedStep === idx;

                    return (
                      <button
                        key={step.id}
                        onClick={() => setActiveStepIndex(idx)}
                        className={cn(
                          "text-left p-5 border transition-all duration-200 cursor-pointer relative",
                          isSelected || isPulsing
                            ? "border-[#141413] bg-[#141413] text-[#F4F2ED] dark:border-[#5F2E1B]"
                            : "border-[#A5A5A5] dark:border-[#A5A5A5]/25 bg-background hover:border-[#5F2E1B] text-foreground"
                        )}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest mb-3 opacity-70">
                          <span>Node 0{idx + 1}</span>
                          <span>{step.latency}</span>
                        </div>
                        <h4 className="font-heading font-bold text-base mb-1">{step.label}</h4>
                        <p className="text-xs opacity-75">{step.subtitle}</p>
                        {idx < scenario.steps.length - 1 && (
                          <ArrowRight className="hidden lg:block w-3.5 h-3.5 absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-muted bg-surface" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Node Specification + Telemetry */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="lg:col-span-7 space-y-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted block">
                      Node Specification — {activeStep.label}
                    </span>
                    <p className="text-sm sm:text-[15px] text-foreground/85 leading-relaxed">
                      {activeStep.role}
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 font-mono text-xs text-muted">
                      <span><strong className="text-foreground">Tech:</strong> {activeStep.tech}</span>
                      <span><strong className="text-foreground">Pattern:</strong> {activeStep.pattern}</span>
                      <span><strong className="text-foreground">Capacity:</strong> {activeStep.throughput}</span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-[#141413] text-[#F4F2ED] p-4 font-mono text-[11px] min-h-[120px] flex flex-col justify-between">
                    <div className="flex items-center justify-between border-b border-[#A5A5A5]/25 pb-2 mb-2 text-[#A5A5A5] uppercase tracking-wider text-[10px]">
                      <span className="flex items-center gap-1.5">
                        <Activity className="w-3 h-3 text-[#5F2E1B]" />
                        Execution Trace
                      </span>
                      <span>{isSimulating ? "RUNNING" : "READY"}</span>
                    </div>
                    <div className="space-y-1 max-h-28 overflow-y-auto">
                      {telemetryLogs.length === 0 ? (
                        <p className="text-[#A5A5A5]/80">Click &ldquo;Simulate Flow&rdquo; to trace execution latency across nodes.</p>
                      ) : (
                        telemetryLogs.map((log, i) => (
                          <div key={i} className="text-[#F4F2ED]/90 leading-relaxed">
                            {log}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="term"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => inputRef.current?.focus()}
              className="bg-[#141413] text-[#F4F2ED] border border-[#141413] dark:border-[#A5A5A5]/30 font-mono text-xs sm:text-sm"
            >
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#A5A5A5]/25 text-[11px] text-[#A5A5A5]">
                <span>rudra@portfolio — bash</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => handleCommand("help")} className="hover:text-white underline cursor-pointer">
                    help
                  </button>
                  <button onClick={() => handleCommand("skills")} className="hover:text-white underline cursor-pointer">
                    skills
                  </button>
                  <button onClick={() => handleCommand("projects")} className="hover:text-white underline cursor-pointer">
                    projects
                  </button>
                  <button onClick={() => handleCommand("clear")} className="hover:text-white underline cursor-pointer">
                    clear
                  </button>
                </div>
              </div>

              {/* Scrollable Output */}
              <div
                ref={terminalBodyRef}
                className="p-5 sm:p-6 h-80 overflow-y-auto space-y-4"
              >
                {history.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center gap-2 text-white/90">
                      <span className="text-white/45">$</span>
                      <span>{item.command}</span>
                    </div>
                    <div className="pl-4">{item.output}</div>
                  </div>
                ))}
              </div>

              {/* Input Prompt */}
              <div className="flex items-center gap-2 px-5 py-3.5 border-t border-white/15 bg-black/20">
                <span className="text-white/50">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a command (e.g., help, about, skills, projects)..."
                  className="flex-1 !bg-transparent !border-0 !text-white placeholder:!text-white/40 focus:!outline-none text-xs sm:text-sm font-mono"
                  aria-label="Terminal command input"
                />
                <button
                  onClick={() => handleCommand(input)}
                  className="p-1.5 text-white/60 hover:text-white cursor-pointer"
                  aria-label="Run command"
                >
                  <CornerDownLeft className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
