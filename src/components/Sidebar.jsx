import React from "react";
import {
  ChevronsLeft,
  House,
  MessageCircleMore,
  ClipboardList,
  UsersRound,
  Settings,
  Ellipsis,
} from "lucide-react";
import SidebarFooter from "./SidebarFooter";

export default function Sidebar() {
  return (
    <aside className="w-72 bg-white border-r">
      <div className="text-2xl font-bold mb-6 border-b border-b-gray-300 pb-5 pt-6 px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="relative w-8 mb-5">
              <div className="absolute top-0 left-2 w-3 h-3 bg-blue-600 rounded-full z-20"></div>
              <div className="absolute top-2 left-1 w-3 h-3 bg-blue-400 rounded-full z-10"></div>
              <div className="absolute top-2 left-3 w-3 h-3 bg-blue-300 rounded-full z-0"></div>
            </div>
            <h2 className="text-2xl font-semibold">Project M.</h2>
          </div>
          <ChevronsLeft strokeWidth={1.25} color="gray" />
        </div>
      </div>
      <nav className="space-y-4 text-gray-500 font-semibold px-6">
        <div className="flex items-center gap-3">
          <House strokeWidth={1.25} /> Home
        </div>
        <div className="flex items-center gap-3">
          <MessageCircleMore strokeWidth={1.25} /> Messages
        </div>
        <div className="flex items-center gap-3">
          <ClipboardList strokeWidth={1.25} /> Tasks
        </div>
        <div className="flex items-center gap-3">
          <UsersRound strokeWidth={1.25} /> Members
        </div>
        <div className="flex items-center gap-3">
          <Settings strokeWidth={1.25} /> Settings
        </div>
      </nav>

      <div className="mt-8 px-6">
        <hr className="border border-gray-300 mb-3" />
        <div className="flex items-center justify-between">
          <h4 className="text-sm text-gray-500 mb-2 mt-2 font-semibold">
            My Projects
          </h4>
          <button className="border border-gray-500 px-1 pb-0.5 rounded-md">
            +
          </button>
        </div>
        <ul className="space-y-2 mt-3">
          <li className="bg-blue-50 px-3 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`text-4xl mb-1 text-[#7AC555]`}>&#8226;</div>
              <span className="text-gray-900 font-semibold"> Mobile App </span>
            </div>
            <Ellipsis strokeWidth={1.25} />
          </li>

          <li className="px-3 rounded-lg flex items-center gap-5">
            <div className={`text-4xl mb-1 text-[#FFA500]`}>&#8226;</div>
            <span className="text-gray-500 font-semibold">
              {" "}
              Website Redisign{" "}
            </span>
          </li>
          <li className="px-3 rounded-lg flex items-center gap-5">
            <div className={`text-4xl mb-1 text-[#E4CCFD]`}>&#8226;</div>
            <span className="text-gray-500 font-semibold">
              {" "}
              Design Systems{" "}
            </span>
          </li>
          <li className="px-3 rounded-lg flex items-center gap-5">
            <div className={`text-4xl mb-1 text-[#76A5EA]`}>&#8226;</div>
            <span className="text-gray-500 font-semibold"> Wireframes </span>
          </li>
        </ul>
        <SidebarFooter />
      </div>
    </aside>
  );
}
