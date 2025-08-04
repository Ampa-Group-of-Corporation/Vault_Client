import { Box, Button, Card, Dialog, Grid, Modal } from "@mui/material";
import React, { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import DropDown from "../../components/DropDown";
import TouchButton from "../../components/Buttons/TouchButton";
import Loader from "../../components/loader/Loader";
import { useDispatch, useSelector } from "react-redux";
import { getResourceCode } from "../../redux/resourceSlice";
import TableComponent from "../../components/TableComponent";
import local from "../../utills/LocalDatabase";
import { IoIosArrowBack } from "react-icons/io";
import ApplicationForm from "../../components/ApplicationForm";
import TooltipHover from "../../utills/Tooltip";
import { FaRegAddressBook, FaRegUser } from "react-icons/fa";
import { GrDocument, GrDocumentStore } from "react-icons/gr";
import { LiaBalanceScaleRightSolid } from "react-icons/lia";

const SuitRecovery = () => {
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
  });
  const [modelCreation, setModelCreation] = useState(false);
  const [PaidShowForm, setPaidShowForm] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [getAllRecoveries, setGetAllRecoveries] = useState([]);

  const dummyRecoveryData = [
  {
    case_no: "CASE001",
    chit_id: "CHIT001",
    ticket_no: "TICKET1001",
    name: "Arun Kumar",
    amount: 10000,
    status: "Pending",
  },
  {
    case_no: "CASE002",
    chit_id: "CHIT002",
    ticket_no: "TICKET1002",
    name: "Divya Sharma",
    amount: 15000,
    status: "Recovered",
  },
  {
    case_no: "CASE003",
    chit_id: "CHIT003",
    ticket_no: "TICKET1003",
    name: "Suresh Raina",
    amount: 12000,
    status: "Pending",
  },
];

  useEffect(() => {
    setGetAllRecoveries(dummyRecoveryData);
  }, []);
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits")
  );
  const application = useSelector((state) =>
    getResourceCode(state, "getAllApplications")
  );
  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
    }));
  };
  const loading = useSelector((state) => state.resource.loading);

  const handleModalOpen = () => {
    setModelCreation(true);
  };
  const handleReset = () => {
    setFilterState({
      filteredall: "",
    });
  };

  const handleonCloseModal = () => {
    setModelCreation(false);
  };

  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Suit Case Details"}
          icon={
            <FaRegUser
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "suit_case_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Lawyer Details"}
          icon={
            <FaRegAddressBook
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "lawyer_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Case Proceeding Details"}
          icon={
            <GrDocument
              size={hoverIndex === 2 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "case_proceeding_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Guarantor Details"}
          icon={
            <LiaBalanceScaleRightSolid
              size={hoverIndex === 3 ? 25 : 23}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "guarantor_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Case Document Details"}
          icon={
            <GrDocumentStore
              size={hoverIndex === 4 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "case_document_details",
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
                        text={"Create Recovery"}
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
                    heading={local.suitRecoveryHeading}
                    rows={getAllRecoveries}
                    // openModal={true}
                    // selectedData={openApplicationModel}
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
              </Box>
            )}
          </Box>
        </Grid>
        <Box>
          <Modal
            open={modelCreation}
            onClose={handleonCloseModal}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              outline: "none",
              "& .css-i9fmh8-MuiBackdrop-root-MuiModal-backdrop": {
                background: "rgba(0, 10, 73, 0.70)",
                outline: "none",
              },
            }}
          >
            <Card
              sx={{
                background: background_color,
                backdropFilter: "blur(10px)",
                width: "770px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ApplicationForm
                configrationText={"suit_recovery_created"}
                data={arr}
                hoverIndex={hoverIndex}
                setHoverIndex={setHoverIndex}
                modalForm
                selectedData={modelCreation}
                closeModal={setModelCreation}
              />
            </Card>
          </Modal>
        </Box>
      </Card>
    </div>
  );
};

export default SuitRecovery;
