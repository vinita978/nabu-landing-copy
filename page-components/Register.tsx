'use client'

import React, { useState, useRef } from "react";
import Layout from "../components/Layout";

interface RegisterResponseData {
    redirect_url?: string;
    city?: string;
}

interface RegisterResponse {
    status: number;
    message: string;
    data?: RegisterResponseData;
    token?: string;
}

const STATES = [
    { id: "1", name: "Andaman & Nicobar Islands" },
    { id: "2", name: "Andhra Pradesh" },
    { id: "3", name: "Arunachal Pradesh" },
    { id: "4", name: "Assam" },
    { id: "5", name: "Bihar" },
    { id: "6", name: "Chandigarh" },
    { id: "7", name: "Chattisgarh" },
    { id: "8", name: "Dadra & Nagar Haveli" },
    { id: "9", name: "Daman & Diu" },
    { id: "10", name: "Delhi" },
    { id: "11", name: "Goa" },
    { id: "12", name: "Gujarat" },
    { id: "13", name: "Haryana" },
    { id: "14", name: "Himachal Pradesh" },
    { id: "15", name: "Jammu & Kashmir" },
    { id: "16", name: "Jharkhand" },
    { id: "17", name: "Karnataka" },
    { id: "18", name: "Kerala" },
    { id: "19", name: "Lakshadweep" },
    { id: "20", name: "Madhya Pradesh" },
    { id: "21", name: "Maharashtra" },
    { id: "22", name: "Manipur" },
    { id: "23", name: "Meghalaya" },
    { id: "24", name: "Mizoram" },
    { id: "25", name: "Nagaland" },
    { id: "26", name: "Odisha" },
    { id: "27", name: "Poducherry" },
    { id: "28", name: "Punjab" },
    { id: "29", name: "Rajasthan" },
    { id: "30", name: "Sikkim" },
    { id: "31", name: "Tamil Nadu" },
    { id: "32", name: "Telangana" },
    { id: "33", name: "Tripura" },
    { id: "34", name: "Uttar Pradesh" },
    { id: "35", name: "Uttarakhand" },
    { id: "36", name: "West Bengal" },
];

const inputClass =
    "w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500";

const labelClass = "block text-sm font-medium text-gray-700 mb-1";

const numericKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
    }
};

