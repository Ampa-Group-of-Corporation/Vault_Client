import { Box, Card, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ModalComponent from "../../components/ModalComponent";
import SearchComponent from "../../components/SearchComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import TouchButton from "../../components/Buttons/TouchButton";
import Helpers from "../../utills/Helpers";
import DropDown from "../../components/DropDown";

const duesHeading = [
  {
    id: 1,
    head: "id",
    change: () => {
      return "S.No";
    },
  },
  { id: 2, head: "branch" },
  {
    id: 3,
    head: "deposit_bank_name",
    change: () => {
      return "Bank Name";
    },
  },
  {
    id: 4,
    head: "account_no",
    change: () => {
      return "Account Number";
    },
  },
  {
    id: 5,
    head: "deposit_type",
    change: () => {
      return "Account Type";
    },
  },
  {
    id: 6,
    head: "chit_id",
  },
  {
    id: 7,
    head: "deposit_amount",
  },
  {
    id: 8,
    head: "banking_status",
    change: () => {
      return "Bank Status";
    },
    transform: (e) => {
      return Helpers?.toCapitalize(e);
    },
  },
];

const bankList = [
  { id: 1, name: "CUB Bank" },
  { id: 2, name: "The Karur Vysya Bank" },
];

const interestList = [
  { id: 1, name: "Monthly" },
  { id: 2, name: "Not Enough Money" },
  { id: 3, name: "Quartyearly" },
  { id: 4, name: "Halfyearly" },
  { id: 5, name: "Yearly" },
];

const approvedStatus = [
  { id: 1, name: "Approved" },
  { id: 2, name: "Cancelled" },
  { id: 3, name: "Renewed" },
];

const checkqueList = [
  {
    id: 1,
    name: "Mayiladuthurai - KVB, A/c No: 1232115000004112",
  },
  {
    id: 2,
    name: "Chennai T.Nagar - KVB, A/c No: 1232115000016669",
  },
];

export default function Banking() {
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const loading = useSelector((state) => state.resource.loading);
  const getAllChit = useSelector((state) =>
    getResourceCode(state, "getAllChits")
  );
  const BankDetails = useSelector((state) =>
    getResourceCode(state, "getAllBankDetails")
  );

  const application = useSelector((state) =>
    getResourceCode(state, "getAllApplications")
  );

  const groups = useSelector((state) => getResourceCode(state, "getGroups"));

  const dispatch = useDispatch();

  const [filterState, setFilterState] = useState({
    chitFilter: "",
    branchFilter: "",
  });

  const handleSearch = (e) => {
    const selectValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      chitFilter: selectValue,
    }));
  };

  const handleSelect = (e) => {
    const selectValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: selectValue,
    }));
  };

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setShowForm(true);
  };

  useEffect(() => {
    if (!application) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!getAllChit) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChit]);

  useEffect(() => {
    if (!BankDetails) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBankDetails" }));
    }
  }, [dispatch, BankDetails]);

  useEffect(() => {
    if (!groups) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, groups]);

  const chitList = getAllChit?.map((item, index) => ({
    id: index + 1,
    name: item.name,
  }));

  const applicationChitMatch = BankDetails?.data?.filter((e) => {
    const filterdName = filterState?.chitFilter
      ? e.chit_id === filterState?.chitFilter
      : true;

    const branchName = filterState?.branchFilter
      ? e.deposit_bank_name === filterState?.branchFilter
      : true;

    return filterdName && branchName;
  });

  const handleReset = () => {
    setFilterState({
      chitFilter: "",
      branchFilter: "",
    });
  };

  const handleClose = () => {
    setShowForm(false);
  };

  return (
    <>
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box>
            <Grid container spacing={2} p={1}>
              <Grid item xl={3} lg={3} md={3} sm={3} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label={"Chit ID"}
                  data={chitList}
                  value={filterState.chitFilter}
                  onChange={handleSearch}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={3} xs={12}>
                <DropDown
                  isLabel
                  isSearch
                  label={"Bank Name"}
                  data={bankList}
                  value={filterState.branchFilter}
                  onChange={handleSelect}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <Box sx={{ display: "flex", marginTop: 3 }}>
                  <TouchButton
                    success
                    onClick={openApplicationModel}
                    text={"Add"}
                  />
                  &nbsp; &nbsp;
                  <TouchButton error text={"Reset"} onClick={handleReset} />
                </Box>
              </Grid>
            </Grid>
            <TableComponent
              heading={duesHeading}
              rows={applicationChitMatch}
              openModal={true}
              loading={loading}
              selectedData={openApplicationModel}
            />
          </Box>
        </Grid>
      </Card>
      <ModalComponent
        open={showForm}
        selectedProp={"banking_details"}
        title={"Bank Details"}
        onClose={handleClose}
        selectedData={selectedRowData}
        width={"600px"}
        dropDownData={[
          bankList,
          chitList,
          interestList,
          approvedStatus,
          checkqueList,
          groups,
        ]}
      />
    </>
  );
}
