import React from "react";
import { useDispatch } from "react-redux";
import { Ellipsis, MessageSquareMore, FileMinus, Trash2 } from "lucide-react";
import p1Image from "../assets/images/p1.png";
import p2Image from "../assets/images/p2.png";
import p3Image from "../assets/images/p3.png";
import { deleteTask } from "../redux/taskSlice";

export default function TaskCard({ task, index, colKey }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete the task: "${task.title}" ?`
    );
    if (confirmDelete) {
      dispatch(deleteTask({ colKey, index }));
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm w-fit text-orange-400 bg-orange-100 px-3 pb-0.5 rounded-md">
            {task.priority}
          </div>
          <h4 className="font-semibold mt-2 text-lg">{task.title}</h4>
          <p className="text-sm text-gray-600">{task.desc}</p>
        </div>
        <div className="text-sm text-gray-900">
          <Ellipsis />
        </div>
      </div>

      <div className="flex items-center justify-between mt-3">
        <div className="flex -space-x-2">
          <div className="w-8 h-8 rounded-full bg-white text-xs flex items-center justify-center p-0.5 z-20">
            <img src={p1Image} alt="profile" className="rounded-full" />
          </div>
          <div className="w-8 h-8 rounded-full bg-white text-xs flex items-center justify-center p-0.5 z-10">
            <img src={p2Image} alt="profile" className="rounded-full" />
          </div>
          <div className="w-8 h-8 rounded-full bg-white text-xs flex items-center justify-center p-0.5 z-0">
            <img src={p3Image} alt="profile" className="rounded-full" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <MessageSquareMore size={18} color="gray" />
            <span className="text-xs font-semibold text-gray-500">
              12 Comments
            </span>
          </div>
          <div className="flex items-center gap-1">
            <FileMinus size={18} color="gray" />
            <span className="text-xs font-semibold text-gray-500">0 Files</span>
          </div>
        </div>
      </div>
      <div className="flex justify-end text-gray-600">
        <button onClick={handleDelete}>
          <Trash2 strokeWidth={1.25} size={15} />
        </button>
      </div>
    </div>
  );
}
