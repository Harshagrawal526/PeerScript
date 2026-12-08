import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function Register() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register } = useAuth();
  const nextPath = searchParams.get("next");
  const loginPath = nextPath
    ? `/login?next=${encodeURIComponent(nextPath)}`
    : "/login";

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    const result = await register(
      formData.username,
      formData.email,
      formData.password,
    );

    if (result.success) {
      navigate(nextPath || "/");
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#eaf2ef]">
      <Header />

      <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#eaf2ef] via-[#f7f9f7] to-[#edf4f1] px-6 py-12 sm:py-16">
        <section className="w-full max-w-md rounded-2xl border border-[#d5e5df] bg-[#f7f9f7] p-6 shadow-[0_18px_48px_rgba(23,42,50,0.08)] sm:p-8">
          <h1 className="mb-7 text-2xl font-bold tracking-tight text-[#172a32]">
            Create account
          </h1>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-lg border border-[#e7b9b1] bg-[#fbefed] px-4 py-3 text-sm text-[#8c352b]"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="register-username"
                className="mb-2 block text-sm font-semibold text-[#172a32]"
              >
                Username
              </label>
              <input
                id="register-username"
                type="text"
                name="username"
                autoComplete="username"
                value={formData.username}
                onChange={handleChange}
                required
                minLength={3}
                maxLength={20}
                className="w-full rounded-lg border border-[#c9dbd5] bg-white px-3 py-3 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/25"
                placeholder="Choose a username"
              />
            </div>

            <div>
              <label
                htmlFor="register-email"
                className="mb-2 block text-sm font-semibold text-[#172a32]"
              >
                Email
              </label>
              <input
                id="register-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#c9dbd5] bg-white px-3 py-3 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/25"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="register-password"
                className="mb-2 block text-sm font-semibold text-[#172a32]"
              >
                Password
              </label>
              <input
                id="register-password"
                type="password"
                name="password"
                autoComplete="new-password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full rounded-lg border border-[#c9dbd5] bg-white px-3 py-3 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/25"
                placeholder="At least 6 characters"
              />
            </div>

            <div>
              <label
                htmlFor="register-confirm-password"
                className="mb-2 block text-sm font-semibold text-[#172a32]"
              >
                Confirm password
              </label>
              <input
                id="register-confirm-password"
                type="password"
                name="confirmPassword"
                autoComplete="new-password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full rounded-lg border border-[#c9dbd5] bg-white px-3 py-3 text-sm text-[#172a32] placeholder:text-[#849395] focus:border-[#4cb9b2] focus:outline-none focus:ring-2 focus:ring-[#4cb9b2]/25"
                placeholder="Re-enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#172a32] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#29444d] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[#237c78] focus-visible:ring-offset-2"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#53656b]">
            Already have an account?{" "}
            <Link
              to={loginPath}
              className="font-semibold text-[#237c78] hover:text-[#172a32]"
            >
              Log in
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Register;
