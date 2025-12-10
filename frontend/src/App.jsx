// App.jsx
import React from "react";
import Home from "./home/Home";
import Course from "./components/Course";
import SignUp from "./components/SignUp"; // <-- FIXED IMPORT
import { Route, Routes } from "react-router-dom";
import ContactPage from "./components/ContactPage";
import About from "./components/About";
import Job  from "./components/job";
// import Presskit  from "./components/Presskit";

function App() {
  return (
    <div className="dark:bg-slate-900 dark:text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Course />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/About" element={<About />} />
        <Route path="/Job" element={<Job />} />
        {/* <Route path="/Presskit" element={<Presskit />} /> */}
      </Routes>
    </div>
  );
}

export default App;
