import React from "react";
import { UpcomingMeetingsSection } from "./sections/UpcomingMeetingsSection/UpcomingMeetingsSection";

export const Dashboard = (): JSX.Element => {
  return (
    <div
      className="flex flex-col items-start relative bg-white translate-y-[-1rem] animate-fade-in opacity-0"
      data-model-id="5:28"
    >
      <div className="relative w-full min-h-screen border-0 border-none bg-[linear-gradient(135deg,rgba(248,250,252,1)_0%,rgba(239,246,255,1)_50%,rgba(238,242,255,1)_100%)]">
        <UpcomingMeetingsSection />
      </div>
    </div>
  );
};
