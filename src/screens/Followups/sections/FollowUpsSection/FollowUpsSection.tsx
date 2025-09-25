import { CheckIcon, SearchIcon } from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Card, CardContent } from "../../../../components/ui/card";
import { Checkbox } from "../../../../components/ui/checkbox";
import { Input } from "../../../../components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../../../components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../../components/ui/table";

const metricCards = [
  {
    title: "Total Follow-ups",
    value: "24",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-13.svg",
    textColor: "text-slate-900",
  },
  {
    title: "Overdue",
    value: "3",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-18.svg",
    textColor: "text-red-600",
  },
  {
    title: "Due Today",
    value: "7",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-22.svg",
    textColor: "text-orange-600",
  },
  {
    title: "Completed",
    value: "14",
    icon: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-24.svg",
    textColor: "text-green-600",
  },
];

const followUpTasks = [
  {
    client: {
      name: "Sarah Wilson",
      type: "Enterprise Client",
      avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-30.png",
    },
    message:
      "Hi Sarah, following up on our proposal discussion. Would you like to schedule a call this week?",
    dueDate: "Dec 20, 2024",
    dueDateColor: "text-red-600",
    status: "2 days overdue",
    statusColor: "text-red-500",
    isCompleted: false,
    rowBg: "bg-white",
  },
  {
    client: {
      name: "Mike Chen",
      type: "Startup Client",
      avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-31.png",
    },
    message:
      "Hi Mike, hope you had a great weekend! Ready to move forward with the project?",
    dueDate: "Dec 25, 2024",
    dueDateColor: "text-orange-600",
    status: "Due today",
    statusColor: "text-orange-500",
    isCompleted: false,
    rowBg: "bg-white",
  },
  {
    client: {
      name: "Emma Davis",
      type: "SMB Client",
      avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-29.png",
    },
    message:
      "Emma, thank you for the meeting yesterday. Here's the proposal we discussed.",
    dueDate: "Dec 27, 2024",
    dueDateColor: "text-slate-600",
    status: "In 2 days",
    statusColor: "text-slate-500",
    isCompleted: false,
    rowBg: "bg-white",
  },
  {
    client: {
      name: "David Brown",
      type: "Enterprise Client",
      avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-33.png",
    },
    message:
      "David, great news! Your project has been approved. Let's schedule the kickoff.",
    dueDate: "Dec 24, 2024",
    dueDateColor: "text-slate-600",
    status: "Completed",
    statusColor: "text-green-500",
    isCompleted: true,
    rowBg: "bg-green-50",
  },
];

