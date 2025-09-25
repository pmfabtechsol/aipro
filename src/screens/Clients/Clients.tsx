import React from "react";
import { ClientsListSection } from "./sections/ClientsListSection/ClientsListSection";

export const Clients = (): JSX.Element => {
  return (
    <div
      className="flex min-h-screen bg-white translate-y-[-1rem] animate-fade-in opacity-0"
      data-model-id="5:27"
    >
      <div className="flex w-full bg-gray-50">
        <ClientsListSection />
      </div>
    </div>
  );
};
