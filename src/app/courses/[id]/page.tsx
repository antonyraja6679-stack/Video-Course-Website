"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Play,
  Lock,
  CheckCircle2,
  Clock,
  Users,
  Award,
  ShoppingBag,
  FileVideo,
  Layers,
  Cpu,
} from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { GuideCompanion } from "@/components/GuideCompanion";

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = typeof params?.id === "string" ? params.id : "";
  const { courses, videos, enrolledCourseIds, addToCart, enrollDirectly } = usePlatform();

  const course = courses.find((c) => c.id === courseId || c.slug === courseId);
  const courseVideos = useMemo(
    () => (course ? videos.filter((v) => v.courseId === course.id) : []),
    [course, videos]
  );

  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Course not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          This program may have been removed or renamed in the Admin Panel.
        </p>
        <Link
          href="/courses"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Catalog
        </Link>
      </div>
    );
  }

  const isEnrolled = enrolledCourseIds.includes(course.id);
  const activeVideo =
    courseVideos.find((v) => v.id === activeVideoId) || courseVideos[0] || null;
  const canWatchActive = Boolean(activeVideo && (isEnrolled || activeVideo.isPreview));

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Top Breadcrumb & Course Hero */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Course Catalog
          </Link>

          <div className="mt-5 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info & Video Player */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
                  {course.track}
                </span>
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700">
                  {course.level}
                </span>
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-slate-700">
                  {course.nodeFocus}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {course.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 font-mono font-semibold text-emerald-800">
                  <Award className="h-3.5 w-3.5" /> {course.score.toFixed(1)} / 5.0 learner score
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Users className="h-3.5 w-3.5 text-slate-400" />
                  {course.enrolledCount.toLocaleString("en-IN")} enrolled
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {course.totalHours} total video
                </span>
                <span>Updated {course.updatedAt}</span>
              </div>

              {/* Video Lecture Stage */}
              <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm">
                <div className="relative aspect-video w-full">
                  {activeVideo?.videoUrl && canWatchActive ? (
                    <video
                      key={activeVideo.id}
                      src={activeVideo.videoUrl}
                      controls
                      className="h-full w-full bg-black object-contain"
                    />
                  ) : (
                    <>
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="h-full w-full object-cover opacity-45"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                        {canWatchActive ? (
                          isPlayingDemo ? (
                            <div className="w-full max-w-lg rounded-xl border border-slate-700 bg-slate-900/95 p-5 text-left">
                              <div className="flex items-center justify-between text-xs text-blue-300 font-mono">
                                <span>LECTURE STREAM · {activeVideo?.topicTag}</span>
                                <span>{activeVideo?.duration}</span>
                              </div>
                              <p className="mt-2 text-base font-bold text-white">
                                {activeVideo?.title}
                              </p>
                              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                                {activeVideo?.summary}
                              </p>
                              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                                <div className="h-full w-2/5 rounded-full bg-blue-500" />
                              </div>
                              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                                <span>Tip: Upload an MP4 in Admin Panel to stream custom video here</span>
                                <button
                                  type="button"
                                  onClick={() => setIsPlayingDemo(false)}
                                  className="font-semibold text-white hover:underline"
                                >
                                  Pause
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setIsPlayingDemo(true)}
                              className="group flex flex-col items-center"
                            >
                              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-transform group-hover:scale-105">
                                <Play className="h-7 w-7 fill-current ml-0.5" />
                              </span>
                              <span className="mt-3 text-sm font-semibold">
                                {activeVideo ? `Play: ${activeVideo.title}` : "Preview Course Overview"}
                              </span>
                            </button>
                          )
                        ) : (
                          <div className="max-w-sm">
                            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-800 text-slate-200">
                              <Lock className="h-5 w-5" />
                            </div>
                            <p className="text-sm font-semibold">
                              Enroll to unlock all {courseVideos.length} lecture modules
                            </p>
                            <button
                              type="button"
                              onClick={() => enrollDirectly(course.id)}
                              className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                            >
                              Unlock Full Course Now
                            </button>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {activeVideo && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-5 py-3 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <FileVideo className="h-4 w-4 text-blue-400" />
                      <span className="font-medium text-white">{activeVideo.title}</span>
                    </div>
                    <span className="font-mono text-slate-400">{activeVideo.duration}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sticky Purchase / Enrollment Card */}
            <div className="lg:col-span-4">
              <div className="sticky top-22 space-y-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  {isEnrolled ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                        <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                        You are enrolled in this course
                      </div>
                      <p className="mt-1 text-xs text-emerald-800">
                        All lecture videos, lab files, and interview prep notes are unlocked.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-3xl font-extrabold text-slate-900">
                          ₹{course.priceInr.toLocaleString("en-IN")}
                        </span>
                        <span className="font-mono text-sm text-slate-400 line-through">
                          ₹{course.originalPriceInr.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-emerald-700 font-medium">
                        Student pricing · Lifetime access &amp; project certificate
                      </p>

                      <div className="mt-5 space-y-2.5">
                        <button
                          type="button"
                          onClick={() => enrollDirectly(course.id)}
                          className="w-full rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                        >
                          Buy Now &amp; Unlock Instantly
                        </button>
                        <button
                          type="button"
                          onClick={() => addToCart(course.id)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                        >
                          <ShoppingBag className="h-4 w-4" /> Add to Course Bag
                        </button>
                      </div>
                    </>
                  )}

                  <div className="mt-6 border-t border-slate-100 pt-5 space-y-3 text-xs text-slate-600">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2">
                        <FileVideo className="h-4 w-4 text-slate-400" /> Uploaded lectures
                      </span>
                      <span className="font-mono font-semibold text-slate-900">
                        {courseVideos.length} videos
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2">
                        <Layers className="h-4 w-4 text-slate-400" /> Target node
                      </span>
                      <span className="font-mono font-semibold text-slate-900">
                        {course.nodeFocus}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2">
                        <Cpu className="h-4 w-4 text-slate-400" /> Tools &amp; flows
                      </span>
                      <span className="font-mono font-semibold text-slate-900">
                        {course.toolsCovered.length} toolchains
                      </span>
                    </div>
                  </div>
                </div>

                {/* Companion Guide Card */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <GuideCompanion
                    variant="laptop"
                    tipLabel="Study Tip"
                    tip="Watch Module 1 first, then book a 1-on-1 mock interview to test your timing & RTL clarity."
                    height={175}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum & Outcomes */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-10">
            {/* Outcomes */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-slate-900">What you will engineer</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {course.outcomes.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Videos / Curriculum */}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  Course Curriculum ({courseVideos.length} Videos)
                </h2>
                <Link
                  href="/admin"
                  className="text-xs font-semibold text-blue-700 hover:underline"
                >
                  + Upload new video in Admin Panel
                </Link>
              </div>

              <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                {courseVideos.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    No videos uploaded for this course yet. Use the Admin Panel to upload lectures.
                  </div>
                ) : (
                  courseVideos.map((vid, idx) => {
                    const unlocked = isEnrolled || vid.isPreview;
                    const selected = activeVideo?.id === vid.id;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => {
                          setActiveVideoId(vid.id);
                          setIsPlayingDemo(false);
                        }}
                        className={`flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors ${
                          selected ? "bg-blue-50/70" : "hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                              unlocked
                                ? "bg-blue-700 text-white"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {unlocked ? <Play className="h-3.5 w-3.5 fill-current" /> : <Lock className="h-3.5 w-3.5" />}
                          </span>
                          <div>
                            <p className="text-[11px] font-medium text-slate-500">
                              {vid.moduleTitle}
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-slate-900">
                              {idx + 1}. {vid.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-600">{vid.summary}</p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="font-mono text-xs font-medium text-slate-700">
                            {vid.duration}
                          </span>
                          {vid.isPreview && !isEnrolled && (
                            <div className="mt-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                              Free Preview
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Description & Instructor */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-slate-900">About this program</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{course.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {course.toolsCovered.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-6">
                <img
                  src={course.instructorAvatar}
                  alt={course.instructorName}
                  className="h-14 w-14 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900">{course.instructorName}</p>
                  <p className="text-xs text-slate-600">{course.instructorRole}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
