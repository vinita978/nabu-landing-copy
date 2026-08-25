'use client'

import React, { useState } from "react";
import Layout from "../components/Layout";
import { Eye, EyeOff } from "lucide-react";

interface LoginResponseData {
  otp_sent?: boolean;
  logged_in?: boolean;
  action?: string;
  redirect_url?: string;
}

interface LoginResponse {
  status: number;
  message: string;
  data?: LoginResponseData;
  token?: string;
}

interface Coordinates {
  latitude: number;
  longitude: number;
}

const getCoordinates = (): Promise<Coordinates> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      // Fail open — location is optional context for the backend, not a hard requirement
      resolve({ latitude: 0, longitude: 0 });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        }),
      () => resolve({ latitude: 0, longitude: 0 }),
      { timeout: 5000 }
    );
  });
};

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [formAction, setFormAction] = useState(
    "https://portal.nabu.co.in/app/request-otp"
  );
  const [csrfToken, setCsrfToken] = useState(
    "25530aa07e1674a5e8ffc78e3edbaef7"
  );
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    otp: "",
  });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [otpInfo, setOtpInfo] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOtpKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    setLoading(true);

    try {
      const coords = await getCoordinates();

      const body = new FormData();
      body.append("csrf_test_name", csrfToken);
      body.append("type", "0");
      body.append("username", formData.username);
      body.append("password", formData.password);
      if (showOtp) body.append("otp", formData.otp);
      body.append("latitude", String(coords.latitude));
      body.append("longitude", String(coords.longitude));

      const res = await fetch(formAction, {
        method: "POST",
        body,
        credentials: "include",
      });

      const response: LoginResponse = await res.json();

      if (response.token) setCsrfToken(response.token);

      if (response.status === 1 && response.data?.otp_sent) {
        if (response.data.action) setFormAction(response.data.action);
        setShowOtp(true);
        setOtpInfo(response.message);
        setAlert({ type: "success", text: response.message });
      } else if (response.status === 1 && response.data?.logged_in) {
        setAlert({ type: "success", text: response.message });
        setTimeout(() => {
          if (response.data?.redirect_url) {
            window.location.href = response.data.redirect_url;
          }
        }, 1000);
      } else {
        setAlert({ type: "error", text: response.message || "Something went wrong" });
      }
    } catch (err) {
      setAlert({ type: "error", text: "Something Went Wrong" });
    } finally {
      setLoading(false);
    }
  };

  return (
    // <Layout>
    <div className="min-h-screen flex items-center justify-center bg-[#eef3ef] px-4">
      <div className="flex w-full max-w-[1100px] rounded-[20px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
        {/* Left Branding */}
        <div
          className="hidden md:flex md:w-1/2 flex-col justify-center p-[60px]"
          style={{
            background:
              "radial-gradient(circle at center, rgba(0,128,0,0.25), transparent 70%)",
          }}
        >
          <h1 className="text-3xl font-bold text-[#6b6b6b]">Built to Perform</h1>
          <p className="text-[#8c8c8c] mt-1">Reliable by design</p>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 bg-[#fffafc] p-[60px]">
          <h2 className="text-2xl font-bold mb-[10px] text-gray-800">Welcome</h2>
          <p className="text-gray-500 mb-6">Sign in to your account to continue</p>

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

          <form onSubmit={handleSubmit} autoComplete="off" id="login">
            <input type="hidden" name="csrf_test_name" value={csrfToken} />
            <input type="hidden" name="type" value="0" id="type" />

            {!showOtp && (
              <div id="user_cred" className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    placeholder="Enter Your Username here"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                    className="w-full rounded-full bg-[#f3f6f3] border-none px-5 py-3 placeholder-[#7d8a85] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#2ecc71]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter Your Password here"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      autoComplete="off"
                      className="w-full rounded-full bg-[#f3f6f3] border-none px-5 py-3 pr-12 placeholder-[#7d8a85] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#2ecc71]"
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer text-[#888]"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {showOtp && (
              <div className="space-y-2 mt-2">
                <div className="text-center">
                  {otpInfo && <p className="text-sm text-gray-600">{otpInfo}</p>}
                  <p className="text-sm text-gray-500">Please enter OTP to verify</p>
                </div>
                <input
                  type="text"
                  name="otp"
                  id="otp"
                  placeholder="Enter 6 Digit OTP here"
                  value={formData.otp}
                  onChange={handleChange}
                  onKeyPress={handleOtpKeyPress}
                  className="w-full rounded-full bg-[#f3f6f3] border-none px-5 py-3 text-center tracking-widest placeholder-[#7d8a85] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#2ecc71]"
                />
              </div>
            )}

            <div className="flex justify-between items-center mt-4">
              <span />
              <a
                href="https://portal.nabu.co.in/app/forgot_password"
                className="text-[#2ecc71] text-sm hover:underline"
              >
                Forgot Password ?
              </a>
            </div>

            <button
              id="submit"
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-[#2ecc71] hover:bg-[#27ae60] disabled:opacity-60 text-white font-semibold py-3 rounded-full transition"
            >
              {loading ? "Please wait..." : "Login"}
            </button>
          </form>

          <div className="pt-4 text-sm text-gray-600">
            Don&apos;t have an account yet?{" "}
            <a
              href="https://portal.nabu.co.in/app/register"
              className="text-[#2ecc71] hover:underline"
            >
              Register Here
            </a>
          </div>
        </div>
      </div>
    </div>
    // </Layout>
  );
};

export default Login;
