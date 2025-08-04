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

const duesHeading = [
  {
    id: 1,
    head: "branch",
    change: () => {
      return "S.No";
    },
    transform: (e, i) => {
      return i + 1;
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
  },
];

const bankList = [
  { id: 1, name: "CUB Bank" },
  { id: 2, name: "The Karur Vysya Bank" },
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
  { id: 3, name: "renewed" },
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
    if (!BankDetails) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBankDetails" }));
    }
  }, [dispatch, BankDetails]);

  useEffect(() => {
    if (!allAuctionWinnerDetails) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" })
      );
    }
  }, [dispatch, allAuctionWinnerDetails]);

  const chitList = getAllChit?.map((item, index) => ({
    id: index + 1,
    name: item.name,
  }));

  const applicationChitMatch = BankDetails?.data?.filter((e) => {
    const filterdName = filterState?.searchFilter
      ? e.branch?.toLowerCase().includes(filterState.searchFilter)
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
                  labelSearch={"Branch Name"}
                  placeholder="search branch"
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
        width={"725px"}
        dropDownData={[
          bankList,
          chitList,
          interestList,
          approvedStatus,
          checkqueList,
        ]}
      />
    </>
  );
}
