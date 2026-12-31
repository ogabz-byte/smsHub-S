import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Dashboard from "./pages/user/Dashboard";
import Contacts from "./pages/user/Contacts";

import Campaigns from "./pages/user/Campaigns";
import CampaignDetails from "./pages/user/CampaignDetails";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Queues from "./pages/admin/Queues";
import Wallet from "./pages/user/Wallet";

export default function App() {
  const { session } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={session ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/register" element={session ? <Navigate to="/dashboard" replace /> : <Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<ProtectedRoute />}>
  <Route element={<DashboardLayout />}>
    <Route element={<ProtectedRoute role="user" />}>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/contacts" element={<Contacts />} />
      <Route path="/wallet" element={<Wallet />} />
      <Route path="/campaigns" element={<Campaigns />} />
      <Route path="/campaigns/:id" element={<CampaignDetails />} />
    </Route>

    <Route element={<ProtectedRoute role="admin" />}>
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/queues" element={<Queues />} />
    </Route>
  </Route>
</Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}