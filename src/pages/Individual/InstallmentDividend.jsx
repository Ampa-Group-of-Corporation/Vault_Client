import React, { useEffect, useState } from "react";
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
  const [filteredStatus, setFilteredStatus] = useState("Revoked Dividend");
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [modelCreation, setModelCreation] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [applicantDetails, setApplicantDetails] = useState({});
  const gridRef = React.useRef();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const getallChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const getAllDividends = useSelector((state) =>
    getResourceCode(state, "getAllDividends"),
  );

  const status = [
    { id: 1, name: "Revoked Dividend" },
    { id: 2, name: "Granted Dividend" },
  ];
  const heading = [
    {
      id: 1,
      head: "ins_no",
    },
    { id: 2, head: "applicant_id" },
    { id: 3, head: "chit_id" },
    {
      id: 4,
      head: "ins_dividend",
      change: () => "Dividend",
    },
    { id: 5, head: "active_status" },
  ];

  const rowsWithStatus = (getAllDividends?.data || []).map((row) => {
    let active_status = "-";

    if (row.dividend_revoked) {
      active_status = "Revoked Dividend";
    } else if (row.dividend_granted_back) {
      active_status = "Granted Dividend";
    }

    return {
      ...row,
      active_status,
    };
  });

  const filteredRows = rowsWithStatus.filter((row) => {
    console.log(filteredStatus, "filteredStatus");
    let chitMatch = true;
    let statusMatch = true;

    if (filteredChitIds) {
      chitMatch = row.chit_id === filteredChitIds;
    }

    if (filteredStatus) {
      if (filteredStatus === "Revoked Dividend") {
        statusMatch = row.dividend_revoked === true;
      }
      if (filteredStatus === "Granted Dividend") {
        statusMatch = row.dividend_granted_back === true;
      }
    }

    return chitMatch && statusMatch;
  });
  useEffect(() => {
    if (!getAllDividends) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllDividends",
        }),
      );
    }
  }, [dispatch, getAllDividends]);

  const getSingleApplicant = async (applicant_id, chit_id) => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `/getOneApplication?applicant_id=${applicant_id}&chit_id=${chit_id}`,
        }),
      );
      const data = Array.isArray(response?.payload?.data)
        ? response.payload.data
        : [];
      if (data) {
        setApplicantDetails(response.payload.data);
      }
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    getSingleApplicant(selectedRowData?.applicant_id, selectedRowData?.chit_id);
  }, [selectedRowData]);

  const handleModalOpen = (e) => {
    setModelCreation(true);
    setSelectedRowData(e);
  };

  const handleonCloseModal = () => {
    setModelCreation(false);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleReset = () => {
    setFilteredStatus("Revoked Dividend");
    setFilteredChitIds("");
  };

  return (
    <>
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
                  <TouchButton error text={"Reset"} onClick={handleReset} />
                </Box>
              </Grid>
            </Grid>
            <Box p={1}>
              <TableComponent
                heading={heading}
                sort={"desc"}
                rows={filteredRows}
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
              selectedData={selectedRowData}
              selectedProp="DividendCreation"
              width={"600px"}
              height={"370px"}
              dropDownData={applicantDetails}
            />
          </Box>
        </Card>
      </div>
    </>
  );
};

export default InstallmentDividend;
