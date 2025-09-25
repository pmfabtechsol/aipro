import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { Separator } from "../../../../components/ui/separator";

export const SidebarSection = (): JSX.Element => {
  const navigationItems = [
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame.svg",
      label: "Dashboard",
      isActive: false,
      className: "w-4 h-4",
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-3.svg",
      label: "AI Chat",
      isActive: false,
      className: "w-5 h-4",
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-1.svg",
      label: "Clients",
      isActive: false,
      className: "w-5 h-4",
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-3.svg",
      label: "Follow-ups",
      isActive: true,
      className: "w-5 h-6",
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-13.svg",
      label: "Users",
      isActive: false,
      className: "w-5 h-4",
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-7.svg",
      label: "AI Knowledge",
      isActive: false,
      className: "w-3.5 h-4",
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-2.svg",
      label: "Settings",
      isActive: false,
      className: "w-4 h-4",
    },
  ];

  return (
    <aside className="w-64 h-screen flex flex-col bg-white border-r border-slate-200 shadow-[0px_1px_2px_#0000000d] translate-y-[-1rem] animate-fade-in opacity-0">
      <header className="flex items-center p-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <img
            className="w-8 h-8"
            alt="ClientAI Pro Logo"
            src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div.svg"
          />
          <div className="flex flex-col">
            <h1 className="[font-family:'Inter',Helvetica] font-normal text-slate-900 text-lg leading-7">
              ClientAI Pro
            </h1>
            <p className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-xs leading-4">
              fabtechsol
            </p>
          </div>
        </div>
      </header>

      <nav className="flex-1 p-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <div className="flex flex-col gap-2">
          {navigationItems.map((item, index) => (
            <Button
              key={item.label}
              variant={item.isActive ? "default" : "ghost"}
              className={`h-auto justify-start gap-3 px-3 py-2 ${
                item.isActive
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "text-slate-700 hover:bg-slate-100"
              } translate-y-[-1rem] animate-fade-in opacity-0`}
              style={
                {
                  "--animation-delay": `${300 + index * 100}ms`,
                } as React.CSSProperties
              }
            >
              <img
                className={item.className}
                alt={`${item.label} icon`}
                src={item.icon}
              />
              <span className="[font-family:'Inter',Helvetica] font-medium text-base">
                {item.label}
              </span>
            </Button>
          ))}
        </div>
      </nav>

      <Separator />

      <footer className="p-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms]">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage
              src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png"
              alt="Alex Johnson"
            />
            <AvatarFallback>AJ</AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <p className="[font-family:'Inter',Helvetica] font-medium text-slate-900 text-sm leading-5">
              Alex Johnson
            </p>
            <p className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-xs leading-4">
              Sales Manager
            </p>
          </div>

          <Button variant="ghost" size="sm" className="h-auto p-1">
            <img
              className="w-4 h-6"
              alt="Menu options"
              src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/button.svg"
            />
          </Button>
        </div>
      </footer>
    </aside>
  );
};
