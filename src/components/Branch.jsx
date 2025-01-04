import React, { useEffect, useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import {
  background_color,
  btn_color,
  delete_bg_color,
  success,
  text_color,
} from "../utills/style";
import SubmitButton from "./Buttons/SubmitButton";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import { fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import TouchButton from "./Buttons/TouchButton";
import Cookies from "universal-cookie";
import { format } from "date-fns";

const branchList = [
  { id: 1, head: "id", change: () => "S No" },
  { id: 2, head: "id" },
  { id: 3, head: "branch" },
  { id: 4, head: "created_by" },
  { id: 5, head: "updated_by" },
  {
    id: 6,
    head: "createdAt",
  },
  { id: 7, head: "updatedAt" },
];

const Branch = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [modalType, setModalType] = useState("");
  const [branchUpdate, setBranchUpdate] = useState("");
  const [selectedBranchId, setSelectedBranchId] = useState(null);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );

  const dispatch = useDispatch();
  const [branchData, setBranchData] = useState([]);

  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  // const formatDate = (date) => format(new Date(date), "MM/dd/yyyy");

  const formatDate = (date) => {
    if (!date) return "N/A";    
    return new Date(date).toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };

  useEffect(() => {
    if (getAllBranch?.branches) {
      const transformedData = getAllBranch?.branches?.map((branch, index) => ({
        id: index + 1,
        branch: branch.branch || "N/A",
        created_by: branch?.created_by,
        createdAt: branch?.createdAt ? formatDate(branch?.createdAt) : "N/A",
        updatedAt: branch?.updatedAt ? formatDate(branch?.updatedAt) : "N/A",
        updated_by: branch?.updated_by,
      }));
      setBranchData(transformedData);
    }
  }, [getAllBranch]);

  useEffect(() => {
    dispatch(
      fetchDynamicResource({
        resourceType: "getAllBranches",
      })
    );
  }, [dispatch]);

  const handleAddBranch = (newBranch) => {
    setBranchData((prevData) => [
      ...prevData,
      {
        id: prevData.length + 1,
        sNo: prevData.length + 1,
        ...newBranch,
      },
    ]);
    handleModalClose();
  };

  const handleBranchUpdateSave = () => {
    setBranchData((prevData) =>
      prevData.map((branch) =>
        branch.id === selectedBranchId
          ? { ...branch, branch: branchUpdate }
          : branch
      )
    );

    handleModalClose();
  };

  const handleModalOpen = (type) => {
    setModalType(type);
    setModelCreation(true);
  };
  const handleModalClose = () => {
    setModelCreation(false);
    setModalType("");
    setBranchUpdate("");
    setSelectedBranchId(null);
  };
  return (
    <div>
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Box>
          <div>
            <h2
              style={{
                textAlign: "center",
                fontWeight: "600",
                fontSize: "20px",
                color: text_color,
                fontFamily: "cambria",
              }}
            >
              Branch
            </h2>
          </div>
          <Grid container spacing={2} mt={1} p={1}>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <TouchButton
                text={"Add Branch"}
                onClick={() => handleModalOpen("add")}
                touchStyle={{
                  width: 150,
                  background: btn_color,
                  "&:hover": {
                    background: btn_color,
                  },
                }}
              />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <TouchButton
                text={"Update Branch"}
                onClick={() => handleModalOpen("update")}
                touchStyle={{
                  width: 150,
                  background: success,
                  "&:hover": {
                    background: success,
                  },
                }}
              />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <TouchButton
                text={"Delete Branch"}
                onClick={() => handleModalOpen("delete")}
                touchStyle={{
                  width: 150,
                  background: delete_bg_color,
                  "&:hover": {
                    background: delete_bg_color,
                  },
                }}
              />
            </Grid>
          </Grid>
        </Box>
        <Box p={1}>
          <TableComponent heading={branchList} rows={branchData} selectedData />
        </Box>
        <ModalComponent
          title={
            modalType === "add"
              ? "Add New Branch"
              : modalType === "update"
              ? "Update Branch"
              : modalType === "delete"
              ? "Delete Branch"
              : ""
          }
          open={modelCreation}
          onClose={handleModalClose}
          addBranchCretion={modalType === "add"}
          updateBranchCretion={modalType === "update"}
          deleteBranchCretion={modalType === "delete"}
          width={"400px"}
          handleAddBranch={handleAddBranch}
          handleBranchUpdateSave={handleBranchUpdateSave}
        />
      </Card>
    </div>
  );
};

export default Branch;
