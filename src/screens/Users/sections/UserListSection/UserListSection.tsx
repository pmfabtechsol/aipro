import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { Separator } from "../../../../components/ui/separator";

export const UserListSection = (): JSX.Element => {
  const navigationItems = [
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame.svg",
      label: "Dashboard",
      isActive: false,
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-6.svg",
      label: "AI Chat",
      isActive: false,
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-1.svg",
      label: "Clients",
      isActive: false,
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-23.svg",
      label: "Follow-ups",
      isActive: false,
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-1.svg",
      label: "Users",
      isActive: true,
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-7.svg",
      label: "AI Knowledge",
      isActive: false,
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-2.svg",
      label: "Settings",
      isActive: false,
    },
  ];

  return (
    <aside className="w-64 h-screen flex flex-col bg-white border-r shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] translate-y-[-1rem] animate-fade-in opacity-0">
      <header className="flex items-center gap-3 p-6 border-b">
        <img
          className="w-8 h-8"
          alt="ClientAI Pro Logo"
          src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div.svg"
        />
        <div className="flex flex-col">
          <h1 className="[font-family:'Inter',Helvetica] font-bold text-gray-900 text-lg tracking-[0] leading-7">
            ClientAI Pro
          </h1>
          <p className="font-normal text-gray-500 text-xs leading-4 [font-family:'Inter',Helvetica] tracking-[0]">
            Admin Portal
          </p>
        </div>
      </header>

      <nav className="flex-1 p-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <ul className="space-y-2">
          {navigationItems.map((item, index) => (
            <li key={item.label}>
              <Button
                variant={item.isActive ? "default" : "ghost"}
                className={`w-full justify-start gap-3 h-auto py-2 px-3 ${
                  item.isActive
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <img
                  className="w-4 h-4 flex-shrink-0"
                  alt={`${item.label} icon`}
                  src={item.icon}
                />
                <span className="[font-family:'Inter',Helvetica] font-medium text-base tracking-[0] leading-6">
                  {item.label}
                </span>
              </Button>
            </li>
          ))}
        </ul>
      </nav>

      <Separator />

      <footer className="p-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage
              src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png"
              alt="Admin User"
            />
            <AvatarFallback>AU</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 text-sm leading-5 [font-family:'Inter',Helvetica] tracking-[0] truncate">
              Admin User
            </p>
            <p className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-xs tracking-[0] leading-4 truncate">
              admin@fabtechsol.com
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
