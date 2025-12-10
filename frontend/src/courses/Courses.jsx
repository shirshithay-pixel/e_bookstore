import React from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar"; 
import Home from "./home/Home";
import Courses from "./components/Courses";

function App() {
  const navHeightClass = "pt-16"; 

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 dark:text-white">
    
      <Navbar />

      <main className={`${navHeightClass} max-w-7xl mx-auto px-4`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course" element={<Courses />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
