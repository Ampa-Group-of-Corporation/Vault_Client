import React from "react";
import { useRoutes, Navigate } from "react-router-dom";
import Login from "../pages/Login/Login";
import Home from "../pages/Home";
import Application from "../pages/Development/Application";
import NotFoundPage from "../components/404";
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
import GetSingleChit from "../pages/Development/GetSingleChit";
import ChangePassword from "../components/ChangePassword";
import local from "../utills/LocalDatabase";
import PaymentDues from "../pages/Payment/Dues";
import PaymentPaid from "../pages/Payment/Paid";
import Surety from "../pages/Payment/Surety";
import Analytics from "../pages/CEO/Analytics";
import PendingList from "../pages/CEO/Pending";
import CanvasserPerform from "../pages/CEO/CanvasserPerform";
import Payment from "../pages/CEO/Payment";
import Collection from "../pages/CEO/Collection";
import DeRate from "../pages/CEO/DefaultRate";
import Business from "../pages/CEO/Business";
import SuitRecovery from "../pages/Suit/SuitRecovery";
import SuitRemoval from "../pages/Suit/SuitRemoval";
import IndividualPaid from "../pages/Individual/Charge";
import Banking from "../pages/Banking/Banking";
import LegalIssue from "../pages/CEO/LegalIssue";
import Reports from "../pages/Reports/Reports";
import SpinWheel from "../components/SpinWheel";
import TransactionEntries from "../pages/Accounts/TransactionEntries";
import JournalEntries from "../pages/Accounts/JournalEntries";
// import Headers from "../pages/Accounts/Headers";
import OpeningBal from "../pages/Accounts/Headers/OpeningBal";
import BranchBank from "../pages/Banking/BranchBank";
import PaymentCharge from "../pages/Payment/PaymentCharge";
import IndividualDividend from "../pages/Individual/Dividend";
import InstallmentDividend from "../pages/Individual/InstallmentDividend";
import RemovalPayments from "../pages/Individual/RemovalPayment";
import ForemanProfit from "../pages/Accounts/ForemanProfit";
import CollectionInstallment from "../pages/Collection/Migrate";
import PaymentInstallment from "../pages/Payment/Migrate";
import AuctionInstallment from "../pages/Auction/Migrate";
import MigrateBRS from "../pages/Collection/MigrateBrs";
import Canvasser from "../components/Canvasser";
import GeneralLedger from "../pages/Accounts/GeneralLedger";
import AccountHeader from "../pages/Accounts/Headers/AccountHeader";
import CollectionEditLogs from "../pages/Collection/CollectionEditLogs";
import TrialBalance from "../pages/Accounts/TrialBalance";
import Transactions from "../pages/Accounts/Transactions";
import ProfitLoss from "../pages/Accounts/ProfitLoss";

const buildPrivateRoute = (path, element, allowedRoles) => ({
  path,
  element: <PrivateRoute allowedRoles={allowedRoles}>{element}</PrivateRoute>,
});

