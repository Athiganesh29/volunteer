import Navbar from "./Navbar";
import { HiHeart, HiMail, HiPhone } from "react-icons/hi";
import { Link } from "react-router-dom";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="bg-canvas border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2 max-w-sm">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 bg-hero-gradient rounded-md flex items-center justify-center">
                  <HiHeart className="text-white text-sm" />
                </div>
                <span className="font-display text-xl text-ink">care<span className="italic text-teal-700">connect</span></span>
              </div>
              <p className="text-sm font-light leading-relaxed text-slate-500 mb-5">
                An OTP-secured volunteer network connecting those in need with
                verified caregivers nearby.
              </p>
              <div className="space-y-2 text-sm font-light text-slate-500">
                <div className="flex items-center gap-2.5"><HiMail className="text-slate-400" /> support@careconnect.com</div>
                <div className="flex items-center gap-2.5"><HiPhone className="text-slate-400" /> 9999999999 (Demo)</div>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-[11px] text-slate-400 font-medium mb-5 uppercase tracking-[0.18em]">Platform</h4>
              <ul className="space-y-3 text-sm font-light">
                {[["Home", "/"], ["Sign in", "/login"], ["Register", "/register"]].map(([label, path]) => (
                  <li key={label}><Link to={path} className="text-slate-500 hover:text-ink transition">{label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Roles */}
            <div>
              <h4 className="text-[11px] text-slate-400 font-medium mb-5 uppercase tracking-[0.18em]">Roles</h4>
              <ul className="space-y-3 text-sm font-light text-slate-500">
                <li>User — Request services</li>
                <li>Volunteer — Accept tasks</li>
                <li>Admin — Manage platform</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-light text-slate-400">
            <p>CareConnect Volunteer Network &copy; {new Date().getFullYear()} — All rights reserved.</p>
            <p>OTP-based secure volunteer system</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
