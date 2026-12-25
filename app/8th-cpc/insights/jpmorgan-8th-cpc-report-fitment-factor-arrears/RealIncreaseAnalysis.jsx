import Link from "next/link";

const sources = {
  cpc7: "https://doe.gov.in/files/cenetral-pay_document/7cpc_report_eng.pdf",
  budget: "https://prsindia.org/budgets/parliament/union-budget-2026-27-analysis",
  da: "https://www.pmindia.gov.in/en/news_updates/cabinet-approves-dearness-allowance-to-central-government-employees-and-dearness-relief-to-pensioners/",
  icra: "https://www.icra.in/Research/ViewResearchReport/8th-cpc-could-impose-cost-of-0-4-0-6-of-gdp-in-fy2028-dip-in-subsidy-bill-expenditure-compression-may-help-contain-fiscal-deficit-at-4-4-4-5/7248",
  hces: "https://www.mospi.gov.in/sites/default/files/publication_reports/HCES%20FactSheet%202023-24.pdf",
  ncjcm: "https://www.staffnews.in/wp-content/uploads/2026/04/Pay-Matters-NC-JCM-Memo-to-8th-CPC.pdf#page=3",
  terms: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2183290&lang=2&reg=3",
  morgan: "https://www.livemint.com/money/personal-finance/8th-pay-commission-may-push-centres-salary-and-pension-bill-up-10-20-costing-up-to-1-of-gdp-morgan-stanley-11797949529647.html"
};

function Source({ href, children }) {
  return <a href={href} target="_blank" rel="noreferrer" className="font-medium text-indigo-700 underline decoration-indigo-200 underline-offset-2 hover:decoration-indigo-700">{children}</a>;
}

function Evidence({ title, figure, children }) {
  return <div className="rounded-xl border border-gray-200 bg-white p-3.5 sm:p-4">
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"><h4 className="text-sm font-semibold text-gray-950">{title}</h4>{figure && <span className="shrink-0 text-xs font-bold tabular-nums text-indigo-700">{figure}</span>}</div>
    <div className="mt-1.5 text-xs leading-relaxed text-gray-700 sm:text-sm">{children}</div>
  </div>;
}

const historical = [
  { label: "5th CPC", value: 31, display: "31%", tone: "bg-sky-500" },
  { label: "6th CPC", value: 54, display: "54%", tone: "bg-sky-600" },
  { label: "7th CPC", value: 14.3, display: "14.3%", tone: "bg-indigo-500" },
  { label: "JPMorgan assumption", value: 14, display: "~14%", tone: "bg-slate-500" }
];

function HistoricalChart() {
  return <figure className="rounded-2xl border border-gray-200 bg-slate-50 p-4 sm:p-5" role="img" aria-label="Historical real increases after DA neutralisation: 5th CPC 31 percent, 6th CPC 54 percent, 7th CPC 14.3 percent, compared with JPMorgan's approximately 14 percent assumption">
    <div className="flex flex-wrap items-start justify-between gap-2"><div><p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Historical comparison</p><h4 className="mt-1 text-base font-semibold text-gray-950">14% is close to the 7th CPC, not the only precedent</h4></div><span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-gray-600">Scale: 0–60%</span></div>
    <div className="mt-4 space-y-3">{historical.map((item) => <div key={item.label} className="grid grid-cols-[112px_minmax(0,1fr)_46px] items-center gap-2 text-xs sm:grid-cols-[150px_minmax(0,1fr)_52px] sm:gap-3"><span className={`font-medium ${item.label.startsWith("JPMorgan") ? "text-gray-600" : "text-gray-800"}`}>{item.label}</span><div className="h-3 overflow-hidden rounded-full bg-white ring-1 ring-gray-200"><div className={`h-full rounded-full ${item.tone}`} style={{ width: `${(item.value / 60) * 100}%` }} /></div><strong className="text-right tabular-nums text-gray-900">{item.display}</strong></div>)}</div>
    <figcaption className="mt-3 text-[11px] leading-relaxed text-gray-600">The first three figures are historical real increases reported in the 7th CPC report’s comparison table; the last is JPMorgan’s model assumption. These are increases after DA neutralisation, not headline fitment multipliers or take-home salary changes. Methods and economic conditions vary across commissions, so the bars are useful context rather than a like-for-like forecast.</figcaption>
  </figure>;
}

