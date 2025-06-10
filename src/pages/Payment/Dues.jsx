import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useMemo, useRef, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { FaRegListAlt } from "react-icons/fa";
import { MdFollowTheSigns } from "react-icons/md";
import { BsCollectionFill } from "react-icons/bs";
import ModalComponent from "../../components/ModalComponent";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { IoIosArrowBack } from "react-icons/io";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import TooltipHover from "../../utills/Tooltip";
import axios from "axios";

export default function Dues() {
  const [showForm, setShowForm] = useState(false);
  const [installment, setIntallment] = useState([]);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits
  );
  const getAllUnpaid = useSelector(
    (state) => state.resource.globalStore.getAllUnpaidDues
  );
  const application = useSelector(
    (state) => state.resource.globalStore.getAllApplications
  );

  const winnerList = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails")
  );

  const dispatch = useDispatch();

  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
  });

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
    }));
  };

  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: searchValue.toLowerCase(),
    }));
  };

  const getInstaments = async (applicant_id) => {
    if (!applicant_id) return;
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getInstallmentsById",
          params: {
            applicant_id: applicant_id,
          },
        })
      );
      setIntallment(response.payload.data.installments);
    } catch (e) {
      console.error("Error fetching installments:", e);
    }
  };

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setShowForm(true);
    if (rowData?.applicant_id) {
      getInstaments(rowData.applicant_id);
    }
  };

  useEffect(() => {
    if (!application) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!getAllUnpaid) {
      dispatch(fetchDynamicResource({ resourceType: "getAllUnpaidDues" }));
    }
  }, [dispatch, getAllUnpaid]);

  useEffect(() => {
    if (!winnerList) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" })
      );
    }
  }, [dispatch, winnerList]);

  const duesHeading = [
    {
      id: 8,
      head: "applicant_id",
      change: () => "S.No",
      transform: (e, i) => {
        return i + 1;
      },
    },
    {
      id: 9,
      head: "application_details",
      transform: (e) => {
        return e.branch;
      },
      change: () => "Branch",
    },
    { id: 1, head: "applicant_id" },
    { id: 2, head: "auction_no" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "full_name", change: () => "Member Name" },
    { id: 5, head: "prize_amount" },
    {
      id: 6,
      head: "company_commission",
      change: () => "GST(-)",
      transform: (e) => {
        if (e === null || e === undefined) {
          return 0;
        }
        return Math.round((e * 18) / 100);
      },
    },
    {
      id: 7,
      head: "applicant_id",
      change: () => "T.Amount to Pay",
      transform: (rowData) => {
        const matchedGroup = winnerList?.find((item) => {
          return item?.applicant_id === rowData;
        });
        if (matchedGroup) {
          return matchedGroup.prize_amount - Math.round((matchedGroup.company_commission * 18) / 100);
        }
      },
    },
  ];
  const applicationChitMatch = winnerList?.filter((e) => {
    const chitIdMatch = filterState?.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState?.searchFilter
      ? e.member_name?.toLowerCase().includes(filterState.searchFilter)
      : true;

    return chitIdMatch && filterdName;
  });

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
    });
  };

  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Payment Due Details"}
          icon={
            <FaRegListAlt
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment_due_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Payment Track"}
          icon={
            <BsCollectionFill
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment_track",
    },
  ];

  return (
    <div>
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box>
            {!showForm && (
              <Box>
                <Grid
                  container
                  spacing={2}
                  p={1}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                    <DropDown
                      isLabel
                      label="Chit Id"
                      isSearch
                      data={getAllChits}
                      value={filterState.filteredall}
                      onChange={handleAll}
                    />
                  </Grid>
                  <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                    <SearchComponent
                      isLabel
                      labelSearch={"User Name"}
                      placeholder="Search Username"
                      value={filterState.searchFilter}
                      onChange={handleSearch}
                    />
                  </Grid>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "2rem",
                      marginTop: 5,
                    }}
                  >
                    <TouchButton error text={"Reset"} onClick={handleReset} />
                  </Box>
                </Grid>
                {loading ? (
                  <Dialog
                    open={true}
                    sx={{
                      "& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop": {
                        backgroundColor: "#ffffff4f",
                      },
                    }}
                  >
                    <Loader />
                  </Dialog>
                ) : (
                  <TableComponent
                    heading={duesHeading}
                    rows={applicationChitMatch}
                    openModal={true}
                    selectedData={openApplicationModel}
                  />
                )}
              </Box>
            )}
            {showForm && (
              <Box p={3}>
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
                  onClick={() => {
                    setShowForm(false);
                  }}
                >
                  Back
                </Button>
                <ApplicationForm
                  data={arr}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modalForm
                  openTransferModal
                  getInstallment={installment}
                  setShowForm={setShowForm}
                />
              </Box>
            )}
          </Box>
        </Grid>
      </Card>
    </div>
  );
}
