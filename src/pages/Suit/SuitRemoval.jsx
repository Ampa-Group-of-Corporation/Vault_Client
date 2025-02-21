import { Box, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import DropDown from "../../components/DropDown";
import TableComponent from "../../components/TableComponent";
import local from "../../utills/LocalDatabase";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../components/loader/Loader";
import { background_color, delete_bg_color, success } from "../../utills/style";
import InputComponent from "../../components/InputComponent";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import Cookies from "universal-cookie";

const SuitRemoval = () => {
  const [removalQuery, setRemovalQuery] = useState({
    chit_id: "",
    member_name: "",
  });
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [modelCreation, setModelCreation] = useState(false);
  const [selectedRemoval, setSelectedRemoval] = useState(false);
  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits
  );
  const applications = useSelector(
    (state) => state.resource.globalStore.getAllApplications
  );
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const handleRemovalChange = (e) => {
    const { name, value } = e.target;
    setRemovalQuery((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const dummyData = [
    {
      id: 1,
      chit_id: "CHIT123",
      full_name: "John Doe",
      removal_date: "2024-02-11",
      reason: "Payment default",
      amount: 100,
      received_amount: 100,
      remaining_amount: 100,
      duration: 5,
      lot_no: 123,
      removal_status:"final approval success",
    },
    {
      id: 2,
      chit_id: "CHIT456",
      full_name: "Jane Smith",
      removal_date: "2024-02-10",
      reason: "Voluntary exit",
      amount: 100,
      received_amount: 100,
      remaining_amount: 100,
      duration: 5,
      lot_no: 123,
      removal_status:"first approval success"
    },
    {
      id: 3,
      chit_id: "CHIT789",
      full_name: "Alice Johnson",
      removal_date: "2024-02-09",
      reason: "Policy violation",
      amount: 100,
      received_amount: 100,
      remaining_amount: 100,
      duration: 5,
      lot_no: 123,
      removal_status:"first approval success"
    },
  ];

  const handleRemovalOpen = () => {
    setModelCreation(true);
  };
  const handleCloseModal = () => {
    setModelCreation(false);
  };
  const handleReset = () => {
    setRemovalQuery({
      chit_id: "",
      member_name: "",
    });
  };
  useEffect(() => {
    if (!applications) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllApplications",
        })
      );
    }
  }, [dispatch]);

  const getRemoval =
    useSelector((state) =>
      getResourceCode(state, "getAllRemovedApplication")
    ) || [];

  useEffect(() => {
    dispatch(
      fetchDynamicResource({
        resourceType: "getAllRemovedApplication",
      })
    );
  }, [dispatch]);

  const handleApprovalOpen = (data) => {
    setSelectedRemoval(data);
  };

  return (
    <div>
      {loadingRedux && <Loader />}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          padding: "1rem",
          gap: "1rem",
          background: background_color,
          backdropFilter: "blur(10px)",
        }}
      >
        <Grid
          container
          spacing={2}
          p={1}
          sx={{ display: "flex", alignItems: "center", gap: "1rem" }}
        >
          <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
            <DropDown
              isLabel
              label="Chit Id"
              isSearch
              name={"chit_id"}
              data={getAllChits}
              value={removalQuery.chit_id}
              onChange={handleRemovalChange}
            />
          </Grid>
          <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
            <InputComponent
              isLabel
              name={"member_name"}
              label={"Member Name"}
              size={"small"}
              value={removalQuery.member_name}
              onChange={handleRemovalChange}
            />
          </Grid>
          <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3.3}>
            <div style={{ display: "flex", gap: 20 }}>
              <TouchButton
                text={"Add"}
                onClick={handleRemovalOpen}
                touchStyle={{
                  background: success,
                  "& .css-6h10dy-MuiButtonBase-root-MuiButton-root:hover": {
                    background: "#32a852",
                  },
                  "&:hover": {
                    background: "#32a852",
                  },
                }}
              />
              <TouchButton
                text={"Reset"}
                sx={{ float: "right" }}
                onClick={handleReset}
                touchStyle={{
                  background: delete_bg_color,
                  "& .css-14ckyj4-MuiButtonBase-root-MuiButton-root": {
                    background: delete_bg_color,
                  },
                  "&:hover": {
                    background: delete_bg_color,
                  },
                }}
              />
            </div>
          </Grid>
        </Grid>
        <TableComponent
          heading={local.removalCreation}
          // rows={getRemoval.data}
          rows={dummyData}
          selectedData={handleApprovalOpen}
          openModal
          style={{ marginTop: 1 }}
        />
      </Box>
      <ModalComponent
        title={"Removal Details"}
        open={modelCreation}
        applications={applications}
        onClose={handleCloseModal}
        selectedProp="suitRemovalCreation"
        width={"400px"}
        update={getRemoval}
      />
      <Box>
        <ModalComponent
          title={
            role === "General Manager-Development"
              ? "Removal First Approval"
              : role === "Senior Manager-Development"
              ? "Removal Final Approval"
              : "Removal Approval"
          }
          open={selectedRemoval}
          onClose={() => setSelectedRemoval(false)}
          selectedProp="suitRemovalCreation"
          selectedData={selectedRemoval}
          width={"400px"}
          update={getRemoval}
        />
      </Box>
    </div>
  );
};

export default SuitRemoval;
