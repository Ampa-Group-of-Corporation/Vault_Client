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


const dummyData = [
  {
    id: 1,
    branch: "chennai",
    name: "ramesh kumar",
    account_number: "123456789012",
    rtgs_number: "RTGS0001XYZ",
    type_of_account: "savings",
    chit_id: "mc52k/2025/0001",
    tkt_no: "101",
  },
  {
    id: 2,
    branch: "hyderabad",
    name: "sita rani",
    account_number: "987654321098",
    rtgs_number: "RTGS0002ABC",
    type_of_account: "current",
    chit_id: "mc52k/2025/0002",
    tkt_no: "102",
  },
  {
    id: 3,
    branch: "bengaluru",
    name: "arjun das",
    account_number: "456789123456",
    rtgs_number: "RTGS0003PQR",
    type_of_account: "savings",
    chit_id: "mc52k/2025/0003",
    tkt_no: "103",
  },
  {
    id: 4,
    branch: "coimbatore",
    name: "meena kumari",
    account_number: "654321987654",
    rtgs_number: "RTGS0004LMN",
    type_of_account: "current",
    chit_id: "mc52k/2025/0004",
    tkt_no: "104",
  },
];

const duesHeading = [
  { id: 1, head: "id" },
  { id: 2, head: "branch" },
  { id: 3, head: "name" },
  { id: 4, head: "chit_id" },
  { id: 5, head: "account_number" },
  {
    id: 6,
    head: "type_of_account",
  },
  {
    id: 7,
    head: "rtgs_number",
  },
];

const bankList = [
  { id: 1, name: "axios_bank" },
  { id: 2, name: "canara_bank" },
  { id: 3, name: "city_union_bank_ltd" },
  { id: 4, name: "union_bank_of_india" },
  { id: 5, name: "dbs_bank" },
  { id: 6, name: "indian_bank" },
  { id: 7, name: "punjab_national_bank" },
  { id: 8, name: "state_bank_of_india" },
  { id: 9, name: "tamilnad_mercantile_bank_ltd" },
  { id: 10, name: "the_karur_vysya_bank_ltd" },
  { id: 11, name: "the_laksmi_vilas_bank_ltd" },
  { id: 12, name: "uco_bank" },
];

const accountList = [
  { id: 1, name: "fixed_deposite_for_group" },
  { id: 2, name: "tdr-future_dues" },
  { id: 3, name: "current_account" },
  { id: 4, name: "tdr-prized_account" },
  { id: 5, name: "fdr" },
];

const interestList = [
  { id: 1, name: "monthly" },
  { id: 2, name: "not_enough_money" },
  { id: 3, name: "quartyearly" },
  { id: 4, name: "halfyearly" },
  { id: 5, name: "yearly" },
];

const approvedStatus = [
  { id: 1, name: "approved" },
  { id: 2, name: "cancelled" },
  { id: 3, name: "closed" },
  { id: 4, name: "inactive" },
  { id: 5, name: "new" },
  { id: 5, name: "renewed" },
];

const ticketList = [
  { id: 1, name: "11 - Dr.Selvam.R" },
  { id: 2, name: "15 - Ramalingam.V" },
  { id: 3, name: "16 - Dr.Ramanathan.K" },
  { id: 4, name: "the_foreman_and_managing_director" },
];

const checkqueList = [
    { id: 1, name: "axios_bank-922020016497765" },
    { id: 2, name: "canara_bank-1210201000443"}
];

export default function Banking() {
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const loading = useSelector((state) => state.resource.loading);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );
  const getAllChit = useSelector((state) =>
    getResourceCode(state, "getAllChits")
  );

  const getAllUnpaid = useSelector(
    (state) => state.resource.globalStore.getAllUnpaidDues
  );
  const application = useSelector(
    (state) => state.resource.globalStore.getAllApplications
  );

  const allAuctionWinnerDetails = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails")
  );

  const dispatch = useDispatch();

  const [filterState, setFilterState] = useState({
    searchFilter: "",
  });

  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: searchValue.toLowerCase(),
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
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  useEffect(() => {
    if (!getAllChit) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChit]);

  useEffect(() => {
    if (!getAllUnpaid) {
      dispatch(fetchDynamicResource({ resourceType: "getAllUnpaidDues" }));
    }
  }, [dispatch, getAllUnpaid]);

  useEffect(() => {
    if (!allAuctionWinnerDetails) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" })
      );
    }
  }, [dispatch, allAuctionWinnerDetails]);

  const branchList = getAllBranch?.branches?.map((item, index) => ({
    id: index + 1,
    name: item.branch,
  }));

  const chitList = getAllChit?.map((item, index) => ({
    id: index + 1,
    name: item.name,
  }));

  const applicationChitMatch = dummyData.filter((e) => {
    const filterdName = filterState?.searchFilter
      ? e.member_name?.toLowerCase().includes(filterState.searchFilter)
      : true;

    return filterdName;
  });

  const handleReset = () => {
    setFilterState({
      searchFilter: "",
    });
  };

  const handleClose = () => {
    setShowForm(false);
  };

  return (
    <>
      {loading && <Loader />}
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
              <Grid item xl={4} lg={4} md={4} sm={4} xs={12}>
                <SearchComponent
                  isLabel
                  labelSearch={"User Name"}
                  placeholder="Search Username"
                  value={filterState.searchFilter}
                  onChange={handleSearch}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={3} xs={6}>
                <Box
                  sx={{
                    marginTop: 3,
                  }}
                >
                  <TouchButton error text={"Reset"} onClick={handleReset} />
                </Box>
              </Grid>
              <Grid item xl={5} lg={5} md={5} sm={5} xs={6}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    marginTop: 3,
                  }}
                >
                  <TouchButton
                    warning
                    text={"Add"}
                    onClick={openApplicationModel}
                  />
                </Box>
              </Grid>
            </Grid>
            <TableComponent
              heading={duesHeading}
              rows={applicationChitMatch}
              openModal={true}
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
        width={"650px"}
        dropDownData={[
          bankList,
          branchList,
          accountList,
          chitList,
          interestList,
          approvedStatus,
          ticketList,
          checkqueList,
        ]}
      />
    </>
  );
}
