import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import img from "../../assets/img.svg";

const Header = () => {
  const { user, isAuthenticated, logout, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      navigate("/");
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#71C9CE] shadow-md rounded-b-md">
      <div className="px-6 py-2 flex justify-between items-center">
        {/* LEFT: Logo + Project Name */}
        <Link
          to="/"
          className="flex items-center gap-3 hover:scale-105 transition-all duration-300"
        >
          <img
            src={img}
            className="w-10 bg-[#0b2728] py-2.5 px-1 rounded-lg"
            alt="PeerScript Logo"
          />
          <span className="text-2xl font-bold text-[#0b2728]">PeerScript</span>
        </Link>

        {/* RIGHT: Navigation Links */}
        <nav className="flex items-center gap-3 text-[#0b2728] font-medium">
          <Link
            to="/"
            className="hover:bg-[#5da5a8] px-4 py-1 rounded-lg transition-colors"
          >
            Home
          </Link>
          <Link
            to="/scratchpad"
            className="hover:bg-[#5da5a8] px-4 py-1 rounded-lg transition-colors"
          >
            Scratchpad
          </Link>
          <Link
            to="/about"
            className="hover:bg-[#5da5a8] px-4 py-1 rounded-lg transition-colors"
          >
            About
          </Link>

          {!loading &&
            (isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-[#0b2728]">👋 {user?.username}</span>
                <button
                  onClick={handleLogout}
                  className="hover:bg-[#124041] bg-[#0b2728] text-[#71C9CE] px-4 py-1 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="hover:bg-[#5da5a8] px-4 py-1 rounded-lg transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="hover:bg-[#124041] bg-[#0b2728] text-[#71C9CE] px-4 py-1 rounded-lg transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
