import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ role }) {
  const { session, profile, loading } = useAuth();

  if (loading) return <p className="p-6">Loading...</p>;
  if (!session) return <Navigate to="/login" replace />;
  if (!profile) return <p className="p-6">Couldn't load your profile. Please refresh.</p>;
  if (role && profile.role !== role)
    return <Navigate to={profile.role === "admin" ? "/admin" : "/dashboard"} replace />;

  return <Outlet />;
}