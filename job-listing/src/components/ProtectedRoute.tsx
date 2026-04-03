import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }: any) => {
  const token = localStorage.getItem("token");

  // ❌ not logged in
  if (!token) {
    return <Navigate to="/signin" replace />;
  }

  // ✅ logged in
  return children;
};

export default ProtectedRoute;