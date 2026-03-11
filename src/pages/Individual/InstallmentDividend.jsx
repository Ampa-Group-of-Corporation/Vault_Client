import React, { useState } from "react";
import { Box, Grid, Card, Modal, Button } from "@mui/material";
import DropDown from "../../components/DropDown";
import TouchButton from "../../components/Buttons/TouchButton";
import TableComponent from "../../components/TableComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { background_color } from "../../utills/style";
import ModalComponent from "../../components/ModalComponent";
import { useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";

const InstallmentDividend = () => {
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [filteredStatus, setFilteredStatus] = useState("");
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [modelCreation, setModelCreation] = useState(false);
  const gridRef = React.useRef();
  const navigate = useNavigate();
  const getallChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const status = [
    { id: 1, name: "Revoked Dividend" },
    { id: 2, name: "Granted Dividend" },
  ];
  const heading = [
    {
      id: 1,
      head: "updatedAt",
      transform: (e, i) => {
        return i + 1;
      },
      change: () => "S.No",
    },
    { id: 1, head: "chit_id" },
    { id: 2, head: "member" },
    {
      id: 3,
      head: "amount",
    },
    { id: 4, head: "duration" },
    { id: 6, head: "active_status" },
  ];

  const filterData = [
    {
      chit_id: "MC6L/2024/0001",
      member: "Ramesh.K",
      amount: 12000,
      duration: "12 Months",
      active_status: "Granted Dividend",
      updatedAt: "2024-07-01",
    },
    {
      chit_id: "MC6L/2024/0002",
      member: "Suresh.P",
      amount: 15000,
      duration: "10 Months",
      active_status: "Revoked Dividend",
      updatedAt: "2024-07-02",
    },
    {
      chit_id: "MC6L/2024/0003",
      member: "Priya.R",
      amount: 18000,
      duration: "15 Months",
      active_status: "Granted Dividend",
      updatedAt: "2024-07-03",
    },
  ];

  const handleModalOpen = () => {
    setModelCreation(true);
  };
  const handleonCloseModal = () => {
    setModelCreation(false);
  };
  const handleBack = () => {
    navigate(-1);
  };
  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card sx={{ background: background_color }}>
        <Box sx={{ display: "flex", marginTop: 1, marginLeft: 1 }}>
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
            onClick={handleBack}
          >
            Back
          </Button>
        </Box>
        <Box>
          <Grid container spacing={2} p={1} mt={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Chit Id"}
                isSearch
                data={getallChits}
                value={filteredChitIds}
                onChange={(e) => setFilteredChitIds(e.target.value)}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Dividend Status"}
                data={status}
                value={filteredStatus}
                onChange={(e) => setFilteredStatus(e.target.value)}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
              <Box sx={{ display: "flex", marginTop: 3.3 }}>
                <TouchButton
                  error
                  text={"Reset"}
                  //  onClick={handleReset}
                />
              </Box>
            </Grid>
          </Grid>
          <Box p={1}>
            <TableComponent
              heading={heading}
              sort={"desc"}
              rows={filterData}
              loading={loadingRedux}
              selectedData={(e) => handleModalOpen(e)}
              openModal
            />
          </Box>
          <ModalComponent
            title={"Dividend Creation"}
            key={modelCreation ? "open" : "closed"}
            open={modelCreation}
            onClose={handleonCloseModal}
            selectedProp="DividendCreation"
            width={"600px"}
            height={"370px"}
          />
        </Box>
      </Card>
    </div>
  );
};

export default InstallmentDividend;
 