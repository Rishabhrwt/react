import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, setTtitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copytask = [...task];

    copytask.push({ title, details });

    setTask(copytask);

    setTtitle("");
    setDetails("");
  };

  const deletenotes = (idx)=>{
    const copytask = [...task];
    copytask.splice(idx, 1)

    setTask(copytask)
    
    
  }

  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-4 lg:w-1/2 items-start flex-col p-10"
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>
        {/* title Input */}
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full font-medium  py-2 border-2 outline-none rounded"
          value={title}
          onChange={(e) => {
            setTtitle(e.target.value);
          }}
        />

        {/* Details Input */}
        <textarea
          type="text"
          className="px-5 w-full font-medium  h-32 flex items-start py-2 outline-none border-2 rounded"
          placeholder="Enter Notes Details"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        <button className="bg-white active:scale-95 font-medium w-full outline-none  text-black rounded px-5 py-2">
          Add Note
        </button>
      </form>
      <div className=" lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-3xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex flex-col justify-between items-start relative h-52 w-40 bg-cover rounded-xl text-black px-4 pt-9 pb-4 bg-[url('https://imgs.search.brave.com/YpwQvD7hMibNJ4wXUvsRG36Vz8bedChFctet-8jE4Uw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvcHJl/dmlld3MvMDM3LzE1/Mi82ODQvbm9uXzJ4/L3N0aWNreS1ub3Rl/LXBhcGVyLWJhY2tn/cm91bmQtZnJlZS1w/bmcucG5n')]"
              >
                <div>
                  <h3 className="leading-tight text-lg font-bold">{elem.title}</h3>
                  <p className="mt-4 leading-tight text-xs font-semibold text-gray-600">{elem.details}</p>
                </div>
                <button onClick={()=>{
                  deletenotes(idx)
                }} className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white">Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
