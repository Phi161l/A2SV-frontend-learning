import { useState } from "react";
import { login } from "../api/authApi";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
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

    if (!form.email || !form.password) {
      setError("All fields are required");
      setLoading(false);
      return;
    }

    try {
      const res = await login(form);

      if (res.success) {
        const token = res.data.accessToken;
        localStorage.setItem("token", token);
        navigate("/");
      }
    } catch (err: any) {
      const message = err?.message || "";

      if (message.includes("not been verified")) {
        navigate("/verify", { state: { email: form.email } });
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f6fa]">
      <div className="w-full max-w-md px-6">
        
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-800">
            Welcome Back,
          </h1>

          {/* subtle divider */}
          <div className="flex items-center justify-center mt-4 gap-4">
            <div className="h-[1px] w-20 bg-gray-300"></div>
            <div className="h-[1px] w-20 bg-gray-300"></div>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-gray-600 mb-2 font-medium">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-600 mb-2 font-medium">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm -mt-2">{error}</p>
          )}

          {/* Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#3b3594] text-white font-semibold text-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          {/* Footer */}
          <p className="text-center text-gray-600 text-sm mt-4">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-[#3b3594] font-semibold cursor-pointer hover:underline"
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;