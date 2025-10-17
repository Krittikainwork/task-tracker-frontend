import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;

  if (requireAdmin) {
    // token payload quick decode (no validation) to check role
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const roles = payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ||
                    payload["role"] || [];
      const roleArray = Array.isArray(roles) ? roles : [roles];
      if (!roleArray.includes("Admin")) return <Navigate to="/" replace />;
    } catch {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
}
