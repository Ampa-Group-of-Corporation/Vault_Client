import { Box, Card, Checkbox, Dialog, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import DateComponent from "./DateComponent";
import TouchButton from "./Buttons/TouchButton";
import { background_color, delete_bg_color } from "../utills/style";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import dayjs from "dayjs";
import Loader from "./loader/Loader";
import { instance } from "../utills/instance";
import moment from "moment/moment";
import SweetAlert from "./SweetAlert";

const Proposed = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedOgYear, setSelectedOgYear] = useState(null);
  const [proposedCreation, setProposedCreation] = useState();
  const [loading, setLoading] = useState(true);
  const [selectedRowData, setSelectedRowData] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [proposedAlert, setProposedAlert] = useState(false);
  const [idsToDelete, setIdsToDelete] = useState([]);

  const allIds = Array.isArray(proposedCreation?.data)
    ? proposedCreation.data.map((item) => item.id)
    : [];

  const toggleSelectionAll = () => {
    if (selectedIds.length === allIds.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allIds);
    }
  };

  const toggleSelection = (id) => {
    setSelectedIds((prevSelectedIds) =>
      prevSelectedIds.includes(id)
        ? prevSelectedIds.filter((selectedId) => selectedId !== id)
        : [...prevSelectedIds, id]
    );
  };

  const heading = [
    {
      id: 1,
      head: "id",
      change: () => (
        <div onClick={(event) => event.stopPropagation()}>
          <Checkbox
            sx={{ color: "white" }}
            onChange={toggleSelectionAll}
            checked={selectedIds.length === allIds.length && allIds.length > 0}
          />
          <span>S No</span>
        </div>
      ),
      transform: (value) => (
        <div onClick={(event) => event.stopPropagation()}>
          <Checkbox
            sx={{ color: "white" }}
            onChange={() => toggleSelection(value)}
            checked={selectedIds.includes(value)}
          />
          <span>{value}</span>
        </div>
      ),
    },
    {
      id: 2,
      head: "proposed_date",
      transform: (e) => {
        return moment(e).format("DD-MM-YYYY");
      },
    },
    {
      id: 3,
      head: "amount",
      change: (e) => {
        return "Chit Amount";
      },
    },
    {
      id: 4,
      head: "members",
      change: (e) => {
        return "No of Members";
      },
    },
    { id: 5, head: "comments" },
  ];

  const getAllProposed = async () => {
    setLoading(true);
    try {
      const response = await instance.get("getAllProposedGroups");
      setProposedCreation(response?.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getAllProposed();
  }, []);

  const handleSeriesModalOpen = () => {
    setModelCreation(true);
  };
  const handleonCloseModal = () => {
    setModelCreation(false);
  };

  const handleProposedModel = (rowData) => {
    setSelectedRowData(rowData);
    setModelCreation(true);
  };

  const handleYearChange = (date) => {
    const { value } = date?.target;
    setSelectedYear(value);
    setSelectedOgYear(dayjs(value).year())
  };
  const proposedFilterData = proposedCreation?.data?.filter((entry) => {
    const targetYear = dayjs(entry.proposed_date).year();
    return selectedOgYear ? targetYear === selectedOgYear : true;
  });

  const handleDeleteRows = async () => {
    try {
      for (const id of selectedIds) {
        await instance.delete(`deleteProposedGroup/${id}`);
      }
      const response = await instance.get("getAllProposedGroups");
      setProposedCreation(response?.data);
      setSelectedIds([]);
      setProposedAlert(false);
    } catch (error) {
      console.error("Error deleting rows:", error);
    }
  };

  const handleDeleteAlert = () => {
    if (selectedIds.length > 0) {
      setIdsToDelete(selectedIds);
      setProposedAlert(true);
    }
  };

  const handleResetDate = () => {
    setSelectedYear(null);
    setSelectedOgYear(null)
  };
  if (loading) {
    return (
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
    );
  }
  return (
    <div>
      <Card sx={{ background: background_color }}>
        <Box>
          <>
            <Grid container spacing={2} p={2}>
              <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                <DateComponent
                  label="Select Year"
                  views={["year"]}
                  format="YYYY"
                  value={selectedYear}
                  onChange={handleYearChange}
                />
              </Grid>
              <Grid
                item
                xl={9}
                lg={9}
                md={9}
                sm={6}
                xs={12}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <TouchButton
                  text={"Add"}
                  onClick={handleSeriesModalOpen}
                  style={{ marginTop: 3 }}
                />
                <TouchButton
                  text={"Delete"}
                  style={{ marginTop: 3 }}
                  onClick={handleDeleteAlert}
                  touchStyle={{
                    background: delete_bg_color,
                    "&:hover": {
                      backgroundColor: delete_bg_color,
                    },
                    "&.MuiButton-root": {
                      backgroundColor: delete_bg_color,
                    },
                  }}
                />
                <TouchButton
                  text={"Reset"}
                  onClick={handleResetDate}
                  warning
                  style={{ marginTop: 3 }}
                />
              </Grid>
              {proposedAlert && (
                <SweetAlert
                  title="Proposed Details "
                  text="Are You Sure"
                  icon="error"
                  showConfirmButton={true}
                  confirmButtonText="Confirm"
                  showCancelButton={true}
                  cancelButtonText="Cancel"
                  onConfirm={(id) => handleDeleteRows(id)}
                  onCancel={() => setProposedAlert(false)}
                  trigger={true}
                />
              )}
            </Grid>
          </>
          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={proposedFilterData}
              selectedData={handleProposedModel}
              openModal
            />
          </Box>
          <ModalComponent
            open={modelCreation}
            onClose={handleonCloseModal}
            selectedProp="proposedCreation"
            selectedData={selectedRowData}
            width={"400px"}
          />
        </Box>
      </Card>
    </div>
  );
};

export default Proposed;
