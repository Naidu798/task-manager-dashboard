import TaskCard from "./TaskCard";
import { Droppable, Draggable } from "@hello-pangea/dnd";

export default function TaskColumn({
  title,
  tasks,
  colKey,
  themeColor = "#5030E5",
  showAddTask,
}) {
  return (
    <div className="bg-[#F5F5F5] rounded-lg p-4 min-h-[300px]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <p className="text-4xl mb-1" style={{ color: themeColor }}>
            &#8226;
          </p>
          <h3 className="font-semibold text-lg">{title}</h3>
          <span className="ml-2 text-xs bg-gray-300 text-gray-500 h-5 w-5 flex items-center justify-center rounded-full">
            {tasks.length}
          </span>
        </div>
        {colKey === "todo" && (
          <button onClick={() => showAddTask(true)}>
            <span className="text-2xl font-bold text-[#5030E5] bg-gray-300 px-2 pb-1 rounded-lg">
              +
            </span>
          </button>
        )}
      </div>
      <hr
        className="border-2 rounded-lg mb-6"
        style={{ borderColor: themeColor }}
      />

      <Droppable droppableId={colKey}>
        {(provided) => (
          <div
            className="space-y-3 min-h-[100px]"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((t, i) => (
              <Draggable
                key={`${colKey}-${i}`}
                draggableId={`${colKey}-${i}`}
                index={i}
              >
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <TaskCard task={t} index={i} colKey={colKey} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
