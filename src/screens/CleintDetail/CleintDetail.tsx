import React from "react";
import { PrimaryContactsSection } from "./sections/PrimaryContactsSection/PrimaryContactsSection";

export const CleintDetail = (): JSX.Element => {
  return (
    <main
      className="flex flex-col items-start w-full min-h-screen bg-gray-50 translate-y-[-1rem] animate-fade-in opacity-0"
      data-model-id="5:1341"
    >
      <PrimaryContactsSection />
    </main>
  );
};
