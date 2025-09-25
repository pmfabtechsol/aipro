import { BellIcon } from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent, CardHeader } from "../../../../components/ui/card";

const metricCards = [
  {
    title: "Total Clients",
    value: "247",
    change: "↗ +12% this month",
    changeColor: "text-emerald-600",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-10.svg",
  },
  {
    title: "Active Chats",
    value: "18",
    change: "↗ +5 today",
    changeColor: "text-emerald-600",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-14.svg",
  },
  {
    title: "Closing Ratio",
    value: "68%",
    change: "↗ +3% vs last week",
    changeColor: "text-emerald-600",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-16.svg",
  },
  {
    title: "Follow-ups Due",
    value: "12",
    change: "! 4 overdue",
    changeColor: "text-amber-600",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-23.svg",
  },
  {
    title: "Upcoming Meetings",
    value: "5",
    change: "📅 2 today",
    changeColor: "text-blue-600",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-26.svg",
  },
];

const recentActivities = [
  {
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-30.png",
    title: "Sarah Johnson responded to your proposal",
    time: "2 minutes ago • High Priority",
    badge: "New Response",
    badgeColor: "bg-green-100 text-green-700",
  },
  {
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-31.png",
    title: "New chat started with Michael Chen",
    time: "15 minutes ago • Medium Priority",
    badge: "New Chat",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-29.png",
    title: "Follow-up scheduled with Emma Davis",
    time: "1 hour ago • Low Priority",
    badge: "Scheduled",
    badgeColor: "bg-purple-100 text-purple-700",
  },
];

const upcomingMeetings = [
  {
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-33.png",
    name: "Robert Wilson",
    type: "Product Demo",
    time: "Today, 2:00 PM",
    duration: "30 minutes",
    badge: "High Value Client",
    badgeColor: "bg-red-100 text-red-700",
    buttonText: "Join Meeting",
    buttonColor: "bg-blue-600",
    cardBg: "bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100",
  },
  {
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-32.png",
    name: "Lisa Anderson",
    type: "Contract Discussion",
    time: "Tomorrow, 10:00 AM",
    duration: "45 minutes",
    badge: "Closing Stage",
    badgeColor: "bg-green-100 text-green-700",
    buttonText: "Prepare",
    buttonColor: "bg-green-600",
    cardBg: "bg-gradient-to-r from-green-50 to-emerald-50 border-green-100",
  },
];

const aiSuggestions = [
  {
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-30.png",
    name: "Sarah Johnson",
    priority: "High Priority",
    priorityColor: "bg-red-100 text-red-700",
    message:
      '"Hi Sarah, following up on our proposal discussion. Would you like to schedule a call to address any questions?"',
    cardBg: "bg-gradient-to-r from-red-50 to-pink-50 border-red-100",
  },
  {
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-31.png",
    name: "Michael Chen",
    priority: "Medium Priority",
    priorityColor: "bg-yellow-100 text-yellow-700",
    message:
      '"Hi Michael, hope you\'re doing well. Just wanted to check in on your decision timeline for our solution."',
    cardBg: "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-100",
  },
];

