"use client";

import { useMemo, useState } from "react";
import { payMatrix } from "@/data/payMatrix";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const exampleLevels = ["L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8", "L9", "L10"];

export function ProposedPayTable() {
  return <div className="overflow-x-auto rounded-xl border border-gray-200"><p className="px-3 py-2 text-xs text-indigo-700 sm:hidden">Swipe horizontally to see the full illustration →</p><table className="min-w-[500px] w-full text-right text-xs sm:text-sm"><thead className="bg-indigo-50 text-gray-800"><tr>{["Existing pay level", "Existing minimum basic", "Proposed multiplier", "Illustrative proposed basic"].map((label) => <th key={label} scope="col" className="px-3 py-3 font-semibold first:text-left">{label}</th>)}</tr></thead><tbody>{exampleLevels.map((level) => { const basic = payMatrix[level][0]; const proposed = Math.round(basic * 3.833); return <tr key={level} className="border-t border-gray-100 even:bg-gray-50"><th scope="row" className="px-3 py-2.5 text-left font-semibold">Level {level.slice(1)}</th><td className="px-3 py-2.5 tabular-nums">₹{inr.format(basic)}</td><td className="px-3 py-2.5">3.833</td><td className="px-3 py-2.5 font-medium tabular-nums">₹{inr.format(proposed)}</td></tr>; })}</tbody></table></div>;
}

export default function NCJCMCalculator() {
  const [basic, setBasic] = useState(18000);
  const [da, setDa] = useState(60);
  const values = useMemo(() => {
    const daAmount = basic * da / 100;
    const basicWithDa = basic + daAmount;
    const proposed = Math.round(basic * 3.833);
    return { daAmount, basicWithDa, proposed, difference: proposed - basicWithDa, multiple: basicWithDa ? proposed / basicWithDa : 0 };
  }, [basic, da]);

  return <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 sm:p-5">
    <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">Isolated illustration · Proposed multiplier 3.833</p>
    <h3 className="mt-1 text-lg font-semibold text-gray-900">What would 3.833 mean for your basic pay?</h3>
    <p className="mt-1 text-xs leading-relaxed text-gray-600">Edit current basic pay and assumed DA. The DA figure is only an illustration and is not a confirmed 8th CPC rate.</p>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      <label className="space-y-1 text-xs font-medium text-gray-700"><span>Current 7th CPC basic pay (₹)</span><input aria-label="Current 7th CPC basic pay" type="number" min="1" max="10000000" value={basic} onChange={(event) => setBasic(Math.min(10000000, Math.max(1, Number(event.target.value) || 1)))} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900" /></label>
      <label className="space-y-1 text-xs font-medium text-gray-700"><span>Illustrative DA (%)</span><input aria-label="Illustrative DA percentage" type="number" min="0" max="200" step="0.1" value={da} onChange={(event) => setDa(Math.min(200, Math.max(0, Number(event.target.value) || 0)))} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900" /></label>
    </div>
    <div className="mt-4 grid gap-2 sm:grid-cols-2">
      {[["A · Current basic pay", `₹${inr.format(basic)}`], ["B · Illustrative DA amount", `₹${inr.format(values.daAmount)}`], ["C · Basic + assumed DA", `₹${inr.format(values.basicWithDa)}`], ["D · Proposed basic at 3.833", `₹${inr.format(values.proposed)}`], ["E · Difference over basic + DA", `₹${inr.format(values.difference)}`], ["F · Proposed basic ÷ basic + DA", `${values.multiple.toFixed(2)}×`]].map(([label, value]) => <div key={label} className="rounded-lg border border-white bg-white p-3"><p className="text-xs text-gray-500">{label}</p><p aria-live="polite" className="mt-1 text-sm font-semibold tabular-nums text-gray-900">{value}</p></div>)}
    </div>
    <p className="mt-3 text-xs leading-relaxed text-gray-600">This is a mathematical illustration of the proposed multiplier, not an official 8th CPC salary calculator. Final pay fixation, DA treatment, allowances and the revised matrix have not been approved. The difference shown is not guaranteed salary or take-home pay.</p>
  </div>;
}
