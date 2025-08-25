import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FormPage from "./Pages/FormPage";
import StudentsPage from "./Pages/StudentsPage";
import Navbar from "./Components/Navbar";
function App() {
  return (
    <div>
      <Navbar></Navbar>

      <Routes>
        <Route path="/" element={<FormPage />}></Route>
        <Route path="/students" element={<StudentsPage />}></Route>
      </Routes>
    </div>
  );
}

export default App;
