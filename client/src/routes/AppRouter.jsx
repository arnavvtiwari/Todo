import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "../pages/Login";
// import Signup from "../pages/Signup";
import Home from "../pages/Home";
import TasksList from "../pages/TasksList";
import ProtectedRoute from "../context/ProtectdedRoutes";
import Login from "../pages/Login";
import Signup from "../pages/SignUp";

export default function AppRoutes() {
  return (
    <Routes>
      {/* <Route path="/login" element={<Login />} /> */}
      {/* <Route path="/signup" element={<Signup />} /> */}

      {/* <Route element={<ProtectedRoute />}> */}
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Login/>}/>
        <Route path="/sign-up" element={<Signup/>}/>
        <Route path="/tasks" element={<TasksList />} />
        {/* <Route path="/projects" element={<Projects />} /> */}
        {/* <Route path="/profile" element={<Profile />} /> */}
      {/* </Route> */}

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
