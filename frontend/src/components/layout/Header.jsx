import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import img from "../../assets/img.svg";

const navigationLinks = [
  { to: "/", label: "Home" },
  { to: "/scratchpad", label: "Scratchpad" },
  { to: "/about", label: "About" },
];

const Header = () => {
  const { user, isAuthenticated, logout, loading } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      setMobileMenuOpen(false);
      navigate("/");
    }
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const renderNavigationLinks = (mobile = false) =>
    navigationLinks.map(({ to, label }) => (
      <Link
        key={to}
        to={to}
        onClick={mobile ? closeMobileMenu : undefined}
        className="rounded-md px-3 py-2.5 text-sm font-medium text-[#60727a] transition-colors hover:bg-[#f0f5f4] hover:text-[#172a32]"
      >
        {label}
      </Link>
    ));

  const renderAuthActions = (mobile = false) => {
    if (loading) return null;

    if (isAuthenticated) {
      return (
        <div
          className={
            mobile
              ? "flex items-center justify-between gap-3 border-t border-[#dce5e7] px-3 pt-4"
              : "flex items-center gap-3"
          }
        >
          <span className="max-w-40 truncate text-sm text-[#60727a]">
            {user?.username}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md bg-[#172a32] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#29444d]"
          >
            Log out
          </button>
        </div>
      );
    }

    return (
      <div
        className={
          mobile
            ? "flex items-center gap-2 border-t border-[#dce5e7] px-3 pt-4"
            : "flex items-center gap-2"
        }
      >
        <Link
          to="/login"
          onClick={mobile ? closeMobileMenu : undefined}
          className="rounded-md px-3 py-2 text-sm font-medium text-[#60727a] transition-colors hover:text-[#172a32]"
        >
          Log in
        </Link>
        <Link
          to="/register"
          onClick={mobile ? closeMobileMenu : undefined}
          className="rounded-md bg-[#172a32] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#29444d]"
        >
          Get started
        </Link>
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#dce5e7] bg-[#fbfcfa]/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex min-h-[72px] items-center justify-between gap-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-[#237c78] focus-visible:ring-offset-2"
          >
            <img
              src={img}
              width="36"
              height="36"
              className="h-9 w-9 rounded-lg bg-[#172a32] p-1 object-contain"
              alt=""
              aria-hidden="true"
            />
            <span className="text-xl font-bold tracking-tight text-[#172a32]">
              PeerScript
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {renderNavigationLinks()}
          </nav>

          <div className="hidden items-center md:flex">
            {renderAuthActions()}
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md text-[#172a32] transition-colors hover:bg-[#f0f5f4] focus-visible:ring-2 focus-visible:ring-[#237c78] focus-visible:ring-offset-2 md:hidden"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span className="h-0.5 w-5 rounded bg-current" />
            <span className="h-0.5 w-5 rounded bg-current" />
            <span className="h-0.5 w-5 rounded bg-current" />
          </button>
        </div>

        <div
          id="mobile-navigation"
          className={`${mobileMenuOpen ? "block" : "hidden"} border-t border-[#dce5e7] py-3 md:hidden`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {renderNavigationLinks(true)}
          </nav>
          <div className="mt-3">{renderAuthActions(true)}</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
