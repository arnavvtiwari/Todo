import React, { useState } from "react";
import HomeLayout from "../layouts/Homelayout";
import DataCard from "../components/DataCard";
import { useSelector, useDispatch } from "react-redux";
import Modal from "../modals/AddTask";
import { closeAddTaskModal } from "../features/uiSlice";
import { useCreateTodo } from "../hooks/useTodos";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const isModalOpen = useSelector((state) => state.ui.isAddTaskModalOpen);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const { mutate: createTodo, isPending } = useCreateTodo();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    createTodo(
      { title, description },
      {
        onSuccess: () => {
          setTitle("");
          setDescription("");
          dispatch(closeAddTaskModal());
          navigate('/tasks')
        },
      }
    );
  };

  return (
    <HomeLayout>
      <div className="flex flex-col gap-8 p-8">
        {/* Header */}
        <div className="flex flex-col">
          <span className="text-5xl font-bold">Welcome Back, John!</span>
          <span className="text-xl font-light text-gray-500">
            Here's an overview of your tasks for today.
          </span>
        </div>

        {/* Data Cards Row */}
        <div className="flex gap-6 w-full flex-1">
          <DataCard title="Active Tasks" data={12} colour="#4595de" />
          <DataCard title="Due Today" data={3} colour="#f8a32f" />
          <DataCard title="Overdue" data={1} colour="#ce051d" />
        </div>

        {/* Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => dispatch(closeAddTaskModal())}
          title="Add New Task"
        >
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Task name"
              className="border border-gray-300 rounded-md p-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              placeholder="Task details"
              className="border border-gray-300 rounded-md p-2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button
              type="submit"
              className="text-white bg-[#4a91e2] py-2 px-4 border rounded-lg hover:bg-blue-50 hover:text-blue-600 mt-5 cursor-pointer"
              disabled={isPending}
            >
              {isPending ? "Adding..." : "Add Task"}
            </button>
          </form>
        </Modal>
      </div>
    </HomeLayout>
  );
};

export default Home;
