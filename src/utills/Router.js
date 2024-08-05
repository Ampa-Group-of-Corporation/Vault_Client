import React from "react";
import { useRoutes } from "react-router-dom";
import Login from "../components/Login/login";
import DashboardLayout from "../pages/DashboardLayout";
import GroupSeries from "../pages/GroupSeries";
// import HomeComponent from "../components/HomeComponent";
// import CeoDashboard from "../components/CeoDashboard";
import Development from "../components/Development";
import Collections from "../components/Collections";
import Auctions from "../components/Auctions";
import PaymentSection from "../components/PaymentSection";
import UserList from "../components/UserList";
import Groups from "../components/Groups";
import Application from "../components/Application";
import Transfer from "../components/Transfer";
import Proposed from "../components/Proposed";
import Removel from "../components/Removel";
import Report from "../components/Report";
// import Responsive from "../components/Responsive";
// import Profile from "../components/Profile";

const Router = () => {
  return useRoutes([
    { path: "/login", element: <Login /> },
    // { path: "/Responsive", element: <Responsive /> },
    // { path: "/Profile", element: <Profile /> },
    {
      path: "/",
      element: <DashboardLayout />,
      children: [
        { path: "groupSeries", element: <GroupSeries /> },
        // { path: "home", element: <HomeComponent /> },
        // { path: "ceoDashboard", element: <CeoDashboard /> },
        {
          path: "development",
          element: <Development />,
          children: [
            { path: "/development/groups", element: <Groups /> },
            // { path: "development/application", element: <Application /> },
            // { path: "/development/transfer", element: <Transfer /> },
            // { path: "/development/proposed", element: <Proposed /> },
            // { path: "/development/removel", element: <Removel /> },
            // { path: "/development/report", element: <Report /> },
          ],
        },
        { path: "Collections", element: <Collections /> },
        { path: "Auctions", element: <Auctions /> },
        { path: "PaymentSection", element: <PaymentSection /> },
        { path: "UserList", element: <UserList /> },
      ],
    },
  ]);
};

export default Router;
