import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "../../../../components/ui/breadcrumb";
import { Button } from "../../../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../../../../components/ui/tabs";

export const PrimaryContactsSection = (): JSX.Element => {
  const clientInfoData = [
    { label: "Owner Sales Rep", value: "Alex Johnson" },
    { label: "Industry", value: "Technology" },
    { label: "Company Size", value: "500-1000 employees" },
    { label: "First Contact", value: "Jan 15, 2024" },
  ];

  const dealStatusData = [
    {
      label: "Priority",
      value: "High",
      badge: true,
      badgeColor: "bg-red-100 text-red-800",
    },
    { label: "Expected Close", value: "Mar 30, 2024" },
    { label: "Probability", value: "75%" },
    { label: "Last Activity", value: "2 hours ago" },
  ];

  const nextActionsData = [
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-23.svg",
      title: "Schedule product demo",
      subtitle: "Due: Tomorrow, 2:00 PM",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      buttonColor: "bg-yellow-600",
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-27.svg",
      title: "Send updated proposal",
      subtitle: "Due: Friday, 5:00 PM",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      buttonColor: "bg-blue-600",
    },
  ];

  const primaryContactsData = [
    {
      avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-29.png",
      name: "Sarah Mitchell",
      role: "CTO • sarah.mitchell@techcorp.com",
    },
    {
      avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-33.png",
      name: "Mike Rodriguez",
      role: "VP Engineering • mike.rodriguez@techcorp.com",
    },
  ];

  const aiInsightsData = {
    dealStatus: {
      label: "Deal Status",
      value: "Strong Interest",
      indicator: "bg-green-500",
    },
    budgetRange: { label: "Budget Range", value: "$100K - $150K" },
    suggestedFollowUp: {
      label: "Suggested Follow-up",
      value:
        "Schedule a technical demo focusing on scalability features. Client mentioned concerns about handling 10x growth.",
    },
    keyConcerns: {
      label: "Key Concerns",
      tags: ["Integration", "Scalability", "Support"],
    },
  };

  const quickActionsData = [
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-27.svg",
      text: "Generate Proposal",
      bgColor: "bg-blue-600",
      textColor: "text-white",
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-32.svg",
      text: "Generate Presentation",
      bgColor: "bg-green-600",
      textColor: "text-white",
      multiLine: true,
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-19.svg",
      text: "Generate Budget",
      bgColor: "bg-purple-600",
      textColor: "text-white",
    },
    {
      icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-35.svg",
      text: "UX Pilot AI Chat",
      bgColor: "bg-white",
      textColor: "text-gray-700",
      border: true,
    },
  ];

  return (
    <div className="w-full flex flex-col translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
      <header className="w-full h-[73px] flex bg-white border-b border-gray-200 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:100ms]">
        <div className="mt-4 w-full max-w-[1136px] ml-6 flex justify-between items-center">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="#"
                  className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm"
                >
                  Clients
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>
                <img
                  className="w-[7.5px] h-4"
                  alt="Separator"
                  src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-22.svg"
                />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <span className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-sm">
                  Client Details
                </span>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <img
            className="w-[74px] h-10"
            alt="User menu"
            src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-9.svg"
          />
        </div>
      </header>

      <div className="w-full flex">
        <div className="flex-1 max-w-[864px] flex flex-col">
          <div className="w-full h-[117px] flex bg-white border-b border-gray-200 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <div className="mt-6 w-full max-w-[816px] ml-6 flex justify-between items-start">
              <div className="flex gap-4">
                <Avatar className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                  <AvatarFallback className="[font-family:'Inter',Helvetica] font-normal text-white text-xl bg-transparent">
                    TC
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-col gap-2">
                  <h1 className="[font-family:'Inter',Helvetica] font-bold text-gray-900 text-2xl">
                    TechCorp Solutions
                  </h1>

                  <div className="flex gap-4 items-center">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      Active
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                      Negotiation
                    </Badge>
                    <span className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-lg">
                      $125,000
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="bg-blue-600 hover:bg-blue-700 h-auto px-4 py-2.5">
                  <img
                    className="w-4 h-5 mr-2"
                    alt="Edit"
                    src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-20.svg"
                  />
                  Edit
                </Button>

                <Button variant="outline" className="h-auto px-4 py-2.5">
                  <img
                    className="w-4 h-5 mr-2"
                    alt="Share"
                    src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-21.svg"
                  />
                  Share
                </Button>
              </div>
            </div>
          </div>

          <div className="w-full h-[55px] flex bg-white border-b border-gray-200 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:300ms]">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="h-[55px] bg-transparent border-0 rounded-none p-0 ml-6">
                <TabsTrigger
                  value="overview"
                  className="h-[54px] border-b-2 border-blue-600 bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-4"
                >
                  <span className="[font-family:'Inter',Helvetica] font-medium text-blue-600 text-sm">
                    Overview
                  </span>
                </TabsTrigger>
                <TabsTrigger
                  value="history"
                  className="h-[54px] border-b-2 border-transparent bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-4"
                >
                  <span className="[font-family:'Inter',Helvetica] font-medium text-gray-500 text-sm">
                    History
                  </span>
                </TabsTrigger>
                <TabsTrigger
                  value="proposals"
                  className="h-[54px] border-b-2 border-transparent bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-4"
                >
                  <span className="[font-family:'Inter',Helvetica] font-medium text-gray-500 text-sm">
                    Proposals
                  </span>
                </TabsTrigger>
                <TabsTrigger
                  value="follow-ups"
                  className="h-[54px] border-b-2 border-transparent bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none px-4"
                >
                  <span className="[font-family:'Inter',Helvetica] font-medium text-gray-500 text-sm">
                    Follow-ups
                  </span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="w-full flex">
            <div className="mt-6 w-full max-w-[816px] ml-6 flex flex-col gap-6">
              <div className="w-full flex gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
                <Card className="flex-1 max-w-[396px]">
                  <CardHeader>
                    <CardTitle className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-lg">
                      Client Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {clientInfoData.map((item, index) => (
                      <div key={index} className="flex justify-between">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-base">
                          {item.label}
                        </span>
                        <span className="[font-family:'Inter',Helvetica] font-medium text-gray-900 text-base">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="flex-1 max-w-[396px]">
                  <CardHeader>
                    <CardTitle className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-lg">
                      Deal Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {dealStatusData.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <span className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-base">
                          {item.label}
                        </span>
                        {item.badge ? (
                          <Badge
                            className={`${item.badgeColor} hover:${item.badgeColor}`}
                          >
                            {item.value}
                          </Badge>
                        ) : (
                          <span className="[font-family:'Inter',Helvetica] font-medium text-gray-900 text-base">
                            {item.value}
                          </span>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <Card className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:500ms]">
                <CardHeader>
                  <CardTitle className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-lg">
                    Next Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {nextActionsData.map((action, index) => (
                    <div
                      key={index}
                      className={`flex justify-between items-center p-3 rounded-lg border ${action.bgColor} ${action.borderColor}`}
                    >
                      <div className="flex gap-3 items-center">
                        <img
                          className="w-4 h-6"
                          alt="Action icon"
                          src={action.icon}
                        />
                        <div className="flex flex-col">
                          <span className="[font-family:'Inter',Helvetica] font-medium text-gray-900 text-base">
                            {action.title}
                          </span>
                          <span className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm">
                            {action.subtitle}
                          </span>
                        </div>
                      </div>
                      <Button
                        className={`${action.buttonColor} hover:${action.buttonColor}/90 h-auto px-3 py-1`}
                      >
                        <span className="[font-family:'Inter',Helvetica] font-normal text-white text-sm">
                          Complete
                        </span>
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
                <CardHeader>
                  <CardTitle className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-lg">
                    Primary Contacts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {primaryContactsData.map((contact, index) => (
                    <div
                      key={index}
                      className="flex gap-4 items-center p-3 rounded-lg border border-gray-200"
                    >
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={contact.avatar} alt={contact.name} />
                        <AvatarFallback>
                          {contact.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="[font-family:'Inter',Helvetica] font-medium text-gray-900 text-base">
                          {contact.name}
                        </div>
                        <div className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm">
                          {contact.role}
                        </div>
                      </div>
                      <img
                        className="w-[72px] h-10"
                        alt="Contact actions"
                        src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-27.svg"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <div className="w-80 flex flex-col gap-6 bg-gray-50 border-l border-gray-200 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:700ms]">
          <Card className="ml-[25px] mt-6 w-[271px]">
            <CardHeader>
              <CardTitle className="flex gap-2 items-center">
                <img
                  className="w-4 h-6"
                  alt="AI"
                  src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-29.svg"
                />
                <span className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-lg">
                  AI Insights
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <span className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm">
                  {aiInsightsData.dealStatus.label}
                </span>
                <div className="flex gap-2 items-center">
                  <div
                    className={`w-3 h-3 rounded-full ${aiInsightsData.dealStatus.indicator}`}
                  />
                  <span className="[font-family:'Inter',Helvetica] font-medium text-gray-900 text-sm">
                    {aiInsightsData.dealStatus.value}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm">
                  {aiInsightsData.budgetRange.label}
                </span>
                <span className="[font-family:'Inter',Helvetica] font-medium text-gray-900 text-sm block">
                  {aiInsightsData.budgetRange.value}
                </span>
              </div>

              <div className="space-y-1">
                <span className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm">
                  {aiInsightsData.suggestedFollowUp.label}
                </span>
                <p className="[font-family:'Inter',Helvetica] font-normal text-gray-700 text-sm leading-5">
                  {aiInsightsData.suggestedFollowUp.value}
                </p>
              </div>

              <div className="space-y-1">
                <span className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm">
                  {aiInsightsData.keyConcerns.label}
                </span>
                <div className="flex gap-1 flex-wrap">
                  {aiInsightsData.keyConcerns.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="ml-[25px] w-[271px]">
            <CardHeader>
              <CardTitle className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-lg">
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActionsData.map((action, index) => (
                <Button
                  key={index}
                  className={`w-full h-auto ${action.bgColor} ${action.textColor} hover:${action.bgColor}/90 ${action.border ? "border border-gray-300" : ""} ${action.multiLine ? "h-[72px]" : "h-12"}`}
                  variant={action.border ? "outline" : "default"}
                >
                  <img
                    className="w-4 h-6 mr-2"
                    alt="Action"
                    src={action.icon}
                  />
                  {action.multiLine ? (
                    <div className="flex flex-col">
                      <span className="[font-family:'Inter',Helvetica] font-normal text-base">
                        Generate
                      </span>
                      <span className="[font-family:'Inter',Helvetica] font-normal text-base">
                        Presentation
                      </span>
                    </div>
                  ) : (
                    <span className="[font-family:'Inter',Helvetica] font-normal text-base">
                      {action.text}
                    </span>
                  )}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
