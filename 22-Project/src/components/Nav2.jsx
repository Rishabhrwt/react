import React from "react";
import { Link } from "react-router-dom";

const Nav2 = () => {
  return (
    <div className="flex gap-3">
      <Link to='/'>Recipes</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact'>Contact Us</Link>
    </div>
  );
};

export default Nav2;
