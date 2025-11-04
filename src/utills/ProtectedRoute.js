import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import DashboardLayout from "../pages/DashboardLayout";
import Loader from "../components/loader/Loader";
import Cookies from "universal-cookie";

const ProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const cookies = new Cookies();
  const emp_id = cookies.get("emp_id");

  useEffect(() => {
    if (emp_id) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, [emp_id]);

  if (isAuthenticated === false) return <Loader />;

  return isAuthenticated ? <DashboardLayout /> : <Navigate to="/login" replace />
};
export default ProtectedRoute;
