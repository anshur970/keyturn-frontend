import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Customer",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register, isAuthed } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthed) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthed, navigate]);

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate passwords match
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // Validate password length
    if (form.password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    setLoading(true);

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      });
      // Redirect to dashboard after successful registration
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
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
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="mt-2 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100"
              placeholder="John Admin"
              required
              disabled={loading}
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
              disabled={loading}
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
              disabled={loading}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Confirm Password</label>
            <input
              type="password"
              value={form.confirmPassword}
              onChange={(e) => set("confirmPassword", e.target.value)}
              className="mt-2 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100"
              placeholder="••••••••"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Account Type</label>
            <select
              value={form.role}
              onChange={(e) => set("role", e.target.value)}
              className="mt-2 w-full rounded-lg border px-3 py-2 text-sm bg-white"
              disabled={loading}
            >
              <option>Customer</option>
              <option>Agent</option>
            </select>
            <p className="mt-1 text-xs text-gray-500">Admin role can only be assigned by existing administrators.</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <UserPlus size={18} />
            {loading ? "Creating account..." : "Create Account"}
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
