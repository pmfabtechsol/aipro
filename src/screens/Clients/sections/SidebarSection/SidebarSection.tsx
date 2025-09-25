import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";

export const SidebarSection = (): JSX.Element => {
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
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-6.svg",
      label: "Clients",
      isActive: true,
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-23.svg",
      label: "Follow-ups",
      isActive: false,
    },
  ];

  return (
    <aside className="w-64 h-screen flex flex-col bg-white border-r border-border translate-y-[-1rem] animate-fade-in opacity-0">
      <header className="flex items-center h-[81px] px-6 border-b border-border translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <div className="flex items-center gap-3">
          <img
            className="w-8 h-8"
            alt="ClientAI Pro Logo"
            src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div.svg"
          />
          <h1 className="[font-family:'Inter',Helvetica] font-bold text-gray-900 text-xl tracking-[0] leading-7 whitespace-nowrap">
            ClientAI Pro
          </h1>
        </div>
      </header>

      <nav className="flex-1 p-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <ul className="flex flex-col gap-2">
          {navigationItems.map((item, index) => (
            <li key={item.label}>
              <Button
                variant={item.isActive ? "default" : "ghost"}
                className={`w-full justify-start h-10 gap-3 px-4 ${
                  item.isActive
                    ? "bg-blue-800 text-white hover:bg-blue-700"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <img
                  className="w-4 h-4 flex-shrink-0"
                  alt={`${item.label} icon`}
                  src={item.icon}
                />
                <span className="[font-family:'Inter',Helvetica] font-normal text-base tracking-[0] leading-6">
                  {item.label}
                </span>
              </Button>
            </li>
          ))}
        </ul>
      </nav>

      <footer className="p-4 border-t border-border translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage
              src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png"
              alt="Alex Johnson"
            />
            <AvatarFallback>AJ</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="[font-family:'Inter',Helvetica] font-medium text-gray-900 text-sm tracking-[0] leading-5 whitespace-nowrap">
              Alex Johnson
            </div>
            <div className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-xs tracking-[0] leading-4 whitespace-nowrap">
              Sales Rep
            </div>
          </div>
        </div>
      </footer>
    </aside>
  );
};
