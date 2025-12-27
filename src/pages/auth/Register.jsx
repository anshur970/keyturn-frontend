import React, { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Customer",
  });

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    // TODO: dispatch(registerThunk(form))
    console.log("Register:", form);
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-xl border bg-white shadow-sm">
        <div className="px-6 py-5 border-b">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-600 grid place-items-center text-white font-bold">
              ◈
            </div>
            <div>
              <div className="font-semibold text-gray-900">KeyTurn</div>
              <div className="text-sm text-gray-500">Create an account</div>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="mt-2 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100"
              placeholder="John Admin"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              className="mt-2 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100"
              placeholder="john@keyturn.com"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              className="mt-2 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100"
              placeholder="••••••••"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Role</label>
            <select
              value={form.role}
              onChange={(e) => set("role", e.target.value)}
              className="mt-2 w-full rounded-lg border px-3 py-2 text-sm bg-white"
            >
              <option>Customer</option>
              <option>Agent</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <UserPlus size={18} />
            Create Account
          </button>

          <div className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/auth/login" className="text-blue-600 hover:underline">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