export const UpcomingMeetingsSection = (): JSX.Element => {
  return (
    <div className="w-full flex flex-col">
      <header className="w-full bg-[#fffffff2] border-b border-[#ffffff33] shadow-[0px_1px_2px_#0000000d] translate-y-[-1rem] animate-fade-in opacity-0 p-4 lg:p-6">
        <div className="w-full flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 [font-family:'Inter',Helvetica] leading-tight">
              Good Morning, Alex ☀
            </h1>
            <p className="text-sm font-medium text-slate-600 [font-family:'Inter',Helvetica] leading-5">
              Here's your sales overview for today
            </p>
          </div>

          <div className="flex gap-4 lg:gap-6 items-center">
            <div className="relative">
              <div className="w-10 h-10 lg:w-[41.5px] lg:h-[52px] rounded-xl flex items-center justify-center">
                <BellIcon className="w-5 h-5 lg:w-[18px] lg:h-6 text-slate-600" />
                <div className="absolute -top-1 -right-1 lg:left-[26px] w-4 h-4 lg:w-5 lg:h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-normal [font-family:'Inter',Helvetica]">
                    3
                  </span>
                </div>
              </div>
            </div>
            <Avatar className="w-10 h-10 lg:w-12 lg:h-12 shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a]">
              <AvatarImage src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="w-full flex flex-col xl:flex-row gap-6">
        <div className="flex-1 flex flex-col gap-6 lg:gap-8">
          <div className="p-4 lg:p-6 xl:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
              {metricCards.map((card, index) => (
                <Card
                  key={index}
                  className="min-h-[160px] lg:min-h-[178px] bg-[#fffffff2] border-[#ffffff33] shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a]"
                >
                  <CardContent className="p-4 lg:p-[25px] relative h-full overflow-hidden">
                    <div className="flex justify-between items-start h-full">
                      <div className="flex flex-col flex-1 pr-4">
                        <p className="text-sm font-medium text-slate-500 [font-family:'Inter',Helvetica] leading-5 mb-2">
                          {card.title}
                        </p>
                        <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 [font-family:'Inter',Helvetica] leading-tight mb-1">
                          {card.value}
                        </h3>
                        <p
                          className={`text-xs font-medium ${card.changeColor} [font-family:'Inter',Helvetica] leading-4`}
                        >
                          {card.change}
                        </p>
                      </div>
                      <div className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center">
                        <img
                          className="w-10 h-10 lg:w-12 lg:h-12 object-contain opacity-70"
                          alt="Chart"
                          src={card.icon}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="px-4 lg:px-6 xl:px-8">
            <Card className="w-full max-w-4xl bg-[#fffffff2] border-[#ffffff33] shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            <CardHeader className="border-b border-[#ffffff1a] pb-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800 [font-family:'Inter',Helvetica]">
                  Recent Activity
                </h2>
                <Button
                  variant="ghost"
                  className="text-blue-600 text-sm font-medium [font-family:'Inter',Helvetica] h-auto p-0"
                >
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="flex flex-col gap-6">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex gap-4 items-center">
                    <Avatar className="w-12 h-12 border-2 border-white shadow-[0px_4px_6px_#0000001a,0px_2px_4px_#0000001a]">
                      <AvatarImage src={activity.avatar} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 flex flex-col gap-1">
                      <p className="text-sm font-normal text-slate-800 [font-family:'Inter',Helvetica] leading-5">
                        {activity.title}
                      </p>
                      <p className="text-xs font-normal text-slate-500 [font-family:'Inter',Helvetica] leading-4">
                        {activity.time}
                      </p>
                    </div>
                    <Badge
                      className={`${activity.badgeColor} rounded-full px-3 py-1 text-xs font-medium [font-family:'Inter',Helvetica]`}
                    >
                      {activity.badge}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
            </Card>
          </div>

          <div className="px-4 lg:px-6 xl:px-8">
            <Card className="w-full max-w-4xl bg-[#fffffff2] border-[#ffffff33] shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
            <CardHeader className="border-b border-[#ffffff1a] pb-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800 [font-family:'Inter',Helvetica]">
                  Upcoming Meetings
                </h2>
                <Button
                  variant="ghost"
                  className="text-blue-600 text-sm font-medium [font-family:'Inter',Helvetica] h-auto p-0"
                >
                  View Calendar
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="flex flex-col gap-4">
                {upcomingMeetings.map((meeting, index) => (
                  <Card key={index} className={`${meeting.cardBg} border`}>
                    <CardContent className="p-[25px]">
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
                        <div className="flex gap-3 lg:gap-4 flex-1 min-w-0">
                          <Avatar className="w-10 h-10 lg:w-12 lg:h-12 shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] flex-shrink-0">
                            <AvatarImage src={meeting.avatar} />
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col min-w-0 flex-1">
                            <h3 className="text-sm lg:text-base font-bold text-slate-800 [font-family:'Inter',Helvetica] leading-tight truncate">
                              {meeting.name}
                            </h3>
                            <p className="text-xs lg:text-sm font-medium text-slate-600 [font-family:'Inter',Helvetica] leading-5 truncate">
                              {meeting.type}
                            </p>
                            <Badge
                              className={`${meeting.badgeColor} rounded-full px-2 py-1 text-xs font-medium [font-family:'Inter',Helvetica] mt-1 w-fit`}
                            >
                              {meeting.badge}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex flex-col lg:items-end gap-2 flex-shrink-0">
                          <h4 className="text-sm lg:text-base font-bold text-slate-800 [font-family:'Inter',Helvetica] leading-tight">
                            {meeting.time}
                          </h4>
                          <p className="text-xs lg:text-sm font-medium text-slate-600 [font-family:'Inter',Helvetica] leading-5">
                            {meeting.duration}
                          </p>
                          <Button
                            className={`${meeting.buttonColor} text-white text-xs font-medium [font-family:'Inter',Helvetica] rounded-lg h-8 px-3 lg:px-4 w-fit`}
                          >
                            {meeting.buttonText}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
            </Card>
          </div>
        </div>

        <div className="w-full xl:w-80 px-4 lg:px-6 xl:px-0 xl:pl-4">
          <Card className="w-full bg-[#fffffff2] border-[#ffffff33] shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
            <CardHeader className="p-4 lg:p-6 pb-4">
              <div className="flex justify-between items-start gap-2">
                <h2 className="text-lg lg:text-xl font-bold text-slate-800 [font-family:'Inter',Helvetica] leading-tight">
                  AI-Suggested Follow-ups
                </h2>
                <div className="w-2 h-2 lg:w-[8.73px] lg:h-3 bg-green-400 rounded-full opacity-50 flex-shrink-0" />
              </div>
            </CardHeader>
            <CardContent className="px-4 lg:px-6 pb-4 lg:pb-6">
              <div className="flex flex-col gap-6">
                {aiSuggestions.map((suggestion, index) => (
                  <Card key={index} className={`${suggestion.cardBg} border`}>
                    <CardContent className="p-[25px]">
                      <div className="flex justify-between items-start mb-3 gap-2">
                        <div className="flex gap-2 items-center min-w-0 flex-1">
                          <Avatar className="w-6 h-6 lg:w-8 lg:h-8 flex-shrink-0">
                            <AvatarImage src={suggestion.avatar} />
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <h3 className="text-xs lg:text-sm font-bold text-slate-800 [font-family:'Inter',Helvetica] leading-tight truncate">
                            {suggestion.name}
                          </h3>
                        </div>
                        <Badge
                          className={`${suggestion.priorityColor} rounded-full px-2 py-1 text-xs font-bold [font-family:'Inter',Helvetica] text-center flex-shrink-0`}
                        >
                          <span className="whitespace-nowrap">
                            {suggestion.priority.replace(" ", "\n")}
                          </span>
                        </Badge>
                      </div>
                      <p className="text-xs lg:text-sm font-normal text-slate-700 [font-family:'Inter',Helvetica] leading-relaxed mb-3 lg:mb-4">
                        {suggestion.message}
                      </p>
                      <div className="flex gap-2 lg:gap-3">
                        <Button className="bg-slate-800 text-white text-xs lg:text-sm font-medium [font-family:'Inter',Helvetica] rounded-xl h-8 lg:h-10 px-3 lg:px-4 flex-1">
                          Copy
                        </Button>
                        <Button
                          variant="outline"
                          className="border-2 border-slate-200 text-slate-700 text-xs lg:text-sm font-medium [font-family:'Inter',Helvetica] rounded-xl h-8 lg:h-10 px-3 lg:px-4 flex-1"
                        >
                          Send
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mt-6 lg:mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
                <CardContent className="p-3 lg:p-[17px]">
                  <div className="flex gap-2 items-center mb-2">
                    <img
                      className="w-3 h-4 lg:w-4 lg:h-6 flex-shrink-0"
                      alt="AI Icon"
                      src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-32.svg"
                    />
                    <h3 className="text-xs lg:text-sm font-bold text-slate-800 [font-family:'Inter',Helvetica] leading-tight">
                      AI Insights
                    </h3>
                  </div>
                  <p className="text-xs font-normal text-slate-600 [font-family:'Inter',Helvetica] leading-relaxed">
                    Based on recent activity, focus on high-priority clients for
                    maximum conversion potential.
                  </p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
