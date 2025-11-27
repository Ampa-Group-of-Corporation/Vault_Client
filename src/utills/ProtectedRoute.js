import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import DashboardLayout from "../pages/DashboardLayout";
import Cookies from "universal-cookie";
import Loader from "../components/loader/Loader";

const ProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const cookies = new Cookies();

  useEffect(() => {
    const emp_id = cookies.get("emp_id");
    setIsAuthenticated(!!emp_id);
  }, []);

  if (isAuthenticated === null) {
    return <Loader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <DashboardLayout />;
};

export default ProtectedRoute;
