import React from "react";
import { ConfigurationSection } from "./sections/ConfigurationSection/ConfigurationSection";

export const AiKnowledge = (): JSX.Element => {
  return (
    <main
      className="flex flex-col items-start w-full min-h-screen bg-white translate-y-[-1rem] animate-fade-in opacity-0"
      data-model-id="5:704"
    >
      <div className="w-full min-h-screen bg-gray-50">
        <ConfigurationSection />
      </div>
    </main>
  );
};
