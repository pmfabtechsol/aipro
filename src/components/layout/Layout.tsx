import React, { useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Button } from "../ui/button";
import { MenuIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps): JSX.Element => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleSidebarCollapse = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleToggleClick = () => {
    if (isDesktop) {
      toggleSidebarCollapse();
    } else {
      setSidebarOpen(!sidebarOpen);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      <div 
        className={`fixed inset-0 bg-black transition-opacity duration-300 z-40 lg:hidden ${
          sidebarOpen ? 'bg-opacity-50 pointer-events-auto' : 'bg-opacity-0 pointer-events-none'
        }`}
        onClick={() => setSidebarOpen(false)}
      />
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 z-50 transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <Sidebar 
          onClose={() => setSidebarOpen(false)}
          isCollapsed={isDesktop ? sidebarCollapsed : false}
          onToggleCollapse={toggleSidebarCollapse}
        />
      </div>
      
      {/* Main content */}
      <main className={`flex-1 min-w-0 transition-all duration-300 ease-in-out ${isDesktop && sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
        {/* Header with toggle button - always visible */}
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            {/* Toggle button for all screen sizes */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToggleClick}
              className="p-2 hover:bg-slate-100 rounded-md border border-slate-200 transition-colors"
              title={
                isDesktop 
                  ? (sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar")
                  : (sidebarOpen ? "Close sidebar" : "Open sidebar")
              }
            >
              {isDesktop ? (
                sidebarCollapsed ? (
                  <ChevronRightIcon className="w-5 h-5 text-slate-600" />
                ) : (
                  <ChevronLeftIcon className="w-5 h-5 text-slate-600" />
                )
              ) : (
                sidebarOpen ? (
                  <ChevronLeftIcon className="w-5 h-5 text-slate-600" />
                ) : (
                  <MenuIcon className="w-5 h-5 text-slate-600" />
                )
              )}
            </Button>
            
            <h1 className="text-lg font-semibold text-slate-900">ClientAI Pro</h1>
          </div>

          {/* User info on the right */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-slate-600">Online</span>
            </div>
            <Button variant="ghost" size="sm" className="p-1">
              <img
                className="w-8 h-8 rounded-full"
                src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png"
                alt="User avatar"
              />
            </Button>
          </div>
        </div>
        
        <div className="w-full">
          {children}
        </div>
      </main>
    </div>
  );
};
