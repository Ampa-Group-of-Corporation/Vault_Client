import React from "react";
import { useRoutes, Navigate } from "react-router-dom";
import Login from "../pages/Login/Login";
import Home from "../pages/Home";
import Application from "../pages/Development/Application";
import NotFoundPage from "../components/404";
import Reports from "../components/Reports";
import Groups from "../components/Groups";
import AddEmployee from "../components/AddEmployee";
import EmployeeList from "../components/EmployeeList";
import ForgetPassword from "../pages/Login/ForgetPassword";
import Dues from "../pages/Collection/Dues";
import Paid from "../pages/Collection/Paid";
import Future from "../pages/Auction/Future";
import Completed from "../pages/Auction/Completed";
import ProtectedRoute from "./ProtectedRoute";
import PrivateRoute from "./PrivateRoute";
import UserList from "../pages/User/UserList";
import Proposed from "../components/Proposed";
import EmployeeProfile from "../components/EmployeeProfile";
import Branch from "../components/Branch";
import Attributes from "../components/Attributes";
import Spinner from "../components/Spinner";
import GetSingleChit from "../pages/Development/GetSingleChit";
import ChangePassword from "../components/ChangePassword";
import local from "../utills/LocalDatabase";
import PaymentDues from "../pages/Payment/Dues";
import PaymentPaid from "../pages/Payment/Paid";
import Surety from "../pages/Payment/Surety";
import Analaytics from "../pages/CEO/Analytics";
import PendingList from "../pages/CEO/Pending";
import CanvasserPerform from "../pages/CEO/CanvasserPerform";
import Payment from "../pages/CEO/Payment";
import Collection from "../pages/CEO/Collection";
import DeRate from "../pages/CEO/DefaultRate";
import Business from "../pages/CEO/Business";
import SuitRecovery from "../pages/Suit/SuitRecovery";
import SuitRemoval from "../pages/Suit/SuitRemoval";
import IndividualPaid from "../pages/Individual/Paid";
const Router = () => {
  return useRoutes([
    { path: "/login", element: <Login /> },
    { path: "/forgetPassword", element: <ForgetPassword /> },
    {
      path: "/",
      element: <ProtectedRoute />,
      // element:<DashboardLayout/>,
      children: [
        // { path: "groupSeries", element: <GroupSeries /> },
        { path: "/", element: <Home /> },
        { path: "/changePassword", element: <ChangePassword /> },
        { path: "/ceo/analytics", element: <Analaytics /> },
        { path: "/ceo/pendings", element: <PendingList /> },
        { path: "/ceo/canvasserperform", element: <CanvasserPerform /> },
        { path: "/ceo/payments", element: <Payment /> },
        { path: "/ceo/collection", element: <Collection /> },
        { path: "/ceo/defaultrate", element: <DeRate /> },
        { path: "/ceo/business", element: <Business /> },
        {
          path: "development/application",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.development,
                ...local.individual[1],
                ...local.collection,
                ...local.auction,
                ...local.adminResource,
              ]}
            >
              <Application />
            </PrivateRoute>
          ),
        },
        {
          path: "development/groups/:id",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.development,
                ...local.individual[1],
                ...local.collection,
                ...local.auction,
                ...local.adminResource,
              ]}
            >
              <GetSingleChit />
            </PrivateRoute>
          ),
        },
        {
          path: "development/groups",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.development,
                ...local.individual[1],
                ...local.collection,
                ...local.auction,
                ...local.adminResource,
              ]}
            >
              <Groups />
            </PrivateRoute>
          ),
        },
        {
          path: "development/proposed",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.development,
                ...local.individual[1],
                ...local.collection,
                ...local.auction,
                ...local.adminResource,
              ]}
            >
              <Proposed />
            </PrivateRoute>
          ),
        },
        {
          path: "development/reports",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.development,
                ...local.individual[1],
                ...local.collection,
                ...local.auction,
                ...local.adminResource,
              ]}
            >
              <Reports />
            </PrivateRoute>
          ),
        },
        {
          path: "development/branch",
          element: (
            <PrivateRoute allowedRoles={[...local.adminResource]}>
              <Branch />
            </PrivateRoute>
          ),
        },

        {
          path: "/collection/dues",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.collection,
                ...local.development,
                ...local.auction,
              ]}
            >
              <Dues />
            </PrivateRoute>
          ),
        },
        {
          path: "/collection/paid",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.collection,
                ...local.development,
                ...local.auction,
              ]}
            >
              <Paid />
            </PrivateRoute>
          ),
        },
        {
          path: "/payment/dues",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.payment,
                ...local.development,
                ...local.auction,
              ]}
            >
              <PaymentDues />
            </PrivateRoute>
          ),
        },
        {
          path: "/payment/paid",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.payment,
                ...local.development,
                ...local.auction,
              ]}
            >
              <PaymentPaid />
            </PrivateRoute>
          ),
        },
        {
          path: "auction/future",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.auction,
                ...local.collection,
                ...local.development,
              ]}
            >
              <Future />
            </PrivateRoute>
          ),
        },
        {
          path: "auction/completed",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.auction,
                ...local.collection,
                ...local.development,
              ]}
            >
              <Completed />
            </PrivateRoute>
          ),
        },
        {
          path: "/individual/paid",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.collection,
                ...local.development,
                ...local.individual,
              ]}
            >
              <IndividualPaid />
            </PrivateRoute>
          ),
        },
        {
          path: "suit/recovery",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.auction,
                ...local.collection,
                ...local.development,
                ...local.suitRecovery,
              ]}
            >
              <SuitRecovery />
            </PrivateRoute>
          ),
        },
        {
          path: "suit/removal",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.auction,
                ...local.collection,
                ...local.development,
                ...local.suitRecovery,
              ]}
            >
              <SuitRemoval />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr/employeeprofile",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.humanResource,
                ...local.development,
                ...local.individual[1],
                ...local.collection,
                ...local.auction,
                ...local.adminResource,
              ]}
            >
              <EmployeeProfile />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr/employeelist",
          element: (
            <PrivateRoute
              allowedRoles={[...local.humanResource, ...local.adminResource]}
            >
              <EmployeeList />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr",
          element: (
            <PrivateRoute
              allowedRoles={[...local.humanResource, ...local.adminResource]}
            >
              <AddEmployee />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr/attributes",
          element: (
            <PrivateRoute
              allowedRoles={[...local.adminResource, ...local.humanResource]}
            >
              <Attributes />
            </PrivateRoute>
          ),
        },
        {
          path: "development/spinner",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.development,
                ...local.individual[1],
                ...local.collection,
                ...local.auction,
                ...local.adminResource,
              ]}
            >
              <Spinner />
            </PrivateRoute>
          ),
        },

        {
          path: "/payment/dues",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.payment,
                ...local.development,
                ...local.auction,
              ]}
            >
              <PaymentDues />
            </PrivateRoute>
          ),
        },
        {
          path: "/payment/paid",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.payment,
                ...local.development,
                ...local.auction,
              ]}
            >
              <PaymentPaid />
            </PrivateRoute>
          ),
        },
        {
          path: "/payment/surety",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...local.payment,
                ...local.development,
                ...local.auction,
              ]}
            >
              <Surety />
            </PrivateRoute>
          ),
        },
        { path: "/user", element: <UserList /> },
      ],
    },

    { path: "/404", element: <NotFoundPage /> },
    { path: "*", element: <Navigate to="/404" replace /> },
  ]);
};

export default Router;
