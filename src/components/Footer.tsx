import React from "react";
import Link from "next/link";
import { ArkaLogo } from "./ArkaLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <ArkaLogo />
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Bengaluru-built semiconductor engineering academy training India&apos;s next generation
              of RTL, Physical Design, Verification, Analog, and Fab engineers.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Learning Tracks
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link href="/courses" className="hover:text-blue-700">RTL &amp; SystemVerilog</Link></li>
              <li><Link href="/courses" className="hover:text-blue-700">Physical Design &amp; STA</Link></li>
              <li><Link href="/courses" className="hover:text-blue-700">UVM Functional Verification</Link></li>
              <li><Link href="/courses" className="hover:text-blue-700">CMOS Analog &amp; Fab/OSAT</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Platform
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link href="/interviews" className="hover:text-blue-700">Live Technical Interviews</Link></li>
              <li><Link href="/trends" className="hover:text-blue-700">Semiconductor Industry Trends</Link></li>
              <li><Link href="/admin" className="hover:text-blue-700">Admin Studio &amp; Uploads</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Headquarters
            </h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              ArkaSemi Technologies Pvt. Ltd.
              <br />
              HSR Layout Sector 2, Bengaluru 560102
              <br />
              <span className="font-mono text-xs text-slate-500">admissions@arkasemi.in</span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} ArkaSemi Technologies Pvt. Ltd. All rights reserved.</p>
          <p className="font-mono">Built for India&apos;s Silicon Workforce</p>
        </div>
      </div>
    </footer>
  );
}
