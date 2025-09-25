import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const conversationData = [
  {
    id: 1,
    name: "Sarah Johnson",
    preview: "Interested in premium package...",
    time: "2m ago",
    isActive: true,
  },
  {
    id: 2,
    name: "Mike Chen",
    preview: "Budget discussion for Q1...",
    time: "1h ago",
    isActive: false,
  },
  {
    id: 3,
    name: "Emma Davis",
    preview: "Follow-up on proposal...",
    time: "3h ago",
    isActive: false,
  },
  {
    id: 4,
    name: "Robert Kim",
    preview: "Technical requirements...",
    time: "5h ago",
    isActive: false,
  },
];

export const InsightsSection = (): JSX.Element => {
  return (
    <aside className="w-64 h-[1440px] flex flex-col bg-white border-r border-solid border-gray-200 shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] translate-y-[-1rem] animate-fade-in opacity-0">
      <header className="w-full h-[93px] flex items-center border-b border-solid border-gray-200 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <div className="ml-6 flex items-center gap-3">
          <img
            className="w-10 h-10"
            alt="ClientAI Pro Logo"
            src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-19.svg"
          />
          <div className="flex flex-col">
            <h1 className="[font-family:'Inter',Helvetica] font-bold text-gray-900 text-lg tracking-[0] leading-7 whitespace-nowrap">
              ClientAI Pro
            </h1>
            <p className="text-gray-500 text-xs leading-4 [font-family:'Inter',Helvetica] font-normal tracking-[0] whitespace-nowrap">
              AI Chat Interface
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <div className="ml-4 mt-4">
          <h2 className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-xs tracking-[0.30px] leading-4 whitespace-nowrap">
            Recent Conversations
          </h2>
        </div>

        <nav className="ml-4 flex flex-col gap-2">
          {conversationData.map((conversation, index) => (
            <Card
              key={conversation.id}
              className={`w-[223px] h-auto cursor-pointer transition-colors hover:bg-gray-50 translate-y-[-1rem] animate-fade-in opacity-0 ${
                conversation.isActive
                  ? "bg-blue-50 border-blue-200"
                  : "bg-transparent border-transparent"
              }`}
              style={
                {
                  "--animation-delay": `${600 + index * 100}ms`,
                } as React.CSSProperties
              }
            >
              <CardContent className="p-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="[font-family:'Inter',Helvetica] font-medium text-gray-900 text-sm tracking-[0] leading-5 whitespace-nowrap truncate">
                      {conversation.name}
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-xs tracking-[0] leading-4 whitespace-nowrap truncate">
                      {conversation.preview}
                    </p>
                  </div>
                  <div className="ml-2 flex-shrink-0">
                    <span className="[font-family:'Inter',Helvetica] font-normal text-gray-400 text-xs tracking-[0] leading-normal">
                      {conversation.time}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </nav>
      </main>
    </aside>
  );
};
