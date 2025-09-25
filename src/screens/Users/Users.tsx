import React from "react";
import { UserManagementSection } from "./sections/UserManagementSection/UserManagementSection";

export const Users = (): JSX.Element => {
  return (
    <div
      className="flex flex-col w-full min-h-screen bg-white translate-y-[-1rem] animate-fade-in opacity-0"
      data-model-id="5:3153"
    >
      <div className="flex-1 bg-gray-50 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <UserManagementSection />
      </div>
    </div>
  );
};
