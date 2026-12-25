"use client";

import Link from "next/link";
import { useState } from "react";

const blogData = [

    {
        id: 10,
        href: "/8th-cpc-lok-sabha-questions-answers",
        title: "8th Pay Commission in Lok Sabha: What the Government Confirmed",
        category: "guides",
        date: "December 2026",
        readTime: "12 min read",
        image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1200",
        excerpt: "A source-based reading of Lok Sabha Questions 3456 and 3571, the 18-month reporting period, beneficiary counts and what remains undecided."
    },
    {
        id: 9,
        href: "/8th-cpc-state-wise-consultations",
        title: "8th Pay Commission State Visits: What Happened and What Visits Mean",
        category: "guides",
        date: "December 2026",
        readTime: "12 min read",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200",
        excerpt: "Review the published regional visit notices, distinguish scheduled visits from verified proceedings, and understand how stakeholder input fits the process."
    },

    {
        id: 5,
        slug: "when-will-8th-pay-commission-be-implemented",
        title: "When Will the 8th Pay Commission Be Implemented?",
        category: "guides",
        date: "December 2026",
        readTime: "12 min read",
        image:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200",
        excerpt:
            "Understand the May 2027 report deadline, government approval process, salary payment timeline and the latest estimates for 8th CPC arrears."
    },

    {
        id: 8,
        slug: "8th-cpc-differentiated-pay-structure",
        title: "Will the 8th Pay Commission Give Different Salary Increases to IAS, IPS, Scientists and Technical Employees?",
        category: "analysis",
        date: "December 2026",
        readTime: "12 min read",
        image:
            "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1200",
        excerpt:
            "What the 8th CPC questionnaire says about sector benchmarks, Group A recruitment and scientific pay—and what it does not yet decide."
    },

    {
        id: 7,
        slug: "nc-jcm-3-833-fitment-factor-calculation",
        title: "NC-JCM's 3.833 Fitment Factor: The Real Mathematics Behind ₹69,000 Minimum Pay",
        category: "analysis",
        date: "December 2026",
        readTime: "14 min read",
        image:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200",
        excerpt:
            "Explore how NC-JCM arrived at the 3.833 fitment factor, the five-unit family wage formula, proposed pay-level mergers and whether the demand could become the basis of the 8th CPC salary revision."
    },

    {
        id: 6,
        slug: "jpmorgan-8th-cpc-report-fitment-factor-arrears",
        title: "JPMorgan's 8th CPC Report Decoded: Fitment Factor, Salary Hike & Arrears",
        category: "analysis",
        date: "December 2026",
        readTime: "12 min read",
        image:
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200",
        excerpt:
            "What do JPMorgan's 1.83 fitment factor, ₹4 lakh crore arrears and 40:60 payment estimates really mean? A detailed breakdown of the numbers, assumptions and likely employee impact."
    },

    {
        id: 3,
        slug: "most-probable-fitment-factor-8th-cpc",
        title: "Most Probable 8th CPC Fitment Factor - 2026 Analysis",
        category: "salary",
        date: "May 2026",
        readTime: "10 min read",
        image:
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200",
        excerpt:
            "A data-driven editorial on whether 1.92, 2.28, 2.57 or 3.83 is the most probable fitment outcome."
    },

    
    {
        id: 2,
        slug: "factors-affecting-8th-pay-commission",
        title: "Key Factors Affecting 8th Pay Commission Salary Decisions",
        category: "analysis",
        date: "April 2026",
        readTime: "7 min read",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
        excerpt:
            "Inflation, fiscal deficit, and political decisions - understand what really drives pay commission outcomes."
    },
    
    {
        id: 4,
        slug: "8th-cpc-questions-analysis",
        title: "16 Key Questions Asked by 8th CPC - Meaning & Impact Explained",
        category: "analysis",
        date: "April 2026",
        readTime: "9 min read",
        image:
            "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200",
        excerpt:
            "Decode official consultation questions and understand how they shape salary, pension, and allowances."
    },

    {
        id: 1,
        slug: "history-of-pay-commission-india",
        title: "History of Pay Commissions in India (1st to 7th CPC Explained)",
        category: "guides",
        date: "April 2026",
        readTime: "6 min read",
        image:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200",
        excerpt:
            "Understand how pay commissions evolved in India, major salary changes, and what trends indicate for 8th CPC."
    }
];

export default function BlogPage() {
    const [active, setActive] = useState("all");

    const filtered =
        active === "all"
            ? blogData
            : blogData.filter((b) => b.category === active);

    return (
        <div className="w-full max-w-full sm:max-w-[1200px] lg:max-w-[1100px] xl:max-w-[1000px] mx-auto px-2 sm:px-6 lg:px-8 py-6 space-y-6">
            <div className="text-center space-y-4">
                <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
                    <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                        8th CPC Insights: Salary, Fitment Factor & Analysis (2026)
                    </span>
                </h1>

                <p className="text-xs md:text-sm text-gray-600 max-w-3xl mx-auto">
                    Detailed explanations, salary insights, and analysis to help you understand the 8th Pay Commission clearly.
                </p>

                <div className="mx-auto h-[2px] w-40 md:w-56 lg:w-72 bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500 rounded-full opacity-80"></div>
            </div>

            <div className="flex justify-center gap-3 flex-wrap">
                {["all", "guides", "analysis", "salary"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActive(tab)}
                        className={`px-3 py-1 text-xs rounded-full border ${active === tab
                            ? "bg-indigo-600 text-white"
                            : "bg-white text-gray-600"
                            }`}
                    >
                        {tab.toUpperCase()}
                    </button>
                ))}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
                {filtered.map((blog) => (
                    <Link key={blog.id} href={blog.href || `/8th-cpc/insights/${blog.slug}`}>
                        <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer overflow-hidden">
                            <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-full h-40 object-cover"
                            />

                            <div className="p-4 space-y-2">
                                <div className="text-xs text-gray-400 flex gap-2">
                                    <span>{blog.date}</span>
                                    <span>-</span>
                                    <span>{blog.readTime}</span>
                                </div>

                                <h2 className="text-sm md:text-base font-semibold leading-snug">
                                    {blog.title}
                                </h2>

                                <p className="text-xs md:text-sm text-gray-600 line-clamp-2">
                                    {blog.excerpt}
                                </p>

                                <div className="pt-2 text-xs text-indigo-600 font-medium">
                                    Read Article
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