function FiscalSnapshot() {
  const metrics = [
    ["₹53.47 lakh cr", "Total Union expenditure", "Budget estimate · FY 2026–27"],
    ["4.3% of GDP", "Fiscal-deficit target", "Budget estimate · FY 2026–27"],
    ["55.6% of GDP", "Outstanding liabilities", "Budget estimate · FY 2026–27"],
    ["₹8.4 lakh cr", "Salary + pension bill", "ICRA estimate · FY 2026–27"],
    ["0.4–0.6% of GDP", "8th CPC gross impact", "ICRA scenario · FY 2027–28"]
  ];
  return <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
    <div className="border-b border-gray-100 px-4 py-3"><p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Fiscal snapshot</p><h4 className="mt-0.5 text-sm font-semibold text-gray-950">Some room to absorb a revision, alongside real constraints</h4></div>
    <div className="grid grid-cols-2 divide-x divide-y divide-gray-100 sm:grid-cols-3 lg:grid-cols-5">{metrics.map(([value, label, period]) => <div key={label} className="min-w-0 p-3"><p className="text-sm font-bold leading-tight tabular-nums text-gray-900 sm:text-base">{value}</p><p className="mt-1 text-[11px] font-medium leading-tight text-gray-700">{label}</p><p className="mt-1 text-[10px] leading-tight text-gray-500">{period}</p></div>)}</div>
    <p className="border-t border-gray-100 px-4 py-2.5 text-[11px] leading-relaxed text-gray-600">Budget figures are estimates, not final accounts. ICRA’s 0.4–0.6% scenario assumes a 30–40% increase in the combined salary-and-pension bill; that is not an individual employee pay increase.</p>
  </div>;
}

function ConsumptionBars() {
  return <figure className="rounded-xl border border-gray-200 bg-white p-4" role="img" aria-label="Household consumption expenditure shares in 2023-24: rural food 47.04 percent and non-food 52.96 percent; urban food 39.68 percent and non-food 60.32 percent">
    <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="text-sm font-semibold text-gray-950">What households spend beyond food</h4><span className="text-[10px] text-gray-500">HCES 2023–24</span></div>
    <div className="mt-3 space-y-3">{[
      ["Rural", "₹4,122", 47.04, 52.96],
      ["Urban", "₹6,996", 39.68, 60.32]
    ].map(([place, mpce, food, nonFood]) => <div key={place}>
      <div className="mb-1 flex items-center justify-between text-xs"><span className="font-semibold text-gray-800">{place} <span className="font-normal text-gray-500">· average monthly per-capita expenditure {mpce}</span></span></div>
      <div className="flex h-8 overflow-hidden rounded-lg text-[10px] font-semibold text-white"><div className="flex items-center justify-center bg-amber-500 px-1" style={{ width: `${food}%` }}>Food {food}%</div><div className="flex items-center justify-center bg-indigo-600 px-1" style={{ width: `${nonFood}%` }}>Non-food {nonFood}%</div></div>
    </div>)}</div>
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-gray-500"><span><i className="mr-1 inline-block h-2 w-2 rounded-sm bg-amber-500" />Food</span><span><i className="mr-1 inline-block h-2 w-2 rounded-sm bg-indigo-600" />Non-food</span></div>
    <figcaption className="mt-2 text-xs leading-relaxed text-gray-700"><strong>Non-food spending is over 60% of average urban household consumption.</strong> This supports examining more than food and basic subsistence in a modern minimum-pay assessment. HCES is a national consumption survey, not a government-pay formula, and does not itself determine a fitment factor.</figcaption>
  </figure>;
}