const Register = () => {
    const formRef = useRef<HTMLFormElement>(null);
    const [csrfToken, setCsrfToken] = useState(
        "25530aa07e1674a5e8ffc78e3edbaef7"
    );
    const [cityOptionsHtml, setCityOptionsHtml] = useState(
        '<option value="">-- Choose City --</option>'
    );
    const [loadingCities, setLoadingCities] = useState(false);
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState<{ type: "success" | "error"; text: string } | null>(
        null
    );

    const handleStateChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const state = e.target.value;
        if (!state) {
            setCityOptionsHtml('<option value="">-- Choose City --</option>');
            return;
        }

        setLoadingCities(true);
        try {
            const body = new FormData();
            body.append("state", state);
            body.append("csrf_test_name", csrfToken);

            const res = await fetch("https://portal.nabu.co.in/app/get-cities", {
                method: "POST",
                body,
                credentials: "include",
            });

            const response: RegisterResponse = await res.json();
            if (response.token) setCsrfToken(response.token);

            if (response.status === 1 && response.data?.city) {
                setCityOptionsHtml(response.data.city);
            } else {
                setAlert({ type: "error", text: response.message || "Could not load cities" });
            }
        } catch {
            setAlert({ type: "error", text: "Something Went Wrong" });
        } finally {
            setLoadingCities(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const confirmed = window.confirm(
            "Please confirm the details you've entered are correct. Continue?"
        );
        if (!confirmed) return;

        setAlert(null);
        setLoading(true);

        try {
            const body = new FormData(e.currentTarget);
            body.set("csrf_test_name", csrfToken);

            const res = await fetch(
                "https://portal.nabu.co.in/app/register-account",
                {
                    method: "POST",
                    body,
                    credentials: "include",
                }
            );

            const response: RegisterResponse = await res.json();
            if (response.token) setCsrfToken(response.token);

            if (response.status === 1) {
                formRef.current?.reset();
                setCityOptionsHtml('<option value="">-- Choose City --</option>');
                setAlert({ type: "success", text: response.message });
                setTimeout(() => {
                    if (response.data?.redirect_url) {
                        window.location.href = response.data.redirect_url;
                    }
                }, 1500);
            } else {
                setAlert({ type: "error", text: response.message || "Something went wrong" });
            }
        } catch {
            setAlert({ type: "error", text: "Something Went Wrong" });
        } finally {
            setLoading(false);
        }
    };

    return (
        // <Layout>
        <div className="min-h-screen flex items-center justify-center bg-[#eef3ef] px-4 py-10">
            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.08)] p-8">
                <div className="flex justify-center mb-6">
                    <img
                        src="https://portal.nabu.co.in/app/public/uploads/17b0bdb8b7157a10e2c59d3e70b6129e.png"
                        alt="Logo"
                        className="max-h-16"
                    />
                </div>

                {alert && (
                    <div
                        className={`mb-4 rounded-lg px-4 py-2 text-sm ${alert.type === "success"
                            ? "bg-green-50 text-green-700 border border-green-200"
                            : "bg-red-50 text-red-600 border border-red-200"
                            }`}
                    >
                        {alert.text}
                    </div>
                )}

                <form ref={formRef} onSubmit={handleSubmit} autoComplete="off" id="register">
                    <input type="hidden" name="csrf_test_name" value={csrfToken} readOnly />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* <div>
                            <label className={labelClass}>
                                Select Account Type <span className="text-red-500">*</span>
                            </label>
                            <select name="user_type" required className={inputClass} defaultValue="">
                                <option value="">-- Choose --</option>
                                <option value="5">Distributor</option>
                                <option value="6">Retailer</option>
                            </select>
                        </div> */}

                        <div>
                            <label className={labelClass}>
                                Name <span className="text-red-500">*</span>
                            </label>
                            <input type="text" name="name" placeholder="Full Name" required className={inputClass} />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Father&apos;s Name/Husband Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="father_name"
                                placeholder="Father's Name"
                                required
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                DOB <span className="text-red-500">*</span>
                            </label>
                            <input type="date" name="dob" required className={inputClass} />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Shop Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="firm_name"
                                placeholder="Firm Name"
                                required
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Email address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                required
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Mobile No <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                name="mobile"
                                placeholder="10 digit Mobile No"
                                maxLength={10}
                                minLength={10}
                                onKeyPress={numericKeyPress}
                                required
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Pan Number <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="pan"
                                placeholder="Pan Number"
                                maxLength={10}
                                required
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Aadhar Number <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                name="aadhar"
                                placeholder="12 Digit Aadhar Number"
                                maxLength={12}
                                minLength={12}
                                onKeyPress={numericKeyPress}
                                required
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Gender <span className="text-red-500">*</span>
                            </label>
                            <select name="gender" required className={inputClass} defaultValue="">
                                <option value="">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="address"
                                placeholder="Full Address"
                                required
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                State <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="state"
                                required
                                className={inputClass}
                                defaultValue=""
                                onChange={handleStateChange}
                            >
                                <option value="">-- Choose State --</option>
                                {STATES.map((s) => (
                                    <option key={s.id} value={s.id}>
                                        {s.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>
                                City <span className="text-red-500">*</span>
                                {loadingCities && (
                                    <span className="ml-2 text-xs text-gray-400">loading…</span>
                                )}
                            </label>
                            <select
                                name="city"
                                required
                                className={inputClass}
                                dangerouslySetInnerHTML={{ __html: cityOptionsHtml }}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Pincode <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                name="pincode"
                                placeholder="Pincode"
                                maxLength={6}
                                minLength={6}
                                onKeyPress={numericKeyPress}
                                required
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div className="flex justify-center mt-6">
                        <button
                            id="submit"
                            type="submit"
                            disabled={loading}
                            className="w-full md:w-1/2 bg-[#2ecc71] hover:bg-[#27ae60] disabled:opacity-60 text-white font-semibold py-3 rounded-md transition"
                        >
                            {loading ? "Please wait..." : "Create Account"}
                        </button>
                    </div>
                </form>

                <div className="text-center mt-4 text-sm text-gray-600">
                    Already have an account?{" "}
                    <a
                        href="https://portal.nabu.co.in/app/login"
                        className="text-[#2ecc71] hover:underline"
                    >
                        Login Here
                    </a>
                </div>
            </div>
        </div>
        // </Layout>
    );
};

export default Register;
