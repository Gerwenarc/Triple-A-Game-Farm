import React from "react";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// User Pages
import LandingPage from "./Signin-pages/LandingPage";
import Home from "./components/Home";
import History from "./components/History";
import Information from "./components/information";
import Ratings from "./components/Ratings";

// Admin Pages
import SignIn from "./Signin-pages/SignIn/signup";
import LoginForm from "./Signin-pages/LoginForm";
import AdminHome from "./components/ADMIN/AdminHome";
import HistoryAdmin from "./components/ADMIN/HistoryAdmin";
import Inventory from "./components/ADMIN/Inventory";
import Rating from "./components/ADMIN/Rating";
import TaskPage from "./components/ADMIN/TaskPage";
import Sales from "./components/ADMIN/Sales";
import ProtectedRoute from "./components/ADMIN/ProtectedRoute";

// Auth
import { AuthProvider } from "./components/context/AuthContext";

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* Public/User Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/history" element={<History />} />
        <Route path="/information" element={<Information />} />
        <Route path="/ratings" element={<Ratings />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<LoginForm />} />
        <Route path="/admin/signin" element={<SignIn />} />
        {/* Protected Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route path="home" element={<AdminHome />} />
          <Route path="task" element={<TaskPage />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="history" element={<HistoryAdmin />} />
          <Route path="rating" element={<Rating />} />
          <Route path="sales" element={<Sales />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
};

export default App;