function FamilyUnits() {
  const units = [["Employee", "1.0"], ["Spouse", "1.0"], ["2 children · 0.8 each", "1.6"], ["2 dependent parents · 0.8 each", "1.6"]];
  return <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
    <div className="flex flex-wrap items-start justify-between gap-2"><div><h4 className="text-sm font-semibold text-gray-950">The family-size question behind the proposal</h4><p className="mt-1 text-xs text-gray-600">NC-JCM Staff Side’s proposed household norm</p></div><span className="rounded-lg bg-white px-3 py-2 text-center shadow-sm"><strong className="block text-lg leading-none text-indigo-800">5.2</strong><span className="text-[10px] text-gray-500">units → 5</span></span></div>
    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">{units.map(([label, value]) => <div key={label} className="rounded-lg border border-white bg-white/90 p-2.5"><p className="text-[10px] leading-tight text-gray-500">{label}</p><p className="mt-1 text-sm font-bold text-gray-900">{value} <span className="text-[10px] font-normal text-gray-500">unit{value === "1.0" ? "" : "s"}</span></p></div>)}</div>
    <p className="mt-3 text-xs leading-relaxed text-gray-700">The memorandum presents employee and spouse at one unit each, two children at 0.8 each and two dependent parents at 0.8 each, totalling 5.2 before rounding to five. It argues that minimum-pay calculations should recognise family responsibilities and dependent parents. That rationale merits examination; it does not establish that five units or the accompanying 3.833 factor must be adopted.</p>
    <Link href="/8th-cpc/insights/nc-jcm-3-833-fitment-factor-calculation" className="mt-2 inline-flex text-xs font-semibold text-indigo-700 underline decoration-indigo-200 underline-offset-2">Read our NC-JCM proposal analysis</Link>
  </div>;
}

