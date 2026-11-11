import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "./components/card";
import Pagination from "./components/Pagination";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const GetData = async () => {
    const Response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`,
    );

    setUserData(Response.data);
  };

  useEffect(
    function () {
      GetData();
    },
    [index],
  );

  let printUserData = (
    <h3 className="text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div className="bg-black text-white h-screen p-5">
      <h2 className="text-center mb-3 text-xl font-semibold">Gallery Images</h2>
      <div className="flex h-{82%} flex-wrap gap-3 p-2">{printUserData}</div>
      <Pagination index={index} setIndex={setIndex} setUserData={setUserData} />
    </div>
  );
};

export default App;
