import {
  Box,
  Grid,
  Card,
  Button,
  Modal,
  Typography,
  Checkbox,
  colors,
} from "@mui/material";
import React, { useState } from "react";
import { background_color } from "../../utills/style";
import InputComponent from "../../components/InputComponent";
import DropDown from "../../components/DropDown";
import TableComponent from "../../components/TableComponent";
import SubmitButton from "../../components/Buttons/SubmitButton";
import ApplicationForm from "../../components/ApplicationForm";
// testing icon
import {
  FaAddressBook,
  FaRegAddressBook,
  FaRegUser,
  FaUser,
} from "react-icons/fa";
import { LiaBalanceScaleRightSolid } from "react-icons/lia";
import { GrDocumentStore } from "react-icons/gr";
import { IoSettingsOutline } from "react-icons/io5";
import DateComponent from "../../components/DateComponent";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import CheckBoxComponent from "../../components/CheckBoxComponent";

const heading = [
  {
    id: 1,
    head: "S No",
    transform: (data) => {
      return (
        <>
          <CheckBoxComponent data={data} />
        </>
      );
    },
  },
  { id: 2, head: "Chit Id" },
  { id: 3, head: "Members" },
  { id: 4, head: "Amount" },
  { id: 5, head: "Duration" },
  { id: 6, head: "Approved Status" },
  { id: 7, head: "Active Status" },
];

const rows = [
  {
    s_no: 1,
    chit_id: "20000/513/25",
    members: 25,
    amount: 25,
    duration: 0,
    approved_status: 'Approved',
    active_status: 120,
  },
  {
    s_no: 2,
    chit_id: "MC10L/2020/0001",
    members: 25,
    amount: 25,
    duration: 0,
    approved_status: 'Approved',
    active_status: 120,
  },
  ,
  {
    s_no: 3,
    chit_id: "MC15L/2020/0001",
    members: 25,
    amount: 25,
    duration: 0,
    approved_status: 'Pending',
    active_status: 120,
  },
  ,
  {
    s_no: 4,
    chit_id: "MC4L/2021/0001",
    members: 25,
    amount: 25,
    duration: 0,
    approved_status: 'Rejected',
    active_status: 120,
  },
  ,
  {
    s_no: 5,
    chit_id: "MC10L/2020/0001",
    members: 25,
    amount: 25,
    duration: 0,
    approved_status:'Pending' ,
    active_status: 120,
  },
  {
    s_no: 6,
    chit_id: "MC10L/2020/0001",
    members: 25,
    amount: 25,
    duration: 0,
    approved_status:'Rejected' ,
    active_status: 120,
  },
];

const Dashboard = () => {
  const [test, setTest] = useState("");
  const [hoverIndex, setHoverIndex] = useState(null);
  const [seriesOpen, setSeriesOpen] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState(false);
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
      name: "foreman_ticket_details",
    },
    {
      icon: (
        <LiaBalanceScaleRightSolid
          size={hoverIndex === 2 ? 25 : 23}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "group_roc_details",
    },
    {
      icon: (
        <GrDocumentStore
          size={hoverIndex === 3 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "group_deposit_details",
    },
    {
      icon: (
        <IoSettingsOutline
          size={hoverIndex === 4 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "settings",
    },
  ];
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
                <TouchButton text={"Add"} onClick={seriesModalOpen} style={{marginTop:3}} />
              </Grid>
            </Grid>
          </Box>
          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={rows}
              selectedData={setSelectedSeries}
              checkBox
              // openModal
              size={"small"}
            />
          </Box>
          <div>
            <br />
          </div>
        </Box>
        <ModalComponent open={seriesOpen} onClose={seriesModalclose} />
      </Card>
      {/* create group details */}
      <Modal
        open={selectedSeries}
        onClose={onCloseModal}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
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
          <ApplicationForm
            data={arr}
            hoverIndex={hoverIndex}
            setHoverIndex={setHoverIndex}
            modalForm
          />
        </Card>
      </Modal>
    </div>
  );
};

export default Dashboard;
