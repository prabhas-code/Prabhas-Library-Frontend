import React from "react";

import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }) => {
  const user = useSelector((state) => state.auth.user); // Destructure authReady from the context

  if (!user) {
    // Show a loading state until the auth check is complete
    return <div>Loading...</div>;
  }

  if (!user) {
    // If the user is not authenticated after the check, redirect
    return <Navigate to="/login" replace />;
  }

  // If the user is authenticated, render the children
  return children;
};

export default ProtectedRoute;
