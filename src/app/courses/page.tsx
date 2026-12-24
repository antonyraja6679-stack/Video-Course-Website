"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, BookOpen } from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { CourseCard } from "@/components/CourseCard";
import { GuideCompanion } from "@/components/GuideCompanion";
import { CourseTrack, CourseLevel } from "@/types";

const TRACK_OPTIONS: ("All" | CourseTrack)[] = [
  "All",
  "RTL & Digital Design",
  "Physical Design & STA",
  "Verification & UVM",
  "Analog & Mixed-Signal",
  "Fab & Packaging",
  "Embedded & RISC-V",
];

const LEVEL_OPTIONS: ("All" | CourseLevel)[] = ["All", "Beginner", "Intermediate", "Advanced"];

const TRACK_TIPS: Record<string, string> = {
  All: "Compare syllabus hours and toolchains before enrolling. Every track includes hands-on labs.",
  "RTL & Digital Design": "Great starting point for ECE undergraduates aiming for digital front-end roles.",
  "Physical Design & STA": "Focus heavily on setup/hold timing equations and Tcl automation labs.",
  "Verification & UVM": "Highest volume of entry-level VLSI openings across Bengaluru and Hyderabad.",
  "Analog & Mixed-Signal": "Practice gm/Id sizing charts alongside ngspice corner simulations.",
  "Fab & Packaging": "Essential track for India's upcoming Dholera fab and Sanand ATMP facilities.",
  "Embedded & RISC-V": "Ideal if you enjoy both C bare-metal firmware and processor pipelines.",
};

function CoursesCatalogContent() {
  const searchParams = useSearchParams();
  const initialTrack = (searchParams.get("track") as CourseTrack | null) || "All";

  const { courses } = usePlatform();
  const [selectedTrack, setSelectedTrack] = useState<"All" | CourseTrack>(
    TRACK_OPTIONS.includes(initialTrack) ? initialTrack : "All"
  );
  const [selectedLevel, setSelectedLevel] = useState<"All" | CourseLevel>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"popular" | "score" | "price_asc" | "price_desc">("popular");

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = courses.filter((c) => {
      if (selectedTrack !== "All" && c.track !== selectedTrack) return false;
      if (selectedLevel !== "All" && c.level !== selectedLevel) return false;
      if (q) {
        const hay = `${c.title} ${c.subtitle} ${c.instructorName} ${c.track} ${c.toolsCovered.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "popular") return b.enrolledCount - a.enrolledCount;
      if (sortBy === "score") return b.score - a.score;
      if (sortBy === "price_asc") return a.priceInr - b.priceInr;
      return b.priceInr - a.priceInr;
    });
  }, [courses, selectedTrack, selectedLevel, searchQuery, sortBy]);

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700">
                <BookOpen className="h-3.5 w-3.5 text-blue-700" />
                <span>{courses.length} Structured Semiconductor Programs</span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Semiconductor Course Catalog
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Self-paced video courses built around real silicon design flows—from SystemVerilog
                RTL and UVM testbenches to 5nm timing closure and wafer fabrication.
              </p>

              {/* Search Bar */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1 max-w-xl">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Verilog, STA, UVM, Analog, RISC-V, Fab..."
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  aria-label="Sort courses"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
                >
                  <option value="popular">Sort: Most Enrolled</option>
                  <option value="score">Sort: Highest Rated</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Laptop Companion Guide */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-full max-w-[300px] rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                <GuideCompanion
                  variant="laptop"
                  tipLabel={selectedTrack === "All" ? "Catalog Guide" : selectedTrack}
                  tip={TRACK_TIPS[selectedTrack] || TRACK_TIPS.All}
                  height={200}
                />
              </div>
            </div>
          </div>

          {/* Track Filter Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {TRACK_OPTIONS.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            Showing <span className="font-mono font-semibold text-slate-900">{filteredCourses.length}</span>{" "}
            {filteredCourses.length === 1 ? "course" : "courses"}
          </p>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-xs font-medium text-slate-500">Level:</span>
            {LEVEL_OPTIONS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedLevel === lvl
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
            <p className="text-base font-semibold text-slate-900">No matching courses found</p>
            <p className="mt-1 text-sm text-slate-600">
              Try clearing your search term or switching back to all semiconductor tracks.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTrack("All");
                setSelectedLevel("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <CoursesCatalogContent />
    </Suspense>
  );
}
