import React from "react";
import { FollowUpsSection } from "./sections/FollowUpsSection/FollowUpsSection";

export const Followups = (): JSX.Element => {
  return (
    <div
      className="flex min-h-screen bg-slate-50 translate-y-[-1rem] animate-fade-in opacity-0"
      data-model-id="5:920"
    >
      <FollowUpsSection />
    </div>
  );
};
