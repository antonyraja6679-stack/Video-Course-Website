"use client";

import React from "react";
import Link from "next/link";
import { Clock, Users, CheckCircle2, ShoppingBag, ArrowUpRight, Award } from "lucide-react";
import { Course } from "@/types";
import { usePlatform } from "@/context/PlatformContext";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { addToCart, enrolledCourseIds, cartCourseIds } = usePlatform();
  const isEnrolled = enrolledCourseIds.includes(course.id);
  const inCart = cartCourseIds.includes(course.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-md">
      {/* Thumbnail */}
      <Link href={`/courses/${course.id}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-slate-900 shadow-xs backdrop-blur-xs">
            {course.track}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 rounded-md bg-slate-950/85 px-2 py-0.5 font-mono text-[11px] font-medium text-white">
          {course.nodeFocus}
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-medium text-slate-700">{course.level}</span>
          {/* Numeric score badge without any star icon */}
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
            <Award className="h-3 w-3" />
            {course.score.toFixed(1)} / 5.0
          </span>
        </div>

        <Link href={`/courses/${course.id}`} className="mt-2.5 block">
          <h3 className="line-clamp-2 text-[17px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
            {course.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {course.subtitle}
        </p>

        {/* Instructor */}
        <div className="mt-4 flex items-center gap-2.5">
          <img
            src={course.instructorAvatar}
            alt={course.instructorName}
            className="h-7 w-7 rounded-full object-cover border border-slate-200"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-800">{course.instructorName}</p>
            <p className="truncate text-[11px] text-slate-500">{course.instructorRole}</p>
          </div>
        </div>

        {/* Meta strip */}
        <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 font-mono">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {course.totalHours}
          </span>
          <span className="inline-flex items-center gap-1 font-mono">
            <Users className="h-3.5 w-3.5 text-slate-400" />
            {course.enrolledCount.toLocaleString("en-IN")}
          </span>
        </div>

        {/* Price & Action */}
        <div className="mt-4 flex items-center justify-between gap-3 pt-1">
          <div>
            <span className="font-mono text-lg font-bold text-slate-900">
              ₹{course.priceInr.toLocaleString("en-IN")}
            </span>
            <span className="ml-2 font-mono text-xs text-slate-400 line-through">
              ₹{course.originalPriceInr.toLocaleString("en-IN")}
            </span>
          </div>

          {isEnrolled ? (
            <Link
              href={`/courses/${course.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Continue
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(course.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                inCart
                  ? "bg-slate-900 text-white hover:bg-slate-800"
                  : "bg-blue-700 text-white hover:bg-blue-800"
              }`}
            >
              {inCart ? (
                <>
                  In Bag <ArrowUpRight className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" /> Add
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
