import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  HiOutlineHome,
  HiOutlineDocumentPlus,
  HiOutlineClipboardDocumentList,
  HiOutlineUser,
} from "react-icons/hi2";
import { FaRobot } from "react-icons/fa";

const MobileNav = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/home", icon: HiOutlineHome },
    { name: "Report", path: "/report-issue", icon: HiOutlineDocumentPlus },
    { name: "AI Assistant", path: "/chatbot", icon: FaRobot  },
    { name: "My Reports", path: "/my-reports", icon: HiOutlineClipboardDocumentList },
    { name: "Profile", path: "/profile", icon: HiOutlineUser },
  ];

  return (
    <nav className="fixed  bottom-0 left-0 z-40 flex w-full items-end justify-around overflow-visible border-t border-zinc-800 bg-[#0f131a] px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden">

      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        const isAI = item.path === "/chatbot";

        return (
          <Link
            key={item.name}
            to={item.path}
            aria-current={isActive ? "page" : undefined}
            className={`relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 transition-all duration-200 ${
              isAI
                ? "text-amber-400"
                : isActive
                ? "bg-amber-400/10 text-amber-400"
                : "text-zinc-400 hover:text-white"
            }`}
          >

            {isAI ? (
              <div className="h-6">
                <div className="absolute -top-9 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-[5px] border-[#0d1015] bg-amber-400 text-3xl text-black shadow-[0_0_20px_rgba(251,191,36,0.5)]">
                  <Icon />
                </div>
              </div>
            ) : (
              <Icon className="text-2xl" />
            )}

            <span className="whitespace-nowrap text-[10px] font-medium">
              {item.name}
            </span>

          </Link>
        );
      })}

    </nav>
  );
};

export default MobileNav;