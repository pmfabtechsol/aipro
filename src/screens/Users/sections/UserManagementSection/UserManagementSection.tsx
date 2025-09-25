import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../../components/ui/table";

const userData = [
  {
    id: 1,
    name: "John Smith",
    title: "Admin User",
    email: "john.smith@fabtechsol.com",
    role: "Admin",
    roleColor: "bg-purple-100 text-purple-800",
    status: "Active",
    statusColor: "bg-green-100 text-green-800",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-13.png",
    actionsSrc: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/td.svg",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    title: "Sales Representative",
    email: "sarah.johnson@fabtechsol.com",
    role: "Sales",
    roleColor: "bg-blue-100 text-blue-800",
    status: "Active",
    statusColor: "bg-green-100 text-green-800",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-29.png",
    actionsSrc: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/td.svg",
  },
  {
    id: 3,
    name: "Mike Davis",
    title: "Sales Representative",
    email: "mike.davis@fabtechsol.com",
    role: "Sales",
    roleColor: "bg-blue-100 text-blue-800",
    status: "Inactive",
    statusColor: "bg-red-100 text-red-800",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-31.png",
    actionsSrc: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/td-2.svg",
  },
  {
    id: 4,
    name: "Emily Wilson",
    title: "Sales Representative",
    email: "emily.wilson@fabtechsol.com",
    role: "Sales",
    roleColor: "bg-blue-100 text-blue-800",
    status: "Active",
    statusColor: "bg-green-100 text-green-800",
    avatar: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/img-32.png",
    actionsSrc: "https://c.animaapp.com/mfzk4ez1EpTQMT/img/td.svg",
  },
];

export const UserManagementSection = (): JSX.Element => {
  return (
    <section className="w-full flex flex-col translate-y-[-1rem] animate-fade-in opacity-0">
      <header className="w-full bg-white border-b border-gray-200 shadow-[0px_1px_2px_#0000000d] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] p-4 lg:px-6 lg:py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 [font-family:'Inter',Helvetica] leading-tight">
              Users Management
            </h1>
            <p className="text-sm font-normal text-gray-600 [font-family:'Inter',Helvetica] leading-5">
              Manage user accounts and permissions
            </p>
          </div>

          <Button className="bg-blue-600 hover:bg-blue-700 text-white h-auto px-4 py-2 rounded-lg w-fit">
            <img
              className="w-3.5 h-6 mr-2"
              alt="Add user icon"
              src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i.svg"
            />
            Add User
          </Button>
        </div>
      </header>

      <div className="w-full p-4 lg:px-6 lg:py-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <Card className="w-full bg-white rounded-lg border border-gray-200 shadow-[0px_1px_2px_#0000000d] overflow-x-auto">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 border-b border-gray-200">
                  <TableHead className="px-4 lg:px-6 py-4 text-sm lg:text-base font-normal text-gray-900 [font-family:'Inter',Helvetica] min-w-[200px]">
                    Name
                  </TableHead>
                  <TableHead className="px-4 lg:px-6 py-4 text-sm lg:text-base font-normal text-gray-900 [font-family:'Inter',Helvetica] hidden sm:table-cell min-w-[200px]">
                    Email
                  </TableHead>
                  <TableHead className="px-4 lg:px-6 py-4 text-sm lg:text-base font-normal text-gray-900 [font-family:'Inter',Helvetica] hidden md:table-cell">
                    Role
                  </TableHead>
                  <TableHead className="px-4 lg:px-6 py-4 text-sm lg:text-base font-normal text-gray-900 [font-family:'Inter',Helvetica] hidden lg:table-cell">
                    Status
                  </TableHead>
                  <TableHead className="px-4 lg:px-6 py-4 text-sm lg:text-base font-normal text-gray-900 [font-family:'Inter',Helvetica]">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {userData.map((user, index) => (
                  <TableRow key={user.id} className="border-t border-gray-200">
                    <TableCell className="px-4 lg:px-6 py-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <Avatar className="w-8 h-8 lg:w-10 lg:h-10 flex-shrink-0">
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col min-w-0">
                          <div className="text-sm lg:text-base font-medium text-gray-900 [font-family:'Inter',Helvetica] leading-tight truncate">
                            {user.name}
                          </div>
                          <div className="text-xs lg:text-sm font-normal text-gray-500 [font-family:'Inter',Helvetica] leading-tight truncate">
                            {user.title}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="px-4 lg:px-6 py-4 hidden sm:table-cell">
                      <div className="text-sm lg:text-base font-normal text-gray-900 [font-family:'Inter',Helvetica] truncate">
                        {user.email}
                      </div>
                    </TableCell>
                    <TableCell className="px-4 lg:px-6 py-4 hidden md:table-cell">
                      <Badge
                        className={`${user.roleColor} rounded-full px-2.5 py-0.5 text-xs font-medium [font-family:'Inter',Helvetica]`}
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-4 lg:px-6 py-4 hidden lg:table-cell">
                      <Badge
                        className={`${user.statusColor} rounded-full px-2.5 py-0.5 text-xs font-medium [font-family:'Inter',Helvetica]`}
                      >
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-4 lg:px-6 py-4">
                      <img
                        className="w-full max-w-[100px] h-auto"
                        alt="Actions"
                        src={user.actionsSrc}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
