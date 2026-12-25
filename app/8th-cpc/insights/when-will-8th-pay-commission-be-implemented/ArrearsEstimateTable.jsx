"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Calculator, Layers3 } from "lucide-react";
import { payMatrix } from "@/data/payMatrix";
import { calculateArrear } from "@/utils/arrearEngine";
import { generatePeriods } from "@/utils/arrearPeriodGenerator";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const fitmentOptions = ["1.92", "2.00", "2.28", "2.57", "3.00", "3.83"];
const implementationOptions = [
  { value: "Jan 2027", label: "1 January 2027 · 12 months" },
  { value: "July 2027", label: "1 July 2027 · 18 months" },
  { value: "Jan 2028", label: "1 January 2028 · 24 months" },
  { value: "July 2028", label: "1 July 2028 · 30 months" },
  { value: "Jan 2029", label: "1 January 2029 · 36 months" }
];

export default function ArrearsEstimateTable() {
  const [fitmentFactor, setFitmentFactor] = useState("2.00");
  const [implementationPeriod, setImplementationPeriod] = useState("Jan 2028");
  const eligiblePeriods = generatePeriods(implementationPeriod);
  const months = eligiblePeriods.length * 6;

  const rows = useMemo(() => Object.entries(payMatrix).map(([level, cells]) => {
    const result = calculateArrear({
      level,
      basic: cells[0],
      fitmentFactor: Number(fitmentFactor),
      implementationPeriod,
      daRates: Array(eligiblePeriods.length).fill(2),
      hra7Percent: 30,
      tptaType: "HIGHER",
      incrementDate: "Jan 2026",
      joiningType: "before",
      joiningDate: "",
      promotion: { applicable: false },
      pensionSystem: "NPS",
      gpfMonthly: 0,
      incomeTaxOverride: null
    });
    const total = result.totalNetArrear;
    const firstShare = Math.round(total * 0.4);
    return {
      level: level.replace("L", ""),
      basic: cells[0],
      total,
      firstShare,
      secondShare: total - firstShare
    };
  }), [fitmentFactor, implementationPeriod, eligiblePeriods.length]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 to-white p-4 sm:grid-cols-2 sm:p-5">
        <label className="space-y-1.5 text-xs font-semibold text-gray-700">
          <span className="flex items-center gap-2"><Layers3 size={15} className="text-indigo-600" aria-hidden="true" />Fitment factor scenario</span>
          <select aria-label="Fitment factor scenario" value={fitmentFactor} onChange={(event) => setFitmentFactor(event.target.value)} className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100">
            {fitmentOptions.map((factor) => <option key={factor} value={factor}>{factor === "2.00" ? "2.00 · Default illustration" : factor}</option>)}
          </select>
          <span className="block text-[11px] font-normal leading-relaxed text-gray-500">Choose a scenario to compare. None is an approved 8th CPC factor.</span>
        </label>
        <label className="space-y-1.5 text-xs font-semibold text-gray-700">
          <span className="flex items-center gap-2"><CalendarDays size={15} className="text-indigo-600" aria-hidden="true" />Illustrative implementation date</span>
          <select aria-label="Illustrative implementation date" value={implementationPeriod} onChange={(event) => setImplementationPeriod(event.target.value)} className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100">
            {implementationOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
          <span className="block text-[11px] font-normal leading-relaxed text-gray-500">Default: 1 January 2028, 24 months after the assumed 1 January 2026 effective date.</span>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs text-gray-600">
        <Calculator size={15} className="text-indigo-600" aria-hidden="true" />
        <span>Calculated with the site’s arrears engine</span>
        <span className="rounded-full bg-white px-2 py-1 font-semibold text-gray-700 shadow-sm">{fitmentFactor} fitment</span>
        <span className="rounded-full bg-white px-2 py-1 font-semibold text-gray-700 shadow-sm">{months} months</span>
      </div>

      <p className="text-xs leading-relaxed text-gray-600">Each estimate uses index-1 pay for the selected level, the selected fitment scenario, the site calculator’s default 2-point DA increase per half-year, NPS, and the January increment cycle. It assumes no promotion. The table shows the engine’s estimated net arrears and an illustrative 40:60 split. The split and payment years are not announced government policy.</p>

      <div className="hidden overflow-hidden rounded-2xl border border-gray-200 shadow-sm md:block">
        <table className="w-full border-collapse text-right text-sm">
          <thead className="bg-indigo-50 text-gray-800">
            <tr>
              <th scope="col" className="border-b border-indigo-100 px-3 py-3 text-left font-semibold">Pay level</th>
              <th scope="col" className="border-b border-indigo-100 px-3 py-3 font-semibold">Index-1 basic</th>
              <th scope="col" className="border-b border-indigo-100 px-3 py-3 font-semibold">Estimated net arrears<br /><span className="text-[11px] font-normal">{months} months</span></th>
              <th scope="col" className="border-b border-indigo-100 px-3 py-3 font-semibold"><span className="block">40% share</span><span className="text-[11px] font-normal">FY 2027–28</span></th>
              <th scope="col" className="border-b border-indigo-100 px-3 py-3 font-semibold"><span className="block">60% share</span><span className="text-[11px] font-normal">FY 2028–29</span></th>
            </tr>
          </thead>
          <tbody>{rows.map((row) => <tr key={row.level} className="border-t border-gray-100 even:bg-gray-50">
            <th scope="row" className="px-3 py-3 text-left font-semibold text-gray-900">Level {row.level}</th>
            <td className="px-3 py-3 tabular-nums">₹{inr.format(row.basic)}</td>
            <td className="px-3 py-3 font-semibold tabular-nums text-gray-900">₹{inr.format(row.total)}</td>
            <td className="px-3 py-3 tabular-nums text-indigo-700">₹{inr.format(row.firstShare)}</td>
            <td className="px-3 py-3 tabular-nums text-blue-700">₹{inr.format(row.secondShare)}</td>
          </tr>)}</tbody>
        </table>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 md:hidden">
        {rows.map((row) => <article key={row.level} className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-2"><h3 className="text-sm font-bold text-gray-900">Level {row.level}</h3><span className="text-xs text-gray-500">Index-1 ₹{inr.format(row.basic)}</span></div>
          <div className="mt-2"><p className="text-[11px] font-medium text-gray-500">Estimated net arrears · {months} months</p><p className="text-lg font-bold tabular-nums text-gray-950">₹{inr.format(row.total)}</p></div>
          <div className="mt-2 grid grid-cols-2 gap-2"><div className="rounded-lg bg-indigo-50 p-2"><p className="text-[10px] font-semibold text-indigo-700">40% · FY 2027–28</p><p className="mt-0.5 text-xs font-bold tabular-nums text-gray-900">₹{inr.format(row.firstShare)}</p></div><div className="rounded-lg bg-blue-50 p-2"><p className="text-[10px] font-semibold text-blue-700">60% · FY 2028–29</p><p className="mt-0.5 text-xs font-bold tabular-nums text-gray-900">₹{inr.format(row.secondShare)}</p></div></div>
        </article>)}
      </div>

      <p className="text-xs leading-relaxed text-gray-600">These are planning illustrations, not personal entitlements. Your pay cell, promotion, allowance treatment, DA orders, tax, pension choice and final government rules can change the result.</p>
      <Link href="/8th-cpc-arrear-calculator" className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:w-auto">
        Open the full 8th CPC arrears calculator <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}
