import { useState } from "react";
import { verifyEmail } from "../api/authApi";
import { useLocation, useNavigate } from "react-router-dom";

const VerifyEmail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const emailFromSignup = location.state?.email || "";

  const [form, setForm] = useState({
    email: emailFromSignup,
    OTP: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await verifyEmail(form);
      navigate("/signin");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F6FA] px-4">
      <div className="w-full max-w-md text-center">

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-[#1F2A44] mb-4">
          Verify Email
        </h1>

        {/* Subtitle */}
        <p className="text-sm text-gray-500 leading-relaxed mb-10 px-4">
          We've sent a verification code to the email address you provided.
          To complete the verification process, please enter the code here.
        </p>

        {/* Hidden email input (logic preserved) */}
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="hidden"
        />

        {/* OTP Boxes */}
        <div className="flex justify-center gap-4 mb-6">
          {[0, 1, 2, 3].map((i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              value={form.OTP[i] || ""}
              onChange={(e) => {
                const otpArray = form.OTP.split("");
                otpArray[i] = e.target.value;
                setForm({ ...form, OTP: otpArray.join("") });
              }}
              className="w-14 h-14 text-center text-2xl rounded-lg border border-[#A5A6F6] bg-transparent focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/40"
            />
          ))}
        </div>

        {/* Resend */}
        <p className="text-sm text-gray-400 mb-8">
          You can request to{" "}
          <span className="text-[#3B3F99] font-semibold cursor-pointer">
            Resend code
          </span>{" "}
          in <span className="text-[#3B3F99] font-semibold">0:30</span>
        </p>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        {/* Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-[#A5A6D6] text-white py-3 rounded-full font-semibold text-lg disabled:opacity-50"
        >
          {loading ? "Verifying..." : "Continue"}
        </button>
      </div>
    </div>
  );
};

export default VerifyEmail;