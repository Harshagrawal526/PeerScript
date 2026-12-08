import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#eaf2ef]">
      <Header />

      <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#eaf2ef] via-[#f7f9f7] to-[#edf4f1] px-6 py-12">
        <section className="w-full max-w-lg rounded-2xl border border-[#d5e5df] bg-[#f7f9f7] p-8 text-center shadow-[0_18px_48px_rgba(23,42,50,0.08)] sm:p-10">
          <p className="mb-4 font-mono text-sm font-semibold tracking-[0.18em] text-[#237c78]">
            404
          </p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-[#172a32] sm:text-4xl">
            Page not found.
          </h1>
          <p className="mx-auto mb-7 max-w-sm text-sm leading-6 text-[#53656b]">
            The link may be incorrect or outdated.
          </p>
          <Link
            to="/"
            className="inline-flex rounded-lg bg-[#172a32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#29444d] focus-visible:ring-2 focus-visible:ring-[#237c78] focus-visible:ring-offset-2"
          >
            Go to Home
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
