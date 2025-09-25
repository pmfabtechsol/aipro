import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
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
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-5.svg",
    label: "Clients",
    isActive: true,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-14.svg",
    label: "Follow-ups",
    isActive: false,
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-2.svg",
    label: "Settings",
    isActive: false,
  },
];

export const NextActionsSection = (): JSX.Element => {
  return (
    <aside className="w-64 h-screen flex flex-col bg-white border-r border-gray-200 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
      {/* Header Section */}
      <header className="flex items-center p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <img
            className="w-8 h-8"
            alt="ClientAI Pro Logo"
            src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-3.svg"
          />
          <div className="flex flex-col">
            <h1 className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-lg leading-7">
              ClientAI Pro
            </h1>
            <p className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-xs leading-4">
              fabtechsol
            </p>
          </div>
        </div>
      </header>

      {/* Navigation Section */}
      <nav className="flex-1 p-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <ul className="flex flex-col gap-2">
          {navigationItems.map((item, index) => (
            <li key={item.label}>
              <Button
                variant={item.isActive ? "default" : "ghost"}
                className={`w-full justify-start gap-3 h-10 px-3 ${
                  item.isActive
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <img
                  className="w-4 h-4 flex-shrink-0"
                  alt={`${item.label} icon`}
                  src={item.icon}
                />
                <span className="[font-family:'Inter',Helvetica] font-normal text-base">
                  {item.label}
                </span>
              </Button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer Section */}
      <footer className="border-t border-gray-200 p-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage
              src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-31.png"
              alt="Alex Johnson"
            />
            <AvatarFallback>AJ</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="[font-family:'Inter',Helvetica] font-medium text-gray-900 text-sm leading-5">
              Alex Johnson
            </p>
            <p className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-xs leading-4">
              Sales Rep
            </p>
          </div>
          <img
            className="w-3 h-4"
            alt="Dropdown arrow"
            src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-11.svg"
          />
        </div>
      </footer>
    </aside>
  );
};
