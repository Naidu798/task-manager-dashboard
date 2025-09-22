import { createSlice } from '@reduxjs/toolkit'

const persisted = localStorage.getItem('creative_upaay_tasks')
const initialTasks = persisted ? JSON.parse(persisted) : {
  todo: [
    { title: 'Brainstorming', desc: 'Bring team ideas together', priority: 'Low' }
  ],
  inProgress: [
    { title: 'Research', desc: 'User research for product', priority: 'High' }
  ],
  done: [
    { title: 'Design System', desc: 'Finalize UI components', priority: 'Medium' }
  ]
}


const taskSlice = createSlice({
  name: 'tasks',
  initialState: { tasks: initialTasks, filter: 'all', search: "" },
  reducers: {
    addTask: (state, action) => {
      const { column, task } = action.payload
      state.tasks[column].push(task)
      localStorage.setItem('creative_upaay_tasks', JSON.stringify(state.tasks))
    },
    moveTask: (state, action) => {
      const { from, to, fromIndex, toIndex } = action.payload;
    
      const [moved] = state.tasks[from].splice(fromIndex, 1);
      state.tasks[to].splice(toIndex, 0, moved);
      localStorage.setItem("creative_upaay_tasks", JSON.stringify(state.tasks));
    },
    deleteTask: (state, action) => {
      const { colKey, index } = action.payload;
      state.tasks[colKey].splice(index, 1);
      localStorage.setItem("creative_upaay_tasks", JSON.stringify(state.tasks));
    },
    
    setFilter: (state, action) => {
      state.filter = action.payload
    },
    setSearch: (state, action) => {
      state.search = action.payload
    },
    loadState: (state, action) => {
      if(action.payload) state.tasks = action.payload
    }
  }
})

export const { addTask, moveTask, setFilter, loadState, setSearch, deleteTask } = taskSlice.actions
export default taskSlice.reducer