export const FollowUpsSection = (): JSX.Element => {
  return (
    <div className="w-full flex flex-col">
      <header className="w-full h-[89px] flex bg-white border-b border-slate-200 translate-y-[-1rem] animate-fade-in opacity-0">
        <div className="mt-4 w-full max-w-[1136px] ml-6 flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <h1 className="[font-family:'Inter',Helvetica] font-bold text-slate-900 text-2xl tracking-[0] leading-8">
              Follow-ups
            </h1>
            <p className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-sm tracking-[0] leading-5">
              Manage your client follow-up tasks
            </p>
          </div>

          <div className="flex gap-3 items-center">
            <div className="relative w-64">
              <SearchIcon className="absolute top-3 left-3 w-4 h-4 text-[#adaebc]" />
              <Input
                placeholder="SearchIcon follow-ups..."
                className="pl-10 h-[42px] bg-white border-slate-300 [font-family:'Inter',Helvetica] font-normal text-base text-[#adaebc]"
              />
            </div>

            <div className="flex gap-2">
              <Select>
                <SelectTrigger className="w-[119px] h-10 bg-white border-slate-300 [font-family:'Inter',Helvetica] font-normal text-black text-base">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-32 h-10 bg-white border-slate-300 [font-family:'Inter',Helvetica] font-normal text-black text-base">
                  <SelectValue placeholder="All Dates" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dates</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="today">Due Today</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-6 p-6">
        <div className="grid grid-cols-4 gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          {metricCards.map((card, index) => (
            <Card
              key={index}
              className="bg-white border-slate-200 shadow-[0px_1px_2px_#0000000d]"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex flex-col gap-1">
                    <p className="[font-family:'Inter',Helvetica] font-medium text-slate-600 text-sm tracking-[0] leading-5">
                      {card.title}
                    </p>
                    <p
                      className={`font-bold text-2xl leading-8 [font-family:'Inter',Helvetica] tracking-[0] ${card.textColor}`}
                    >
                      {card.value}
                    </p>
                  </div>
                  <img className="w-12 h-12" alt={card.title} src={card.icon} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-white border-slate-200 shadow-[0px_1px_2px_#0000000d] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          <CardContent className="p-0">
            <div className="border-b border-slate-200 p-6">
              <h2 className="[font-family:'Inter',Helvetica] font-normal text-slate-900 text-lg tracking-[0] leading-7">
                Follow-up Tasks
              </h2>
            </div>

            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="[font-family:'Inter',Helvetica] font-medium text-slate-500 text-xs tracking-[0.60px] pl-6">
                    Client
                  </TableHead>
                  <TableHead className="[font-family:'Inter',Helvetica] font-medium text-slate-500 text-xs tracking-[0.60px]">
                    Suggested Message
                  </TableHead>
                  <TableHead className="[font-family:'Inter',Helvetica] font-medium text-slate-500 text-xs tracking-[0.60px]">
                    Due Date
                  </TableHead>
                  <TableHead className="[font-family:'Inter',Helvetica] font-medium text-slate-500 text-xs tracking-[0.60px]">
                    Status
                  </TableHead>
                  <TableHead className="[font-family:'Inter',Helvetica] font-medium text-slate-500 text-xs tracking-[0.60px]">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {followUpTasks.map((task, index) => (
                  <TableRow key={index} className={task.rowBg}>
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={task.client.avatar} />
                          <AvatarFallback>
                            {task.client.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <p className="[font-family:'Inter',Helvetica] font-medium text-slate-900 text-sm tracking-[0]">
                            {task.client.name}
                          </p>
                          <p className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-sm tracking-[0]">
                            {task.client.type}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="w-80 overflow-hidden">
                        <p className="[font-family:'Inter',Helvetica] font-normal text-slate-900 text-sm tracking-[0] truncate">
                          {task.message}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <p
                          className={`[font-family:'Inter',Helvetica] font-medium text-sm tracking-[0] leading-5 ${task.dueDateColor}`}
                        >
                          {task.dueDate}
                        </p>
                        <p
                          className={`[font-family:'Inter',Helvetica] font-normal text-xs tracking-[0] ${task.statusColor}`}
                        >
                          {task.status}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {task.isCompleted ? (
                          <>
                            <div className="w-4 h-4 bg-green-600 rounded-sm flex items-center justify-center">
                              <CheckIcon className="w-3 h-3 text-white" />
                            </div>
                            <span className="[font-family:'Inter',Helvetica] font-medium text-green-700 text-sm tracking-[0] leading-5">
                              Complete
                            </span>
                          </>
                        ) : (
                          <>
                            <Checkbox className="w-4 h-4 border-black" />
                            <span className="[font-family:'Inter',Helvetica] font-normal text-slate-700 text-sm tracking-[0] leading-5">
                              Pending
                            </span>
                          </>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <img
                        className="w-[126.7px] h-full"
                        alt="Actions"
                        src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/td-6.svg"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex items-center justify-between p-6 border-t border-slate-200">
              <p className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-sm tracking-[0]">
                Showing 1 to 4 of 24 results
              </p>

              <Pagination>
                <PaginationContent className="flex items-center gap-2">
                  <PaginationPrevious className="h-[30px] px-3 [font-family:'Inter',Helvetica] font-normal text-slate-700 text-sm border border-slate-300 rounded-md">
                    Previous
                  </PaginationPrevious>
                  <PaginationItem>
                    <PaginationLink
                      href="#"
                      isActive
                      className="w-[29.7px] h-7 bg-blue-600 text-white [font-family:'Inter',Helvetica] font-normal text-sm rounded-md border-0"
                    >
                      1
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink
                      href="#"
                      className="w-[34.55px] h-[30px] [font-family:'Inter',Helvetica] font-normal text-slate-700 text-sm border border-slate-300 rounded-md"
                    >
                      2
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink
                      href="#"
                      className="w-[34.66px] h-[30px] [font-family:'Inter',Helvetica] font-normal text-slate-700 text-sm border border-slate-300 rounded-md"
                    >
                      3
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationNext className="h-[30px] px-3 [font-family:'Inter',Helvetica] font-normal text-slate-700 text-sm border border-slate-300 rounded-md">
                    Next
                  </PaginationNext>
                </PaginationContent>
              </Pagination>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
