import React from "react";
import type { UseCaseComparisonRow } from "@/lib/use-case-data";

interface UseCaseComparisonProps {
  rows?: UseCaseComparisonRow[];
}

export default function UseCaseComparison({ rows }: UseCaseComparisonProps) {
  if (!rows || rows.length === 0) return null;

  return (
    <section className="py-16 md:py-20 bg-[#FAFAFA]">
      <div className="container-custom">
        <div className="text-center mb-10">
          <div className="accent-line mx-auto mb-4" />
          <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl font-bold text-[#011E53] mb-3">
            Traditional vs Digital
          </h2>
          <p className="text-gray-500 max-w-md mx-auto text-sm">
            See why organizations are switching to digital credential platforms.
          </p>
        </div>

        <div className="max-w-3xl mx-auto overflow-x-auto">
          <table className="w-full border-collapse" data-aos="fade-up">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-gray-400 font-semibold border-b border-gray-200 w-1/3">
                  Aspect
                </th>
                <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-red-400 font-semibold border-b border-gray-200 w-1/3">
                  Traditional
                </th>
                <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-emerald-500 font-semibold border-b border-gray-200 w-1/3">
                  Digital Credential Platform
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className={`${
                    i % 2 === 0 ? "bg-white" : "bg-transparent"
                  } hover:bg-[#FF6E30]/[0.02] transition-colors`}
                >
                  <td className="py-3.5 px-4 text-sm font-medium text-[#011E53] border-b border-gray-100">
                    {row.aspect}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-gray-500 border-b border-gray-100">
                    {row.traditional}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-[#011E53] font-medium border-b border-gray-100">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                      {row.digital}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
