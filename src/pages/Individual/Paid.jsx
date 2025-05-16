import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import DropDown from "../../components/DropDown";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import TouchButton from "../../components/Buttons/TouchButton";
import local from "../../utills/LocalDatabase";
import { instance } from "../../utills/instance";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaMoneyCheck } from "react-icons/fa";
import { BsCollectionFill } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import ModalComponent from "../../components/ModalComponent";
import Loader from "../../components/loader/Loader";
import TooltipHover from "../../utills/Tooltip";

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
  const getPaid = useSelector((state) =>
    getResourceCode(state, "getAllPaidInstallments")
  );

  const [devApplication, setDevApplication] = useState(getPaid);
  const [PaidShowForm, setPaidShowForm] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modelCreation, setModelCreation] = useState(false);

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
    }));
  };
  const loading = useSelector((state) => state.resource.loading);

  const applicationChitMatch = getPaid?.installments?.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState.searchFilter
      ? e.full_name?.toLowerCase().includes(filterState.searchFilter)
      : true;
    return chitIdMatch && filterdName;
  });
  const updateData = async () => {
    try {
      const response = await instance.get("getAllPaidInstallments");
      if (response?.data) {
        setDevApplication(response?.data);
        if (selectedRowData) {
          const updatedSelected = response?.data?.installments?.find(
            (row) => row.id === selectedRowData.id
          );
          setSelectedRowData(updatedSelected || {});
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!application) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllApplications",
        })
      );
    }
  }, [dispatch, application]);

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
  useEffect(() => {
    if (!getPaid) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllPaidInstallments",
        })
      );
    }
  }, [dispatch, getPaid]);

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
                  <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                    <DropDown
                      isLabel
                      label="Chit Id"
                      isSearch
                      data={getAllChits}
                      value={filterState.filteredall}
                      onChange={handleAll}
                    />
                  </Grid>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "2rem",
                      marginTop: 5.3,
                      marginLeft: "1rem",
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
                        text={"Create Charges"}
                        onClick={handleModalOpen}
                      />
                    </Box>
                  </Grid>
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
                    heading={local.paidHeading}
                    rows={applicationChitMatch}
                    openModal={true}
                    selectedData={openApplicationModel}
                  />
                )}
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
                  updateData={updateData}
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
            onClose={handleCloseModal}
            selectedProp="individualCretion"
            width={"650px"}
            applications={application}
          />
        </Box>
        <ModalComponent
          open={modalOpen}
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
