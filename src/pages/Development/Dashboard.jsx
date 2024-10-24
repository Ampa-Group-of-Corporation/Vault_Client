import { Box, Grid, Card, Modal } from "@mui/material";
import React, { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import DropDown from "../../components/DropDown";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaRegAddressBook, FaRegUser, FaTaxi } from "react-icons/fa";
import { LiaBalanceScaleRightSolid } from "react-icons/lia";
import { GrDocument, GrDocumentStore } from "react-icons/gr";
import DateComponent from "../../components/DateComponent";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import CheckBoxComponent from "../../components/CheckBoxComponent";
import axios from "axios";
import { instance } from "../../utills/instance";

const heading = [
  { id: 1, head: "chit_id" },
  { id: 2, head: "member" },
  { id: 3, head: "amount" },
  { id: 4, head: "duration" },
  { id: 5, head: "approved_status" },
  { id: 6, head: "active_status" },
];

const rows = [
  {
    s_no: 1,
    chit_id: "20000/513/25",
    members: 25,
    amount: 300000,
    duration: 25,
    approved_status: "Approved",
    active_status: "isActive",
  },
  {
    s_no: 2,
    chit_id: "MC10L/2020/0001",
    members: 50,
    amount: 2500000,
    duration: 50,
    approved_status: "Approved",
    active_status: "isActive",
  },
  ,
  {
    s_no: 3,
    chit_id: "MC15L/2020/0001",
    members: 50,
    amount: 500000,
    duration: 50,
    approved_status: "Pending",
    active_status: "Experid",
  },
  ,
  {
    s_no: 4,
    chit_id: "MC4L/2021/0001",
    members: 36,
    amount: 1000000,
    duration: 36,
    approved_status: "Rejected",
    active_status: "Experid",
  },
  ,
  {
    s_no: 5,
    chit_id: "MC10L/2020/0001",
    members: 25,
    amount: 2500000,
    duration: 25,
    approved_status: "Pending",
    active_status: "isActive",
  },
  {
    s_no: 6,
    chit_id: "MC10L/2020/0001",
    members: 50,
    amount: 500000,
    duration: 50,
    approved_status: "Rejected",
    active_status: "Experied",
  },
];

const Dashboard = () => {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [seriesOpen, setSeriesOpen] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [seriesCreation, setSeriesCreation] = useState();
  // const { containerRef, scrollToTop } = useScrollToTop();
  const seriesModalOpen = () => {
    setSeriesOpen(true);
  };
  const seriesModalclose = () => {
    setSeriesOpen(false);
  };
  const onCloseModal = () => {
    setSelectedSeries(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await instance.get("getGroups");
        setSeriesCreation(response?.data);

        // console.log("getGroup creation", response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);
console.log("checking...",selectedSeries);

  const arr = [
    {
      icon: (
        <FaRegUser
          size={hoverIndex === 0 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "group_basic_details",
    },
    {
      icon: (
        <FaRegAddressBook
          size={hoverIndex === 1 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "auction_details",
    },
    {
      icon: (
        <GrDocument
          size={hoverIndex === 2 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "tax_details",
    },
    {
      icon: (
        <LiaBalanceScaleRightSolid
          size={hoverIndex === 3 ? 25 : 23}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "group_deposit_details",
    },
    {
      icon: (
        <GrDocumentStore
          size={hoverIndex === 4 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "group_roc_details",
    },
  ];

  const EmployeeRoleType = localStorage.getItem("employee_Role");
  return (
    <div>
      <Card sx={{ background: background_color }}>
        <Box>
          <Box
            sx={{
              borderRadius: "1px",
            }}
          >
            <Grid
              container
              spacing={2}
              sx={{ width: "100%" }}
              p={1}
              mt={-2}
              ml={-1}
            >
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <DropDown isLabel label={"Chit Id"} isSearch />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <DateComponent label={"Date"} />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <TouchButton
                  text={"Add"}
                  onClick={seriesModalOpen}
                  style={{ marginTop: 3 }}
                />
              </Grid>
            </Grid>
          </Box>
          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={seriesCreation}
              selectedData={setSelectedSeries}
              openModal
              
            />
          </Box>
          <ModalComponent
           open={seriesOpen}
           onClose={seriesModalclose}
           seriesCretion
          
         />
        </Box>
      </Card>
      <Modal
        open={selectedSeries}
        onClose={onCloseModal}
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
            width: "600px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {EmployeeRoleType !== "senior_manager" ? (
           <ModalComponent
           open={seriesOpen}
           onClose={seriesModalclose}
           seriesCretion
           selectedData={selectedSeries}
         />
          ) : (
            <ApplicationForm
              data={arr}
              hoverIndex={hoverIndex}
              setHoverIndex={setHoverIndex}
              modalForm
              selectedData={selectedSeries}
            />
          )}
        </Card>
      </Modal>
    </div>
  );
};

export default Dashboard;
