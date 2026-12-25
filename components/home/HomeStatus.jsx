import Link from "next/link";

const updates = [
  ["21 September 2026", "Mumbai visit notice published for 22–23 October."],
  ["24 August 2026", "Bengaluru visit notice published for 7–8 October."],
  ["10 August 2026", "The Ministry of Finance told the Lok Sabha that recommendations had not yet been submitted."],
  ["15 June 2026", "The memorandum submission window closed."]
];

const timeline = [
  ["28 October 2025", "Terms of Reference approved", "The Union Cabinet approved the Commission’s Terms of Reference.", "Completed", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2183290"],
  ["3 November 2025", "Commission constituted", "Justice Ranjana Prakash Desai was appointed Chairperson, with Prof. Pulak Ghosh as part-time member and Shri Pankaj Jain as Member-Secretary. The reporting period is 18 months.", "Completed", "https://8cpc.gov.in/composition/"],
  ["February–March 2026", "Questionnaire consultation", "The questionnaire response deadline was extended to 31 March.", "Consultation", "https://8cpc.gov.in/8th-central-pay-commission/"],
  ["5 March–15 June 2026", "Memorandum submission", "Representations were invited from eligible stakeholders. The submission window is closed.", "Closed", "https://8cpc.gov.in/8cpc-memorandum-submission/"],
  ["2026", "Regional visit notices", "Notices listed Jaipur (31 August–1 September), Chandigarh (16–18 September), Bengaluru (7–8 October) and Mumbai (22–23 October).", "Notices published", "https://8cpc.gov.in/whats-new/"],
  ["10 August 2026", "Parliamentary response", "The Ministry stated that the Commission had not submitted its recommendations at the time of the reply.", "Official clarification", "https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU3456_qBmmiX.pdf"],
  ["Around May 2027", "Expected reporting period", "Approximate target based on 18 months from constitution. A submission date has not been confirmed.", "Expected", "https://8cpc.gov.in/about-us/"],
  ["After submission", "Government examination", "The Government will consider recommendations and decide on implementation. No implementation date is confirmed.", "Future process", null],
  ["August 2027–May 2028", "Illustrative implementation window", "A 3–12 month planning range after the expected report period, informed by the time previous Pay Commissions took to issue implementation orders. This is an estimate, not an announced schedule.", "Estimate", null, "/8th-cpc/insights/when-will-8th-pay-commission-be-implemented"]
];

export function HomeLatestUpdates() {
  return <section className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 sm:p-5 space-y-4">
    <div>
      <h2 className="text-lg font-semibold text-gray-900">8th Pay Commission – Latest Updates</h2>
      <p className="mt-1 text-xs text-gray-500">Updated Dec 2026</p>
    </div>
    <div className="rounded-lg border border-blue-200 bg-white p-3 sm:p-4">
      <p className="text-sm leading-relaxed text-gray-700">The Commission has published consultation and regional visit notices. The latest notice listed on its website concerns Mumbai in October 2026. The official sources reviewed do not announce a final fitment factor, revised pay matrix or implementation date.</p>
    </div>
    <ul className="space-y-2 border-l border-blue-200 pl-3">
      {updates.map(([date, text]) => <li key={date} className="text-xs leading-relaxed text-gray-700"><span className="font-semibold text-gray-900">{date} – </span>{text}</li>)}
    </ul>
    <div className="border-t border-blue-100 pt-3">
      <Link href="/latest-8cpc-page" className="text-sm font-medium text-indigo-600 hover:underline">View All 8th CPC Updates →</Link>
    </div>
  </section>;
}

export function HomeTimeline() {
  return <section className="bg-white p-4 rounded-xl shadow-sm space-y-4">
    <h2 className="text-lg font-semibold text-gray-900">8th CPC Status and Timeline</h2>
    <div className="space-y-3">
      {timeline.map(([date, title, description, status, source, article]) => {
        const future = status === "Expected" || status === "Future process" || status === "Estimate";
        const complete = status === "Completed" || status === "Closed";
        return <div key={title} className={`border-l-4 pl-4 py-1 ${future ? "border-amber-400" : complete ? "border-green-600" : "border-blue-600"}`}>
          <p className="text-xs font-semibold text-gray-600">{date} · {status}</p>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="mt-1 text-sm text-gray-700">{description}</p>
          {source && <a href={source} className="text-xs font-medium text-indigo-600 hover:underline">Official source</a>}
          {article && <Link href={article} className="text-xs font-medium text-indigo-600 hover:underline">How this estimate is formed</Link>}
        </div>;
      })}
    </div>
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 sm:p-4 space-y-3">
      <h3 className="font-semibold text-gray-900">What is officially known at present?</h3>
      <div className="grid gap-3 sm:grid-cols-2 text-sm text-gray-700">
        <div><p className="font-semibold text-green-700">Confirmed</p><ul className="list-disc pl-5 space-y-1">
          <li>Constituted on 3 November 2025; Terms of Reference approved.</li>
          <li>Consultation and memorandum process held; submissions closed on 15 June 2026.</li>
          <li>Regional visit notices published; 18-month reporting timeframe.</li>
        </ul></div>
        <div><p className="font-semibold text-amber-700">Pending official decisions</p><ul className="list-disc pl-5 space-y-1">
          <li>Fitment factor, pay matrix and minimum basic pay.</li>
          <li>HRA, TA and pension revision rules.</li>
          <li>Implementation date and arrears arrangements.</li>
        </ul></div>
      </div>
      <p className="text-xs leading-relaxed text-gray-600">January 2026 is commonly discussed as the expected effective date based on the usual ten-year cycle. An expected effective date does not establish an implementation or payment date. Final decisions depend on Government approval and official notifications.</p>
    </div>
  </section>;
}
