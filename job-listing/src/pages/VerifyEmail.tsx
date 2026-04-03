import { useState } from "react";

const VerifyEmail = () => {
  const [form, setForm] = useState({
    email: "",
    OTP: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Verify Your Email
        </h2>

        <p className="text-sm text-gray-500 mb-4 text-center">
          Enter the OTP sent to your email
        </p>

        <div className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="text"
            name="OTP"
            placeholder="Enter OTP"
            value={form.OTP}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <button className="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600">
            Verify Email
          </button>

        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;