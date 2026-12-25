"use client";

import { useMemo, useState } from "react";
import { payMatrix } from "@/data/payMatrix";

const currency = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const selectedLevels = ["L1", "L4", "L6", "L10", "L12", "L13", "L18"];

export function SalaryImpactTable() {
  const rows = selectedLevels.map((level) => {
    const basic = payMatrix[level][0];
    const withDa = Math.round(basic * 1.6);
    const revised = Math.round(basic * 1.83);
    return { level: level.slice(1), basic, withDa, revised, difference: revised - withDa };
  });

  return <div className="overflow-x-auto rounded-xl border border-gray-200">
    <p className="px-3 py-2 text-xs text-indigo-700 sm:hidden">Swipe horizontally to view all figures →</p>
    <table className="min-w-[620px] w-full text-right text-xs sm:text-sm">
      <thead className="bg-indigo-50 text-gray-800"><tr>{["Example", "Existing basic", "Basic + 60% DA", "Revised basic at 1.83", "Difference"].map((label) => <th key={label} scope="col" className="px-3 py-3 font-semibold first:text-left">{label}</th>)}</tr></thead>
      <tbody>{rows.map((row) => <tr key={row.level} className="border-t border-gray-100 even:bg-gray-50"><th scope="row" className="px-3 py-2.5 text-left font-semibold">Level {row.level}, index 1</th>{[row.basic, row.withDa, row.revised, row.difference].map((value, index) => <td key={index} className="px-3 py-2.5 tabular-nums">₹{currency.format(value)}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export default function FitmentIllustrations() {
  const [basic, setBasic] = useState(50000);
  const [da, setDa] = useState(60);
  const [realIncrease, setRealIncrease] = useState(14);
  const values = useMemo(() => {
    const factor = (1 + da / 100) * (1 + realIncrease / 100);
    const currentWithDa = basic * (1 + da / 100);
    const revised = basic * factor;
    return { factor, currentWithDa, revised, additional: revised - currentWithDa };
  }, [basic, da, realIncrease]);

  return <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 sm:p-5">
    <h3 className="font-semibold text-gray-900">Try the fitment maths</h3>
    <p className="mt-1 text-xs leading-relaxed text-gray-600">A separate illustration using the stated formula. Changing the assumptions updates the outputs below.</p>
    <div className="mt-4 grid gap-3 sm:grid-cols-3">
      <label className="space-y-1 text-xs font-medium text-gray-700"><span>Current basic pay (₹)</span><input aria-label="Current basic pay" type="number" min="1" max="10000000" value={basic} onChange={(e) => setBasic(Math.max(1, Math.min(10000000, Number(e.target.value) || 1)))} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm" /></label>
      <label className="space-y-1 text-xs font-medium text-gray-700"><span>Assumed DA (%)</span><input aria-label="Assumed DA percentage" type="number" min="0" max="200" step="0.1" value={da} onChange={(e) => setDa(Math.max(0, Math.min(200, Number(e.target.value) || 0)))} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm" /></label>
      <label className="space-y-1 text-xs font-medium text-gray-700"><span>Real increase (%)</span><input aria-label="Additional real increase percentage" type="number" min="0" max="100" step="0.1" value={realIncrease} onChange={(e) => setRealIncrease(Math.max(0, Math.min(100, Number(e.target.value) || 0)))} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm" /></label>
    </div>
    <div className="mt-4 grid gap-2 sm:grid-cols-2">
      {[["Calculated fitment factor", `${values.factor.toFixed(3)} (approximately ${values.factor.toFixed(2)})`], ["Existing basic + assumed DA", `₹${currency.format(values.currentWithDa)}`], ["Illustrative revised basic", `₹${currency.format(values.revised)}`], ["Difference after DA absorption", `₹${currency.format(values.additional)}`]].map(([label, value]) => <div key={label} className="rounded-lg border border-white bg-white p-3"><p className="text-xs text-gray-500">{label}</p><p aria-live="polite" className="mt-1 text-sm font-semibold tabular-nums text-gray-900">{value}</p></div>)}
    </div>
  </div>;
}
