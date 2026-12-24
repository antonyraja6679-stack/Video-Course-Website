"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Layers,
  ShieldCheck,
  Radio,
  TrendingUp,
  CheckCircle2,
  Video,
  Terminal,
  Compass,
  Award,
} from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { CourseCard } from "@/components/CourseCard";
import { GuideCompanion } from "@/components/GuideCompanion";
import { INDUSTRY_TRENDS } from "@/data/seed";

const TRACKS = [
  {
    name: "RTL & Digital Design",
    spec: "SystemVerilog · AXI4 · CDC",
    icon: Cpu,
  },
  {
    name: "Physical Design & STA",
    spec: "Floorplan · CTS · Timing Closure",
    icon: Layers,
  },
  {
    name: "Verification & UVM",
    spec: "UVM 1.2 · SVA · Coverage",
    icon: ShieldCheck,
  },
  {
    name: "Analog & Mixed-Signal",
    spec: "gm/Id · Op-Amps · Bandgaps",
    icon: Radio,
  },
  {
    name: "Fab & Packaging",
    spec: "EUV · GAAFET · 2.5D OSAT",
    icon: Compass,
  },
  {
    name: "Embedded & RISC-V",
    spec: "RV32I · Pipelining · FPGA",
    icon: Terminal,
  },
];

export default function HomePage() {
  const { courses } = usePlatform();
  const featuredCourses = courses.slice(0, 3);
  const topTrends = INDUSTRY_TRENDS.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 wafer-grid-bg">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-blue-700" />
                <span>Bengaluru · Hyderabad · Noida Semiconductor Cohort 2026–27</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                Master Silicon Engineering from{" "}
                <span className="text-blue-700">RTL to Tape-Out.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Structured video courses taught by principal Indian VLSI architects, paired with
                live 1-on-1 technical panel interviews and real-time semiconductor fab &amp; foundry
                briefings.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Explore Semiconductor Courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/interviews"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  <Video className="h-4 w-4 text-blue-700" />
                  Live Interview Room
                </Link>
              </div>

              {/* Clean Metric Strip */}
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-7 max-w-xl">
                <div>
                  <div className="font-mono text-2xl font-bold text-slate-900">14,200+</div>
                  <div className="mt-0.5 text-xs text-slate-500">Indian ECE/VLSI learners</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-slate-900">94.6%</div>
                  <div className="mt-0.5 text-xs text-slate-500">Mock-to-offer clarity score</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-slate-900">28nm–2nm</div>
                  <div className="mt-0.5 text-xs text-slate-500">Lab &amp; tape-out curriculum</div>
                </div>
              </div>
            </div>

            {/* Right Visual Composition: Real Indian Engineer + Interactive Guide Companion */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
                  {/* Lead Instructor Photo Card */}
                  <div className="sm:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                    <img
                      src="/images/instructor-woman.jpg"
                      alt="Ananya Deshmukh, Principal RTL Architect at ArkaSemi"
                      className="h-64 w-full object-cover object-top"
                    />
                    <div className="p-3.5 bg-white border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">Ananya Deshmukh</span>
                        <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-blue-700">
                          RTL Lead
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        Principal Architect · 9 Tape-outs
                      </p>
                    </div>
                  </div>

                  {/* Interactive Guide Companion */}
                  <div className="sm:col-span-5 flex flex-col items-center justify-end rounded-2xl border border-slate-100 bg-slate-50/70 px-2 pt-3 pb-1">
                    <GuideCompanion
                      variant="waving"
                      tipLabel="Course Advisor"
                      tip="Pick RTL & Verilog first if you're targeting 2027 internships."
                      height={220}
                    />
                  </div>
                </div>

                {/* Bottom verified learners bar */}
                <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <img
                        src="/images/student-girl.jpg"
                        alt="Student"
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                      />
                      <img
                        src="/images/mentor-man.jpg"
                        alt="Mentor"
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                      />
                      <img
                        src="/images/students-collab.jpg"
                        alt="Students"
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        Learners from IITs, NITs &amp; BITS
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Live lab reviews &amp; panel mocks every week
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 font-mono text-[11px] font-semibold text-emerald-800">
                    <Award className="h-3.5 w-3.5" /> 4.9 / 5.0
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Semiconductor Tracks */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                Curriculum Architecture
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Six core semiconductor engineering tracks
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              View full catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <Link
                  key={track.name}
                  href={`/courses?track=${encodeURIComponent(track.name)}`}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-300 hover:bg-slate-50/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 transition-colors group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700">
                      {track.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-500">{track.spec}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses Marketplace */}
      <section className="bg-slate-50/60 py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                Featured Programs
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Industry-grade video courses
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Browse All {courses.length} Courses <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Indian Students & Live Technical Interviews Showcase */}
      <section className="bg-white py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <img
                    src="/images/students-collab.jpg"
                    alt="Indian engineering students collaborating on chip design labs"
                    className="h-56 w-full object-cover"
                  />
                  <div className="p-3 bg-white">
                    <p className="text-xs font-semibold text-slate-900">Lab Peer Reviews</p>
                    <p className="text-[11px] text-slate-500">Verilog &amp; STA waveform sessions</p>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 mt-6">
                  <img
                    src="/images/student-girl.jpg"
                    alt="Indian female engineering student preparing for VLSI interviews"
                    className="h-56 w-full object-cover object-top"
                  />
                  <div className="p-3 bg-white">
                    <p className="text-xs font-semibold text-slate-900">1-on-1 Mock Panels</p>
                    <p className="text-[11px] text-slate-500">Live scoring &amp; whiteboard feedback</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700">
                Built-In Technical Interviews
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Practice live semiconductor panel interviews directly with mentors
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Watching lectures is only half the preparation. ArkaSemi includes a dedicated
                interview studio where admins and senior VLSI engineers conduct live technical
                rounds with students, test setup/hold equations on an interactive scratchpad, and
                publish structured scorecards.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Live video room with integrated Verilog &amp; timing-diagram scratchpad</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Structured 4-axis rubric scored out of 10 by industry interviewers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Full candidate interview history synced immediately to the Admin Panel</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/interviews"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Open Interview Studio <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  View Admin Panel
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Industry Trends Preview */}
      <section className="bg-slate-50/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                Semiconductor Intelligence
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Current industry trends &amp; India fab updates
              </h2>
            </div>
            <Link
              href="/trends"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Read all briefings <TrendingUp className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {topTrends.map((trend) => (
              <Link
                key={trend.id}
                href="/trends"
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={trend.image}
                    alt={trend.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                    <span className="text-blue-700 font-semibold">{trend.category}</span>
                    <span className="font-mono">{trend.publishedDate}</span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-base font-bold text-slate-900 group-hover:text-blue-700">
                    {trend.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {trend.summary}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
                    <span className="text-[11px] text-slate-500">{trend.keyMetricLabel}</span>
                    <span className="font-mono text-xs font-bold text-slate-900">
                      {trend.keyMetricValue}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
