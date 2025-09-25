import React from "react";
import { Button } from "../../../../components/ui/button";

const navigationItems = [
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame.svg",
    label: "Dashboard",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-3.svg",
    label: "AI Chat",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-1.svg",
    label: "Clients",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-14.svg",
    label: "Follow-ups",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-13.svg",
    label: "Users",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-18.svg",
    label: "AI Knowledge",
    isActive: true,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-2.svg",
    label: "Settings",
    isActive: false,
  },
];

export const SettingsSection = (): JSX.Element => {
  return (
    <aside className="w-64 h-[1440px] flex flex-col bg-white border-r shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] translate-y-[-1rem] animate-fade-in opacity-0">
      <header className="w-full h-[93px] flex items-center px-6 border-b">
        <div className="flex items-center gap-3">
          <img
            className="w-8 h-8"
            alt="ClientAI Pro Logo"
            src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div.svg"
          />
          <div className="flex flex-col">
            <h1 className="[font-family:'Inter',Helvetica] font-bold text-gray-900 text-lg leading-7">
              ClientAI Pro
            </h1>
            <p className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-xs leading-4">
              Admin Panel
            </p>
          </div>
        </div>
      </header>

      <nav className="flex-1 p-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <ul className="flex flex-col gap-1">
          {navigationItems.map((item, index) => (
            <li key={item.label}>
              <Button
                variant={item.isActive ? "default" : "ghost"}
                className={`w-full h-10 justify-start gap-3 px-3 ${
                  item.isActive
                    ? "bg-blue-800 text-white hover:bg-blue-700"
                    : "text-gray-700 hover:bg-gray-100"
                } [font-family:'Inter',Helvetica] font-normal text-base`}
              >
                <img
                  className="w-4 h-4 flex-shrink-0"
                  alt={`${item.label} icon`}
                  src={item.icon}
                />
                <span>{item.label}</span>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
