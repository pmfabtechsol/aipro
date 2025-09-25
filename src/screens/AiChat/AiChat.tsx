import React from "react";
import { ChatSection } from "./sections/ChatSection/ChatSection";
import { ClientContextSection } from "./sections/ClientContextSection/ClientContextSection";

export const AiChat = (): JSX.Element => {
  return (
    <div
      className="flex flex-col items-start relative bg-white translate-y-[-1rem] animate-fade-in opacity-0"
      data-model-id="5:2426"
    >
      <div className="relative w-full h-screen bg-gray-50 border-0 border-none overflow-hidden">
        <div className="w-full flex h-full">
          <div className="flex-1 lg:w-[78%] relative translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] flex flex-col">
            <ChatSection />
          </div>
          <div className="hidden lg:block lg:w-[22%] relative translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            <ClientContextSection />
          </div>
        </div>
      </div>
    </div>
  );
};
