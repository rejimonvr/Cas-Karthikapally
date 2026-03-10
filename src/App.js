import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ComputerScience from "./components/ComputerScience";
import Commerce from "./components/Commerce";
import Management from "./components/Management";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cs" element={<ComputerScience />} />
        <Route path="/commerce" element={<Commerce />} />
        <Route path="/management" element={<Management />} />
      </Routes>
    </Router>
  );
}

export default App;
