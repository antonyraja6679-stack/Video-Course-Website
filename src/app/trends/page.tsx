"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TrendingUp, ArrowRight, Clock, Cpu, MapPin, Layers } from "lucide-react";
import { INDUSTRY_TRENDS, INDIA_FAB_TRACKER } from "@/data/seed";
import { IndustryTrend } from "@/types";
import { GuideCompanion } from "@/components/GuideCompanion";

const CATEGORIES: ("All" | IndustryTrend["category"])[] = [
  "All",
  "India Semiconductor Mission",
  "Foundry & Fab",
  "AI Silicon & HBM",
  "EDA & Packaging",
  "Careers & Hiring",
];

const MARKET_PULSE = [
  { label: "Leading Foundry Node", value: "2nm GAA Nanosheet" },
  { label: "India Dholera Fab", value: "28nm–55nm · 300mm" },
  { label: "HBM4 Interface", value: "2048-bit / Stack" },
  { label: "India VLSI Hiring YoY", value: "+38% Campus & Lateral" },
];

export default function IndustryTrendsPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | IndustryTrend["category"]>("All");
  const [activeArticle, setActiveArticle] = useState<IndustryTrend>(INDUSTRY_TRENDS[0]);

  const filtered =
    selectedCategory === "All"
      ? INDUSTRY_TRENDS
      : INDUSTRY_TRENDS.filter((t) => t.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Pulse Strip */}
      <div className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          {MARKET_PULSE.map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">{item.label}:</span>
              <span className="font-mono font-semibold text-blue-300">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Header */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700">
                <TrendingUp className="h-3.5 w-3.5 text-blue-700" />
                <span>Semiconductor Intelligence Desk · Q4 2026</span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Current Semiconductor Industry Trends
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Engineering briefings on 2nm GAAFET nodes, Backside Power Delivery, HBM4 packaging,
                open-source RISC-V tape-outs, and India&apos;s expanding wafer fab &amp; OSAT
                ecosystem.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      selectedCategory === cat
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-full max-w-[300px] rounded-2xl border border-slate-200 bg-white p-3.5">
                <GuideCompanion
                  variant="precision"
                  tipLabel="Research Briefing"
                  tip="Read the India Fab Tracker below to see which process & test skills fabs are hiring for."
                  height={195}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Reader + Briefings List */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Active Full Article Reader */}
          <article className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="aspect-[16/9] overflow-hidden bg-slate-100">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
                  {activeArticle.category}
                </span>
                <div className="flex items-center gap-3 font-mono text-slate-500">
                  <span>{activeArticle.publishedDate}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {activeArticle.readTime}
                  </span>
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold leading-tight text-slate-900">
                {activeArticle.title}
              </h2>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span className="text-xs font-medium text-slate-600">
                  {activeArticle.keyMetricLabel}
                </span>
                <span className="font-mono text-base font-bold text-blue-700">
                  {activeArticle.keyMetricValue}
                </span>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
                {activeArticle.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-xs">
                <div>
                  <p className="font-bold text-slate-900">{activeArticle.author}</p>
                  <p className="text-slate-500">{activeArticle.authorRole}</p>
                </div>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800"
                >
                  Related Courses <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Right Briefings Feed */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Latest Reports ({filtered.length})
            </h3>
            {filtered.map((trend) => {
              const selected = activeArticle.id === trend.id;
              return (
                <button
                  key={trend.id}
                  type="button"
                  onClick={() => setActiveArticle(trend)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? "border-blue-600 bg-blue-50/40 shadow-2xs"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-blue-700">{trend.category}</span>
                    <span className="font-mono text-slate-400">{trend.publishedDate}</span>
                  </div>
                  <h4 className="mt-1.5 text-sm font-bold text-slate-900 leading-snug">
                    {trend.title}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">{trend.summary}</p>
                  <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate-500">{trend.keyMetricLabel}</span>
                    <span className="font-bold text-slate-900">{trend.keyMetricValue}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* India Semiconductor Fab & OSAT Tracker */}
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
                <Cpu className="h-4 w-4" /> India Silicon Ecosystem Tracker
              </div>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Active Indian Fabs, ATMP Plants &amp; Design Hubs
              </h2>
            </div>
            <Link
              href="/interviews"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Prep for Hiring Panels <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-white text-[11px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">Facility / Hub</th>
                  <th className="px-6 py-3.5 font-semibold">Location</th>
                  <th className="px-6 py-3.5 font-semibold">Node / Focus</th>
                  <th className="px-6 py-3.5 font-semibold">Current Phase</th>
                  <th className="px-6 py-3.5 font-semibold">Student Hiring Skills</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {INDIA_FAB_TRACKER.map((row) => (
                  <tr key={row.entity} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">{row.entity}</p>
                      <p className="text-xs text-slate-500">{row.type}</p>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-700">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" /> {row.location}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs font-semibold text-slate-800">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5 text-blue-600" /> {row.node}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-600">{row.hiringFocus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
