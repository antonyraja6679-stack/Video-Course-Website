"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Upload,
  BookOpen,
  Users,
  Video,
  Plus,
  Trash2,
  CheckCircle2,
  ArrowUpRight,
  FileVideo,
  Calendar,
} from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { GuideCompanion } from "@/components/GuideCompanion";
import { CourseTrack, CourseLevel } from "@/types";

type AdminTab = "overview" | "videos" | "courses" | "interviews";

const THUMBNAIL_PRESETS = [
  { label: "VLSI Workstation", path: "/images/vlsi-workstation.jpg" },
  { label: "300mm Silicon Wafer", path: "/images/silicon-wafer.jpg" },
  { label: "Engineering Lab Team", path: "/images/students-collab.jpg" },
];

const INSTRUCTOR_PRESETS = [
  {
    name: "Ananya Deshmukh",
    role: "Principal RTL Architect, ex-Qualcomm Bengaluru",
    avatar: "/images/instructor-woman.jpg",
  },
  {
    name: "Rohan Kulkarni",
    role: "Staff Physical Design Lead, 12+ Tape-outs",
    avatar: "/images/mentor-man.jpg",
  },
  {
    name: "Dr. Meera Subramanian",
    role: "Mixed-Signal Design Lead, IIT Madras Alumna",
    avatar: "/images/student-girl.jpg",
  },
];

