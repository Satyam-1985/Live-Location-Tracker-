import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import LoginForm from "./pages/Login";
import DashBoard from "./pages/Dashboard";
import TeamDetails from "./pages/TeamDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import ThreeDPage from "./pages/ThreeDPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginForm />} />

      {/* 🔒 Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashBoard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/team/:id"
        element={
          <ProtectedRoute>
            <TeamDetails />
          </ProtectedRoute>
        }
      />
       <Route path="/3d/:team" element={<ThreeDPage />} />
    </Routes>
  );
}

export default App;