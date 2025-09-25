import { MoreHorizontalIcon, PlusIcon, SearchIcon } from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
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

const clientsData = [
  {
    id: 1,
    name: "Sarah Wilson",
    company: "Tech Solutions Inc.",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-30.png",
    status: "Active",
    statusColor: "bg-green-100 text-green-800",
    dealStage: "Proposal",
    dealStageColor: "bg-blue-100 text-blue-800",
    priority: "High",
    priorityColor: "bg-red-100 text-red-800",
    lastInteraction: "2 hours ago",
    followUpDue: "Today",
    followUpColor: "text-orange-600 font-medium",
  },
  {
    id: 2,
    name: "Michael Chen",
    company: "Digital Marketing Co.",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-31.png",
    status: "Active",
    statusColor: "bg-green-100 text-green-800",
    dealStage: "Negotiation",
    dealStageColor: "bg-purple-100 text-purple-800",
    priority: "Medium",
    priorityColor: "bg-yellow-100 text-yellow-800",
    lastInteraction: "1 day ago",
    followUpDue: "Tomorrow",
    followUpColor: "text-gray-600",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    company: "Startup Ventures",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-29.png",
    status: "Prospect",
    statusColor: "bg-gray-100 text-gray-800",
    dealStage: "Lead",
    dealStageColor: "bg-gray-100 text-gray-800",
    priority: "Low",
    priorityColor: "bg-green-100 text-green-800",
    lastInteraction: "3 days ago",
    followUpDue: "Overdue",
    followUpColor: "text-red-600 font-medium",
  },
  {
    id: 4,
    name: "David Thompson",
    company: "Global Enterprises",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-28.png",
    status: "Active",
    statusColor: "bg-green-100 text-green-800",
    dealStage: "Closed Won",
    dealStageColor: "bg-green-100 text-green-800",
    priority: "High",
    priorityColor: "bg-red-100 text-red-800",
    lastInteraction: "5 hours ago",
    followUpDue: "Next week",
    followUpColor: "text-gray-600",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    company: "Creative Agency",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-32.png",
    status: "Active",
    statusColor: "bg-green-100 text-green-800",
    dealStage: "Qualified",
    dealStageColor: "bg-indigo-100 text-indigo-800",
    priority: "Medium",
    priorityColor: "bg-yellow-100 text-yellow-800",
    lastInteraction: "6 hours ago",
    followUpDue: "In 3 days",
    followUpColor: "text-gray-600",
  },
];

