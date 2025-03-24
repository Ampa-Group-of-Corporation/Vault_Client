import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";

const PrivateRoute = ({ allowedRoles, children }) => {
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const navigate = useNavigate();

  useEffect(() => {
    const allowedRolesSet = new Set(allowedRoles);

    if (!allowedRolesSet.has(role)) {
      navigate("/404", { replace: true });
    }
  }, [allowedRoles, role, navigate]);

  const allowedRolesSet = new Set(allowedRoles);
  return allowedRolesSet.has(role) ? children : null;
};
export default PrivateRoute;
