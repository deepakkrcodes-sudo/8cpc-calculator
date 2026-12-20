import SalaryCalculator from "@/components/calculator/SalaryCalculator";
import Link from "next/link";
import OtherToolsSection from "@/components/tools/OtherToolsSection";
import { HomeLatestUpdates, HomeTimeline } from "@/components/home/HomeStatus";
import HomeFAQAccordion from "@/components/home/HomeFAQAccordion";
import {
  comparisonRows,
  homepageFaqs,
  howToUseSteps
} from "@/data/homeSeoContent";

export const metadata = {
  title: "8th Pay Commission Salary Calculator 2026 | 8th CPC Calculator",

  description:
    "Calculate your expected 8th Pay Commission salary online using projected fitment factor, DA, HRA and transport allowance. Compare revised 8th CPC salary with current 7th CPC pay instantly.",

  keywords: [
    "8th pay commission salary calculator",
    "8th CPC calculator",
    "8 cpc calculator",
    "8th cpc salary calculator",
    "8th pay commission calculator",
    "8th pay matrix calculator",
    "7th vs 8th salary",
    "8th CPC fitment factor",
    "government salary calculator",
    "central government salary calculator"
  ],
  
  alternates: {
    canonical: "https://8cpccalculator.com"
  }

};

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homepageFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  const webApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "8th Pay Commission Salary Calculator 2026",
    url: "https://8cpccalculator.com",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    description:
      "Online 8th Pay Commission salary calculator for estimating revised central government salary using projected fitment factor, DA, HRA and transport allowance assumptions."
  };

  return (

    <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
      />

      

      {/* Salary Calculator */}
      <section id="salary-calculator">
        <SalaryCalculator />
      </section>
      <HomeLatestUpdates />
      <div className="block bg-gray-100 p-4 rounded-xl shadow-sm hover:shadow-md transition">
        <OtherToolsSection grouped />
      </div>
      <section className="bg-white p-4 rounded-xl shadow-sm space-y-3">

        <h2 className="text-lg font-semibold">
          What is the 8th Central Pay Commission (8th CPC)?
        </h2>

        <p className="text-sm text-gray-700 leading-relaxed">
          The Central Pay Commission (CPC) is a committee constituted by the
          Government of India approximately every ten years to review and revise the
          salary structure, allowances, and pension benefits of central government
          employees and pensioners.
        </p>

        <p className="text-sm text-gray-700 leading-relaxed">
          The 7th Pay Commission was implemented from January 2016. The next
          commission, popularly referred to as the <strong>8th Pay Commission</strong>,
          is considering the next pay revision. January 2026 is a commonly expected
          effective date, subject to government decisions. The commission studies inflation, cost of
          living, economic conditions, and comparisons with private sector salaries
          before recommending salary revisions.
        </p>

        <div className="space-y-2 text-sm text-gray-700">
          {[
            [["Fitment factor and minimum pay", "/8th-cpc/insights/most-probable-fitment-factor-8th-cpc"], ["Factors affecting pay revision", "/8th-cpc/insights/factors-affecting-8th-pay-commission"]],
            [["Transport allowance estimates", "/8th-cpc-transport-allowance-calculator"], ["Pension revision", "/8th-cpc-pension-calculator"]],
            [["NPS, OPS and UPS salary deductions", "/#salary-calculator"], ["Salary arrears", "/8th-cpc-arrear-calculator"], ["Pension arrears", "/8th-cpc-pension-arrear"]],
            [["Pay matrix", "/8th-cpc-pay-matrix"], ["Pay fixation", "/pay-fixation-calculator"], ["Pay Commission history", "/8th-cpc/insights/history-of-pay-commission-india"]]
          ].map((group, i) => <p key={i}>
            {group.map(([label, href], j) => <span key={href}>{j > 0 && " · "}<Link href={href} className="text-indigo-600 font-medium hover:underline">{label}</Link></span>)}
          </p>)}
        </div>
      </section>
      <HomeTimeline />
      <section className="bg-white p-4 rounded-xl shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            How to Use the 8th Pay Commission Salary Calculator
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mt-1">
            Follow these steps to generate a clean estimate of your projected
            revised salary without treating assumptions as official figures.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {howToUseSteps.map((step, index) => (
            <div
              key={step}
              className="rounded-lg border border-gray-200 bg-gray-50 p-3 shadow-sm"
            >
              <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
                {index + 1}
              </div>
              <p className="text-sm leading-relaxed text-gray-700">{step}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-gray-700 leading-relaxed">
          For best results, use your exact current basic pay and test more than one
          fitment scenario. A moderate fitment assumption can be compared with a
          higher assumption to understand the possible salary range. For deeper
          context, read the{" "}
          <Link href="/8th-cpc/insights/most-probable-fitment-factor-8th-cpc" className="text-indigo-600 font-medium hover:underline">
            Fitment Factor Analysis
          </Link>.
        </p>
      </section>
      <section className="bg-white p-4 rounded-xl shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            7th CPC vs Expected 8th CPC Salary Structure
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mt-1">
            The comparison below summarizes how the current 7th CPC framework may
            differ from the expected 8th CPC structure once final rules are approved.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="px-3 py-2 text-left font-semibold">Component</th>
                <th className="px-3 py-2 text-left font-semibold">7th CPC</th>
                <th className="px-3 py-2 text-left font-semibold">Expected 8th CPC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {comparisonRows.map(([label, seventh, eighth]) => (
                <tr key={label} className="bg-white">
                  <td className="px-3 py-2 font-medium text-gray-900">{label}</td>
                  <td className="px-3 py-2 text-gray-700">{seventh}</td>
                  <td className="px-3 py-2 text-gray-700">{eighth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-gray-500">
          8th CPC figures are projected estimates and final recommendations are yet
          to be officially approved. Salary arrears, pension arrears and DA reset
          rules should be reviewed after formal notification.
        </p>
      </section>
      <section className="bg-white p-4 rounded-xl shadow-sm space-y-3">
        <h2 className="text-lg font-semibold mb-3">
          History of Pay Commissions in India
        </h2>

        <div className="space-y-3">

          {/* 1st Pay Commission */}
          <div className="border rounded-lg p-3 bg-white shadow-sm">
            <div className="flex justify-between">
              <span className="font-semibold">1st Pay Commission</span>
              <span className="text-xs text-gray-500">Implemented 1947</span>
            </div>
            <p className="text-sm text-gray-600">Minimum Salary: ₹80</p>
            <p className="text-sm text-gray-700">
              Introduced the first structured salary system for government employees after independence.
            </p>
          </div>

          {/* 2nd Pay Commission */}
          <div className="border rounded-lg p-3 bg-white shadow-sm">
            <div className="flex justify-between">
              <span className="font-semibold">2nd Pay Commission</span>
              <span className="text-xs text-gray-500">Implemented 1959</span>
            </div>
            <p className="text-sm text-gray-600">Minimum Salary: ₹80–₹90</p>
            <p className="text-sm text-gray-700">
              Highlighted the wide gap between lowest and highest government salaries.
            </p>
          </div>

          {/* 3rd Pay Commission */}
          <div className="border rounded-lg p-3 bg-white shadow-sm">
            <div className="flex justify-between">
              <span className="font-semibold">3rd Pay Commission</span>
              <span className="text-xs text-gray-500">Implemented 1973</span>
            </div>
            <p className="text-sm text-gray-600">Minimum Salary: ₹196</p>
            <p className="text-sm text-gray-700">
              Salary revision linked more closely with cost of living and inflation.
            </p>
          </div>

          {/* 4th Pay Commission */}
          <div className="border rounded-lg p-3 bg-white shadow-sm">
            <div className="flex justify-between">
              <span className="font-semibold">4th Pay Commission</span>
              <span className="text-xs text-gray-500">Implemented 1986</span>
            </div>
            <p className="text-sm text-gray-600">Minimum Salary: ₹750</p>
            <p className="text-sm text-gray-700">
              Introduced significant restructuring of pay scales and allowances.
            </p>
          </div>

          {/* 5th Pay Commission */}
          <div className="border rounded-lg p-3 bg-white shadow-sm">
            <div className="flex justify-between">
              <span className="font-semibold">5th Pay Commission</span>
              <span className="text-xs text-gray-500">Implemented 1996</span>
            </div>
            <p className="text-sm text-gray-600">Minimum Salary: ₹2,550</p>
            <p className="text-sm text-gray-700">
              Recommended major salary increases and pension reforms for government employees.
            </p>
          </div>

          {/* 6th Pay Commission */}
          <div className="border rounded-lg p-3 bg-white shadow-sm">
            <div className="flex justify-between">
              <span className="font-semibold">6th Pay Commission</span>
              <span className="text-xs text-gray-500">Implemented 2006</span>
            </div>
            <p className="text-sm text-gray-600">Minimum Salary: ₹7,000</p>
            <p className="text-sm text-gray-700">
              Introduced Pay Bands and Grade Pay system to simplify multiple pay scales.
            </p>
          </div>

          {/* 7th Pay Commission */}
          <div className="border rounded-lg p-3 bg-white shadow-sm">
            <div className="flex justify-between">
              <span className="font-semibold">7th Pay Commission</span>
              <span className="text-xs text-gray-500">Implemented 2016</span>
            </div>
            <p className="text-sm text-gray-600">Minimum Salary: ₹18,000</p>
            <p className="text-sm text-gray-700">
              Introduced Pay Matrix system, removed Grade Pay and applied a fitment factor of 2.57.
            </p>
          </div>
        </div>
        <hr className="border-gray-400" />



        <h2 className="text-lg font-semibold">
          How Pay Commissions Decide Salary Revision
        </h2>

        <p className="text-sm text-gray-700 leading-relaxed">
          Pay Commissions study several economic and administrative factors before
          recommending salary revisions for government employees.
        </p>

        <ul className="text-sm text-gray-700 space-y-2">

          <li>• Inflation and cost of living</li>
          <li>• Housing and transportation expenses</li>
          <li>• Comparison with private sector salaries</li>
          <li>• Government financial capacity</li>
          <li>• Long-term sustainability of salary expenditure</li>

        </ul>

        <p className="text-sm text-gray-700 leading-relaxed">
          Based on these factors, the commission submits a detailed report to the
          Government of India recommending changes in pay structure, allowances, and
          pension benefits.
        </p>

      </section>
      <section className="bg-white p-4 rounded-xl shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            8th Pay Commission Salary Calculator FAQs
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mt-1">
            Clear answers to practical questions about fitment factor, revised
            salary, arrears, pension impact, DA reset and calculator assumptions.
          </p>
        </div>

        <HomeFAQAccordion faqs={homepageFaqs} />
      </section>
    </main>
  );
}
