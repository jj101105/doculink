import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Upload from "../pages/Upload";
import Dashboard from "../pages/Dashboard";
import Moderation from "../pages/admin/Moderation";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/admin" element={<Moderation />} />
    </Routes>
  );
};

export default AppRoutes;
