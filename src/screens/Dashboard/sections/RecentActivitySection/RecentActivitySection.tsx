import React from "react";
import { Button } from "../../../../components/ui/button";

const navigationItems = [
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-2.svg",
    label: "Dashboard",
    isActive: true,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-11.svg",
    label: "AI Chat",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-12.svg",
    label: "Clients",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-14.svg",
    label: "Follow-ups",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-17.svg",
    label: "Document Formatter",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-21.svg",
    label: "Meetings",
    isActive: false,
  },
];

export const RecentActivitySection = (): JSX.Element => {
  return (
    <aside className="w-64 h-[900px] flex flex-col bg-[#fffffff2] border-r border-[#ffffff33] shadow-[0px_20px_25px_#0000001a,0px_8px_10px_#0000001a] translate-y-[-1rem] animate-fade-in opacity-0">
      <header className="w-full h-[93px] flex border-b border-[#ffffff1a]">
        <div className="mt-6 w-[207px] h-11 ml-6 relative">
          <img
            className="absolute top-[-3px] left-[-15px] w-[70px] h-[70px]"
            alt="ClientAI Pro Logo"
            src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-8.svg"
          />

          <div className="absolute top-0 left-[52px] w-[116px] h-11 flex flex-col">
            <h1 className="w-[117px] h-7 [font-family:'Inter',Helvetica] font-bold text-transparent text-xl tracking-[0] leading-7 whitespace-nowrap">
              ClientAI Pro
            </h1>

            <p className="w-[102px] h-4 [font-family:'Inter',Helvetica] font-medium text-slate-500 text-xs tracking-[0] leading-4 whitespace-nowrap">
              Sales Dashboard
            </p>
          </div>
        </div>
      </header>

      <nav className="w-full h-[807px] flex">
        <div className="mt-4 h-[324px] ml-4 flex-col w-[223px] flex gap-3">
          {navigationItems.map((item, index) => (
            <div
              key={item.label}
              className="w-[223px] flex gap-3 translate-y-[-1rem] animate-fade-in opacity-0"
              style={
                {
                  "--animation-delay": `${(index + 1) * 100}ms`,
                } as React.CSSProperties
              }
            >
              {item.isActive ? (
                <Button className="w-[223px] h-11 gap-3 rounded-xl shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] bg-[linear-gradient(90deg,rgba(59,130,246,1)_0%,rgba(37,99,235,1)_100%)] flex justify-start px-4 h-auto hover:bg-[linear-gradient(90deg,rgba(59,130,246,0.9)_0%,rgba(37,99,235,0.9)_100%)] transition-colors">
                  <img
                    className="w-3.5 h-5"
                    alt={`${item.label} icon`}
                    src={item.icon}
                  />
                  <span className="[font-family:'Inter',Helvetica] font-medium text-white text-sm tracking-[0] leading-5 whitespace-nowrap">
                    {item.label}
                  </span>
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  className="w-[223px] h-11 gap-3 flex justify-start px-4 h-auto hover:bg-slate-100 transition-colors"
                >
                  <img
                    className="w-3.5 h-3.5"
                    alt={`${item.label} icon`}
                    src={item.icon}
                  />
                  <span className="[font-family:'Inter',Helvetica] font-medium text-slate-600 text-sm tracking-[0] leading-6">
                    {item.label}
                  </span>
                </Button>
              )}
            </div>
          ))}
        </div>
      </nav>
    </aside>
  );
};
