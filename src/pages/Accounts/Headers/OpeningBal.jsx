import { Box, Button, Card, Grid } from "@mui/material";
import TouchButton from "../../../components/Buttons/TouchButton";
import TableComponent from "../../../components/TableComponent";
import { background_color } from "../../../utills/style";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import ModalComponent from "../../../components/ModalComponent";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../../redux/resourceSlice";
import Loader from "../../../components/loader/Loader";

const dummyHead = [
  { id: 1, head: "id" },
  { id: 2, head: "financial_year" },
  {
    id: 3,
    head: "aoccuntHead",
    transform: (e) => {
      return e ? e.branch : "-";
    },
  },
  {
    id: 4,
    head: "aoccuntHead",
    transform: (e) => {
      return e ? e.acc_name : "-";
    },
  },
  { id: 5, head: "opening_balance" },
  { id: 6, head: "closeing_balance" },
];

const dummyFinancialEntries = [
  {
    financial_year: "2023-2024",
    branch: "Chennai",
    amount: 25000,
    type: "Credit",
  },
  {
    financial_year: "2022-2023",
    branch: "Coimbatore",
    amount: 18000,
    type: "Debit",
  },
  {
    financial_year: "2024-2025",
    branch: "Madurai",
    amount: 36000,
    type: "Credit",
  },
  {
    financial_year: "2023-2024",
    branch: "Salem",
    amount: 5000,
    type: "Debit",
  },
  {
    financial_year: "2024-2025",
    branch: "Trichy",
    amount: 42000,
    type: "Credit",
  },
  {
    financial_year: "2022-2023",
    branch: "Erode",
    amount: 7500,
    type: "Debit",
  },
  {
    financial_year: "2023-2024",
    branch: "Tirunelveli",
    amount: 15000,
    type: "Debit",
  },
  {
    financial_year: "2024-2025",
    branch: "Thanjavur",
    amount: 27000,
    type: "Credit",
  },
  {
    financial_year: "2023-2024",
    branch: "Vellore",
    amount: 9000,
    type: "Credit",
  },
  {
    financial_year: "2022-2023",
    branch: "Kanchipuram",
    amount: 12000,
    type: "Debit",
  },
];

const dummyData = [
  {
    id: 1,
    account_name: "IOB Bank",
    branch: "Kancheepuram",
    report_type: "Balance Sheet",
    sub_ledger: "Assets",
    account_code: "AC1001",
  },
  {
    id: 2,
    account_name: "HDFC Bank",
    branch: "Chennai",
    report_type: "Trial Balance",
    sub_ledger: "Liabilities",
    account_code: "AC1002",
  },
  {
    id: 3,
    account_name: "SBI Main",
    branch: "Madurai",
    report_type: "Income Statement",
    sub_ledger: "Revenue",
    account_code: "AC1003",
  },
  {
    id: 4,
    account_name: "Axis Bank",
    branch: "Coimbatore",
    report_type: "Ledger Summary",
    sub_ledger: "Expenses",
    account_code: "AC1004",
  },
  {
    id: 5,
    account_name: "Canara Bank",
    branch: "Tiruchy",
    report_type: "Day Book",
    sub_ledger: "Capital",
    account_code: "AC1005",
  },
];

const dummyAccountTypes = [
  { id: 1, name: "savings" },
  { id: 2, name: "current" },
  { id: 3, name: "fixed_deposit" },
  { id: 4, name: "recurring_deposit" },
  { id: 5, name: "nri_account" },
  { id: 6, name: "joint_account" },
  { id: 7, name: "demat_acount" },
];

export default function OpeningBal() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const [selectedRowData, setSelectedRowData] = useState(null);
  const getAllAccHeaders = useSelector((state) =>
    getResourceCode(state, "getAccounts"),
  );
  const getAllOpeningBal = useSelector((state) =>
    getResourceCode(state, "getAllOpeningBalance"),
  );
  const loadingRedux = useSelector((state) => state.resource.loading);

  const dispatch = useDispatch();
  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        }),
      );
    }
  }, [dispatch, getAllBranch]);

  useEffect(() => {
    if (!getAllOpeningBal) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllOpeningBalance",
        }),
      );
    }
  }, [dispatch, getAllOpeningBal]);

  useEffect(() => {
    if (!getAllAccHeaders) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAccounts",
        }),
      );
    }
  }, [dispatch, getAllAccHeaders]);

  const handleOpen = () => {
    setOpen(!open);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedRowData([]);
  };
  const handleGoBack = () => {
    navigate(-1);
  };
  const branchList = getAllBranch?.branches?.map((item, index) => ({
    id: index,
    name: item.branch,
  }));

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setOpen(true);
  };
  return (
    <>
      {loadingRedux && <Loader />}
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Button
          variant="outlined"
          startIcon={<IoIosArrowBack />}
          sx={{
            borderColor: "white",
            color: "white",
            "&:hover": {
              borderColor: "white",
            },
          }}
          onClick={handleGoBack}
        >
          Back
        </Button>
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              marginBlock: 2,
            }}
          >
            <TouchButton text="Add" success onClick={handleOpen} />
          </Box>
        </Grid>

        <TableComponent
          heading={dummyHead}
          rows={getAllOpeningBal?.data || []}
          openModal={true}
          // loading={loading}
          selectedData={openApplicationModel}
        />
      </Card>
      <ModalComponent
        open={open}
        key={open ? "open" : "closed"}
        onClose={handleClose}
        title={"Opening Balance"}
        width={"550px"}
        height={"auto"}
        selectedProp="openingBalanceCreation"
        dropDownData={[branchList, dummyAccountTypes, getAllAccHeaders?.data]}
        selectedData={selectedRowData}
      />
    </>
  );
}