const Router = () => {
  return useRoutes([
    { path: "/login", element: <Login /> },
    { path: "/forgetPassword", element: <ForgetPassword /> },
    {
      path: "/",
      element: <ProtectedRoute />,
      children: [
        // { path: "groupSeries", element: <GroupSeries /> },
        { path: "/", element: <Home /> },
        { path: "/changePassword", element: <ChangePassword /> },
        { path: "/hr/employeeprofile", element: <EmployeeProfile /> },
        { path: "/ceo/analytics", element: <Analytics /> },
        { path: "/ceo/pendings", element: <PendingList /> },
        { path: "/ceo/canvasserperform", element: <CanvasserPerform /> },
        { path: "/ceo/payments", element: <Payment /> },
        { path: "/ceo/collection", element: <Collection /> },
        { path: "/ceo/defaultrate", element: <DeRate /> },
        { path: "/ceo/business", element: <Business /> },
        { path: "/ceo/legalissue", element: <LegalIssue /> },
        // { path: "/banking", element: <Banking /> },
        { path: "/installmentDividend", element: <InstallmentDividend /> },
        { path: "/account/transaction", element: <TransactionEntries /> },
        { path: "/account/transactions/:acc_code", element: <Transactions /> },
        { path: "/account/transaction/:id", element: <JournalEntries /> },
        { path: "/account/headers", element: <AccountHeader /> },
        { path: "/account/foremanprofit", element: <ForemanProfit /> },
        { path: "/account/generalledger", element: <GeneralLedger /> },
        { path: "/account/trialbalance", element: <TrialBalance /> },
        { path: "/account/profit", element: <ProfitLoss /> },
        { path: "/account/headers/op_balance", element: <OpeningBal /> },
        { path: "/reports", element: <Reports /> },
        { path: "/installmentDividend", element: <InstallmentDividend /> },
        { path: "/user", element: <UserList /> },
        { path: "/canvasser", element: <Canvasser /> },
        buildPrivateRoute("development/application", <Application />, [
          ...local.development,
          ...local.adminResource,
          ...local.individual,
          ...local.collection,
          ...local.auction,
          ...local.payment,
          ...local.suitRecovery,
          ...local.accounts,
        ]),
        buildPrivateRoute("development/groups", <Groups />, [
          ...local.development,
          ...local.adminResource,
          ...local.individual,
          ...local.collection,
          ...local.auction,
          ...local.payment,
          ...local.suitRecovery,
          ...local.bankings,
          ...local.accounts,
        ]),
        buildPrivateRoute("development/groups/:id", <GetSingleChit />, [
          ...local.development,
          ...local.adminResource,
          ...local.individual,
          ...local.collection,
          ...local.auction,
          ...local.payment,
          ...local.accounts,
        ]),
        buildPrivateRoute("development/proposed", <Proposed />, [
          ...local.development,
          ...local.adminResource,
          ...local.individual,
          ...local.collection,
          ...local.auction,
          ...local.accounts,
        ]),
        buildPrivateRoute("development/SpinWheel", <SpinWheel />, [
          // ...local.development,
          ...local.individual,
          ...local.collection,
          ...local.auction,
          ...local.adminResource,
        ]),
        buildPrivateRoute("/individual/charge", <IndividualPaid />, [
          ...local.collection,
          ...local.development,
          ...local.individual,
          ...local.suitRecovery,
          ...local.adminResource,
          ...local.payment,
        ]),
        buildPrivateRoute("individual/dividend", <IndividualDividend />, [
          ...local.collection,
          // ...local.development,
          ...local.suitRecovery,
          ...local.individual,
          ...local.adminResource,
          ...local.auction,
          ...local.payment,
        ]),
        buildPrivateRoute("development/branch", <Branch />, [
          ...local.humanResource,
          ...local.adminResource,
        ]),
        buildPrivateRoute("/collection/dues", <Dues />, [
          ...local.individual,
          ...local.collection,
          ...local.development,
          ...local.auction,
          ...local.payment,
          ...local.adminResource,
          ...local.suitRecovery,
          ...local.humanResource,
          ...local.accounts,
        ]),
        buildPrivateRoute("/collection/paid", <Paid />, [
          ...local.individual,
          ...local.collection,
          ...local.development,
          ...local.auction,
          ...local.payment,
          ...local.adminResource,
          ...local.suitRecovery,
          ...local.humanResource,
          ...local.accounts,
        ]),
        buildPrivateRoute("/collection/editlogs", <CollectionEditLogs />, [
          ...local.individual,
          ...local.collection,
          ...local.development,
          ...local.auction,
          ...local.payment,
          ...local.adminResource,
          ...local.suitRecovery,
          ...local.humanResource,
          ...local.accounts,
        ]),
        buildPrivateRoute("/collection/migrate", <CollectionInstallment />, [
          ...local.individual,
          ...local.collection,
          ...local.development,
          ...local.auction,
          ...local.individual,
          ...local.payment,
          ...local.adminResource,
        ]),
        buildPrivateRoute("/collection/migratebrs", <MigrateBRS />, [
          ...local.individual,
          ...local.collection,
          ...local.development,
          ...local.auction,
          ...local.individual,
          ...local.payment,
          ...local.adminResource,
        ]),
        buildPrivateRoute("/payment/dues", <PaymentDues />, [
          ...local.payment,
          ...local.development,
          ...local.auction,
          ...local.individual,
          ...local.bankings,
          ...local.collection,
          ...local.adminResource,
          ...local.suitRecovery,
          ...local.accounts,
        ]),
        buildPrivateRoute("/payment/paid", <PaymentPaid />, [
          ...local.payment,
          ...local.collection,
          ...local.development,
          ...local.auction,
          ...local.individual,
          ...local.bankings,
          ...local.adminResource,
          ...local.suitRecovery,
          ...local.accounts,
        ]),
        buildPrivateRoute("/payment/surety", <Surety />, [
          ...local.payment,
          ...local.collection,
          ...local.development,
          ...local.auction,
          ...local.individual,
          ...local.bankings,
          ...local.adminResource,
          ...local.suitRecovery,
          ...local.accounts,
        ]),
        buildPrivateRoute("/payment/paymentcharge", <PaymentCharge />, [
          ...local.payment,
          ...local.collection,
          // ...local.development,
          ...local.auction,
          ...local.individual,
          ...local.bankings,
          ...local.adminResource,
          ...local.suitRecovery,
          ...local.accounts,
        ]),
        buildPrivateRoute("/payment/migrate", <PaymentInstallment />, [
          ...local.payment,
          // ...local.development,
          ...local.auction,
          ...local.individual,
          ...local.bankings,
          ...local.adminResource,
        ]),
        buildPrivateRoute("/auction/future", <Future />, [
          ...local.auction,
          ...local.collection,
          ...local.development,
          ...local.adminResource,
          ...local.payment,
          ...local.individual,
          ...local.suitRecovery,
        ]),
        buildPrivateRoute("/auction/completed", <Completed />, [
          ...local.auction,
          ...local.collection,
          ...local.development,
          ...local.adminResource,
          ...local.payment,
          ...local.individual,
          ...local.suitRecovery,
          ...local.accounts,
        ]),
        buildPrivateRoute("/auction/migrate", <AuctionInstallment />, [
          ...local.auction,
          ...local.collection,
          ...local.development,
          ...local.adminResource,
          ...local.payment,
          ...local.individual,
        ]),
        buildPrivateRoute("suit/recovery", <SuitRecovery />, [
          ...local.auction,
          ...local.collection,
          // ...local.development,
          ...local.suitRecovery,
          ...local.individual,
          ...local.adminResource,
          // ...local.payment,
          ...local.accounts,
        ]),
        buildPrivateRoute("suit/removal", <SuitRemoval />, [
          ...local.auction,
          ...local.collection,
          ...local.development,
          ...local.suitRecovery,
          ...local.individual,
          ...local.adminResource,
          ...local.payment,
          ...local.accounts,
        ]),
        buildPrivateRoute("suit/removal/payment", <RemovalPayments />, [
          ...local.auction,
          ...local.collection,
          // ...local.development,
          ...local.suitRecovery,
          ...local.individual,
          ...local.adminResource,
          ...local.payment,
          ...local.bankings,
          ...local.accounts,
        ]),
        buildPrivateRoute("/banking/banking", <Banking />, [
          // ...local.development,
          ...local.suitRecovery,
          ...local.individual,
          ...local.bankings,
          ...local.humanResource,
          ...local.adminResource,
          ...local.accounts,
        ]),
        buildPrivateRoute("/banking/branchbank", <BranchBank />, [
          // ...local.development,
          ...local.suitRecovery,
          ...local.individual,
          ...local.bankings,
          ...local.humanResource,
          ...local.adminResource,
          ...local.accounts,
        ]),
        buildPrivateRoute("/hr", <AddEmployee />, [
          ...local.humanResource,
          ...local.adminResource,
        ]),
        buildPrivateRoute("/hr/employeelist", <EmployeeList />, [
          ...local.humanResource,
          ...local.adminResource,
        ]),
        buildPrivateRoute("/hr/attributes", <Attributes />, [
          ...local.humanResource,
          ...local.adminResource,
        ]),
        buildPrivateRoute("/hr/branch", <Branch />, [
          ...local.humanResource,
          ...local.adminResource,
        ]),
      ],
    },
    { path: "/404", element: <NotFoundPage /> },
    // { path: "*", element: <Navigate to="/404" replace /> },
  ]);
};

export default Router;
