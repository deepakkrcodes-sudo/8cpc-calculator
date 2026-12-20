import { taCategories, getCurrentTA, projectTA, formatRupees as rupees } from '@/utils/transportAllowanceEstimate';

const panel = 'rounded-xl border border-gray-200 bg-white p-4 sm:p-5 space-y-3';
const factor = 'rounded-lg bg-indigo-50 px-3 py-2 text-center text-indigo-700';

function RateComparison({ from, to, start, end, label }) {
  const ratio = end / start;
  const exact = Math.abs(ratio * 100 - Math.round(ratio * 100)) < 0.000001;
  return <div className="rounded-lg border border-gray-200 p-3 space-y-2">
    <p className="text-xs font-medium text-gray-600">{label}</p>
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
      <div><p className="text-xs text-gray-500">{from} CPC</p><p className="font-semibold text-gray-800">{rupees(start)}</p></div>
      <span className="text-gray-400" aria-hidden="true">→</span>
      <div><p className="text-xs text-gray-500">{to} CPC</p><p className="font-semibold text-indigo-700">{rupees(end)}</p></div>
    </div>
    <div className={factor}>
      <p className="text-xs">{rupees(end)} ÷ {rupees(start)} {exact ? '=' : '≈'}</p>
      <p className="text-lg font-bold">{ratio.toFixed(2)}×</p>
      <p className="text-xs">{((ratio - 1) * 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })}% increase</p>
    </div>
  </div>;
}

export function HistoricalTAIllustration() {
  const rows = [...taCategories].reverse();
  return <section className="space-y-3">
    <h2 className="text-xl font-semibold text-gray-900">How TA changed between commissions</h2>
    <div className={panel}>
      <h3 className="text-base font-semibold text-gray-800">6th to 7th CPC</h3>
      <p className="text-xs text-gray-600">125% DA at the January 2016 pay transition gives a factor of 1 + 1.25 = 2.25.</p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {rows.map(row => <RateComparison key={row.id} from="6th" to="7th" start={row.sixth[0]} end={getCurrentTA(row.id, 'X')} label={`${row.label} · X Class City`} />)}
      </div>
      <p className="text-xs text-gray-600">The 2.25 ratio is also visible in the corresponding Y & Z rates. This observed relationship is consistent with DA absorption.</p>
    </div>
  </section>;
}

export function ProjectedTAIllustration() {
  const assumedDA = 60;
  const multiplier = 1 + assumedDA / 100;
  return <section className="space-y-3">
    <h2 className="text-xl font-semibold text-gray-900">How the 8th CPC estimate is calculated</h2>
    <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-blue-50 p-4 sm:p-5 space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-white/80 p-3">
          <p className="text-xs text-gray-600">1. Assumed transition DA (as on 1st Jan 2026)</p>
          <p className="mt-1 text-xl font-semibold text-gray-900">{assumedDA}%</p>
        </div>
        <div className="rounded-xl bg-white/80 p-3">
          <p className="text-xs text-gray-600">2. Estimated multiplier</p>
          <p className="mt-1 font-semibold text-indigo-700">1 + {assumedDA}/100 = {multiplier.toFixed(2)}×</p>
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">3. Apply the multiplier by pay category</p>
        {taCategories.map(row => <div key={row.id} className="rounded-xl border border-indigo-100 bg-white p-3 sm:p-4 space-y-3">
          <h3 className="font-semibold text-gray-800">{row.label}</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {['X', 'YZ'].map(city => {
              const base = getCurrentTA(row.id, city);
              const result = projectTA(base, assumedDA);
              return <div key={city} className="rounded-lg bg-gray-50 p-3">
                <p className="text-xs text-gray-600">{city === 'X' ? 'X Class City' : 'Y & Z Class City'}</p>
                <p className="mt-1 font-semibold text-gray-800">{rupees(base)} × {multiplier.toFixed(2)}</p>
                <p className="mt-1 text-xl font-bold text-indigo-700">= {rupees(result.projected)}</p>
                <p className="text-xs text-gray-500">Illustrative monthly TA</p>
              </div>;
            })}
          </div>
        </div>)}
      </div>
      <p className="text-xs text-gray-600">Examples use regular rates and the lower Level 1–2 band. The 60% planning assumption is near the rate preceding the July 2026 DA revision. Final rates and policy depend on government notification.</p>
    </div>
  </section>;
}