export function RealIncreaseAnalysis() {
  return <section id="real-increase" className="scroll-mt-6 space-y-4">
    <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">How realistic is JPMorgan’s 14% real pay increase? The evidence on both sides</h2>
    <p className="text-sm leading-relaxed text-gray-700">JPMorgan’s reported estimate is not an arbitrary number. Its model assumes accumulated DA of 60% is merged into basic pay, then applies a further 14% real increase: <strong>1.60 × 1.14 = 1.824, or about 1.83.</strong> The arithmetic works. The substantive question is whether a real increase near 14% would be adequate in the economic, fiscal and employee-welfare conditions that exist when the 8th CPC’s recommendations are considered.</p>
    <p className="rounded-xl border-l-4 border-indigo-500 bg-indigo-50 px-4 py-3 text-sm leading-relaxed text-indigo-950"><strong>Keep the measures separate.</strong> A 14% real increase is the model’s additional pay increase after DA neutralisation. It is not a 14% rise in the Government’s total salary-and-pension bill, and it does not automatically mean 14% more take-home pay.</p>

    <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2"><div><p className="text-xs font-semibold uppercase tracking-wide text-blue-700">A dated assumption, not a live DA rate</p><h3 className="mt-1 text-sm font-semibold text-gray-950">JPMorgan used 60%; the official rate later moved to 63%</h3></div><span className="rounded-full bg-white px-2.5 py-1 text-[10px] text-gray-600">Update · 1 July 2026</span></div>
      <p className="mt-2 text-xs leading-relaxed text-gray-700">JPMorgan’s reported arithmetic uses 60% as a model input. The Cabinet later approved a 3-percentage-point increase effective 1 July 2026, taking the official DA rate to 63%. The rate in force when a revised structure is implemented could differ again. If the DA input changes while the 14% real-increase assumption stays fixed, the resulting multiplier changes; the assumed real increase does not.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {[["60% assumed DA", "1.60 × 1.14", "1.824", "JPMorgan model input"], ["63% official DA", "1.63 × 1.14", "1.8582", "Sensitivity illustration only"]].map(([label, math, result, note], index) => <div key={label} className={`rounded-xl border p-3 ${index === 0 ? "border-gray-200 bg-white" : "border-blue-200 bg-white"}`}><p className="text-xs font-semibold text-gray-700">{label}</p><p className="mt-1 text-[11px] text-gray-500">{math} =</p><p className="text-xl font-bold tabular-nums text-indigo-800">{result}</p><p className="mt-0.5 text-[10px] text-gray-500">{note}</p></div>)}
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-gray-500">Formula: (1 + DA rate) × (1 + real increase). The 1.8582 figure is a mathematical sensitivity illustration, not a revised JPMorgan forecast or an official fitment factor. <Source href={sources.da}>Cabinet DA decision</Source>.</p>
    </div>

    <div className="grid gap-3 lg:grid-cols-2">
      <section aria-labelledby="case-for-14" className="space-y-2 rounded-2xl border border-sky-200 bg-sky-50/50 p-3.5 sm:p-4">
        <div className="border-b border-sky-100 pb-2"><p className="text-[10px] font-semibold uppercase tracking-wider text-sky-700">Evidence in favour</p><h3 id="case-for-14" className="text-base font-bold text-gray-950">Why ~14% is a defensible baseline</h3></div>
        <Evidence title="A close 7th CPC precedent" figure="~14.3%"><p>The 7th CPC’s report describes a 2.25 DA-neutralisation component and a 2.57 overall factor. Its historical table lists a 14.3% real increase, and the Government accepted the 2.57 factor. That makes JPMorgan’s assumption recognisable precedent, though it does not bind the 8th CPC. <Source href={sources.cpc7}>7th CPC report, Chapter 4</Source>.</p></Evidence>
        <div className="rounded-lg border border-sky-100 bg-white px-3 py-2 text-xs text-gray-700"><strong>Published-factor check:</strong> 2.57 ÷ 2.25 = 1.1422, or about 14.2% using the displayed rounded inputs. The report’s historical table rounds the 7th CPC figure to 14.3%.</div>
        <Evidence title="Budget growth offers some capacity" figure="10% nominal GDP"><p>The 2026–27 Budget expects nominal GDP growth of 10% and tax revenue growth of 8%. A growing revenue base can help absorb a revision. But this is not free fiscal space: interest payments take 26% of expenditure and 40% of revenue receipts, while the Government is targeting a lower debt ratio. <Source href={sources.budget}>PRS Budget analysis</Source>.</p></Evidence>
        <Evidence title="ICRA sees a manageable, but material, scenario" figure="0.4–0.6% of GDP"><p>ICRA estimates this gross FY2028 impact against a business-as-usual scenario, assuming 30–40% growth in the combined salary-and-pension bill. It says lower subsidy spending and expenditure compression may help contain the deficit. That indicates possible room to manage a revision—not ICRA’s endorsement of a 14% real increase. <Source href={sources.icra}>ICRA, 10 December 2026</Source>.</p></Evidence>
        <Evidence title="Some spending may return through demand" figure="Partial offset"><p>Higher pay and pension income can support household spending, including vehicles, durables, education and services. Some consumption also feeds indirect-tax receipts. But households may save the money, repay debt or spend gradually; any tax feedback can only offset part of the cost, not make a revision self-financing. <Source href={sources.morgan}>Morgan Stanley scenario reported by Mint</Source>.</p></Evidence>
      </section>

      <section aria-labelledby="case-against-14" className="space-y-2 rounded-2xl border border-violet-200 bg-violet-50/40 p-3.5 sm:p-4">
        <div className="border-b border-violet-100 pb-2"><p className="text-[10px] font-semibold uppercase tracking-wider text-violet-700">Evidence for a higher outcome</p><h3 id="case-against-14" className="text-base font-bold text-gray-950">Why ~14% could be conservative</h3></div>
        <Evidence title="Earlier commissions went higher" figure="31% · 54%"><p>The 5th and 6th CPC real increases were 31% and 54%, compared with 14.3% for the 7th CPC. That history shows 14% is not the only precedent. It does not establish a trend or entitlement: inflation, DA neutralisation, methods and fiscal conditions differ by period. <Source href={sources.cpc7}>7th CPC historical comparison table</Source>.</p></Evidence>
        <Evidence title="Household spending now extends well beyond food" figure="60.32% urban non-food"><p>MoSPI’s 2023–24 survey reports average monthly per-capita consumption of ₹4,122 rural and ₹6,996 urban. Non-food is 52.96% of rural and 60.32% of urban spending. Education, health, conveyance, rent and durable goods are all recorded categories. These averages invite a fresh look at minimum-pay assumptions; they are not a salary formula. <Source href={sources.hces}>MoSPI HCES 2023–24</Source>.</p></Evidence>
        <Evidence title="Employee-side family and welfare arguments merit review" figure="5.2 → 5 units"><p>NC-JCM proposes ₹69,000 minimum basic pay and a 3.833 factor. Its five-unit framing counts employee and spouse at one each, children at 0.8 each and dependent parents at 0.8 collectively, totalling 5.2 before rounding. The Commission can examine family size, dependency, prices and contemporary needs without accepting the demand’s full multiplier. <Source href={sources.ncjcm}>NC-JCM memorandum</Source>.</p><Link href="/8th-cpc/insights/nc-jcm-3-833-fitment-factor-calculation" className="mt-2 inline-block text-xs font-semibold text-indigo-700 underline decoration-indigo-200 underline-offset-2">Read our analysis of the 3.833 proposal</Link></Evidence>
        <Evidence title="Consumption can improve the case for adequacy" figure="Updated basket"><p>Food remains essential, but an assessment built around older household norms can understate changing costs for schooling, healthcare, commuting, housing, digital access and skill development. The case for updating the reference basket is serious; deciding the weight of each item requires more than national-average consumption shares.</p></Evidence>
      </section>
    </div>

    <HistoricalChart />

    <section className="space-y-3" aria-labelledby="fiscal-capacity-title">
      <div><p className="text-xs font-semibold uppercase tracking-wide text-gray-500">The fiscal test</p><h3 id="fiscal-capacity-title" className="text-base font-semibold text-gray-950">There is room to plan, but not an unlimited recurring budget</h3></div>
      <FiscalSnapshot />
      <p className="text-sm leading-relaxed text-gray-700">The Budget projects ₹53.47 lakh crore of total expenditure in 2026–27 and a 4.3% deficit target. The 55.6% debt estimate sits alongside a stated objective of reaching about 50% by March 2031. Meanwhile, ICRA’s salary-and-pension bill figure is ₹8.4 lakh crore for FY2027. These figures put both sides of the debate in view: nominal growth and tax receipts can help, while debt reduction, interest, pensions, welfare and capital investment compete for the same resources. The fiscal picture makes a 14% assumption plausible as a model input, but neither proves nor rules out a higher award.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-3"><h4 className="text-xs font-semibold text-gray-900">What can soften the net cost</h4><p className="mt-1 text-xs leading-relaxed text-gray-700">Growth, prioritisation and lower spending elsewhere may help. A portion of new household spending may also return as tax revenue.</p></div>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-3"><h4 className="text-xs font-semibold text-gray-900">What keeps the cost real</h4><p className="mt-1 text-xs leading-relaxed text-gray-700">Revised pay and pensions become recurring commitments. Arrears add a front-loaded cost, and a higher award affects state finances where states adopt changes.</p></div>
      </div>
      <p className="text-xs leading-relaxed text-gray-600">Morgan Stanley’s reported scenarios put the gross impact around 0.5% of GDP across FY2028–29 for a 10% increase in the combined bill, and 0.8–1% for 20%. Those are combined salary-and-pension-bill scenarios, not equivalent to 10% or 20% real increases in individual basic pay. <Source href={sources.morgan}>See the reported scenario</Source>.</p>
    </section>

    <section className="space-y-3" aria-labelledby="household-evidence-title">
      <div><p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Employee welfare and minimum-pay design</p><h3 id="household-evidence-title" className="text-base font-semibold text-gray-950">A modern minimum-pay review needs a current household lens</h3></div>
      <ConsumptionBars />
      <p className="text-sm leading-relaxed text-gray-700">Non-food expenditure accounts for over 60% of average urban household consumption. This illustrates why a modern minimum-pay assessment should examine more than food and basic subsistence. The HCES data show how Indian households allocate consumption on average, not the appropriate compensation for a Central Government employee.</p>
      <FamilyUnits />
      <p className="text-sm leading-relaxed text-gray-700">This is where an employee-side proposal can add value even if its headline number is not adopted. A commission may reassess the reference family, price data and expenditure basket, or adjust minimum pay and allowances, without applying a 3.833 factor across the pay matrix. The Commission has not announced which, if any, of these approaches it will recommend.</p>
    </section>

    <section className="space-y-3" aria-labelledby="mandate-title">
      <h3 id="mandate-title" className="text-base font-semibold text-gray-950">The Commission’s balancing test</h3>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4"><p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">Employee welfare</p><p className="mt-1 text-sm font-semibold text-gray-950">Fair compensation and household security</p><p className="mt-1 text-xs leading-relaxed text-gray-700">Minimum living standards, recruitment, retention, pension adequacy and changing household needs.</p></div>
        <div className="grid place-items-center px-2 text-sm font-semibold text-gray-400" aria-hidden="true">↔</div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Fiscal sustainability</p><p className="mt-1 text-sm font-semibold text-gray-950">Long-term affordability and public priorities</p><p className="mt-1 text-xs leading-relaxed text-gray-700">Development and welfare spending, unfunded pension costs, state-government impact and recurring liabilities.</p></div>
      </div>
      <p className="text-xs leading-relaxed text-gray-600">The Terms of Reference explicitly ask the Commission to consider economic conditions, fiscal prudence, development and welfare resources, unfunded non-contributory pension costs and state finances. This is a balancing requirement, not an instruction to keep awards low. <Source href={sources.terms}>Official Terms of Reference</Source>.</p>
    </section>

    <p className="text-xs leading-relaxed text-gray-500">Sources for this assessment include the official 7th CPC report, Union Budget 2026–27 analysis, the Cabinet DA decision effective 1 July 2026, ICRA’s 10 December 2026 estimate, MoSPI’s HCES 2023–24, the official 8th CPC Terms of Reference, NC-JCM’s employee-side memorandum and Morgan Stanley’s scenario as reported by Mint.</p>
  </section>;
}

