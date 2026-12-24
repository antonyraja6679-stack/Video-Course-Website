"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Video,
  Mic,
  MicOff,
  Camera,
  CameraOff,
  PhoneOff,
  Calendar,
  Clock,
  CheckCircle2,
  Plus,
  Terminal,
  FileText,
  UserCheck,
  X,
  ArrowUpRight,
} from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { GuideCompanion } from "@/components/GuideCompanion";
import { CourseTrack, InterviewStatus, InterviewVerdict } from "@/types";

const DEFAULT_SCRATCHPAD = `// Live Technical Interview Scratchpad (SystemVerilog / STA)
// Question: Implement a 2-FF CDC synchronizer and explain setup/hold constraints.

module cdc_sync #(parameter WIDTH = 1) (
  input  logic             dst_clk,
  input  logic             dst_rst_n,
  input  logic [WIDTH-1:0] async_in,
  output logic [WIDTH-1:0] sync_out
);
  logic [WIDTH-1:0] meta_ff;

  always_ff @(posedge dst_clk or negedge dst_rst_n) begin
    if (!dst_rst_n) begin
      meta_ff  <= '0;
      sync_out <= '0;
    end else begin
      meta_ff  <= async_in;
      sync_out <= meta_ff;
    end
  end
endmodule`;

function InterviewStudioContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id");

  const { interviews, addInterview, updateInterviewEvaluation } = usePlatform();
  const [selectedId, setSelectedId] = useState<string>(initialId || interviews[0]?.id || "");
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [scratchpad, setScratchpad] = useState(DEFAULT_SCRATCHPAD);
  const [savedNotice, setSavedNotice] = useState(false);

  // Schedule modal state
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentEmail, setNewStudentEmail] = useState("");
  const [newCollege, setNewCollege] = useState("");
  const [newTargetRole, setNewTargetRole] = useState("RTL Design Engineer");
  const [newTrack, setNewTrack] = useState<CourseTrack>("RTL & Digital Design");
  const [newDate, setNewDate] = useState("2026-12-27");
  const [newTime, setNewTime] = useState("04:00 PM IST");

  const activeInterview =
    interviews.find((i) => i.id === selectedId) || interviews[0] || null;

  // Local evaluation draft synced when active interview changes
  const [scores, setScores] = useState({
    technicalDepth: activeInterview?.scores.technicalDepth ?? 8,
    rtlAndCircuitClarity: activeInterview?.scores.rtlAndCircuitClarity ?? 8,
    problemSolving: activeInterview?.scores.problemSolving ?? 7,
    communication: activeInterview?.scores.communication ?? 8,
  });
  const [verdict, setVerdict] = useState<InterviewVerdict>(activeInterview?.verdict ?? "Pending");
  const [status, setStatus] = useState<InterviewStatus>(activeInterview?.status ?? "Scheduled");
  const [notes, setNotes] = useState(activeInterview?.notes ?? "");

  useEffect(() => {
    if (!activeInterview) return;
    setScores(activeInterview.scores);
    setVerdict(activeInterview.verdict);
    setStatus(activeInterview.status);
    setNotes(activeInterview.notes);
  }, [activeInterview?.id]);

  useEffect(() => {
    if (!inCall) return;
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [inCall]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleStartCall = () => {
    if (!activeInterview) return;
    setInCall(true);
    setElapsedSec(0);
    setStatus("In Progress");
    updateInterviewEvaluation(activeInterview.id, { status: "In Progress" });
  };

  const handleEndCall = () => {
    setInCall(false);
    if (activeInterview) {
      setStatus("Completed");
      updateInterviewEvaluation(activeInterview.id, { status: "Completed" });
    }
  };

  const handleSaveEvaluation = () => {
    if (!activeInterview) return;
    updateInterviewEvaluation(activeInterview.id, {
      scores,
      verdict,
      status,
      notes,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim() || !newCollege.trim()) return;
    const created = addInterview({
      studentName: newStudentName.trim(),
      studentEmail: newStudentEmail.trim() || "student@college.edu.in",
      college: newCollege.trim(),
      graduationYear: "2027",
      targetRole: newTargetRole.trim(),
      track: newTrack,
      scheduledDate: newDate,
      scheduledTime: newTime,
      interviewerName: "Ananya Deshmukh",
      avatar: "/images/student-girl.jpg",
      notes: "Scheduled via Live Interview Room.",
      resumeSummary: `${newCollege.trim()} candidate targeting ${newTargetRole.trim()} role.`,
      questionsAsked: [
        "Explain setup and hold time violations and how to fix each post-synthesis.",
      ],
    });
    setSelectedId(created.id);
    setShowScheduleModal(false);
    setNewStudentName("");
    setNewStudentEmail("");
    setNewCollege("");
  };

  const avgScore = (
    (scores.technicalDepth +
      scores.rtlAndCircuitClarity +
      scores.problemSolving +
      scores.communication) /
    4
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700">
                <Video className="h-3.5 w-3.5 text-blue-700" />
                <span>ArkaSemi Live Panel Studio</span>
              </div>
              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Student Technical Interview Room
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Conduct live VLSI &amp; semiconductor panel interviews, test RTL/STA clarity on the
                shared scratchpad, and sync evaluation scores directly to the Admin Panel.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowScheduleModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800"
              >
                <Plus className="h-4 w-4" /> Schedule Student Interview
              </button>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                Admin Records <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Studio Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Interview Queue + Precision Guide */}
          <div className="lg:col-span-3 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Candidate Queue ({interviews.length})
                </h2>
              </div>
              <div className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto">
                {interviews.map((item) => {
                  const selected = activeInterview?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setInCall(false);
                      }}
                      className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                        selected ? "bg-blue-50/80" : "hover:bg-slate-50"
                      }`}
                    >
                      <img
                        src={item.avatar}
                        alt={item.studentName}
                        className="h-9 w-9 shrink-0 rounded-full object-cover border border-slate-200"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <p className="truncate text-xs font-bold text-slate-900">
                            {item.studentName}
                          </p>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                              item.status === "Completed"
                                ? "bg-emerald-50 text-emerald-700"
                                : item.status === "In Progress"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-slate-500">{item.targetRole}</p>
                        <p className="mt-1 font-mono text-[10px] text-slate-400">
                          {item.scheduledDate} · {item.scheduledTime}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Precision Guide Companion */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <GuideCompanion
                variant="precision"
                tipLabel="Panel Checklist"
                tip="Test first-principles timing equations before moving to synthesis or UVM questions."
                height={200}
              />
            </div>
          </div>

          {/* Center Column: Video Call Stage + VLSI Scratchpad */}
          <div className="lg:col-span-6 space-y-5">
            {activeInterview ? (
              <>
                {/* Video Call Stage */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-3 text-xs text-slate-300">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          inCall ? "bg-emerald-400 animate-pulse" : "bg-slate-500"
                        }`}
                      />
                      <span className="font-mono font-semibold text-white">
                        {activeInterview.id}
                      </span>
                      <span className="hidden sm:inline text-slate-400">
                        · {activeInterview.targetRole}
                      </span>
                    </div>
                    <span className="font-mono text-slate-300">
                      {inCall ? `LIVE ${formatTimer(elapsedSec)}` : "STANDBY"}
                    </span>
                  </div>

                  {/* Dual Video Feeds */}
                  <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
                    {/* Student Feed */}
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                      <img
                        src={activeInterview.avatar}
                        alt={activeInterview.studentName}
                        className={`h-full w-full object-cover object-top transition-opacity ${
                          inCall ? "opacity-100" : "opacity-65"
                        }`}
                      />
                      <div className="absolute bottom-2.5 left-2.5 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                        {activeInterview.studentName} (Candidate)
                      </div>
                    </div>

                    {/* Admin / Interviewer Feed */}
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                      {camOn ? (
                        <img
                          src="/images/instructor-woman.jpg"
                          alt={activeInterview.interviewerName}
                          className={`h-full w-full object-cover object-top transition-opacity ${
                            inCall ? "opacity-100" : "opacity-65"
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
                          <CameraOff className="h-7 w-7 mb-1.5" />
                          <span className="text-xs">Camera Paused</span>
                        </div>
                      )}
                      <div className="absolute bottom-2.5 left-2.5 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                        {activeInterview.interviewerName} (Admin Panel)
                      </div>
                    </div>
                  </div>

                  {/* Call Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setMicOn((v) => !v)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold ${
                          micOn
                            ? "bg-slate-800 text-white hover:bg-slate-700"
                            : "bg-red-600 text-white hover:bg-red-700"
                        }`}
                      >
                        {micOn ? <Mic className="h-3.5 w-3.5" /> : <MicOff className="h-3.5 w-3.5" />}
                        {micOn ? "Mic On" : "Muted"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setCamOn((v) => !v)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold ${
                          camOn
                            ? "bg-slate-800 text-white hover:bg-slate-700"
                            : "bg-red-600 text-white hover:bg-red-700"
                        }`}
                      >
                        {camOn ? (
                          <Camera className="h-3.5 w-3.5" />
                        ) : (
                          <CameraOff className="h-3.5 w-3.5" />
                        )}
                        {camOn ? "Camera On" : "Cam Off"}
                      </button>
                    </div>

                    {inCall ? (
                      <button
                        type="button"
                        onClick={handleEndCall}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
                      >
                        <PhoneOff className="h-3.5 w-3.5" /> End Interview
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleStartCall}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                      >
                        <Video className="h-3.5 w-3.5" /> Start Live Interview
                      </button>
                    )}
                  </div>
                </div>

                {/* Shared VLSI Technical Scratchpad */}
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-4 w-4 text-blue-700" />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Shared Verilog / STA Coding Board
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-slate-500">SystemVerilog · Live Sync</span>
                  </div>
                  <textarea
                    value={scratchpad}
                    onChange={(e) => setScratchpad(e.target.value)}
                    rows={11}
                    spellCheck={false}
                    className="w-full resize-none bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 focus:outline-none"
                  />
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
                No interviews scheduled yet. Click &quot;Schedule Student Interview&quot; to begin.
              </div>
            )}
          </div>

          {/* Right Column: Candidate Profile & Live Admin Scorecard */}
          <div className="lg:col-span-3 space-y-5">
            {activeInterview && (
              <>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                    <FileText className="h-3.5 w-3.5 text-blue-700" />
                    Candidate Brief
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    {activeInterview.studentName}
                  </h3>
                  <p className="text-xs text-slate-600">{activeInterview.college}</p>
                  <p className="mt-1 font-mono text-[11px] text-slate-500">
                    {activeInterview.studentEmail}
                  </p>

                  <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-slate-400" /> {activeInterview.scheduledDate}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-400" /> {activeInterview.scheduledTime}
                    </span>
                  </div>

                  <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 border border-slate-100">
                    {activeInterview.resumeSummary}
                  </p>
                </div>

                {/* Admin Evaluation Scorecard (Zero stars — clean numeric 1-10 sliders) */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                      <UserCheck className="h-3.5 w-3.5 text-blue-700" />
                      Admin Scorecard
                    </div>
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-800">
                      {avgScore} / 10
                    </span>
                  </div>

                  <div className="mt-4 space-y-3.5">
                    {(
                      [
                        ["technicalDepth", "Technical Depth"],
                        ["rtlAndCircuitClarity", "RTL / Circuit Clarity"],
                        ["problemSolving", "Problem Solving"],
                        ["communication", "Communication"],
                      ] as const
                    ).map(([key, label]) => (
                      <div key={key}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-700">{label}</span>
                          <span className="font-mono font-bold text-slate-900">
                            {scores[key]}/10
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={10}
                          value={scores[key]}
                          onChange={(e) =>
                            setScores((prev) => ({
                              ...prev,
                              [key]: Number(e.target.value),
                            }))
                          }
                          className="mt-1.5 w-full accent-blue-700"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Status
                      </label>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as InterviewStatus)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-600 focus:outline-none"
                      >
                        <option value="Scheduled">Scheduled</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Verdict
                      </label>
                      <select
                        value={verdict}
                        onChange={(e) => setVerdict(e.target.value as InterviewVerdict)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-600 focus:outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Recommended">Recommended</option>
                        <option value="Next Round">Next Round</option>
                        <option value="Needs Practice">Needs Practice</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-3.5">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Interviewer Notes
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      placeholder="Write technical feedback for the student..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-800 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveEvaluation}
                    className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Save Evaluation to Admin Panel
                  </button>

                  {savedNotice && (
                    <div className="mt-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Saved to student record
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900">Schedule Technical Interview</h2>
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Student Full Name
                </label>
                <input
                  required
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="e.g. Divya Menon"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={newStudentEmail}
                  onChange={(e) => setNewStudentEmail(e.target.value)}
                  placeholder="divya.menon@nitw.ac.in"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  College &amp; Branch
                </label>
                <input
                  required
                  value={newCollege}
                  onChange={(e) => setNewCollege(e.target.value)}
                  placeholder="e.g. NIT Warangal (B.Tech ECE)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Target Role
                  </label>
                  <input
                    value={newTargetRole}
                    onChange={(e) => setNewTargetRole(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Track</label>
                  <select
                    value={newTrack}
                    onChange={(e) => setNewTrack(e.target.value as CourseTrack)}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  >
                    <option value="RTL & Digital Design">RTL &amp; Digital Design</option>
                    <option value="Physical Design & STA">Physical Design &amp; STA</option>
                    <option value="Verification & UVM">Verification &amp; UVM</option>
                    <option value="Analog & Mixed-Signal">Analog &amp; Mixed-Signal</option>
                    <option value="Fab & Packaging">Fab &amp; Packaging</option>
                    <option value="Embedded & RISC-V">Embedded &amp; RISC-V</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Time Slot</label>
                  <input
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Confirm Interview Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function InterviewsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <InterviewStudioContent />
    </Suspense>
  );
}