export const ClientsListSection = (): JSX.Element => {
  return (
    <div className="w-full flex flex-col translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
      {/* Header Section */}
      <header className="bg-white border-b border-gray-200 p-4 lg:px-6 lg:py-4">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
          <div className="flex flex-col">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 [font-family:'Inter',Helvetica]">
              Clients
            </h1>
            <p className="text-sm lg:text-base text-gray-600 [font-family:'Inter',Helvetica]">
              Manage your client relationships
            </p>
          </div>
          <Button className="bg-blue-800 hover:bg-blue-900 text-white h-auto px-4 py-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] w-fit">
            <PlusIcon className="w-3.5 h-3.5 mr-2" />
            Add Client
          </Button>
        </div>
      </header>

      {/* Search and Filters Section */}
      <div className="bg-white border-b border-gray-200 p-4 lg:px-6 lg:py-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
          <div className="relative w-full lg:w-[448px]">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search clients..."
              className="pl-10 h-[42px] bg-white border-gray-300 text-gray-500 [font-family:'Inter',Helvetica]"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Select defaultValue="all-status">
              <SelectTrigger className="w-full sm:w-[125px] h-10 bg-white border-gray-300 [font-family:'Inter',Helvetica]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-status">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="prospect">Prospect</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all-stages">
              <SelectTrigger className="w-full sm:w-[146px] h-10 bg-white border-gray-300 [font-family:'Inter',Helvetica]">
                <SelectValue placeholder="All Stages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-stages">All Stages</SelectItem>
                <SelectItem value="lead">Lead</SelectItem>
                <SelectItem value="proposal">Proposal</SelectItem>
                <SelectItem value="negotiation">Negotiation</SelectItem>
                <SelectItem value="qualified">Qualified</SelectItem>
                <SelectItem value="closed-won">Closed Won</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all-priority">
              <SelectTrigger className="w-full sm:w-[132px] h-10 bg-white border-gray-300 [font-family:'Inter',Helvetica]">
                <SelectValue placeholder="All Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-priority">All Priority</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms] overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead className="text-xs font-medium text-gray-500 tracking-[0.60px] [font-family:'Inter',Helvetica] px-4 lg:px-6 py-3 min-w-[200px]">
                Name
              </TableHead>
              <TableHead className="text-xs font-medium text-gray-500 tracking-[0.60px] [font-family:'Inter',Helvetica] px-4 lg:px-6 py-3 hidden sm:table-cell">
                Status
              </TableHead>
              <TableHead className="text-xs font-medium text-gray-500 tracking-[0.60px] [font-family:'Inter',Helvetica] px-4 lg:px-6 py-3 hidden md:table-cell">
                Deal Stage
              </TableHead>
              <TableHead className="text-xs font-medium text-gray-500 tracking-[0.60px] [font-family:'Inter',Helvetica] px-4 lg:px-6 py-3 hidden lg:table-cell">
                Priority
              </TableHead>
              <TableHead className="text-xs font-medium text-gray-500 tracking-[0.60px] [font-family:'Inter',Helvetica] px-4 lg:px-6 py-3 hidden xl:table-cell">
                Last Interaction
              </TableHead>
              <TableHead className="text-xs font-medium text-gray-500 tracking-[0.60px] [font-family:'Inter',Helvetica] px-4 lg:px-6 py-3 hidden xl:table-cell">
                Follow-up Due
              </TableHead>
              <TableHead className="text-xs font-medium text-gray-500 tracking-[0.60px] [font-family:'Inter',Helvetica] px-4 lg:px-6 py-3">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clientsData.map((client, index) => (
              <TableRow
                key={client.id}
                className="border-t border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <TableCell className="px-4 lg:px-6 py-4">
                  <div className="flex items-center gap-3 lg:gap-4 min-w-0">
                    <Avatar className="w-8 h-8 lg:w-10 lg:h-10 flex-shrink-0">
                      <AvatarImage src={client.avatar} alt={client.name} />
                      <AvatarFallback>
                        {client.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col min-w-0">
                      <div className="text-sm font-medium text-gray-900 [font-family:'Inter',Helvetica] truncate">
                        {client.name}
                      </div>
                      <div className="text-sm text-gray-500 [font-family:'Inter',Helvetica] truncate">
                        {client.company}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-4 lg:px-6 py-4 hidden sm:table-cell">
                  <Badge
                    variant="secondary"
                    className={`${client.statusColor} text-xs [font-family:'Inter',Helvetica] rounded-full px-2 py-1`}
                  >
                    {client.status}
                  </Badge>
                </TableCell>
                <TableCell className="px-4 lg:px-6 py-4 hidden md:table-cell">
                  <Badge
                    variant="secondary"
                    className={`${client.dealStageColor} text-xs [font-family:'Inter',Helvetica] rounded-full px-2 py-1`}
                  >
                    {client.dealStage}
                  </Badge>
                </TableCell>
                <TableCell className="px-4 lg:px-6 py-4 hidden lg:table-cell">
                  <Badge
                    variant="secondary"
                    className={`${client.priorityColor} text-xs [font-family:'Inter',Helvetica] rounded-full px-2 py-1`}
                  >
                    {client.priority}
                  </Badge>
                </TableCell>
                <TableCell className="px-4 lg:px-6 py-4 hidden xl:table-cell">
                  <div className="text-sm text-gray-900 [font-family:'Inter',Helvetica]">
                    {client.lastInteraction}
                  </div>
                </TableCell>
                <TableCell className="px-4 lg:px-6 py-4 hidden xl:table-cell">
                  <div
                    className={`text-sm [font-family:'Inter',Helvetica] ${client.followUpColor}`}
                  >
                    {client.followUpDue}
                  </div>
                </TableCell>
                <TableCell className="px-4 lg:px-6 py-4">
                  <Button variant="ghost" size="sm" className="h-auto p-2">
                    <MoreHorizontalIcon className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Section */}
      <div className="bg-white border-t border-gray-200 p-4 lg:px-6 lg:py-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
          <div className="text-sm text-gray-700 [font-family:'Inter',Helvetica] text-center lg:text-left">
            Showing <span className="font-medium">1</span> to{" "}
            <span className="font-medium">5</span> of{" "}
            <span className="font-medium">23</span> results
          </div>

          <Pagination>
            <PaginationContent className="flex gap-2">
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  className="h-[38px] border border-gray-300 px-3"
                />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink
                  href="#"
                  isActive
                  className="w-[38px] h-[38px] bg-blue-800 text-white border-blue-800"
                >
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink
                  href="#"
                  className="w-[38px] h-[38px] bg-white text-gray-700 border border-gray-300"
                >
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink
                  href="#"
                  className="w-[38px] h-[38px] bg-white text-gray-700 border border-gray-300"
                >
                  3
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext
                  href="#"
                  className="h-[38px] border border-gray-300 px-3"
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </div>
  );
};
