import React from "react";

const Navbar = (props) => {
  const changetheme = () => {
    props.setTheme("dark");
  };

  return (
    <div>
      <button onClick={changetheme}>Change Theme</button>
    </div>
  );
};

export default Navbar;
