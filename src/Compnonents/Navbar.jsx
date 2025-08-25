import React from "react";
import { Form } from "../Pages/Form";
import { Link, Routes } from "react-router";

function Navbar() {
  return (
    <div>
      <Link to="/" className="">
        Home{" "}
      </Link>
      <Link to="/students" className="">
        Students
      </Link>
      <Routes>
        <Route path="/" element={Form}></Route>
      </Routes>
    </div>
  );
}

export default Navbar;
