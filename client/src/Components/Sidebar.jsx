
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { BsWechat } from "react-icons/bs";
import { FaTimes, FaSignOutAlt } from "react-icons/fa";

import {
  HiOutlineHome,
  HiOutlineClipboardDocumentList,
  HiOutlineDocumentPlus,
  HiOutlineUser,
  HiOutlineQuestionMarkCircle,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";

const API_URL = import.meta.env.VITE_API_URL;

const Sidebar = ({ isOpen = true }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [logoutOpen, setLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const workspaceItems = [
    { name: "Home", path: "/home", icon: HiOutlineHome },
    { name: "Report Issue", path: "/report-issue", icon: HiOutlineDocumentPlus },
    { name: "My Reports", path: "/my-reports", icon: HiOutlineClipboardDocumentList },
  ];

  const accountItems = [
    { name: "Profile", path: "/profile", icon: HiOutlineUser },
    { name: "Help & Support", path: "/help", icon: HiOutlineQuestionMarkCircle },
    { name: "AI Assistant", path: "/chatbot", icon: BsWechat },
  ];

  useEffect(() => {
    if (!logoutOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape" && !loggingOut) {
        setLogoutOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [logoutOpen, loggingOut]);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      const response = await axios.get(`${API_URL}/logout`, {
        withCredentials: true,
      });

      if (response.data.success) {
        sessionStorage.removeItem("smartcivicChat");
        setLogoutOpen(false);
        navigate("/login", { replace: true });
      } else {
        setLogoutError("Unable to logout. Please try again.");
      }
    } catch (error) {
      console.error("Logout failed:", error);
      setLogoutError("Unable to logout. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const renderLink = (item) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.path;

    return (
      <Link
        key={item.name}
        to={item.path}
        className={`group relative flex items-center rounded-xl py-2.5 text-sm font-medium transition-all duration-200 ${
          isOpen ? "gap-3.5 px-3.5" : "justify-center px-0"
        } ${
          isActive
            ? "border border-zinc-700/80 bg-zinc-800/95 text-white shadow-sm"
            : "border border-transparent text-zinc-400 hover:bg-zinc-900/90 hover:text-zinc-100"
        }`}
      >
        {isActive && isOpen && (
          <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-amber-400" />
        )}

        <Icon
          className={`shrink-0 text-xl transition-colors ${
            isActive
              ? "text-amber-400"
              : "text-zinc-500 group-hover:text-zinc-200"
          }`}
        />

        {isOpen ? (
          <span className="truncate">{item.name}</span>
        ) : (
          <span className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-lg border border-zinc-700/80 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100">
            {item.name}
          </span>
        )}

        {!isOpen && isActive && (
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-400" />
        )}
      </Link>
    );
  };

  return (
    <>
      <aside
        className={`fixed left-0 top-16 z-40 hidden h-[calc(100dvh-4rem)] select-none flex-col justify-between border-r border-zinc-800/80 bg-[#0f131a] py-5 text-zinc-100 transition-all duration-300 md:flex ${
          isOpen ? "w-60 px-4" : "w-20 px-3"
        }`}
      >
        <div className="space-y-6">

          <div>
            {isOpen && (
              <p className="mb-2 px-3.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                Workspace
              </p>
            )}

            <nav className="space-y-1">
              {workspaceItems.map(renderLink)}
            </nav>
          </div>

          {!isOpen && (
            <div className="mx-auto h-px w-8 bg-zinc-800/80" />
          )}

          <div>
            {isOpen && (
              <p className="mb-2 px-3.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                Account
              </p>
            )}

            <nav className="space-y-1">
              {accountItems.map(renderLink)}
            </nav>
          </div>

        </div>

        <div className="border-t border-zinc-800/80 pt-3.5">
          <button
            type="button"
            onClick={() => {
              setLogoutError("");
              setLogoutOpen(true);
            }}
            className={`group relative flex w-full cursor-pointer items-center rounded-xl border border-transparent py-2.5 text-sm font-medium text-zinc-400 transition-all hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-400 ${
              isOpen ? "gap-3.5 px-3.5" : "justify-center px-0"
            }`}
          >
            <HiOutlineArrowRightOnRectangle className="shrink-0 text-xl" />

            {isOpen ? (
              <span className="whitespace-nowrap">Sign out</span>
            ) : (
              <span className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-lg border border-zinc-700/80 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-red-400 opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100">
                Sign out
              </span>
            )}
          </button>
        </div>
      </aside>

      {logoutOpen && (
        <div
          onClick={() => {
            if (!loggingOut) setLogoutOpen(false);
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sidebar-logout-title"
            aria-describedby="sidebar-logout-description"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl border border-zinc-800 bg-[#131720] p-5 shadow-2xl shadow-black/50 sm:p-6"
          >
            <button
              type="button"
              aria-label="Close logout confirmation"
              disabled={loggingOut}
              onClick={() => setLogoutOpen(false)}
              className="absolute right-4 top-4 cursor-pointer rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FaTimes />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/20 bg-amber-400/10">
              <FaSignOutAlt className="text-2xl text-amber-400" />
            </div>

            <h2
              id="sidebar-logout-title"
              className="mt-5 text-center text-xl font-bold text-white"
            >
              Confirm Logout
            </h2>

            <p
              id="sidebar-logout-description"
              className="mt-2 text-center text-sm leading-6 text-zinc-400"
            >
              Are you sure you want to logout from your
              SmartCivic account?
            </p>

            {logoutError && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-xs text-red-400"
              >
                {logoutError}
              </p>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3">

              <button
                type="button"
                autoFocus
                disabled={loggingOut}
                onClick={() => setLogoutOpen(false)}
                className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={loggingOut}
                onClick={handleLogout}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-3 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loggingOut ? (
                  <>
                    <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-zinc-950/30 border-t-zinc-950" />
                    Logging out...
                  </>
                ) : (
                  <>
                    <FaSignOutAlt />
                    Logout
                  </>
                )}
              </button>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
