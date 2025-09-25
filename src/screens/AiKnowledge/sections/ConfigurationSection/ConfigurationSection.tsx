import { CheckCircleIcon, PlayIcon, PlusIcon, SaveIcon } from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../../components/ui/collapsible";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../../components/ui/tabs";
import { Textarea } from "../../../../components/ui/textarea";

const tabsData = [
  {
    id: "chat-ai",
    label: "Chat AI",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-13.svg",
    active: true,
  },
  {
    id: "proposal-ai",
    label: "Proposal AI",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-17.svg",
    active: false,
  },
  {
    id: "presentation-ai",
    label: "Presentation AI",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-12.svg",
    active: false,
  },
  {
    id: "budget-ai",
    label: "Budget AI",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-19.svg",
    active: false,
  },
];

const systemInstructionsText = `You are a professional sales assistant AI for ClientAI Pro. Your role is to help sales representatives manage client relationships effectively.

Always maintain a professional yet friendly tone. Focus on understanding client needs, qualifying leads, and providing actionable insights.

Key responsibilities: - Analyze client conversations for deal stage and priority - Suggest follow-up actions and timing - Identify budget ranges and decision makers - Provide deal probability assessments - Generate relevant questions to qualify prospects`;

export const ConfigurationSection = (): JSX.Element => {
  return (
    <div className="w-full flex flex-col translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
      <header className="w-full h-[89px] flex bg-white border-b border-gray-200">
        <div className="mt-4 w-full max-w-[1136px] mx-6 flex justify-between items-start">
          <div className="flex flex-col translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:100ms]">
            <h1 className="text-2xl font-bold text-gray-900 leading-8 [font-family:'Inter',Helvetica]">
              AI Knowledge Base
            </h1>
            <p className="text-base font-normal text-gray-600 leading-6 [font-family:'Inter',Helvetica]">
              Configure AI models and templates for optimal performance
            </p>
          </div>

          <div className="mt-3 flex gap-4 items-center translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <div className="flex gap-2 items-center">
              <img
                className="w-3 h-4"
                alt="Status indicator"
                src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-16.svg"
              />
              <span className="text-sm font-normal text-gray-500 [font-family:'Inter',Helvetica]">
                All Systems Online
              </span>
            </div>
            <Avatar className="w-8 h-8">
              <AvatarImage src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-6 p-6">
        <Card className="w-full bg-white rounded-lg border border-gray-200 shadow-[0px_1px_2px_#0000000d] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:300ms]">
          <CardContent className="p-0">
            <Tabs defaultValue="chat-ai" className="w-full">
              <TabsList className="w-full h-[55px] bg-transparent border-b border-gray-200 rounded-none p-0 justify-start">
                {tabsData.map((tab, index) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className={`flex gap-2 items-center px-6 py-4 h-[54px] border-b-2 rounded-none data-[state=active]:border-blue-800 data-[state=active]:text-blue-800 data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500 bg-transparent translate-y-[-1rem] animate-fade-in opacity-0`}
                    style={
                      {
                        "--animation-delay": `${400 + index * 100}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <img
                      className="w-[17.5px] h-[17px]"
                      alt={`${tab.label} icon`}
                      src={tab.icon}
                    />
                    <span className="text-sm font-medium [font-family:'Inter',Helvetica]">
                      {tab.label}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="chat-ai" className="p-6 space-y-6">
                <div className="bg-gray-50 rounded-lg p-6 space-y-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
                  <h2 className="text-lg font-normal text-gray-900 [font-family:'Inter',Helvetica]">
                    AI Persona Configuration
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="persona-name"
                        className="text-sm font-medium text-gray-700 [font-family:'Inter',Helvetica]"
                      >
                        Persona Name
                      </Label>
                      <Input
                        id="persona-name"
                        defaultValue="Sales Assistant Pro"
                        className="bg-white border-gray-300 [font-family:'Inter',Helvetica]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="response-style"
                        className="text-sm font-medium text-gray-700 [font-family:'Inter',Helvetica]"
                      >
                        Response Style
                      </Label>
                      <Select defaultValue="professional-friendly">
                        <SelectTrigger className="bg-white border-gray-300 [font-family:'Inter',Helvetica]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="professional-friendly">
                            Professional & Friendly
                          </SelectItem>
                          <SelectItem value="casual">Casual</SelectItem>
                          <SelectItem value="formal">Formal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:900ms]">
                  <h2 className="text-lg font-normal text-gray-900 [font-family:'Inter',Helvetica]">
                    System Instructions
                  </h2>
                  <Textarea
                    defaultValue={systemInstructionsText}
                    className="min-h-[210px] bg-white border-gray-300 text-[#adaebc] [font-family:'Inter',Helvetica] resize-none"
                  />
                </div>

                <div className="space-y-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms]">
                  <h2 className="text-lg font-normal text-gray-900 [font-family:'Inter',Helvetica]">
                    Training Examples
                  </h2>

                  <div className="space-y-4">
                    <Collapsible defaultOpen>
                      <Card className="border border-gray-300 rounded-lg">
                        <CardContent className="p-4">
                          <CollapsibleTrigger className="w-full flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-700 [font-family:'Inter',Helvetica]">
                              Example 1: Initial Contact
                            </span>
                            <img
                              className="w-[12.25px] h-6"
                              alt="Expand button"
                              src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/button-3.svg"
                            />
                          </CollapsibleTrigger>

                          <CollapsibleContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <Label className="text-xs font-normal text-gray-500 [font-family:'Inter',Helvetica]">
                                  Input
                                </Label>
                                <div className="bg-white border border-gray-200 rounded p-3 min-h-[70px]">
                                  <p className="text-sm text-black [font-family:'Inter',Helvetica] leading-5">
                                    Client: Hi, I'm looking for a CRM solution
                                    for my team of 20 people.
                                  </p>
                                </div>
                              </div>

                              <div className="space-y-1">
                                <Label className="text-xs font-normal text-gray-500 [font-family:'Inter',Helvetica]">
                                  Expected Response
                                </Label>
                                <div className="bg-white border border-gray-200 rounded p-3 min-h-[70px]">
                                  <p className="text-sm text-black [font-family:'Inter',Helvetica] leading-5">
                                    Great! I'd love to help you find the right
                                    CRM solution. Can you tell me more about
                                    your current process and what specific
                                    challenges you're facing?
                                  </p>
                                </div>
                              </div>
                            </div>
                          </CollapsibleContent>
                        </CardContent>
                      </Card>
                    </Collapsible>

                    <Button
                      variant="outline"
                      className="w-full h-11 border-2 border-dashed border-gray-300 bg-transparent hover:bg-gray-50 transition-colors"
                    >
                      <PlusIcon className="w-3.5 h-5 mr-2" />
                      <span className="text-base font-normal text-gray-500 [font-family:'Inter',Helvetica]">
                        Add Training Example
                      </span>
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="w-full bg-white rounded-lg border border-gray-200 shadow-[0px_1px_2px_#0000000d] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1100ms]">
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <div className="flex gap-4 items-center">
                <div className="flex gap-2 items-center">
                  <CheckCircleIcon className="w-3.5 h-5 text-green-500" />
                  <span className="text-sm font-normal text-gray-500 [font-family:'Inter',Helvetica]">
                    All changes saved
                  </span>
                </div>
                <span className="text-xs font-normal text-gray-400 [font-family:'Inter',Helvetica]">
                  Last updated: 2 minutes ago
                </span>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="h-auto px-4 py-2 border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  <PlayIcon className="w-3.5 h-6 mr-2" />
                  <span className="text-base font-normal text-gray-700 [font-family:'Inter',Helvetica]">
                    Test AI
                  </span>
                </Button>

                <Button className="h-auto px-6 py-2 bg-blue-800 hover:bg-blue-900 transition-colors">
                  <SaveIcon className="w-3.5 h-6 mr-2" />
                  <span className="text-base font-normal text-white [font-family:'Inter',Helvetica]">
                    SaveIcon Changes
                  </span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
