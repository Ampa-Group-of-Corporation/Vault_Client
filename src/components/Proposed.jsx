import { Box, Card, Checkbox, Dialog, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import DateComponent from "./DateComponent";
import TouchButton from "./Buttons/TouchButton";
import { background_color } from "../utills/style";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import dayjs from "dayjs";
import Loader from "./loader/Loader";
import { instance } from "../utills/instance";
import moment from "moment/moment";

const Proposed = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [selectedYear, setSelectedYear] = useState(null);
  const [proposedCreation, setProposedCreation] = useState();
  const [loading, setLoading] = useState(true);
  const [selectedRowData, setSelectedRowData] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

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
    console.log("rowData...", rowData);
    setSelectedRowData(rowData);
    setModelCreation(true);
  };

  const handleYearChange = (date) => {
    const { value } = date?.target;
    setSelectedYear(value);
  };

  const proposedFilterData = proposedCreation?.data?.filter((entry) => {
    const targetDate = dayjs(entry.proposed_date).format("DD-MM-YYYY");
    const targetYear = dayjs(targetDate, "DD-MM-YYYY").year();
    return selectedYear ? String(targetYear) === selectedYear : true;
  });

  const handleDeleteRows = () => {
    const updatedData = proposedCreation?.data?.filter(
      (entry) => !selectedIds.includes(entry.id)
    );
    setProposedCreation({ ...proposedCreation, data: updatedData });
    setSelectedIds([]);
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
                <DateComponent
                  label={"Select Year"}
                  picker={"year"}
                  format={"YYYY"}
                  defaultValue={selectedYear}
                  onChange={handleYearChange}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <TouchButton
                  text={"Add"}
                  onClick={handleSeriesModalOpen}
                  style={{ marginTop: 3 }}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <TouchButton
                  text={"Delete"}
                  style={{ marginTop: 3 }}
                  onClick={handleDeleteRows}
                />
              </Grid>
            </Grid>
          </Box>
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
            proposedCretion
            selectedData={selectedRowData}
            width={"400px"}
          />
        </Box>
      </Card>
    </div>
  );
};

export default Proposed;