export default function AdminPanelPage() {
  const {
    courses,
    videos,
    interviews,
    addVideo,
    deleteVideo,
    addCourse,
    deleteCourse,
  } = usePlatform();

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [toast, setToast] = useState<string | null>(null);

  // Upload Video form state
  const [vidCourseId, setVidCourseId] = useState(courses[0]?.id || "");
  const [vidModule, setVidModule] = useState("Module 1: Core Architecture");
  const [vidTitle, setVidTitle] = useState("");
  const [vidDuration, setVidDuration] = useState("25:00");
  const [vidTag, setVidTag] = useState("RTL Design");
  const [vidSummary, setVidSummary] = useState("");
  const [vidPreview, setVidPreview] = useState(true);
  const [vidFileUrl, setVidFileUrl] = useState<string | undefined>(undefined);
  const [vidFileName, setVidFileName] = useState<string | undefined>(undefined);

  // Create Course form state
  const [crsTitle, setCrsTitle] = useState("");
  const [crsSubtitle, setCrsSubtitle] = useState("");
  const [crsDescription, setCrsDescription] = useState("");
  const [crsTrack, setCrsTrack] = useState<CourseTrack>("RTL & Digital Design");
  const [crsLevel, setCrsLevel] = useState<CourseLevel>("Intermediate");
  const [crsPrice, setCrsPrice] = useState("3499");
  const [crsOrigPrice, setCrsOrigPrice] = useState("6999");
  const [crsHours, setCrsHours] = useState("24h 30m");
  const [crsNode, setCrsNode] = useState("5nm FinFET");
  const [crsInstructorIdx, setCrsInstructorIdx] = useState(0);
  const [crsThumb, setCrsThumb] = useState(THUMBNAIL_PRESETS[0].path);
  const [crsTools, setCrsTools] = useState("SystemVerilog, Verilator, OpenSTA");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setVidFileUrl(blobUrl);
    setVidFileName(file.name);
  };

  const handleUploadVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vidTitle.trim() || !vidCourseId) return;
    addVideo({
      courseId: vidCourseId,
      moduleTitle: vidModule.trim() || "Module 1",
      title: vidTitle.trim(),
      duration: vidDuration.trim() || "20:00",
      topicTag: vidTag.trim() || "Semiconductor",
      summary: vidSummary.trim() || "Semiconductor engineering video lecture.",
      videoUrl: vidFileUrl,
      fileName: vidFileName,
      isPreview: vidPreview,
    });
    setVidTitle("");
    setVidSummary("");
    setVidFileUrl(undefined);
    setVidFileName(undefined);
    showToast("Video lecture uploaded and linked to course.");
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crsTitle.trim() || !crsSubtitle.trim()) return;
    const inst = INSTRUCTOR_PRESETS[crsInstructorIdx];
    const created = addCourse({
      title: crsTitle.trim(),
      subtitle: crsSubtitle.trim(),
      description:
        crsDescription.trim() ||
        "Hands-on semiconductor engineering course built for Indian students and working VLSI engineers.",
      track: crsTrack,
      level: crsLevel,
      priceInr: Number(crsPrice) || 2999,
      originalPriceInr: Number(crsOrigPrice) || 5999,
      instructorName: inst.name,
      instructorRole: inst.role,
      instructorAvatar: inst.avatar,
      thumbnail: crsThumb,
      totalHours: crsHours.trim() || "20h 00m",
      nodeFocus: crsNode.trim() || "7nm / 5nm",
      outcomes: [
        "Build industry-standard semiconductor design artifacts from specification",
        "Debug waveforms, timing reports, and verification edge cases",
        "Prepare for technical VLSI interviews at top Indian design centers",
      ],
      toolsCovered: crsTools
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setVidCourseId(created.id);
    setCrsTitle("");
    setCrsSubtitle("");
    setCrsDescription("");
    showToast(`Course "${created.title}" published live to the catalog.`);
  };

  const totalLearners = courses.reduce((acc, c) => acc + c.enrolledCount, 0);

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Toast Banner */}
        {toast && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            <span>{toast}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Admin Sidebar */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="px-2 pb-3 border-b border-slate-100">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  ArkaSemi Studio
                </p>
                <h1 className="text-lg font-extrabold text-slate-900">Admin Panel</h1>
              </div>

              <nav className="mt-3 space-y-1">
                {(
                  [
                    ["overview", "Dashboard Overview", LayoutDashboard],
                    ["videos", "Upload Videos", Upload],
                    ["courses", "Create & Manage Courses", BookOpen],
                    ["interviews", "Student Interviews", Users],
                  ] as const
                ).map(([tabKey, label, Icon]) => {
                  const active = activeTab === tabKey;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      onClick={() => setActiveTab(tabKey)}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                        active
                          ? "bg-slate-900 text-white"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Compact Admin Guide Companion */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <GuideCompanion
                variant="waving"
                tipLabel="Admin Assistant"
                tip="New courses and uploaded MP4 videos publish immediately to the student catalog."
                height={185}
              />
            </div>
          </aside>

          {/* Right Admin Content Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-medium text-slate-500">Published Courses</p>
                    <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900">
                      {courses.length}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-medium text-slate-500">Uploaded Videos</p>
                    <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900">
                      {videos.length}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-medium text-slate-500">Total Enrollments</p>
                    <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900">
                      {totalLearners.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="text-xs font-medium text-slate-500">Student Interviews</p>
                    <p className="mt-2 font-mono text-2xl font-extrabold text-blue-700">
                      {interviews.length}
                    </p>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("videos")}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-300"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">Upload New Video</p>
                      <p className="mt-0.5 text-xs text-slate-500">MP4 / WebM semiconductor lecture</p>
                    </div>
                    <Upload className="h-5 w-5 text-blue-700" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("courses")}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-300"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">Create New Course</p>
                      <p className="mt-0.5 text-xs text-slate-500">Publish track &amp; INR pricing</p>
                    </div>
                    <Plus className="h-5 w-5 text-blue-700" />
                  </button>
                  <Link
                    href="/interviews"
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-300"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">Take Live Interview</p>
                      <p className="mt-0.5 text-xs text-slate-500">Open candidate panel studio</p>
                    </div>
                    <Video className="h-5 w-5 text-blue-700" />
                  </Link>
                </div>

                {/* Recent Student Interviews Snapshot */}
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                    <h2 className="text-sm font-bold text-slate-900">Recent Student Interviews</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("interviews")}
                      className="text-xs font-semibold text-blue-700 hover:underline"
                    >
                      View All Details
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {interviews.slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={item.avatar}
                            alt={item.studentName}
                            className="h-10 w-10 rounded-full object-cover border border-slate-200"
                          />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{item.studentName}</p>
                            <p className="text-xs text-slate-500">
                              {item.college} · {item.targetRole}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-slate-500">
                            {item.scheduledDate}
                          </span>
                          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                            {item.verdict}
                          </span>
                          <Link
                            href={`/interviews?id=${item.id}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                          >
                            Launch <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* UPLOAD VIDEOS TAB */}
            {activeTab === "videos" && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h2 className="text-lg font-bold text-slate-900">
                    Upload Semiconductor Lecture Video
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Attach an MP4/WebM file from your computer to play directly inside the student
                    course player.
                  </p>

                  <form onSubmit={handleUploadVideo} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Assign to Course
                        </label>
                        <select
                          value={vidCourseId}
                          onChange={(e) => setVidCourseId(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        >
                          {courses.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Module Name
                        </label>
                        <input
                          value={vidModule}
                          onChange={(e) => setVidModule(e.target.value)}
                          placeholder="Module 2: Timing Closure"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Lecture Title
                        </label>
                        <input
                          required
                          value={vidTitle}
                          onChange={(e) => setVidTitle(e.target.value)}
                          placeholder="e.g. Multi-Cycle Paths & False Path SDC Constraints"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Duration (MM:SS)
                        </label>
                        <input
                          value={vidDuration}
                          onChange={(e) => setVidDuration(e.target.value)}
                          placeholder="28:40"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 font-mono text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Topic Tag
                        </label>
                        <input
                          value={vidTag}
                          onChange={(e) => setVidTag(e.target.value)}
                          placeholder="STA / CDC / UVM / GAAFET"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Video File (MP4 / WebM)
                        </label>
                        <input
                          type="file"
                          accept="video/*"
                          onChange={handleVideoFileChange}
                          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                        />
                        {vidFileName && (
                          <p className="mt-1 font-mono text-[11px] text-emerald-700">
                            Ready: {vidFileName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Lecture Summary
                      </label>
                      <textarea
                        rows={2}
                        value={vidSummary}
                        onChange={(e) => setVidSummary(e.target.value)}
                        placeholder="Key semiconductor concepts covered in this video..."
                        className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={vidPreview}
                          onChange={(e) => setVidPreview(e.target.checked)}
                          className="rounded border-slate-300 accent-blue-700"
                        />
                        Allow free preview before course purchase
                      </label>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                      >
                        <Upload className="h-4 w-4" /> Upload Video Lecture
                      </button>
                    </div>
                  </form>
                </div>

                {/* Video Library Table */}
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="border-b border-slate-200 px-6 py-4">
                    <h3 className="text-sm font-bold text-slate-900">
                      Uploaded Video Library ({videos.length})
                    </h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {videos.map((v) => {
                      const parentCourse = courses.find((c) => c.id === v.courseId);
                      return (
                        <div
                          key={v.id}
                          className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                              <FileVideo className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-900">{v.title}</p>
                              <p className="text-xs text-slate-500">
                                {parentCourse?.title || "Unassigned"} · {v.moduleTitle}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700">
                              {v.duration}
                            </span>
                            <Link
                              href={`/courses/${v.courseId}`}
                              className="text-xs font-semibold text-blue-700 hover:underline"
                            >
                              Open
                            </Link>
                            <button
                              type="button"
                              onClick={() => deleteVideo(v.id)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                              aria-label="Delete video"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* CREATE & MANAGE COURSES TAB */}
            {activeTab === "courses" && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h2 className="text-lg font-bold text-slate-900">Create New Semiconductor Course</h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Published courses appear immediately on the Home page and Course Catalog for
                    students to enroll.
                  </p>

                  <form onSubmit={handleCreateCourse} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Course Title
                        </label>
                        <input
                          required
                          value={crsTitle}
                          onChange={(e) => setCrsTitle(e.target.value)}
                          placeholder="e.g. Low-Power UPF Design & Clock Gating for Mobile SoCs"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Short Subtitle
                        </label>
                        <input
                          required
                          value={crsSubtitle}
                          onChange={(e) => setCrsSubtitle(e.target.value)}
                          placeholder="One-sentence summary shown on course marketplace cards"
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Semiconductor Track
                        </label>
                        <select
                          value={crsTrack}
                          onChange={(e) => setCrsTrack(e.target.value as CourseTrack)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        >
                          <option value="RTL & Digital Design">RTL &amp; Digital Design</option>
                          <option value="Physical Design & STA">Physical Design &amp; STA</option>
                          <option value="Verification & UVM">Verification &amp; UVM</option>
                          <option value="Analog & Mixed-Signal">Analog &amp; Mixed-Signal</option>
                          <option value="Fab & Packaging">Fab &amp; Packaging</option>
                          <option value="Embedded & RISC-V">Embedded &amp; RISC-V</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Difficulty Level
                        </label>
                        <select
                          value={crsLevel}
                          onChange={(e) => setCrsLevel(e.target.value as CourseLevel)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Sale Price (INR ₹)
                        </label>
                        <input
                          type="number"
                          value={crsPrice}
                          onChange={(e) => setCrsPrice(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 font-mono text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Original MRP (INR ₹)
                        </label>
                        <input
                          type="number"
                          value={crsOrigPrice}
                          onChange={(e) => setCrsOrigPrice(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 font-mono text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Total Duration
                        </label>
                        <input
                          value={crsHours}
                          onChange={(e) => setCrsHours(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 font-mono text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Process Node Focus
                        </label>
                        <input
                          value={crsNode}
                          onChange={(e) => setCrsNode(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 font-mono text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Lead Instructor
                        </label>
                        <select
                          value={crsInstructorIdx}
                          onChange={(e) => setCrsInstructorIdx(Number(e.target.value))}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        >
                          {INSTRUCTOR_PRESETS.map((inst, idx) => (
                            <option key={inst.name} value={idx}>
                              {inst.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Course Cover Photo
                        </label>
                        <select
                          value={crsThumb}
                          onChange={(e) => setCrsThumb(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        >
                          {THUMBNAIL_PRESETS.map((preset) => (
                            <option key={preset.path} value={preset.path}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Tools Covered (comma separated)
                        </label>
                        <input
                          value={crsTools}
                          onChange={(e) => setCrsTools(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 font-mono text-xs focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Course Description
                        </label>
                        <textarea
                          rows={3}
                          value={crsDescription}
                          onChange={(e) => setCrsDescription(e.target.value)}
                          placeholder="Describe the silicon projects, labs, and target roles..."
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                      >
                        <Plus className="h-4 w-4" /> Publish Course to Catalog
                      </button>
                    </div>
                  </form>
                </div>

                {/* Published Courses List */}
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="border-b border-slate-200 px-6 py-4">
                    <h3 className="text-sm font-bold text-slate-900">
                      Published Courses ({courses.length})
                    </h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {courses.map((c) => (
                      <div
                        key={c.id}
                        className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={c.thumbnail}
                            alt={c.title}
                            className="h-12 w-18 rounded-lg object-cover border border-slate-200"
                          />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{c.title}</p>
                            <p className="text-xs text-slate-500">
                              {c.track} · {c.level} · {c.enrolledCount.toLocaleString("en-IN")}{" "}
                              enrolled
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm font-bold text-slate-900">
                            ₹{c.priceInr.toLocaleString("en-IN")}
                          </span>
                          <Link
                            href={`/courses/${c.id}`}
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            View
                          </Link>
                          <button
                            type="button"
                            onClick={() => deleteCourse(c.id)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            aria-label="Delete course"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STUDENT INTERVIEWS DETAILS TAB */}
            {activeTab === "interviews" && (
              <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Student Interview Details &amp; Evaluations ({interviews.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Review candidate scores, interviewer remarks, or launch the live interview
                      room.
                    </p>
                  </div>
                  <Link
                    href="/interviews"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    <Video className="h-3.5 w-3.5" /> Open Interview Studio
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-6 py-3.5 font-semibold">Student &amp; College</th>
                        <th className="px-6 py-3.5 font-semibold">Target Role</th>
                        <th className="px-6 py-3.5 font-semibold">Schedule</th>
                        <th className="px-6 py-3.5 font-semibold">Avg Score</th>
                        <th className="px-6 py-3.5 font-semibold">Verdict</th>
                        <th className="px-6 py-3.5 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {interviews.map((item) => {
                        const avg = (
                          (item.scores.technicalDepth +
                            item.scores.rtlAndCircuitClarity +
                            item.scores.problemSolving +
                            item.scores.communication) /
                          4
                        ).toFixed(1);
                        return (
                          <tr key={item.id} className="align-top hover:bg-slate-50/60">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={item.avatar}
                                  alt={item.studentName}
                                  className="h-9 w-9 rounded-full object-cover border border-slate-200"
                                />
                                <div>
                                  <p className="font-bold text-slate-900">{item.studentName}</p>
                                  <p className="text-xs text-slate-500">{item.college}</p>
                                  <p className="mt-1 max-w-xs text-[11px] text-slate-600">
                                    {item.notes}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-xs font-semibold text-slate-800">
                                {item.targetRole}
                              </p>
                              <p className="text-[11px] text-slate-500">{item.track}</p>
                            </td>
                            <td className="px-6 py-4 font-mono text-xs text-slate-600">
                              <div className="inline-flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                                {item.scheduledDate}
                              </div>
                              <div className="text-[11px] text-slate-500">{item.scheduledTime}</div>
                            </td>
                            <td className="px-6 py-4 font-mono text-xs font-bold text-slate-900">
                              {Number(avg) > 0 ? `${avg} / 10` : "—"}
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`inline-block rounded-md px-2.5 py-1 text-xs font-semibold ${
                                  item.verdict === "Recommended"
                                    ? "bg-emerald-50 text-emerald-800"
                                    : item.verdict === "Next Round"
                                    ? "bg-blue-50 text-blue-700"
                                    : item.verdict === "Needs Practice"
                                    ? "bg-amber-50 text-amber-800"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                {item.verdict}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <Link
                                href={`/interviews?id=${item.id}`}
                                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                              >
                                Interview <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
