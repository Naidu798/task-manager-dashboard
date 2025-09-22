import p5Image from "../assets/images/p5.png";
import {
  Search,
  CalendarDays,
  MessageSquareText,
  Bell,
  ChevronDown,
} from "lucide-react";

export default function Header() {
  return (
    <div className="border-b border-b-gray-300 px-5 py-4 flex items-center justify-between">
      <div className="flex items-center bg-gray-100 rounded-lg px-2 w-[50%]">
        <Search strokeWidth={2} size={20} color="gray" />
        <input
          placeholder="Search for anything..."
          className="px-3 py-2 bg-transparent w-full outline-none"
        />
      </div>
      <div className="flex items-center gap-16">
        <div className="flex items-center gap-5 relative">
          <CalendarDays color="gray" size={20} />
          <MessageSquareText color="gray" size={20} />
          <Bell color="gray" size={20} />
          <p className={`text-3xl mb-1 text-red-400 absolute right-0 -top-5`}>
            &#8226;
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <span className="text-gray-900 font-semibold text-sm">
              Palak Jain
            </span>
            <p className="text-gray-500 text-sm">Rajastahn, India</p>
          </div>
          <img src={p5Image} className="w-10 h-10 rounded-full" alt="profile" />
          <ChevronDown size={20} />
        </div>
      </div>
    </div>
  );
}
