import React from "react";
import { Button } from "../../../../components/ui/button";

const navigationItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-26.svg",
    isActive: true,
  },
  {
    id: "ai-chat",
    label: "AI Chat",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-6.svg",
    isActive: false,
  },
  {
    id: "clients",
    label: "Clients",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-1.svg",
    isActive: false,
  },
  {
    id: "follow-ups",
    label: "Follow-ups",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-14.svg",
    isActive: false,
  },
  {
    id: "users",
    label: "Users",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-13.svg",
    isActive: false,
  },
  {
    id: "ai-knowledge",
    label: "AI Knowledge",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-39.svg",
    isActive: false,
  },
  {
    id: "meetings",
    label: "Meetings",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-21.svg",
    isActive: false,
  },
  {
    id: "settings",
    label: "Settings",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-2.svg",
    isActive: false,
  },
];

export const ClientGrowthTrendSection = (): JSX.Element => {
  return (
    <aside className="w-64 h-[1440px] flex flex-col bg-[#fffffff2] border-r border-[#e2e8f099] shadow-[0px_2px_15px_#00000012,0px_10px_20px_#0000000a] translate-y-[-1rem] animate-fade-in opacity-0">
      <header className="w-[255px] h-[93px] flex border-b border-[#e2e8f099]">
        <div className="mt-6 w-[207px] ml-6 flex gap-3">
          <div className="mt-0.5 w-10 h-10 flex rounded-xl shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] bg-[linear-gradient(135deg,rgba(37,99,235,1)_0%,rgba(29,78,216,1)_100%)]">
            <div className="mt-1.5 w-[11px] h-7 ml-[14.7px] [font-family:'Inter',Helvetica] font-bold text-white text-lg tracking-[0] leading-7 whitespace-nowrap">
              F
            </div>
          </div>

          <div className="w-[102.64px] h-11 relative">
            <div className="absolute top-[3px] left-0 w-[103px] [font-family:'Inter',Helvetica] font-normal text-slate-900 text-lg tracking-[0] leading-7 whitespace-nowrap">
              ClientAI Pro
            </div>

            <div className="absolute top-7 left-0 w-[102px] font-normal text-slate-500 text-xs leading-4 [font-family:'Inter',Helvetica] tracking-[0] whitespace-nowrap">
              Admin Dashboard
            </div>
          </div>
        </div>
      </header>

      <nav className="w-[255px] h-[444px] flex translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <div className="mt-4 w-[223px] h-[412px] ml-4 flex flex-col gap-1">
          {navigationItems.map((item, index) => (
            <Button
              key={item.id}
              variant="ghost"
              className={`w-[223px] h-12 flex gap-3 justify-start p-0 rounded-[12px_0px_0px_12px] hover:bg-slate-50 transition-colors ${
                item.isActive ? "border-r-2 border-blue-600 bg-blue-50/50" : ""
              } translate-y-[-1rem] animate-fade-in opacity-0`}
              style={
                {
                  "--animation-delay": `${300 + index * 100}ms`,
                } as React.CSSProperties
              }
            >
              <img
                className="w-5 h-5 ml-4 mt-0.5"
                alt={item.label}
                src={item.icon}
              />

              <span
                className={`[font-family:'Inter',Helvetica] text-base tracking-[0] leading-[normal] ${
                  item.isActive
                    ? "font-medium text-blue-600"
                    : "font-normal text-slate-600"
                }`}
              >
                {item.label}
              </span>
            </Button>
          ))}
        </div>
      </nav>
    </aside>
  );
};
