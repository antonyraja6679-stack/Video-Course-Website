"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Trash2, CheckCircle2, ArrowRight, ShoppingBag } from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";

export function CartDrawer() {
  const { courses, cartCourseIds, isCartOpen, setCartOpen, removeFromCart, checkoutCart } =
    usePlatform();
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isCartOpen) return null;

  const cartCourses = courses.filter((c) => cartCourseIds.includes(c.id));
  const totalInr = cartCourses.reduce((sum, c) => sum + c.priceInr, 0);
  const originalInr = cartCourses.reduce((sum, c) => sum + c.originalPriceInr, 0);
  const savings = Math.max(0, originalInr - totalInr);

  const handleCheckout = () => {
    checkoutCart();
    setCheckedOut(true);
    setTimeout(() => {
      setCheckedOut(false);
      setCartOpen(false);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/35 backdrop-blur-[2px]">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl border-l border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-blue-700" />
            <h2 className="text-base font-bold text-slate-900">Course Bag ({cartCourses.length})</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Enrollment Confirmed</h3>
              <p className="mt-1 text-sm text-slate-600">
                All selected courses are now unlocked in your learning library.
              </p>
            </div>
          ) : cartCourses.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-sm font-medium text-slate-700">Your course bag is empty.</p>
              <p className="mt-1 text-xs text-slate-500 max-w-xs">
                Browse RTL, Physical Design, UVM Verification, or Analog CMOS programs to begin.
              </p>
              <Link
                href="/courses"
                onClick={() => setCartOpen(false)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Explore Catalog <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cartCourses.map((course) => (
                <div
                  key={course.id}
                  className="flex gap-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                >
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-16 w-24 shrink-0 rounded-lg object-cover border border-slate-200"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/courses/${course.id}`}
                      onClick={() => setCartOpen(false)}
                      className="line-clamp-2 text-sm font-semibold text-slate-900 hover:text-blue-700"
                    >
                      {course.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-500">{course.instructorName}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-slate-900">
                        ₹{course.priceInr.toLocaleString("en-IN")}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(course.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartCourses.length > 0 && !checkedOut && (
          <div className="border-t border-slate-200 bg-slate-50 px-6 py-5">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Student scholarship discount</span>
              <span className="font-mono font-semibold text-emerald-700">
                −₹{savings.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Total Payable</span>
              <span className="font-mono text-xl font-bold text-slate-900">
                ₹{totalInr.toLocaleString("en-IN")}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              Complete Enrollment (UPI / Card Demo)
            </button>
            <p className="mt-2 text-center text-[11px] text-slate-500">
              Lifetime lecture access · Verilog & STA lab files included
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
