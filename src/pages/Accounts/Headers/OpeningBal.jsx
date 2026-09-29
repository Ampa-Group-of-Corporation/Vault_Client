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
import DropDown from "../../../components/DropDown";

const dummyHead = [
  { id: 1, head: "id" },
  { id: 2, head: "financial_year" },
  {
    id: 3,
    head: "branch",
  },
  {
    id: 4,
    head: "acc_name",
    change: () => "Header Name",
  },
  { id: 5, head: "opening_balance" },
  { id: 6, head: "closeing_balance" },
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
  const [branch, setBranch] = useState("");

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

  const handleChange = (e) => {
    setBranch(e.target.value);
  };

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

  const allBranchList = (getAllBranch?.branches || []).map((item, idx) => ({
    id: idx + 1,
    name: item.branch,
  }));

  const defaultBranch = {
    id: 0,
    name: "All",
  };

  const filteredBranchList = [defaultBranch, ...(allBranchList || [])];

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setOpen(true);
  };

  const filterdOpeningBalance = getAllOpeningBal?.data?.filter((item) => {
    if (branch) {
      return item.branch.toLowerCase() === branch.toLowerCase();
    }
    return true;
  });

  const handleReset = () => {
    setBranch("");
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
        <Grid container spacing={2} alignItems="center" paddingBlock={2}>
          <Grid item xl={4} lg={4} md={4} sm={6} xs={6}>
            <DropDown
              isLabel
              isSearch
              label="Branch"
              name="branch"
              size="small"
              data={allBranchList}
              value={branch}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xl={4} lg={4} md={4} sm={3} xs={3}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-start",
                mt: 3,
              }}
            >
              <TouchButton text="Reset" success onClick={handleReset} />
            </Box>
          </Grid>
          <Grid item xl={4} lg={4} md={4} sm={3} xs={3}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                mt: 3,
              }}
            >
              <TouchButton text="Add" success onClick={handleOpen} />
            </Box>
          </Grid>
        </Grid>
        <TableComponent
          heading={dummyHead}
          rows={filterdOpeningBalance || []}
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
        height={"350px"}
        selectedProp="openingBalanceCreation"
        dropDownData={[allBranchList, getAllAccHeaders?.data]}
        selectedData={selectedRowData}
      />
    </>
  );
}
