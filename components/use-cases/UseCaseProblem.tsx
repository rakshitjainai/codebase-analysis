import React from "react";
import {
  FileWarning, Table, SearchX, UserX, ShieldAlert, FileSearch, FolderSearch,
  Clock, FileSpreadsheet, ShieldOff, AlertTriangle, FolderOpen, PenTool,
  MailX, Database, FileX, AlertOctagon, CalendarX, BarChart3, Layers,
  type LucideIcon,
} from "lucide-react";
import type { UseCaseProblem } from "@/lib/use-case-data";

const iconMap: Record<string, LucideIcon> = {
  FileWarning, Table, SearchX, UserX, ShieldAlert, FileSearch, FolderSearch,
  Clock, FileSpreadsheet, ShieldOff, AlertTriangle, FolderOpen, PenTool,
  MailX, Database, FileX, AlertOctagon, CalendarX, BarChart3, Layers,
};

interface UseCaseProblemProps {
  problems: UseCaseProblem[];
}

export default function UseCaseProblemSection({ problems }: UseCaseProblemProps) {
  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-50" />

      <div className="container-custom relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="accent-line mx-auto mb-4" />
          <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl font-bold text-[#011E53] mb-3">
            Before vs After
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            See the transformation when you move from manual credential management to Certopus.
          </p>
        </div>

        {/* Before / After columns */}
        <div className="max-w-4xl mx-auto">
          {/* Column headers */}
          <div className="grid grid-cols-[1fr_auto_1fr] gap-0 mb-2 px-4">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-red-400">
                Without Digital Credentials
              </span>
            </div>
            <div className="w-px" />
            <div className="flex items-center gap-2 justify-end">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-500">
                With Certopus
              </span>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>
          </div>

          {/* Problem rows */}
          <div className="relative">
            {/* Center divider line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gray-200 via-gray-300 to-gray-200 -translate-x-1/2 z-0" />

            {problems.map((p, i) => {
              const Icon = iconMap[p.icon] || FileWarning;
              return (
                <div
                  key={i}
                  className="grid grid-cols-[1fr_auto_1fr] gap-0 group"
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                >
                  {/* Before */}
                  <div className="flex items-center justify-end gap-3 py-4 px-4 md:px-6">
                    <p className="text-sm md:text-base text-gray-600 text-right leading-snug">
                      {p.before}
                    </p>
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center border border-red-100 group-hover:bg-red-100 transition-colors">
                      <Icon className="w-4 h-4 text-red-400" />
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="flex items-center justify-center relative z-10">
                    <div className="w-3 h-3 rounded-full bg-white border-2 border-gray-300 group-hover:border-[#FF6E30] group-hover:bg-[#FF6E30] transition-all duration-300" />
                  </div>

                  {/* After */}
                  <div className="flex items-center gap-3 py-4 px-4 md:px-6">
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
                      <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <p className="text-sm md:text-base text-gray-800 font-medium leading-snug">
                      {p.after}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
