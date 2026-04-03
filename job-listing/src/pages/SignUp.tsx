import { signup } from "../api/authApi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const res = await signup(form);
      navigate("/verify", { state: { email: form.email } });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F6FA] px-4">
      <div className="w-full max-w-md">

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center text-[#1F2A44] mb-8">
          Sign Up Today!
        </h1>

        {/* Google Button */}
        <button className="w-full flex items-center justify-center gap-3 border border-[#D6DAE1] rounded-xl py-3 text-[#3B3F99] font-semibold bg-white hover:bg-gray-50 transition">
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            className="w-5 h-5"
          />
          Sign Up with Google
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-[#E2E5EC]" />
          <span className="px-3 text-sm text-gray-400">
            Or Sign Up with Email
          </span>
          <div className="flex-1 h-px bg-[#E2E5EC]" />
        </div>

        {/* Form */}
        <div className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-[#2E3A59] mb-1">
              Full Name
            </label>
            <input
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-[#D6DAE1] focus:outline-none focus:ring-2 focus:ring-[#3B3F99]/30"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#2E3A59] mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-[#D6DAE1] focus:outline-none focus:ring-2 focus:ring-[#3B3F99]/30"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#2E3A59] mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-[#D6DAE1] focus:outline-none focus:ring-2 focus:ring-[#3B3F99]/30"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-semibold text-[#2E3A59] mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Enter password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-[#D6DAE1] focus:outline-none focus:ring-2 focus:ring-[#3B3F99]/30"
            />
          </div>

          {/* Role (hidden visually but kept) */}
          <select
            name="role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="hidden"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* Continue Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-[#3B3F99] text-white py-3 rounded-full font-semibold text-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Signing up..." : "Continue"}
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <span className="text-[#3B3F99] font-semibold cursor-pointer">
            Login
          </span>
        </p>

        <p className="text-center text-xs text-gray-400 mt-4 leading-relaxed">
          By clicking 'Continue', you acknowledge that you have read and accepted our{" "}
          <span className="text-[#3B3F99]">Terms of Service</span> and{" "}
          <span className="text-[#3B3F99]">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default SignUp;