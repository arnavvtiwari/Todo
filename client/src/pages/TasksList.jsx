import React from 'react'
import TaskScreenLayout from "../layouts/TaskScreenlayout"
import { useTodos } from '../hooks/useTodos'

const TasksList = () => {
    let count = 1
    const { data: todos, isLoading, isError } = useTodos();
  return (
    <TaskScreenLayout>
      <div className="flex flex-col w-full">
        <div className="flex flex-col">
          <span className="text-5xl font-bold">All Tasks</span>
          <span className="text-xl font-light text-gray-500">
            {count} total tasks
          </span>
        </div>
        <div className="p-4 max-w-lg">
          {/* <h2 className="text-xl font-semibold mb-4">Your Tasks</h2> */}
          <ul className="space-y-2">
            {todos?.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between bg-white px-4 py-4 rounded-md shadow-sm w-screen max-w-5xl"
              >
                {/* Left section: checkbox + title */}
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-[#4a91e2] rounded-md cursor-pointer"
                  />
                  <div className='flex flex-col'>
                    <span className="text-lg">{todo.title}</span>
                    <span className='text-sm text-gray-500'>Due: {todo.deadline.split('T')[0]}</span>
                  </div>
                  
                </div>

                {/* Right section: status */}
                <span
                  className={`text-sm font-medium ${
                    todo.completed ? "text-green-600" : new Date(todo.deadline) > new Date()?"text-red-500":"text-gray-500"
                  }`}
                >
                  {console.log(todo.title, new Date(todo.deadline), new Date())}
                  {todo.completed ? "Done" : new Date(todo.deadline) > new Date() ? "Overdue": "Pending"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TaskScreenLayout>
  );
}

export default TasksList