export function RealIncreaseConclusion() {
  return <section id="assessment" className="scroll-mt-6 space-y-3">
    <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">Our assessment: 14% is a credible baseline, but not necessarily the ceiling</h2>
    <div className="grid gap-2 sm:grid-cols-3">
      {[["Credible baseline", "Near the 7th CPC’s accepted real increase and useful for modelling."], ["Not a guaranteed outcome", "The Commission and Government will decide after weighing evidence and fiscal effects."], ["Not necessarily the ceiling", "Earlier increases and updated household arguments leave room for a higher assessment."]].map(([title, body]) => <div key={title} className="rounded-xl border border-gray-200 bg-white p-3"><h3 className="text-xs font-bold uppercase tracking-wide text-indigo-700">{title}</h3><p className="mt-1 text-xs leading-relaxed text-gray-700">{body}</p></div>)}
    </div>
    <p className="text-sm leading-relaxed text-gray-700">JPMorgan’s 14% assumption is defensible as a baseline because it sits close to the real increase accepted under the 7th CPC, and ICRA’s scenarios suggest that a sizeable pay revision could be managed through growth and fiscal choices. That is evidence of plausibility, not evidence that 14% is the likely final figure.</p>
    <p className="text-sm leading-relaxed text-gray-700">The higher-outcome case is real too. The 5th and 6th CPCs delivered much larger real increases. MoSPI data show that household consumption includes substantial non-food spending, while NC-JCM’s family-size argument raises a legitimate question about how minimum-pay calculations account for dependants and current needs. The Commission could accept some of those principles—by updating household assumptions, minimum pay, pay levels or allowances—without accepting the complete ₹69,000 minimum-pay demand or 3.833 factor.</p>
    <p className="text-sm leading-relaxed text-gray-700">Fiscal room exists only alongside trade-offs. The pay revision would compete with debt reduction, pensions and development spending, and any election-calendar effect is political context rather than a forecast or a confirmed input to the model. No historical comparison, fiscal estimate or political timing can settle the eventual award in advance.</p>
    <p className="rounded-xl border border-indigo-100 bg-slate-50 px-4 py-3 text-sm font-medium leading-relaxed text-gray-900">Treat 14% as a credible modelling baseline: neither an implausibly low number nor a promised outcome. It is not a ceiling. The final increase depends on how the Commission weighs employee welfare against fiscal prudence and what the Government accepts.</p>
  </section>;
}
