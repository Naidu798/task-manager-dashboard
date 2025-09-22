import React from 'react'
import Sidebar from './components/Sidebar'
import Filter from './components/Filter'
import TaskBoard from './components/TaskBoard'
import Header from './components/Header'

export default function App(){
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1">
      <Header />
        <div className='p-6'>
        <Filter />
        <TaskBoard />
        </div>
      </div>
    </div>
  )
}
