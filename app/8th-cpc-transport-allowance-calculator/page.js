import Link from 'next/link';
import TransportEstimator from '@/components/transport/TransportEstimator';
import { HistoricalTAIllustration, ProjectedTAIllustration } from '@/components/transport/TransportHistoryIllustration';
import { taCategories, taCityOptions, getCurrentTA, projectTA, formatRupees as rupees } from '@/utils/transportAllowanceEstimate';

const url = 'https://8cpccalculator.com/8th-cpc-transport-allowance-calculator';
export const metadata = {
  title: '8th CPC Transport Allowance Calculator – Expected TA Rates',
  description: 'Estimate 8th CPC Transport Allowance with adjustable DA assumptions and compare official 5th, 6th and 7th CPC basic TA rates.',
  alternates: { canonical: url },
  openGraph: { title: '8th CPC Transport Allowance Calculator', url, description: 'Compare historical TA rates and explore illustrative 8th CPC estimates.' }
};

const faqs = [
  ['What is Transport Allowance under the 8th CPC?', 'It is the potential allowance for commuting between home and the workplace. The final 8th CPC rates and eligibility will depend on government decisions.'],
  ['How is 8th CPC TA estimated here?', 'The calculator multiplies the 7th CPC basic TA by one plus the assumed DA percentage divided by 100.'],
  ['What is the expected TA for Level 3–8 employees?', 'At the default 60% assumption, the estimate is ₹5,760 for X Class City and ₹2,880 for Y & Z Class City. These are illustrative amounts.'],
  ['Does DA merge into TA after every Pay Commission?', 'The 6th and 7th CPC basic rates show a 2.25 ratio in corresponding bands, consistent with the 125% DA at the pay transition. Future revisions can follow different rules.'],
  ['What were the 5th, 6th and 7th CPC TA rates?', 'The table below compares basic monthly rates by the original pay categories. The 6th and 7th CPC orders also provide for DA on TA.'],
  ['Does TA vary by city?', 'Yes. X Class City and Y & Z Class City have different rates in this calculator. The notified TA city list is separate from the HRA city classification.'],
  ['How is TA estimated for eligible PwD employees?', 'Select the PwD option for the applicable city class. The 7th CPC order provides double the normal basic TA, subject to a ₹2,250 minimum and eligibility conditions. The projection then applies the assumed DA once.'],
  ['Will the 8th CPC increase TA automatically?', 'Any revised entitlement depends on the government notification and its effective date.'],
  ['Are these projected rates officially approved?', 'No. These figures are planning estimates using a user-selected DA assumption.'],
  ['Can I change the DA assumption?', 'Yes. Enter a different non-negative percentage in the calculator to update the estimate and absorption amount immediately.']
];

const sources = [
  ['5th CPC TA order · 3 October 1997', 'https://www.doe.gov.in/files/circulars_document/MX_M452N_20190726_185013.pdf'],
  ['6th CPC TA order · 29 August 2008 (government copy)', 'https://financialservices.gov.in/beta/sites/default/files/F.No_.%20352007-SCT%28B%29.pdf#page=4'],
  ['7th CPC TA order · 7 July 2017', 'https://doe.gov.in/files/circulars_document/TPTA_Eng_1.pdf'],
  ['Level 1–2 amendment · 2 August 2017', 'https://www.dda.gov.in/sites/default/files/Accounts/F%26E%20Circular%20No.%2017_201717.pdf#page=5'],
  ['7th CPC report · DA and TA recommendations', 'https://doe.gov.in/files/cenetral-pay_document/7cpc_report_eng.pdf'],
  ['PIB · July 2026 DA revision', 'https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2329485&lang=2&reg=48'],
  ['Revised pay rules explanatory memorandum · 125% DA', 'https://doe.gov.in/files/pay_related_matters_documents/7thCPC_Implementation_payfixation_Arrears2972016_0.pdf']
];

function Table({ children, label }) {
  return <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={label}>
    <table className="w-full text-sm text-left border-collapse whitespace-nowrap">{children}</table>
  </div>;
}

const th = 'px-3 py-2 bg-gray-100 text-gray-700 font-semibold border border-gray-200';
const td = 'px-3 py-2 border border-gray-200';
const groupedTh = 'px-3 py-2 border border-gray-200 font-semibold';
const cpcColumns = [
  { name: '5th CPC', header: 'bg-indigo-100 text-indigo-900', sub: 'bg-indigo-50 text-indigo-800', cell: 'bg-indigo-50/30' },
  { name: '6th CPC', header: 'bg-blue-100 text-blue-900', sub: 'bg-blue-50 text-blue-800', cell: 'bg-blue-50/30' },
  { name: '7th CPC', header: 'bg-emerald-100 text-emerald-900', sub: 'bg-emerald-50 text-emerald-800', cell: 'bg-emerald-50/30' }
];

