import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useMemo, useRef, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAddressCard, FaUser } from "react-icons/fa";
import { PiWalletFill } from "react-icons/pi";
import { GiWallet } from "react-icons/gi";
import { MdFamilyRestroom } from "react-icons/md";
import { IoDocuments } from "react-icons/io5";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import { fetchDynamicResource } from "../../redux/resourceSlice";
import { IoIosArrowBack } from "react-icons/io";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import TooltipHover from "../../utills/Tooltip";

const applicationHeading = [
  { id: 1, head: "branch" },
  { id: 2, head: "lot_no" },
  { id: 4, head: "chit_id" },
  { id: 6, head: "full_name", change: () => "Member Name" },
  // { id: 7, head: "prized" },
  // { id: 8, head: "total_pay_amount" },
  { id: 9, head: "app_status" },
  {
    id: 10,
    head: "is_auction_winner",
    transform: (e) => {
      return e === true && "Auction Winner";
    },
  },
];

export default function Surety() {
  const [showForm, setShowForm] = useState(false);
  const [installment, setIntallment] = useState([]);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [modelCreation, setModelCreation] = useState(false);
  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits
  );
  const getAllUnpaid = useSelector(
    (state) => state.resource.globalStore.getAllUnpaidDues
  );
  const application = useSelector(
    (state) => state.resource.globalStore.getAllApplications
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

  const isWinner = application?.filter((e) => e?.is_auction_winner === true);
  const applicationChitMatch = isWinner?.filter((e) => {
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

  const arr1 = [
    {
      icon: (
        <TooltipHover
          title={"Personal Details"}
          icon={
            <FaUser
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "personal_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Other Details"}
          icon={
            <FaAddressCard
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "other_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Document Details"}
          icon={
            <IoDocuments
              size={hoverIndex === 2 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "document_details",
    },
  ];

  const arr2 = [
    {
      icon: (
        <TooltipHover
          title={"Proposed Surety"}
          icon={
            <GiWallet
              size={hoverIndex === 3 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "proposed_surety",
    },
    {
      icon: (
        <TooltipHover
          title={"Final Payment Surety"}
          icon={
            <PiWalletFill
              size={hoverIndex === 4 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "final_payment_surety",
    },
    {
      icon: (
        <TooltipHover
          title={"Family Chit Details"}
          icon={
            <MdFamilyRestroom
              size={hoverIndex === 5 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "family_chit_details",
    },
  ];

  const handleModalOpen = () => {
    setModelCreation(true);
  };
  const handleCloseModal = () => {
    setModelCreation(false);
  };

  return (
    <div>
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
                  <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "2rem",
                        marginTop: 3.4,
                        float: "right",
                        marginLeft: "1rem",
                      }}
                    >
                      <TouchButton
                        success
                        text={"Payment Charges"}
                        onClick={handleModalOpen}
                      />
                    </Box>
                  </Grid>
                </Grid>

                <TableComponent
                  heading={applicationHeading}
                  rows={applicationChitMatch}
                  openModal={true}
                  selectedData={openApplicationModel}
                />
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
                  data={[...arr1, ...arr2]}
                  configrationText={"application_update"}
                  modalForm
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modelApplication
                  setShowForm={setShowForm}
                />
              </Box>
            )}
          </Box>
          <ModalComponent
            title={"Payment Charges"}
            open={modelCreation}
            onClose={handleCloseModal}
            selectedProp="paymentCreation"
            width={"650px"}
            applications={application}
          />
        </Grid>
      </Card>
    </div>
  );
}
