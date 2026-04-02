import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    // Chưa đăng nhập
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== `ROLE_${role.toUpperCase()}`) {
    return <Navigate to="/" replace />;
  }

  return children;
}
