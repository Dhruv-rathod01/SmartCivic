
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FaCity,
  FaBars,
  FaBell,
  FaUser,
  FaClipboardList,
  FaQuestionCircle,
  FaSignOutAlt,
  FaChevronRight,
} from "react-icons/fa";

const Nav = ({ onMenuClick }) => {
  const [active, setActive] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleLogout = async () => {
    try {
      await axios.get(`${API_URL}/logout`, {
        withCredentials: true,
      });
 sessionStorage.removeItem("smartcivicChat");
      setProfileOpen(false);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center justify-between border-b border-zinc-800/80 bg-[#0f131a] px-4 sm:px-6 text-zinc-100 select-none">

      <div className="flex items-center gap-3.5">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-transparent text-zinc-400 transition hover:border-zinc-700/80 hover:bg-zinc-800/80 hover:text-white"
        >
          <FaBars className="text-base" />
        </button>

        <Link to="/home" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-zinc-950">
            <FaCity size={15} />
          </div>

          <span className="text-base sm:text-lg font-bold tracking-tight text-white">
            Smart<span className="text-amber-400">Civic</span>
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">

        {/* Notification Button */}

        <button
          type="button"
          onClick={() => setActive(!active)}
          aria-label="Notifications"
          className={`relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border transition ${
            active
              ? "border-amber-400/30 bg-amber-400/10 text-amber-400"
              : "border-zinc-800 bg-[#141923] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
          }`}
        >
          <FaBell className="text-sm" />

          {active && (
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-400" />
          )}
        </button>

        {/* Profile Dropdown */}

        <div className="relative" ref={profileRef}>

          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-label="Profile menu"
            aria-expanded={profileOpen}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition ${
              profileOpen
                ? "border-amber-400/60 bg-amber-400/10 text-amber-400"
                : "border-zinc-700/80 bg-[#181e29] text-zinc-300 hover:border-amber-400/60 hover:text-amber-400"
            }`}
          >
            <FaUser className="text-xs" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-12 w-64 overflow-hidden rounded-xl border border-zinc-800 bg-[#131720] shadow-2xl shadow-black/40">

              {/* Account Header */}

              <div className="flex items-center gap-3 border-b border-zinc-800 p-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber-400/20 bg-amber-400/10 text-amber-400">
                  <FaUser />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    My Account
                  </h3>

                  <p className="mt-1 text-xs text-zinc-500">
                    Manage your account
                  </p>
                </div>

              </div>

              {/* Menu Options */}

              <div className="space-y-1 p-2">

                <Link
                  to="/profile"
                  onClick={() => setProfileOpen(false)}
                  className="group flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-300 transition hover:bg-zinc-800/70 hover:text-amber-400"
                >
                  <FaUser className="text-zinc-400 group-hover:text-amber-400" />

                  <span className="flex-1">My Profile</span>

                  <FaChevronRight className="text-[10px] text-zinc-600" />
                </Link>

                <Link
                  to="/my-reports"
                  onClick={() => setProfileOpen(false)}
                  className="group flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-300 transition hover:bg-zinc-800/70 hover:text-amber-400"
                >
                  <FaClipboardList className="text-zinc-400 group-hover:text-amber-400" />

                  <span className="flex-1">My Reports</span>

                  <FaChevronRight className="text-[10px] text-zinc-600" />
                </Link>

                <Link
                  to="/help"
                  onClick={() => setProfileOpen(false)}
                  className="group flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-300 transition hover:bg-zinc-800/70 hover:text-amber-400"
                >
                  <FaQuestionCircle className="text-zinc-400 group-hover:text-amber-400" />

                  <span className="flex-1">Help & Support</span>

                  <FaChevronRight className="text-[10px] text-zinc-600" />
                </Link>

              </div>

              {/* Logout */}

              <div className="border-t border-zinc-800 p-2">

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                >
                  <FaSignOutAlt />
                  Logout
                </button>

              </div>

            </div>
          )}

        </div>

      </div>
    </nav>
  );
};

export default Nav;
