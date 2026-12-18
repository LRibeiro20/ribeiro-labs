"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  GitBranch,
  Lock,
  RefreshCw,
  ShieldCheck,
  Terminal,
} from "lucide-react";

type SwitchMode = "clearing" | "recovery";

const CLEARING_STEPS = [
  { code: "BCI_MZ", label: "Originator", sub: "debits/authorize" },
  { code: "METIX", label: "Central Switch", sub: "MTI 0200 / 0210" },
  { code: "STDB_MZ", label: "Beneficiary", sub: "Leg 2 MNS" },
];

const RECOVERY_STEPS = [
  { code: "25s SLA", label: "sla-sweeper", sub: "drop_0210 detected" },
  { code: "0420", label: "Reversal Advice", sub: "DE 90 Orig. Data" },
  { code: "RELEASE", label: "CBS Earmark", sub: "Hold Released" },
];

export default function MetixSwitchCard() {
  const [mode, setMode] = useState<SwitchMode>("clearing");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className="relative overflow-hidden rounded-2xl bg-zinc-950/90 border border-white/10 group flex flex-col h-full"
    >
      {/* Mouse-reactive fintech cyan/violet spotlight */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.14), transparent 45%)`,
        }}
      />

      <div className="relative z-10 p-6 sm:p-8 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              SPIM / SIMOrede · Notice 1/GBM/2026
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              METIX Switch Simulator
            </h3>
          </div>

          <a
            href="https://github.com/LRibeiro20/metix-switch-sim"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View METIX Switch Simulator on GitHub"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 hover:text-white transition-colors shrink-0"
          >
            <GitBranch size={14} className="text-cyan-400" />
            <span>GitHub</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Interactive Telemetry Workbench Preview */}
        <div className="rounded-xl bg-[#070B14] border border-white/10 p-4 mb-6 font-mono relative overflow-hidden">
          {/* Subtle grid backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative z-10">
            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
              <div className="flex items-center gap-1.5 text-[11px] text-white/50">
                <Terminal size={12} className="text-cyan-400" />
                <span>ISO 8583 WIRE INSPECTOR</span>
              </div>
              <div className="inline-flex rounded-lg bg-white/5 p-0.5 border border-white/10">
                {(
                  [
                    { id: "clearing", label: "0200 Clearing" },
                    { id: "recovery", label: "0420 Recovery" },
                  ] as const
                ).map((tab) => {
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMode(tab.id)}
                      className={`relative px-2.5 py-1 text-[11px] rounded-md transition-colors cursor-pointer ${
                        active ? "text-white" : "text-white/50 hover:text-white/80"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="metix-mode-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-md bg-cyan-500/20 border border-cyan-400/30"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Topology Pipeline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-3"
              >
                <div className="grid grid-cols-3 gap-2 items-center relative">
                  {(mode === "clearing" ? CLEARING_STEPS : RECOVERY_STEPS).map(
                    (node, idx) => (
                      <div key={node.code} className="relative">
                        <div
                          className={`rounded-lg p-2.5 border text-center ${
                            idx === 1
                              ? mode === "clearing"
                                ? "bg-cyan-500/10 border-cyan-400/30"
                                : "bg-amber-500/10 border-amber-400/30"
                              : "bg-white/[0.03] border-white/10"
                          }`}
                        >
                          <div
                            className={`text-[11px] font-semibold ${
                              idx === 1
                                ? mode === "clearing"
                                  ? "text-cyan-300"
                                  : "text-amber-300"
                                : "text-white/90"
                            }`}
                          >
                            {node.code}
                          </div>
                          <div className="text-[10px] text-white/60 truncate">
                            {node.label}
                          </div>
                          <div className="text-[9px] text-white/40 truncate mt-0.5">
                            {node.sub}
                          </div>
                        </div>
                      </div>
                    )
                  )}

                  {/* Animated signal pulse across nodes */}
                  <motion.div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full ${
                      mode === "clearing"
                        ? "bg-emerald-400 shadow-[0_0_10px_#34d399]"
                        : "bg-amber-400 shadow-[0_0_10px_#fbbf24]"
                    }`}
                    initial={{ left: "12%", opacity: 0 }}
                    animate={{
                      left: ["12%", "50%", "88%"],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>

                {/* Live Wire Status Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[10px] text-white/60 border-t border-white/5">
                  <div className="flex items-center gap-1.5">
                    {mode === "clearing" ? (
                      <>
                        <ShieldCheck size={12} className="text-emerald-400" />
                        <span>
                          DE39: <strong className="text-emerald-300">00 APPROVED</strong> · Redis NX Lock · mTLS + Ed25519
                        </span>
                      </>
                    ) : (
                      <>
                        <RefreshCw size={12} className="text-amber-400" />
                        <span>
                          <strong className="text-amber-300">INBOUND_REVERSAL</strong> · Idempotent 0420 · ∑ net = 0
                        </span>
                      </>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-white/40">
                    <Lock size={10} /> 15/15 pytest
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Description & Tags */}
        <p className="text-white/65 text-sm leading-relaxed mb-6 flex-grow">
          Fault-tolerant ISO 8583 &amp; REST instant payment switch simulator modeled on Mozambique&apos;s METIX / SIMOrede infrastructure. Features a 10-container mTLS topology across 3 isolated PostgreSQL 16 core banking databases, 25s SLA lost-ACK recovery, double-entry MNS settlement, and 3-way reconciliation.
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {[
            "FastAPI",
            "ISO 8583",
            "PostgreSQL 16",
            "Redis 7",
            "Next.js 15",
            "mTLS / Ed25519",
          ].map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
