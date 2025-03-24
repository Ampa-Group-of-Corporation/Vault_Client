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
import { useDispatch, useSelector } from "react-redux";
import {
  deleteDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../redux/resourceSlice";

const Proposed = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedOgYear, setSelectedOgYear] = useState(null);
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [selectedRowData, setSelectedRowData] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [proposedAlert, setProposedAlert] = useState(false);
  const dispatch = useDispatch();
  const getProposedGroup = useSelector((state) =>
    getResourceCode(state, "getAllProposedGroups")
  );
  const [proposedCreation, setProposedCreation] = useState([]);
  const allIds = Array.isArray(proposedCreation)
    ? proposedCreation?.map((item) => item.id)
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
        return moment(e).utc().format("DD-MM-YYYY");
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
    setSelectedOgYear(dayjs(value).year());
  };

  useEffect(() => {
    if (!getProposedGroup) {
      dispatch(fetchDynamicResource({ resourceType: "getAllProposedGroups" }));
    }
  }, [dispatch, getProposedGroup]);

  const handleUpdate = async () => {
    try {
      const updatedData = await dispatch(
        fetchDynamicResource({ resourceType: "getAllProposedGroups" })
      ).unwrap();

      if (Array.isArray(updatedData?.data)) {
        setProposedCreation(updatedData.data);
      }
    } catch (error) {
      console.error("Error updating proposed groups:", error);
    }
  };

  const proposedFilterData = proposedCreation?.length
    ? proposedCreation.filter((entry) =>
        selectedOgYear
          ? dayjs(entry.proposed_date).year() === selectedOgYear
          : true
      )
    : [];

  const handleDeleteRows = async () => {
    try {
      setProposedCreation((prev) =>
        prev.filter((item) => !selectedIds.includes(item.id))
      );
      await Promise.all(
        selectedIds.map((id) =>
          dispatch(
            deleteDynamicResource({ resourceType: `deleteProposedGroup/${id}` })
          ).unwrap()
        )
      );
      await dispatch(
        fetchDynamicResource({ resourceType: "getAllProposedGroups" })
      );
      setSelectedIds([]);
      setProposedAlert(false);
    } catch (error) {
      console.error("Error deleting rows:", error);
    }
  };

  useEffect(() => {
    if (Array.isArray(getProposedGroup?.data)) {
      setProposedCreation(getProposedGroup.data);
    }
  }, [getProposedGroup]);

  const handleDeleteAlert = () => {
    if (selectedIds.length > 0) {
      setProposedAlert(true);
    }
  };

  const handleResetDate = () => {
    setSelectedYear(null);
    setSelectedOgYear(null);
  };

  return (
    <div>
      {loadingRedux && <Loader />}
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
            update={handleUpdate}
            selectedProp="proposedCreation"
            selectedData={selectedRowData}
            width={"400px"}
            title={"Proposed Details"}
          />
        </Box>
      </Card>
    </div>
  );
};

export default Proposed;
