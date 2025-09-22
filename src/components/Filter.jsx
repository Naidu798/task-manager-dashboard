import { useDispatch, useSelector } from "react-redux";
import { setFilter, setSearch } from "../redux/taskSlice";
import { Pencil, Link2, UsersRound, Shapes } from "lucide-react";
import p1Image from "../assets/images/p1.png";
import p2Image from "../assets/images/p2.png";
import p3Image from "../assets/images/p3.png";

export default function Filter() {
  const dispatch = useDispatch();
  const { search, filter } = useSelector((s) => s.tasks);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-5xl font-semibold">Mobile App</h1>
          <div className="bg-blue-200 p-1.5 rounded-lg">
            <Pencil size={15} strokeWidth={2} color="blue" />
          </div>
          <div className="bg-blue-200 p-1.5 rounded-lg">
            <Link2 size={15} color="blue" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <h4 className="text-[#5030E5] text-lg">
            <span className="bg-blue-200 mb-2 text-sm px-1.5 pb-1 rounded-md">
              +
            </span>{" "}
            Invite
          </h4>
          <div className="flex -space-x-2">
            <div className="w-10 h-10 rounded-full bg-white text-xs flex items-center justify-center p-0.5">
              <img src={p1Image} alt="profile" className="rounded-full" />
            </div>
            <div className="w-10 h-10 rounded-full bg-white text-xs flex items-center justify-center p-0.5">
              <img src={p2Image} alt="profile" className="rounded-full" />
            </div>
            <div className="w-10 h-10 rounded-full bg-white text-xs flex items-center justify-center p-0.5">
              <img src={p3Image} alt="profile" className="rounded-full" />
            </div>
            <div className="w-10 h-10 rounded-full bg-white text-xs flex items-center justify-center p-0.5">
              <img src={p1Image} alt="profile" className="rounded-full" />
            </div>
            <div className="w-10 h-10 rounded-full bg-red-200 text-xs flex items-center justify-center p-0.5">
              <span className="text-red-500 text-lg font-semibold">+2</span>
            </div>
          </div>
        </div>
      </div>
      <div className="my-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <select
            onChange={(e) => dispatch(setFilter(e.target.value))}
            className="px-3 py-2 border rounded-md"
            value={filter}
          >
            <option value="all">All</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
          <input
            placeholder="Enter task title or desc..."
            className="px-3 py-2 border rounded-md"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-gray-500 border border-gray-500 rounded-lg px-3.5 py-2">
            <UsersRound size={15} color="gray" />
            <span className="text-sm">Share</span>
          </div>
          <div className="border-l border-l-gray-400 pl-5 flex items-center gap-4">
            <div className="text-3xl font-extrabold bg-[#5030E5] rounded-lg px-2 pb-1 w-fit text-white">
              =
            </div>
            <Shapes size={20} color="gray" />
          </div>
        </div>
      </div>
    </div>
  );
}
