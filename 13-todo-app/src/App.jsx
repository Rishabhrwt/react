import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submithandler = (e) => {
    e.preventDefault();

    const copytask = [...task];
    copytask.push({ title, details });
    setTask(copytask);

    setTitle("");
    setDetails("");
  };

  const deletenote = (idx)=>{
    const deltask = [...task]

    deltask.splice(idx, 1)
    setTask(deltask)
  }

  return (
    <div className="bg-black h-screen text-white lg:flex">
      <form
        className="flex flex-col gap-2 p-10 lg:w-1/2"
        onSubmit={(e) => {
          submithandler(e);
        }}
      >
        <h2 className="text-2xl font-medium">Add List</h2>
        <input
          type="text"
          className="w-full border-2 px-4 py-3 rounded-sm"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          name="details"
          className="w-full border-2 px-4 py-3 rounded-sm"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>
        <button className="w-full bg-white px-8 py-2 text-black font-medium text-xl">
          Add List
        </button>
      </form>
      <div className="lg:w-1/2 p-10 text-2xl">
        <h2>Todo List</h2>
        <p>Task Count: {task.length}</p>
        <div className="flex flex-wrap gap-5 items-start justify-start">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="bg-white w-40 h-52 rounded-2xl p-5 text-black mt-5 flex flex-col gap-2 justify-between"
              >
                <div>
                  <h3 className="font-medium text-lg leading-tight">
                    {elem.title}
                  </h3>
                  <p className="text-gray-600 text-xs font-semibold leading-tight mt-5">
                    {elem.details}
                  </p>
                </div>
                <button className="bg-red-600 text-white rounded-sm cursor-pointer active:scale-95 text-lg" onClick={deletenote}>Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
