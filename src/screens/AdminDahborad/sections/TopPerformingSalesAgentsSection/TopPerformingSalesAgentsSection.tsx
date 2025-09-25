import { BellIcon } from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const metricCards = [
  {
    title: "All Clients",
    value: "2,847",
    change: "+12%",
    changeText: "from last month",
    changeColor: "text-emerald-600",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-4.svg",
  },
  {
    title: "All Sales Users",
    value: "47",
    change: "+3",
    changeText: "this month",
    changeColor: "text-emerald-600",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-6.svg",
  },
  {
    title: "Global Closing Ratio",
    value: "23.4%",
    change: "+2.1%",
    changeText: "improvement",
    changeColor: "text-emerald-600",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-5.svg",
  },
  {
    title: "Revenue",
    value: "$1.2M",
    change: "+18%",
    changeText: "from last month",
    changeColor: "text-emerald-600",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-11.svg",
  },
];

const upcomingMeetings = [
  {
    company: "TechCorp Inc.",
    time: "Today, 2:00 PM",
    bgColor: "bg-red-50",
  },
  {
    company: "Global Solutions",
    time: "Tomorrow, 10:00 AM",
    bgColor: "bg-orange-50",
  },
  {
    company: "StartupXYZ",
    time: "Jan 27, 3:30 PM",
    bgColor: "bg-slate-100",
  },
];

const topPerformers = [
  {
    name: "Alex Johnson",
    role: "Senior Sales Rep",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png",
    revenue: "$240K",
    closeRate: "32% close rate",
    roleColor: "bg-blue-100",
    gradient:
      "bg-[linear-gradient(90deg,rgba(248,250,252,1)_0%,rgba(239,246,255,0.3)_100%)]",
  },
  {
    name: "Sarah Chen",
    role: "Account Executive",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-30.png",
    revenue: "$198K",
    closeRate: "28% close rate",
    roleColor: "bg-purple-100",
    gradient:
      "bg-[linear-gradient(90deg,rgba(248,250,252,1)_0%,rgba(250,245,255,0.3)_100%)]",
  },
  {
    name: "Mike Rodriguez",
    role: "Sales Manager",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-31.png",
    revenue: "$175K",
    closeRate: "26% close rate",
    roleColor: "bg-orange-100",
    gradient:
      "bg-[linear-gradient(90deg,rgba(248,250,252,1)_0%,rgba(255,247,237,0.3)_100%)]",
  },
  {
    name: "Emily Davis",
    role: "Business Developer",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-29.png",
    revenue: "$162K",
    closeRate: "24% close rate",
    roleColor: "bg-emerald-100",
    gradient:
      "bg-[linear-gradient(90deg,rgba(248,250,252,1)_0%,rgba(236,253,245,0.3)_100%)]",
  },
];

