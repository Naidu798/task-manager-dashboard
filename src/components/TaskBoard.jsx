import React, { useState } from "react";
import TaskColumn from "./TaskColumn";
import AddTask from "./AddTask";
import { useSelector, useDispatch } from "react-redux";
import { moveTask } from "../redux/taskSlice";
import { DragDropContext } from "@hello-pangea/dnd";

export default function TaskBoard() {
  const [show, setShow] = useState(false);
  const { tasks, filter, search } = useSelector((s) => s.tasks);
  const dispatch = useDispatch();

  const applyFilter = (list) => {
    let filtered = list;

    if (filter.toLowerCase() !== "all") {
      filtered = filtered.filter(
        (t) => t.priority.toLowerCase() === filter.toLowerCase()
      );
    }

    if (search.trim() !== "") {
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.desc.toLowerCase().includes(search.toLowerCase())
      );
    }

    return filtered;
  };

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    dispatch(
      moveTask({
        from: source.droppableId,
        to: destination.droppableId,
        fromIndex: source.index,
        toIndex: destination.index,
      })
    );
  };

  return (
    <div>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-3 gap-4">
          <TaskColumn
            title="To Do"
            colKey="todo"
            tasks={applyFilter(tasks.todo)}
            themeColor="#5030E5"
            showAddTask={setShow}
          />
          <TaskColumn
            title="On Progress"
            colKey="inProgress"
            tasks={applyFilter(tasks.inProgress)}
            themeColor="#FFA500"
          />
          <TaskColumn
            title="Done"
            colKey="done"
            tasks={applyFilter(tasks.done)}
            themeColor="#8BC48A"
          />
        </div>
      </DragDropContext>
      {show && <AddTask onClose={() => setShow(false)} />}
    </div>
  );
}
