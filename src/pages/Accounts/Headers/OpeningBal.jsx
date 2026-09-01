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
    head: "account_head",
    transform: (e) => {
      return e ? e.acc_code : "-";
    },
    change: () => "Header Code",
  },
  {
    id: 4,
    head: "account_head",
    transform: (e) => {
      return e ? e.acc_name : "-";
    },
    change: () => "Header Name",
  },
  { id: 5, head: "opening_balance" },
  { id: 6, head: "closeing_balance" },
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