export const TopPerformingSalesAgentsSection = (): JSX.Element => {
  return (
    <div className="w-full flex flex-col">
      <header className="w-full h-[113px] flex bg-[#ffffffe6] border-b border-[#e2e8f099] shadow-[0px_2px_15px_#00000012,0px_10px_20px_#0000000a] translate-y-[-1rem] animate-fade-in opacity-0">
        <div className="mt-6 w-full max-w-[1120px] ml-8 flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <h1 className="[font-family:'Inter',Helvetica] font-bold text-slate-900 text-3xl tracking-[0] leading-9">
              Admin Dashboard
            </h1>
            <p className="[font-family:'Inter',Helvetica] font-medium text-slate-600 text-base tracking-[0] leading-6">
              Monitor global performance and manage your team
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <BellIcon className="w-6 h-6 text-slate-600" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
            </div>

            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png" />
                <AvatarFallback>AU</AvatarFallback>
              </Avatar>

              <div className="flex flex-col">
                <div className="[font-family:'Inter',Helvetica] font-medium text-slate-900 text-sm text-right leading-5">
                  Admin User
                </div>
                <div className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-xs text-right tracking-[0] leading-4">
                  System Administrator
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-8 p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          {metricCards.map((card, index) => (
            <Card
              key={index}
              className="bg-[#ffffffcc] border-[#e2e8f099] shadow-[0px_1px_3px_#0000001a,0px_1px_2px_#0000000f] hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <div className="[font-family:'Inter',Helvetica] font-medium text-slate-500 text-sm tracking-[0] leading-5">
                      {card.title}
                    </div>
                    <div className="[font-family:'Inter',Helvetica] font-bold text-slate-900 text-3xl tracking-[0] leading-9 mt-1">
                      {card.value}
                    </div>
                    <div className="flex items-center gap-1 mt-2">
                      <span
                        className={`[font-family:'Inter',Helvetica] font-medium text-sm tracking-[0] leading-5 ${card.changeColor}`}
                      >
                        {card.change}
                      </span>
                      <span className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-sm tracking-[0] leading-5">
                        {card.changeText}
                      </span>
                    </div>
                  </div>
                  <img
                    className="w-16 h-16 mt-3"
                    alt="Metric icon"
                    src={card.icon}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          <Card className="bg-[#ffffffcc] border-[#e2e8f099] shadow-[0px_1px_3px_#0000001a,0px_1px_2px_#0000000f]">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="[font-family:'Inter',Helvetica] font-normal text-slate-900 text-xl tracking-[0] leading-7">
                  Clients Closed
                </h3>
                <img
                  className="w-12 h-12"
                  alt="Chart icon"
                  src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-20.svg"
                />
              </div>

              <div className="[font-family:'Inter',Helvetica] font-bold text-slate-900 text-4xl tracking-[0] leading-[normal] mb-2">
                127
              </div>

              <div className="flex items-center gap-1">
                <span className="[font-family:'Inter',Helvetica] font-medium text-emerald-600 text-base leading-6 tracking-[0]">
                  +15
                </span>
                <span className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-base tracking-[0] leading-6">
                  this month
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#ffffffcc] border-[#e2e8f099] shadow-[0px_1px_3px_#0000001a,0px_1px_2px_#0000000f]">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="[font-family:'Inter',Helvetica] font-normal text-slate-900 text-xl tracking-[0] leading-7">
                  Upcoming Meetings
                </h3>
                <img
                  className="w-10 h-12"
                  alt="Calendar icon"
                  src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-21.svg"
                />
              </div>

              <div className="flex flex-col gap-4">
                {upcomingMeetings.map((meeting, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 bg-[#f8fafcb2] rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="[font-family:'Inter',Helvetica] font-medium text-slate-900 text-base tracking-[0] leading-[normal]">
                      {meeting.company}
                    </div>
                    <Badge
                      variant="secondary"
                      className={`${meeting.bgColor} text-slate-600 hover:${meeting.bgColor}`}
                    >
                      {meeting.time}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
          <Card className="bg-[#ffffffcc] border-[#e2e8f099] shadow-[0px_1px_3px_#0000001a,0px_1px_2px_#0000000f]">
            <CardContent className="p-6">
              <h3 className="[font-family:'Inter',Helvetica] font-normal text-slate-900 text-xl tracking-[0] leading-[normal] mb-6">
                Client Growth Trend
              </h3>
              <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center">
                <span className="text-slate-400">Chart placeholder</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#ffffffcc] border-[#e2e8f099] shadow-[0px_1px_3px_#0000001a,0px_1px_2px_#0000000f]">
            <CardContent className="p-6">
              <h3 className="[font-family:'Inter',Helvetica] font-normal text-slate-900 text-xl tracking-[0] leading-[normal] mb-6">
                Top Performing Sales Agents
              </h3>

              <div className="flex flex-col gap-4">
                {topPerformers.map((performer, index) => (
                  <div
                    key={index}
                    className={`flex justify-between items-center p-4 rounded-xl border border-slate-100 ${performer.gradient} hover:shadow-md transition-shadow cursor-pointer`}
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={performer.avatar} />
                        <AvatarFallback>
                          {performer.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col">
                        <div className="[font-family:'Inter',Helvetica] font-normal text-slate-900 text-base tracking-[0] leading-6">
                          {performer.name}
                        </div>
                        <Badge
                          variant="secondary"
                          className={`${performer.roleColor} text-slate-600 w-fit`}
                        >
                          {performer.role}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-col items-end">
                      <div className="[font-family:'Inter',Helvetica] font-bold text-slate-900 text-lg text-right tracking-[0] leading-7">
                        {performer.revenue}
                      </div>
                      <div className="[font-family:'Inter',Helvetica] font-medium text-emerald-600 text-sm text-right tracking-[0] leading-5">
                        {performer.closeRate}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
