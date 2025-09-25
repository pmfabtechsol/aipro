import {
  BarChart3Icon,
  CalculatorIcon,
  FileTextIcon,
  PresentationIcon,
} from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";

const analysisData = {
  dealStage: "Negotiation",
  budgetEstimate: "$15,000 - $25,000",
  priority: "High",
  suggestedAction: "Send detailed ROI breakdown and schedule demo call",
};

const quickActions = [
  {
    label: "Generate Proposal",
    icon: FileTextIcon,
    gradient:
      "bg-[linear-gradient(90deg,rgba(37,99,235,1)_0%,rgba(29,78,216,1)_100%)]",
  },
  {
    label: "Generate Presentation",
    icon: PresentationIcon,
    gradient:
      "bg-[linear-gradient(90deg,rgba(22,163,74,1)_0%,rgba(21,128,61,1)_100%)]",
  },
  {
    label: "Generate Budget",
    icon: CalculatorIcon,
    gradient:
      "bg-[linear-gradient(90deg,rgba(147,51,234,1)_0%,rgba(126,34,206,1)_100%)]",
  },
];

const clientInfo = {
  name: "Sarah Johnson",
  title: "Marketing Director",
  avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-29.png",
  details: [
    "Company: TechCorp Solutions",
    "Industry: Software Development",
    "Team Size: 50-100 employees",
    "Last Contact: 2 hours ago",
  ],
};

export const ClientContextSection = (): JSX.Element => {
  return (
    <aside className="w-full h-full bg-white border-l border-border overflow-y-auto">
      <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
        <Card className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] border-blue-100 bg-[linear-gradient(135deg,rgba(239,246,255,1)_0%,rgba(238,242,255,1)_100%)]">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-normal text-gray-900 [font-family:'Inter',Helvetica]">
              <BarChart3Icon className="w-4 h-4" />
              AI Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700 [font-family:'Inter',Helvetica]">
                Deal Stage
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="text-sm text-gray-900 [font-family:'Inter',Helvetica]">
                  {analysisData.dealStage}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700 [font-family:'Inter',Helvetica]">
                Budget Estimate
              </div>
              <div className="text-sm text-gray-900 [font-family:'Inter',Helvetica]">
                {analysisData.budgetEstimate}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700 [font-family:'Inter',Helvetica]">
                Priority
              </div>
              <Badge className="bg-red-100 text-red-800 hover:bg-red-100 text-xs font-medium [font-family:'Inter',Helvetica]">
                {analysisData.priority}
              </Badge>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700 [font-family:'Inter',Helvetica]">
                Suggested Next Action
              </div>
              <div className="text-sm text-gray-900 [font-family:'Inter',Helvetica] leading-5">
                {analysisData.suggestedAction}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-normal text-gray-900 [font-family:'Inter',Helvetica]">
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action, index) => (
              <Button
                key={action.label}
                className={`w-full h-11 ${action.gradient} text-white font-medium text-sm [font-family:'Inter',Helvetica] hover:opacity-90 transition-opacity`}
              >
                <action.icon className="w-3.5 h-3.5 mr-2" />
                {action.label}
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-normal text-gray-900 [font-family:'Inter',Helvetica]">
              Client Context
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src={clientInfo.avatar} alt={clientInfo.name} />
                <AvatarFallback className="text-xs">
                  {clientInfo.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="text-sm font-medium text-gray-900 [font-family:'Inter',Helvetica]">
                  {clientInfo.name}
                </div>
                <div className="text-xs text-gray-500 [font-family:'Inter',Helvetica]">
                  {clientInfo.title}
                </div>
              </div>
            </div>

            <div className="space-y-1">
              {clientInfo.details.map((detail, index) => (
                <div
                  key={index}
                  className="text-xs text-gray-600 [font-family:'Inter',Helvetica]"
                >
                  • {detail}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </aside>
  );
};
