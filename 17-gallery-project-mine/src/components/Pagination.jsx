import React from "react";

const pagination = ({ index, setIndex, setUserData }) => {
  return (
    <div>
      <div className="flex justify-center items-center p-4 gap-6">
        <button
          className="bg-amber-400 text-black text-sm active:scale-95 rounded px-4 py-2 font-semibold"
          style={{
            opacity: index == 1 ? 0.5 : 1,
            cursor: index == 1 ? "default" : "pointer",
          }}
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData([]);
            }
          }}
        >
          Prev
        </button>
        <div>Page {index}</div>
        <button
          className="bg-amber-400 text-black text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold"
          onClick={() => {
            setUserData([]);
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default pagination;
