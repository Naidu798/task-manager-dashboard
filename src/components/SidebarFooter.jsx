import bulb from "../assets/images/lamp-on.png";

export default function SidebarFooter() {
  return (
    <div className="bg-gray-100 mt-16 px-3 py-6 rounded-xl relative mb-5">
      <div className="bg-gray-100 p-3 rounded-full w-fit absolute -top-9 left-[90px]">
        <div className="bg-yellow-100 p-2 rounded-full w-fit">
          <img src={bulb} alt="bulb" />
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 mt-5">
        <h4 className="text-md text-gray-900 font-semibold">Thoughts Time</h4>
        <p className="text-gray-500 text-center text-[13px]">
          We don't have any notice for you till then you can share your thoughts
          with your peers
        </p>
        <button className="bg-white text-sm px-3 pt-0.5 pb-1 text-gray-900 font-semibold rounded mt-3">
          Write a Message
        </button>
      </div>
    </div>
  );
}
