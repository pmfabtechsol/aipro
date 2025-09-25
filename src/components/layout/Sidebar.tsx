import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../ui/avatar";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

interface NavigationItem {
  icon: string;
  label: string;
  path: string;
  className?: string;
}

const navigationItems: NavigationItem[] = [
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame.svg",
    label: "Dashboard",
    path: "/dashboard",
    className: "w-4 h-4",
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-3.svg",
    label: "AI Chat",
    path: "/ai-chat",
    className: "w-5 h-4",
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-1.svg",
    label: "Clients",
    path: "/clients",
    className: "w-5 h-4",
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-14.svg",
    label: "Follow-ups",
    path: "/followups",
    className: "w-5 h-6",
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-13.svg",
    label: "Users",
    path: "/users",
    className: "w-5 h-4",
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-7.svg",
    label: "AI Knowledge",
    path: "/ai-knowledge",
    className: "w-3.5 h-4",
  },
  {
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/frame-2.svg",
    label: "Settings",
    path: "/admin-dashboard",
    className: "w-4 h-4",
  },
];

interface SidebarProps {
  onClose?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar = ({ onClose, isCollapsed = false, onToggleCollapse }: SidebarProps): JSX.Element => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLinkClick = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <aside className={`${isCollapsed ? 'w-16' : 'w-64'} h-screen flex flex-col bg-white border-r border-slate-200 shadow-[0px_1px_2px_#0000000d] transition-all duration-300 ease-in-out`}>
      <header className="flex items-center justify-between p-4 border-b border-slate-200">
        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center w-full' : ''}`}>
          <img
            className="w-8 h-8 flex-shrink-0"
            alt="ClientAI Pro Logo"
            src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div.svg"
          />
          {!isCollapsed && (
            <div className="flex flex-col">
              <h1 className="[font-family:'Inter',Helvetica] font-normal text-slate-900 text-lg leading-7">
                ClientAI Pro
              </h1>
              <p className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-xs leading-4">
                fabtechsol
              </p>
            </div>
          )}
        </div>
      </header>

      <nav className="flex-1 p-2">
        <div className="flex flex-col gap-1">
          {navigationItems.map((item, index) => (
            <Link key={item.path} to={item.path} onClick={handleLinkClick}>
              <Button
                variant={isActive(item.path) ? "default" : "ghost"}
                className={`w-full h-auto ${isCollapsed ? 'justify-center px-2 py-3' : 'justify-start gap-3 px-3 py-2'} ${
                  isActive(item.path)
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "text-slate-700 hover:bg-slate-100"
                } transition-all duration-200`}
                title={isCollapsed ? item.label : undefined}
              >
                <img
                  className={`${item.className || "w-4 h-4"} flex-shrink-0`}
                  alt={`${item.label} icon`}
                  src={item.icon}
                />
                {!isCollapsed && (
                  <span className="[font-family:'Inter',Helvetica] font-medium text-base truncate">
                    {item.label}
                  </span>
                )}
              </Button>
            </Link>
          ))}
        </div>
      </nav>

      <Separator />

      <footer className="p-4">
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
          <Avatar className="w-8 h-8 flex-shrink-0">
            <AvatarImage
              src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png"
              alt="Alex Johnson"
            />
            <AvatarFallback>AJ</AvatarFallback>
          </Avatar>

          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="[font-family:'Inter',Helvetica] font-medium text-slate-900 text-sm leading-5 truncate">
                  Alex Johnson
                </p>
                <p className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-xs leading-4 truncate">
                  Sales Manager
                </p>
              </div>

              <Button variant="ghost" size="sm" className="h-auto p-1 flex-shrink-0">
                <img
                  className="w-4 h-6"
                  alt="Menu options"
                  src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/button.svg"
                />
              </Button>
            </>
          )}
        </div>
      </footer>
    </aside>
  );
};
