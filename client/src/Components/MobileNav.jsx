import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  HiOutlineHome,
  HiOutlineDocumentPlus,
  HiOutlineClipboardDocumentList,
  HiOutlineUser,
} from "react-icons/hi2";
import { BsWechat } from "react-icons/bs";
const MobileNav = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/home", icon: HiOutlineHome },
    { name: "Report", path: "/report-issue", icon: HiOutlineDocumentPlus },
    { name: "My Reports", path: "/my-reports", icon: HiOutlineClipboardDocumentList },
    { name: "Profile", path: "/profile", icon: HiOutlineUser },
    { name: "AI Assistant", path: "/chatbot", icon: BsWechat },
  ];

  return (
    <nav className="fixed bottom-0 left-0 z-40 flex w-full items-center justify-around border-t border-zinc-800 bg-[#0f131a] px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden">

      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;

        return (
          <Link
            key={item.name}
            to={item.path}
            aria-current={isActive ? "page" : undefined}
            className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 transition-all duration-200 ${
              isActive
                ? "bg-amber-400/10 text-amber-400"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Icon className="text-2xl" />

            <span className="text-[11px] font-medium">
              {item.name}
            </span>
          </Link>
        );
      })}

    </nav>
  );
};

export default MobileNav;