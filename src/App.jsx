import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Form from "../pages/Form";
import Students from "../pages/Students";
import Navbar from "./components/Navbar";
function App() {
  return (
    <div>
      <Link to="/">Home </Link>
      <Link to="/students">Students</Link>
    </div>
  );
}

export default App;
