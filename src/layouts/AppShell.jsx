import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../ui/Sidebar";
import TopHeader from "../ui/TopHeader";

export default function AppShell() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 bg-white">
          <div className="px-7 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
