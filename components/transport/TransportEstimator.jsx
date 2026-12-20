"use client";

import { useState } from 'react';
import Link from 'next/link';
import { taCategories, taCityOptions, getCurrentTA, projectTA, formatRupees as rupees } from '@/utils/transportAllowanceEstimate';

const fieldClass = 'w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400';

export default function TransportEstimator() {
  const [category, setCategory] = useState('mid');
  const [city, setCity] = useState('X');
  const [da, setDa] = useState('60');
  const [higherLowPay, setHigherLowPay] = useState(false);
  const validDA = da !== '' && Number.isFinite(Number(da)) && Number(da) >= 0 && Number(da) <= 1000;
  const base = getCurrentTA(category, city, higherLowPay);
  const result = validDA ? projectTA(base, da) : null;

  return (
    <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 space-y-4" aria-labelledby="estimator-heading">
      <h2 id="estimator-heading" className="text-lg font-semibold text-gray-800">Estimate your Transport Allowance</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="text-sm text-gray-700">Employee pay category
          <select className={fieldClass} value={category} onChange={e => setCategory(e.target.value)}>
            {taCategories.map(row => <option key={row.id} value={row.id}>{row.label}</option>)}
          </select>
        </label>
        <label className="text-sm text-gray-700">City classification
          <select className={fieldClass} value={city} onChange={e => setCity(e.target.value)}>
            {taCityOptions.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
          </select>
        </label>
        <label className="text-sm text-gray-700">Assumed DA at transition (%)
          <input type="number" min="0" max="1000" step="any" className={fieldClass} value={da} onChange={e => setDa(e.target.value)} />
        </label>
        {category === 'low' && <label className="text-sm text-gray-700">Current basic pay (Level 1–2)
          <select className={fieldClass} value={higherLowPay ? 'high' : 'low'} onChange={e => setHigherLowPay(e.target.value === 'high')}>
            <option value="low">Below ₹24,200</option>
            <option value="high">₹24,200 or above</option>
          </select>
        </label>}
      </div>
      {city.startsWith('PWD_') && <p className="text-xs text-gray-600">
        PwD estimates use double basic TA, with a ₹2,250 minimum for eligible employees.
      </p>}
      {!validDA && <p className="text-sm text-red-700">Enter a DA percentage between 0 and 1,000.</p>}
      <div className="overflow-hidden rounded-2xl border border-indigo-100" aria-live="polite">
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 px-4 py-5 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">Illustrative 8th CPC basic TA</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-indigo-700 sm:text-4xl">
            {result ? rupees(result.projected) : '—'}
          </p>
          <p className="mt-1 text-xs text-gray-600">Per month · Estimate only</p>
        </div>
        <dl className="grid grid-cols-1 divide-y divide-gray-200 bg-white text-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ['7th CPC basic TA', rupees(base)],
            ['Assumed DA', result ? `${result.da}%` : '—'],
            ['Estimated DA absorption', result ? rupees(result.absorption) : '—']
          ].map(([label, value]) => <div key={label} className="flex items-center justify-between gap-2 px-4 py-3 sm:block sm:text-center">
            <dt className="text-xs text-gray-600">{label}</dt>
            <dd className="font-semibold text-gray-800 sm:mt-1">{value}</dd>
          </div>)}
        </dl>
        {result && <p className="border-t border-gray-200 bg-gray-50 px-4 py-2 text-center text-xs text-gray-600">
          {rupees(base)} × (1 + {result.da}/100) = <span className="font-semibold text-indigo-700">{rupees(result.projected)}</span>
        </p>}
      </div>
      <Link href="/" className="text-sm text-indigo-600 font-medium hover:underline">Use this estimated TA in your salary calculator →</Link>
      <p className="text-xs text-gray-500">The link opens the homepage calculator. Enter the estimate in its editable TA field.</p>
    </section>
  );
}
