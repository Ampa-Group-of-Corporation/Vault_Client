import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import { background_color } from "../../utills/style";
import DropDown from "../../components/DropDown";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import TouchButton from "../../components/Buttons/TouchButton";
import local from "../../utills/LocalDatabase";
import instance from "../../utills/instance";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaMoneyCheck } from "react-icons/fa";
import { BsCollectionFill } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import ModalComponent from "../../components/ModalComponent";
import Loader from "../../components/loader/Loader";
import TooltipHover from "../../utills/Tooltip";
import moment from "moment";

const IndividualPaid = () => {
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
  });
  const [selectedRowData, setSelectedRowData] = useState(null);
  const application = useSelector((state) =>
    getResourceCode(state, "getAllApplications")
  );
  const dispatch = useDispatch();
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits")
  );
  const getAllIndividualCharges = useSelector((state) =>
    getResourceCode(state, "getAllIndividualCharges")
  );
  const winnerList = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails")
  );

  const [PaidShowForm, setPaidShowForm] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modelCreation, setModelCreation] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paidHeading = [
    {
      id: 1,
      head: "id",
      // change: () => (
      //   <div onClick={(event) => event.stopPropagation()}>
      //     <span>S.No</span>
      //   </div>
      // ),
      // transform: (value, index) => {
      //   const serialNo = (currentPage - 1) * currentRowPage + index + 1;
      //   console.log("serialNo", serialNo);

      //   return (
      //     <div onClick={(event) => event.stopPropagation()}>
      //       <span>{serialNo}</span>
      //     </div>
      //   );
      // },
    },
    { id: 2, head: "lot_no" },
    {
      id: 3,
      head: "charge_paid_date",
      change: () => "Charged Date",
      transform: (e) => {
        return moment(e).format("DD-MM-YYYY");
      },
    },
    { id: 5, head: "chit_id" },
    { id: 6, head: "applicant_id", change: () => "Member ID" },
    { id: 7, head: "charge_type" },
    { id: 8, head: "indiv_charge_status", change: () => "Charge Status" },
  ];

  const handleCurrentPage = (currentPage) => {
    setCurrentPage(currentPage);
  };
  const handleCurrentRowPage = (currentPage) => {
    setCurrentRowPage(currentPage);
  };
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    handleCurrentPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
    handleCurrentRowPage(newRowsPerPage);
  };

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
    }));
  };
  const loading = useSelector((state) => state.resource.loading);

  useEffect(() => {
    if (!getAllIndividualCharges) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllIndividualCharges",
        })
      );
    }
  }, [dispatch, getAllIndividualCharges]);

  useEffect(() => {
    if (!application) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  useEffect(() => {
    if (!winnerList) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" })
      );
    }
  }, [dispatch, winnerList]);

  const applicationChitMatch = getAllIndividualCharges?.data?.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    // const filterdName = filterState.searchFilter
    //   ? e.full_name?.toLowerCase().includes(filterState.searchFilter)
    //   : true;
    return chitIdMatch; // && filterdName;
  });

  const winnerChitsList = useMemo(() => {
    if (!getAllChits || !winnerList) return [];
    return getAllChits?.filter((chit) =>
      winnerList?.some((winner) => winner.chit_id === chit.name)
    );
  }, [getAllChits, winnerList]);

  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Individual Latest Details"}
          icon={
            <FaMoneyCheck
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "individual_latest_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Individual Details"}
          icon={
            <BsCollectionFill
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "individual_details",
    },
  ];
  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setPaidShowForm(true);
  };
  const openTransferModal = () => {
    setModalType("payment_track");
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };
  const backwardModal = () => {
    setPaidShowForm(false);
  };

  const handleModalOpen = () => {
    setModelCreation(true);
  };
  const handleCloseModal = () => {
    setModelCreation(false);
  };

  const handleReset = () => {
    setFilterState({
      filteredall: "",
    });
  };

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
            {!PaidShowForm && (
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
                  <Grid item xl={3} lg={3} md={6} sm={6} xs={12}>
                    <DropDown
                      isLabel
                      label="Chit Id"
                      isSearch
                      data={getAllChits}
                      value={filterState.filteredall}
                      onChange={handleAll}
                    />
                  </Grid>
                  <Grid item xl={4} lg={4} md={6} sm={6} xs={12}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        marginTop: 3,
                      }}
                    >
                      <TouchButton error text={"Reset"} onClick={handleReset} />
                      <TouchButton
                        success
                        text={"Create Charges"}
                        onClick={handleModalOpen}
                      />
                    </Box>
                  </Grid>
                </Grid>
                <TableComponent
                  heading={paidHeading}
                  rows={applicationChitMatch}
                  openModal={true}
                  loading={loading}
                  selectedData={openApplicationModel}
                  getTotalPage={handleCurrentPage}
                  getTotalRowPage={handleCurrentRowPage}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  initialCurrentPage={currentPage}
                  initialRowsPerPage={rowsPerPage}
                />
              </Box>
            )}
            {PaidShowForm && (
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
                    setPaidShowForm(false);
                  }}
                >
                  Back
                </Button>
                <ApplicationForm
                  data={arr}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modelPaid
                  modalForm
                  openTransferModal={openTransferModal}
                  back={backwardModal}
                  setShowForm={setPaidShowForm}
                />
              </Box>
            )}
          </Box>
        </Grid>
        <Box>
          <ModalComponent
            title={"Individual Creation"}
            open={modelCreation}
            key={modelCreation ? "open" : "closed"}
            onClose={handleCloseModal}
            selectedProp="ChargeFormCreation"
            width={"650px"}
            applications={application}
            selectedData={[winnerChitsList, winnerList]}
          />
        </Box>
        <ModalComponent
          open={modalOpen}
          key={modalOpen ? "open" : "closed"}
          selectedData={selectedRowData}
          onClose={closeModal}
          selectedProp={modalType === "payment_track" ? "paymentTrack" : ""}
          title={modalType === "payment_track" ? "Payment Track" : ""}
          width={"50%"}
        />
      </Card>
    </div>
  );
};

export default IndividualPaid;
