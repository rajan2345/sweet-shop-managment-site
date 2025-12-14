import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../auth.jsx";

export default function PrivateRoute({ adminOnly } = {}) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== "ADMIN") return <Navigate to="/" replace />;
  return <Outlet />;
}
