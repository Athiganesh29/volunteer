import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { HiMenu, HiX, HiHeart, HiLogout } from "react-icons/hi";
import NotificationBell from "./NotificationBell";

const roleColors = {
  admin:     "bg-slate-900 text-white",
  volunteer: "bg-teal-700 text-white",
  user:      "bg-slate-100 text-slate-700 border border-slate-200",
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const dashboardLink = user
    ? user.role === "admin"     ? "/admin/dashboard"
    : user.role === "volunteer" ? "/volunteer/dashboard"
    : "/user/dashboard"
    : "/";

  const navLink = "text-sm font-light text-slate-500 hover:text-ink transition-colors duration-150";
  const isActive = (path) => location.pathname.startsWith(path);
  const activeCls = (path) => isActive(path) ? "text-ink" : "";

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-xl border-b border-slate-200" : "bg-canvas border-b border-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16">

          <Link to={dashboardLink} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-hero-gradient rounded-md flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <HiHeart className="text-white text-sm" />
            </div>
            <span className="font-display text-xl font-normal text-ink tracking-tight">
              care<span className="italic text-teal-700">connect</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {!user ? (
              <div className="flex items-center gap-6">
                <Link to="/login" className={navLink}>Sign in</Link>
                <Link to="/register" className="btn-md btn-primary">Get started</Link>
              </div>
            ) : (
              <div className="flex items-center gap-6">
                <Link to={dashboardLink} className={`${navLink} ${activeCls(dashboardLink)}`}>Dashboard</Link>
                {user.role === "user" && <>
                  <Link to="/user/create-request" className={`${navLink} ${activeCls("/user/create-request")}`}>New request</Link>
                  <Link to="/user/recurring" className={`${navLink} ${activeCls("/user/recurring")}`}>Recurring</Link>
                </>}
                {user.role === "admin" && <>
                  <Link to="/admin/volunteers" className={`${navLink} ${activeCls("/admin/volunteers")}`}>Volunteers</Link>
                  <Link to="/admin/requests" className={`${navLink} ${activeCls("/admin/requests")}`}>Requests</Link>
                </>}
                <NotificationBell />
                <div className="flex items-center gap-2.5 pl-5 border-l border-slate-200">
                  <div className="w-8 h-8 bg-hero-gradient rounded-full flex items-center justify-center text-white text-xs font-medium">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-xs font-medium text-ink leading-tight">{user.name}</p>
                    <span className={`text-[10px] px-1.5 py-px rounded-full font-medium capitalize ${roleColors[user.role] || "bg-slate-100 text-slate-600"}`}>{user.role}</span>
                  </div>
                  <button onClick={handleLogout} title="Sign out" className="ml-1 p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors duration-150">
                    <HiLogout className="text-base" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-slate-500 hover:text-ink hover:bg-slate-100 rounded-lg transition-colors" aria-label="Toggle menu">
            {open ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-canvas border-t border-slate-200 px-6 pt-3 pb-5 space-y-1 animate-slide-down">
          {!user ? (
            <>
              <Link to="/login"    className="flex py-3 text-slate-600 hover:text-ink text-sm font-light transition">Sign in</Link>
              <Link to="/register" className="btn-md btn-primary w-full mt-2">Get started</Link>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 py-3 mb-2 border-b border-slate-200">
                <div className="w-9 h-9 bg-hero-gradient rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0">{user.name?.[0]?.toUpperCase()}</div>
                <div>
                  <p className="text-sm font-medium text-ink">{user.name}</p>
                  <span className={`text-[10px] px-2 py-px rounded-full font-medium capitalize ${roleColors[user.role] || "bg-slate-100 text-slate-600"}`}>{user.role}</span>
                </div>
              </div>
              <Link to={dashboardLink} className="block py-3 text-slate-600 hover:text-ink text-sm font-light transition">Dashboard</Link>
              {user.role === "user" && <>
                <Link to="/user/create-request" className="block py-3 text-slate-600 hover:text-ink text-sm font-light transition">New request</Link>
                <Link to="/user/recurring"      className="block py-3 text-slate-600 hover:text-ink text-sm font-light transition">Recurring</Link>
              </>}
              {user.role === "admin" && <>
                <Link to="/admin/volunteers" className="block py-3 text-slate-600 hover:text-ink text-sm font-light transition">Volunteers</Link>
                <Link to="/admin/requests"   className="block py-3 text-slate-600 hover:text-ink text-sm font-light transition">Requests</Link>
              </>}
              <div className="pt-2 border-t border-slate-200 mt-2">
                <button onClick={handleLogout} className="flex items-center gap-2 w-full py-3 text-rose-500 hover:text-rose-600 text-sm font-light transition">
                  <HiLogout /> Sign out
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
