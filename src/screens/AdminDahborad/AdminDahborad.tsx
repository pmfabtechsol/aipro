import React from "react";
import { TopPerformingSalesAgentsSection } from "./sections/TopPerformingSalesAgentsSection/TopPerformingSalesAgentsSection";

export const AdminDahborad = (): JSX.Element => {
  return (
    <div
      className="flex flex-col items-start w-full min-h-screen bg-white translate-y-[-1rem] animate-fade-in opacity-0"
      data-model-id="5:2151"
    >
      <div className="w-full min-h-screen bg-[linear-gradient(135deg,rgba(248,250,252,1)_0%,rgba(239,246,255,1)_100%)]">
        <TopPerformingSalesAgentsSection />
      </div>
    </div>
  );
};
