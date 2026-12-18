"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  MapPin,
  QrCode,
  UtensilsCrossed,
} from "lucide-react";

type MenuTab = "pratos" | "entradas" | "qr";

interface DishItem {
  name: string;
  price: string;
  badges: { label: string; tone: "emerald" | "amber" | "blue" | "slate" }[];
}

const DISHES: Record<"pratos" | "entradas", DishItem[]> = {
  pratos: [
    {
      name: "Matapa com Camarão",
      price: "MT 650",
      badges: [
        { label: "Tradicional", tone: "emerald" },
        { label: "Chef recomenda", tone: "blue" },
      ],
    },
    {
      name: "Frango à Zambeziana",
      price: "MT 780",
      badges: [
        { label: "Picante", tone: "amber" },
        { label: "Sem glúten", tone: "slate" },
      ],
    },
  ],
  entradas: [
    {
      name: "Rissóis de Camarão",
      price: "MT 280",
      badges: [{ label: "Chef recomenda", tone: "blue" }],
    },
    {
      name: "Salada Tropical da Baía",
      price: "MT 320",
      badges: [{ label: "Sem glúten", tone: "slate" }],
    },
  ],
};

const BADGE_STYLES = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
  blue: "bg-blue-50 text-blue-700 border-blue-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
};

export default function LaCartaCard() {
  const [tab, setTab] = useState<MenuTab>("pratos");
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
      {/* Mouse-reactive Cobalt Blue spotlight */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(37, 99, 235, 0.16), transparent 45%)`,
        }}
      />

      <div className="relative z-10 p-6 sm:p-8 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-medium mb-3">
              <MapPin size={12} className="text-emerald-400" />
              Maputo &amp; Matola · Preços em MT
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              LaCarta
            </h3>
          </div>

          <a
            href="https://lacarta-mz.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LaCarta live website"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-xs font-medium text-blue-200 hover:text-white transition-colors shrink-0"
          >
            <ExternalLink size={14} className="text-blue-400" />
            <span>Live Site</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Embedded Light-Mode Hospitality App Window (matching lacarta-mz.com) */}
        <div className="rounded-xl overflow-hidden border border-white/15 bg-slate-50 text-slate-900 shadow-lg mb-6">
          {/* Cantinho do Mar Dark Navy Header */}
          <div className="bg-[#0F172A] text-white px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
                <UtensilsCrossed size={14} className="text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">
                  Cantinho do Mar
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  EXEMPLO DE MENU DIGITAL
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-medium shrink-0">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Aberto · até 22:00
            </span>
          </div>

          {/* Interactive Tabs */}
          <div className="px-4 pt-3 pb-2 bg-white border-b border-slate-200 flex items-center gap-1.5">
            {(
              [
                { id: "pratos", label: "Pratos" },
                { id: "entradas", label: "Entradas" },
                { id: "qr", label: "QR Mesa" },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`relative px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lacarta-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-3.5 min-h-[126px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {tab === "qr" ? (
                <motion.div
                  key="qr"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between gap-4 bg-white rounded-lg border border-slate-200 p-3"
                >
                  <div className="relative w-16 h-16 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 overflow-hidden">
                    <QrCode size={36} className="text-white" />
                    {/* Animated QR scan beam */}
                    <motion.div
                      aria-hidden="true"
                      className="absolute left-1 right-1 h-0.5 bg-emerald-400 shadow-[0_0_8px_#34d399]"
                      animate={{ top: ["15%", "82%", "15%"] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-slate-900">
                      Mesa 4 · Vista Mar
                    </div>
                    <div className="text-[11px] text-emerald-700 font-medium mt-0.5">
                      218 leituras este mês
                    </div>
                    <div className="flex gap-1.5 mt-2">
                      {["PNG", "SVG", "PDF"].map((fmt) => (
                        <span
                          key={fmt}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700"
                        >
                          {fmt}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2"
                >
                  {DISHES[tab].map((dish) => (
                    <div
                      key={dish.name}
                      className="flex items-center justify-between gap-3 bg-white rounded-lg border border-slate-200 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {dish.name}
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {dish.badges.map((b) => (
                            <span
                              key={b.label}
                              className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full border ${BADGE_STYLES[b.tone]}`}
                            >
                              {b.label}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span className="text-xs font-bold text-slate-900 tabular-nums shrink-0">
                        {dish.price}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Description & Tags */}
        <p className="text-white/65 text-sm leading-relaxed mb-6 flex-grow">
          Two-sided digital menu &amp; restaurant discovery platform built for Mozambique. Connects diners searching by Meticais (MT) budget, dietary needs, and allergen exclusions with restaurants managing live QR menus, multi-location teams, and print-ready PNG/SVG/PDF table codes.
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {[
            "Next.js",
            "TypeScript",
            "QR Menus",
            "B2B SaaS",
            "pt-MZ Localization",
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
