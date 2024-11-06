import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { auth } from "./firebase_config"; 
import DashboardLayout from "../pages/DashboardLayout";
import Loader from "../components/loader/Loader";

const ProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setIsAuthenticated(!!user); 
    });

    return unsubscribe;
  }, []);

  if (isAuthenticated === null) return <Loader/>;

  return isAuthenticated ?  <DashboardLayout /> : <Navigate to="/login" replace />;
};
export default ProtectedRoute;