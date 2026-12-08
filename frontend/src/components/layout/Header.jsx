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
        className="rounded-md px-3 py-2 text-sm font-medium text-[#c4d3d2] transition-colors hover:bg-[#223941] hover:text-white"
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
              ? "flex items-center justify-between gap-3 border-t border-[#38515a] px-3 pt-4"
              : "flex items-center gap-3"
          }
        >
          <span className="max-w-40 truncate text-sm text-[#c4d3d2]">
            {user?.username}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md border border-[#38515a] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#223941]"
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
            ? "flex items-center gap-2 border-t border-[#38515a] px-3 pt-4"
            : "flex items-center gap-2"
        }
      >
        <Link
          to="/login"
          onClick={mobile ? closeMobileMenu : undefined}
          className="rounded-md px-3 py-2 text-sm font-medium text-[#c4d3d2] transition-colors hover:text-white"
        >
          Log in
        </Link>
        <Link
          to="/register"
          onClick={mobile ? closeMobileMenu : undefined}
          className="rounded-md bg-[#4cb9b2] px-4 py-2 text-sm font-semibold text-[#172a32] transition-colors hover:bg-[#71c9c4]"
        >
          Get started
        </Link>
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#263b42] bg-[#172a32]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex h-14 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-[#4cb9b2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#172a32]"
          >
            <img
              src={img}
              width="32"
              height="32"
              className="h-8 w-8 object-contain"
              alt=""
              aria-hidden="true"
            />
            <span className="text-xl font-bold tracking-tight text-white">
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
            className="inline-flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md text-white transition-colors hover:bg-[#223941] focus-visible:ring-2 focus-visible:ring-[#4cb9b2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#172a32] md:hidden"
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
          className={`${mobileMenuOpen ? "block" : "hidden"} border-t border-[#38515a] py-3 md:hidden`}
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
