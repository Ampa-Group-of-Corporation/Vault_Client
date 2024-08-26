import { Box, Grid, Card, Button, Modal } from "@mui/material";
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

const heading = [
  { id: 1, head: "Chit Id" },
  { id: 2, head: "Members" },
  { id: 3, head: "Amount" },
  { id: 4, head: "Duration" },
  { id: 5, head: "Approved Status" },
  { id: 6, head: "Active Status" },
];
function createData(
  chit_id,
  members,
  amount,
  duration,
  approved_status,
  active_status
) {
  return { chit_id, members, amount, duration, approved_status, active_status };
}

const rows = [
  createData("20000/513/25", 25, 25, 0, 0, 120),
  createData("MC10L/2020/0001", 50, 50, 0, 0, 200),
  createData("MC15L/2020/0001", 50, 50, 0, 0, 300),
  createData("MC4L/2021/0001", 40, 40, 0, 0, 400),
  createData("MC10L/2021/0001", 50, 50, 0, 0, 500),
];

const Dashboard = () => {
  const [test, setTest] = useState("");
  const [hoverIndex, setHoverIndex] = useState(null);
  const [seriesOpen, setSeriesOpen] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState(false);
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
        <Box >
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
                <DateComponent label={"Date"}/>
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <TouchButton text={"Add"} onClick={seriesModalOpen} />
              </Grid>
            </Grid>
          </Box>
          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={rows}
              selectedData={setSelectedSeries}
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