export default function Page() {
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://8cpccalculator.com' },
      { '@type': 'ListItem', position: 2, name: 'Transport Allowance Calculator', item: url }
    ]
  };
  const application = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: '8th CPC Transport Allowance Calculator', url,
    applicationCategory: 'FinanceApplication', operatingSystem: 'All',
    description: 'Illustrative transport allowance estimates using adjustable DA assumptions.'
  };
  return <article className="max-w-5xl mx-auto px-2 sm:px-4 py-6 space-y-5">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(application) }} />
    <nav aria-label="Breadcrumb" className="text-xs text-gray-500">
      <Link href="/" className="text-indigo-600 hover:underline">Home</Link> / Transport Allowance Calculator
    </nav>
    <header className="text-center space-y-3">
      <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
        <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">8th CPC Transport Allowance Calculator</span>
      </h1>
      <p className="text-sm text-gray-600 max-w-3xl mx-auto">Explore possible 8th CPC TA using existing 7th CPC rates and historical revision patterns. Actual rates will depend on the final recommendations and government notification.</p>
      <p className="text-xs text-gray-500">8th CPC TA rates: Awaiting official notification</p>
      <div className="mx-auto h-[2px] w-40 md:w-56 bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500 rounded-full opacity-80" />
    </header>
    <TransportEstimator />
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 sm:p-6 space-y-6 text-sm text-gray-700 leading-relaxed">
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Historical TA rates under the 5th, 6th and 7th CPC</h2>
        <p>Monthly basic rates in rupees. The rows give broad comparisons across different pay systems. The 5th CPC used pay scales, the 6th used grade pay and pay bands, and the 7th uses pay levels.</p>
        <p>X and Y & Z are comparison labels here. The historical orders used A-1/A or listed higher-TA cities and remaining locations. Check the relevant TA city list for eligibility.</p>
        <Table label="Historical transport allowance rates">
          <thead>
            <tr>
              <th rowSpan={2} scope="col" className={th}>Category</th>
              {cpcColumns.map(cpc => <th key={cpc.name} colSpan={2} scope="colgroup"
                className={`${groupedTh} ${cpc.header} text-center`}>{cpc.name}</th>)}
            </tr>
            <tr>
              {cpcColumns.flatMap(cpc => ['X City', 'Y & Z City'].map(city =>
                <th key={cpc.name + city} scope="col" className={`${groupedTh} ${cpc.sub} text-center text-xs`}>{city}</th>
              ))}
            </tr>
          </thead>
          <tbody>{[...taCategories].reverse().map(row => <tr key={row.id}>
            <th scope="row" className={td}>{row.label}</th>
            {[...row.fifth, ...row.sixth, getCurrentTA(row.id, 'X'), getCurrentTA(row.id, 'YZ')].map((v, i) =>
              <td className={`${td} ${cpcColumns[Math.floor(i / 2)].cell} text-center font-medium`} key={i}>{rupees(v)}</td>
            )}
          </tr>)}</tbody>
        </Table>
        <ul className="list-disc pl-5 space-y-1">
          {[...taCategories].reverse().map(row => <li key={row.id}><strong>{row.label} comparison.</strong> 5th scale {row.scale}. 6th category {row.sixthScale}.</li>)}
        </ul>
        <p>The 5th CPC order took effect on 1 August 1997. The 6th CPC order took effect on 1 September 2008 and added DA on TA. The 7th CPC order continued DA on TA from 1 July 2017.</p>
        <p>For Levels 1–2 drawing basic pay of ₹24,200 or more, the August 2017 amendment sets ₹3,600 for X Class City and ₹1,800 for Y & Z Class City in this comparison. The table shows the ordinary lower rates for that row.</p>
      </section>
      <HistoricalTAIllustration />
      <ProjectedTAIllustration />
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">8th CPC TA projection table</h2>
        <p>Illustrative monthly basic TA at three assumed DA rates.</p>
        <Table label="Illustrative transport allowance projections">
          <thead><tr>{['Pay category', 'City', '7th basic', '50% DA', '60% DA', '70% DA'].map(x => <th className={th} scope="col" key={x}>{x}</th>)}</tr></thead>
          <tbody>{taCategories.flatMap(row => taCityOptions.map(city => {
            const base = getCurrentTA(row.id, city.id);
            return <tr key={row.id + city.id}>
              <th scope="row" className={td}>{row.label}</th><td className={td}>{city.label}</td>
              {[base, ...[50, 60, 70].map(da => projectTA(base, da).projected)].map((v, i) => <td className={td} key={i}>{rupees(v)}</td>)}
            </tr>;
          }))}</tbody>
        </Table>
        <p>For the Level 1–2 pay threshold, select the higher basic-pay option in the estimator.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Important considerations</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>TA depends on pay category and the applicable TA city list.</li>
          <li>Existing 7th CPC TA is linked to DA. Historical revisions provide a reference for planning.</li>
          <li>Final 8th CPC rates and eligibility may differ from these projections.</li>
          <li>Government transport, official car options and PwD provisions can affect entitlement. Check the applicable orders for special rates, minimums and conditions.</li>
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Frequently asked questions</h2>
        {faqs.map(([q, a]) => <div key={q}><h3 className="font-semibold">{q}</h3><p>{a}</p></div>)}
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Sources and references</h2>
        <ul className="list-disc pl-5 space-y-1">{sources.map(([label, href]) => <li key={href}><a href={href} className="text-indigo-600 hover:underline">{label}</a></li>)}</ul>
        <Link href="/" className="text-indigo-600 hover:underline">8th CPC Salary Calculator →</Link>
      </section>
    </div>
  </article>;
}
