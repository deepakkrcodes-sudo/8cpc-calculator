"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { payMatrix } from "@/data/payMatrix";
import { calculateSalary, getEstimatedTA8 } from "@/utils/salaryEngine";
import { formatINR } from "@/utils/format";
import { getUPSContribution, getPensionDeductions } from "@/utils/pensionDeductions";
import SalaryIncreaseCard from "./SalaryIncreaseCard";
import NetSalaryPremiumCard from "./NetSalaryCard";

import FitmentFactorControl from "./FitmentFactorControl";
import SalaryBreakdown from "./SalaryBreakdown";


import {
    Layers,
    IndianRupee,
    MapPin,
    Home,
    Bus,
    PlusCircle,
    MinusCircle,
    ShieldCheck
} from "lucide-react";

export default function SalaryCalculator() {

    const [level, setLevel] = useState("");
    const [basic, setBasic] = useState("");
    const [fitment, setFitment] = useState(2.28);

    const [city, setCity] = useState("X");
    const [hraPercent, setHraPercent] = useState(24);
    const [tptaType, setTptaType] = useState("HIGHER");
    const [ta8Override, setTa8Override] = useState(null);
    const [ta8Focused, setTa8Focused] = useState(false);
    const estimatedTA8 = level && basic
        ? getEstimatedTA8(level, Number(basic), Number(fitment), tptaType)
        : null;
    const manualTA8 = ta8Override !== null && ta8Override !== "" &&
        Number.isSafeInteger(Number(ta8Override)) && Number(ta8Override) >= 0
        ? Number(ta8Override) : undefined;
    const ta8Value = ta8Override ?? estimatedTA8 ?? "";
    const ta8DisplayValue = ta8Value === ""
        ? ""
        : ta8Focused ? String(ta8Value) : formatINR(ta8Value);

    const [otherAllowances, setOtherAllowances] = useState([]);
    const [otherDeductions, setOtherDeductions] = useState([]);

    const [result, setResult] = useState(null);
    const [pensionType, setPensionType] = useState("NPS");
    const [gpf, setGpf] = useState({
        gpf7: 0,
        gpf8: 0
    });

    const daPercent8 = 0;


    function addAllowance() {
        setOtherAllowances([
            ...otherAllowances,
            { label: "", amount7: 0, amount8: 0 }
        ]);
    }

    function updateAllowance(i, field, value) {
        const copy = [...otherAllowances];
        copy[i][field] =
            field === "label" ? value : Number(value);
        setOtherAllowances(copy);
    }

    function removeAllowance(i) {
        const copy = [...otherAllowances];
        copy.splice(i, 1);
        setOtherAllowances(copy);
    }

    function addDeduction() {
        setOtherDeductions([
            ...otherDeductions,
            { label: "", amount7: 0, amount8: 0 }
        ]);
    }

    function updateDeduction(i, field, value) {
        const copy = [...otherDeductions];
        copy[i][field] =
            field === "label" ? value : Number(value);
        setOtherDeductions(copy);
    }

    function removeDeduction(i) {
        const copy = [...otherDeductions];
        copy.splice(i, 1);
        setOtherDeductions(copy);
    }
    const [editableDeductions, setEditableDeductions] = useState({
        nps7: 0,
        nps8: 0,
        ups7: 0,
        ups8: 0,
        cgegis7: 0,
        cgegis8: 0,
        cghs7: 0,
        cghs8: 0,
        tax7: 0,
        tax8: 0
    });

    const hraOptions = {
        X: [30, 27, 24, 0],
        Y: [20, 18, 16, 0],
        Z: [10, 9, 8, 0]
    };

    const [animateTrigger, setAnimateTrigger] = useState(0);
    const [pulse, setPulse] = useState(false);

    function handleCalculate() {

        if (!level || !basic || !fitment) {
            alert("Please fill required fields");
            return;
        }

        // 🔥 Trigger animation
        setAnimateTrigger(prev => prev + 1);

        // 🔥 Button feedback
        setPulse(true);
        setTimeout(() => setPulse(false), 300);
    }

    useEffect(() => {
        if (!result) return;

        setEditableDeductions({
            nps7: result.seventh.nps,
            nps8: result.eighth.nps,
            ups7: getUPSContribution(result.seventh.basic, result.seventh.da),
            ups8: getUPSContribution(result.eighth.basic, result.eighth.da),
            cgegis7: result.seventh.cgegis,
            cgegis8: result.eighth.cgegis,
            cghs7: result.seventh.cghs,
            cghs8: result.eighth.cghs,
            tax7: result.seventh.tax,
            tax8: result.eighth.tax
        });
        setGpf({
            gpf7: Math.round((result.seventh.basic + result.seventh.da) * 0.06),
            gpf8: Math.round((result.eighth.basic + result.eighth.da) * 0.06)
        });

    }, [result]);

    useEffect(() => {

        if (!level || !basic || !fitment) return;

        const salary = calculateSalary({
            level,
            basic: Number(basic),
            fitmentFactor: Number(fitment),
            hraPercent8: hraPercent,
            city,
            daPercent: daPercent8,
            tptaType,
            ta8Override: manualTA8 ?? estimatedTA8,
            otherAllowances,
            otherDeductions
        });

        setResult(salary);

    }, [
        level,
        basic,
        fitment,
        city,
        hraPercent,
        tptaType,
        manualTA8,
        estimatedTA8,
        otherAllowances,
        otherDeductions
    ]);

    const otherDeduction7 =
        otherDeductions.reduce((sum, d) => sum + (d.amount7 || 0), 0);

    const otherDeduction8 =
        otherDeductions.reduce((sum, d) => sum + (d.amount8 || 0), 0);

    const { seventh: pensionDeduction7, eighth: pensionDeduction8 } =
        getPensionDeductions(pensionType, editableDeductions, gpf);

    const net7 = result
        ? result.seventh.gross - pensionDeduction7 - editableDeductions.cgegis7 -
            editableDeductions.cghs7 - editableDeductions.tax7 - otherDeduction7
        : 0;
    const net8 = result
        ? result.eighth.gross - pensionDeduction8 - editableDeductions.cgegis8 -
            editableDeductions.cghs8 - editableDeductions.tax8 - otherDeduction8
        : 0;
    const adjustedResult = result
        ? {
            ...result,
            seventh: {
                ...result.seventh,
                net: net7
            },
            eighth: {
                ...result.eighth,
                net: net8
            },
            difference: {
                monthly: net8 - net7,
                annual: (net8 - net7) * 12,
                percent: net7 ? Math.round((net8 - net7) / net7 * 100) : 0
            }
        }
        : null;

    return (

        <div className="space-y-6">

            <div className="p-6 text-center space-y-4">
                {/* Title */}
                <h1 className="text-xl md:text-2xl font-semibold tracking-tight md:whitespace-nowrap md:overflow-hidden md:text-ellipsis">
                    <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                        8th Pay Commission Salary Calculator 2026
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="text-xs md:text-sm text-gray-600 mx-auto max-w-3xl leading-relaxed">
                    Calculate your expected revised salary under the 8th CPC using projected fitment factor, DA, HRA and transport allowance. Compare your estimated 8th CPC salary with current 7th CPC pay instantly.
                </p>

                {/* Premium gradient line */}
                <div className="mx-auto h-[2px] w-40 md:w-56 lg:w-72 bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500 rounded-full opacity-80"></div>

            </div>
            {/* CARD */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-5">

                {/* PAY */}
                <div className="space-y-4">

                    <div className="text-md font-semibold text-gray-500 uppercase">
                        Pay Details
                    </div>

                    {/* LEVEL */}
                    <div>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <Layers size={15} className="text-indigo-500" /> Pay Level
                        </label>

                        <select
                            className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400"
                            value={level}
                            onChange={(e) => {
                                setLevel(e.target.value);
                                setBasic("");
                                setTa8Override(null);
                            }}
                        >
                            <option value="">Select Level</option>
                            {Object.keys(payMatrix).map(l => {
                                const values = payMatrix[l];
                                return (
                                    <option key={l} value={l}>
                                        {l} (₹{values[0]} - ₹{values.at(-1)})
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    {/* BASIC */}
                    <div>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <IndianRupee size={15} className="text-emerald-500" /> Current Basic Pay
                        </label>

                        <select
                            disabled={!level}
                            className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400"
                            value={basic}
                            onChange={(e) => setBasic(e.target.value)}
                        >
                            <option value="">Select Basic</option>
                            {level && payMatrix[level].map(b => (
                                <option key={b}>{b}</option>
                            ))}
                        </select>
                    </div>



                </div>

                {/* LOCATION */}
                <div className="space-y-4">

                    {/* CITY */}
                    <div>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <MapPin size={15} className="text-blue-500" /> City Class
                        </label>

                        <select
                            className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400"
                            value={city}
                            onChange={(e) => {
                                const c = e.target.value;
                                setCity(c);
                                setHraPercent(hraOptions[c][0]);
                                setTptaType(c === "X" ? "HIGHER" : "OTHER");
                                setTa8Override(null);
                            }}
                        >
                            <option value="X">X</option>
                            <option value="Y">Y</option>
                            <option value="Z">Z</option>
                        </select>
                    </div>

                    {/* HRA */}
                    <div>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <Home size={15} className="text-pink-500" /> HRA % (8 CPC)
                        </label>

                        <select
                            className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400"
                            value={hraPercent}
                            onChange={(e) => setHraPercent(Number(e.target.value))}
                        >
                            {hraOptions[city].map(h => (
                                <option key={h} value={h}>
                                    {h}% {h === 0 && "(Govt. Accommodation)"}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* TA */}
                    <div>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <Bus size={15} className="text-amber-500" /> Transport Allowance City
                        </label>

                        <select
                            className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400"
                            value={tptaType}
                            onChange={(e) => {
                                setTptaType(e.target.value);
                                setTa8Override(null);
                            }}
                        >
                            <option value="HIGHER">City Class X</option>
                            <option value="OTHER">City Class Y & Z</option>
                            <option value="PWD_HIGHER">2x City Class X (for PwD)</option>
                            <option value="PWD_OTHER">2x City Class Y & Z (for PwD)</option>
                            <option value="NONE">None (Govt. Vehicle Provided)</option>
                        </select>
                    </div>

                    {level && basic && <div>
                        <label htmlFor="ta8" className="flex items-center gap-2 text-sm text-gray-700">
                            <Bus size={15} className="text-amber-500" /> Transport Allowance (₹/month)
                            <Link href="/8th-cpc-transport-allowance-calculator" className="mt-1 inline-block align-right text-xs text-indigo-600 hover:underline">
                            Estimate your TA (8th CPC) →
                        </Link>
                        </label>
                        <div className="relative mt-1">
                            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-semibold text-gray-500">₹</span>
                            <input
                                id="ta8"
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9,]*"
                                aria-label="Transport Allowance in rupees per month"
                                className="w-full rounded-lg border border-gray-300 py-2 pl-8 pr-3 text-sm tabular-nums focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400"
                                value={ta8DisplayValue}
                                onFocus={() => setTa8Focused(true)}
                                onChange={(e) => setTa8Override(e.target.value.replace(/\D/g, ""))}
                                onBlur={() => {
                                    if (manualTA8 === undefined) setTa8Override(null);
                                    setTa8Focused(false);
                                }}
                            />
                        </div>
                    
                    </div>}

                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm text-gray-700">
                        <ShieldCheck size={15} className="text-indigo-500" />
                        Pension System
                    </label>

                    <div className="mt-2 grid grid-cols-3 gap-2 sm:gap-3">

                        {[
                            { label: "NPS", value: "NPS" },
                            { label: "OPS", value: "OPS" },
                            { label: "UPS", value: "UPS" }
                        ].map((option) => (

                            <label
                                key={option.value}
                                className={`flex items-center gap-1 sm:gap-2 rounded-xl border px-2 sm:px-4 py-3 text-sm transition cursor-pointer
          ${pensionType === option.value
                                        ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                                        : "border-gray-200 bg-white text-gray-700"
                                    }
        `}
                            >

                                <input
                                    type="radio"
                                    name="pensionType"
                                    value={option.value}
                                    checked={pensionType === option.value}
                                    onChange={() => setPensionType(option.value)}
                                    className="accent-indigo-600"
                                />

                                {option.label}

                            </label>

                        ))}

                    </div>
                </div>

                {/* FITMENT */}
                <FitmentFactorControl
                    fitmentFactor={fitment}
                    setFitmentFactor={setFitment}
                />



                {/* CTA */}
                <button
                    onClick={handleCalculate}
                    className="w-full py-2.5 rounded-lg bg-indigo-600 text-white font-medium 
             hover:bg-indigo-700 active:scale-95 active:translate-y-[1px]
             transition-all duration-150"
                >
                    Calculate Salary
                </button>
            </div>

            {/* ✅ NEW PREMIUM NET CARD */}
            <NetSalaryPremiumCard
                result={adjustedResult}
                trigger={animateTrigger}
            />

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-0 space-y-6">

                {result && (
                    <>


                        {/* 🔹 BREAKDOWN SECTION */}
                        <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 md:p-4">
                            <SalaryBreakdown
                                result={result}
                                pensionType={pensionType}
                                gpf={gpf}
                                setGpf={setGpf}
                                editableDeductions={editableDeductions}
                                setEditableDeductions={setEditableDeductions}
                                otherAllowances={otherAllowances}
                                otherDeductions={otherDeductions}
                                addAllowance={addAllowance}
                                updateAllowance={updateAllowance}
                                removeAllowance={removeAllowance}
                                addDeduction={addDeduction}
                                updateDeduction={updateDeduction}
                                removeDeduction={removeDeduction}
                            />
                        </div>

                    </>
                )}
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-0 space-y-6">

                {result && (
                    <>
                        <div >

                            <SalaryIncreaseCard
                                result={adjustedResult}
                                trigger={animateTrigger}
                            />
                        </div>
                    </>
                )}
            </div>

        </div>
    );
}
