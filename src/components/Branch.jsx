import React, { useEffect, useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import InputComponent from "./InputComponent";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import { fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";

const branchList = [
  { id: 1, head: "id" ,change:() => "S No"},
  { id: 2, head: "id" },
  { id: 3, head: "branch" },
  { id: 4, head: "created_by" },
  { id: 5, head: "updated_by" },
  { id: 6, head: "createdAt" },
  { id: 7, head: "updatedAt" },
];

const Branch = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [modalType, setModalType] = useState("");
  const [branchUpdate, setBranchUpdate] = useState("");
  const [selectedBranchId, setSelectedBranchId] = useState(null);
  const getAllBranch = useSelector((state)=>getResourceCode(state,"getAllBranches"));

  console.log(getAllBranch,"getAllBranch...")
  const dispatch = useDispatch();
  const [branchData, setBranchData] = useState(getAllBranch?.branches);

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

  const handleBranchUpdate = (e) => {
    const selectedBranch = branchData.find(
      (branch) => branch.id === parseInt(e.target.value)
    );
    if (selectedBranch) {
      setSelectedBranchId(selectedBranch.id);
      setBranchUpdate(selectedBranch.branch);
    }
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
              <SubmitButton
                text={"Add Branch"}
                buttonStyle={{ width: 150 }}
                onClick={() => handleModalOpen("add")}
              />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <SubmitButton
                text={"Update Branch"}
                buttonStyle={{ width: 150 }}
                onClick={() => handleModalOpen("update")}
              />
            </Grid>
            <Grid item xl={2} lg={4} md={4} sm={12} xs={12}>
              <SubmitButton
                text={"Delete Branch"}
                buttonStyle={{ width: 150 }}
                onClick={() => handleModalOpen("delete")}
              />
            </Grid>
          </Grid>
        </Box>
        <Box p={1}>
          <TableComponent
            heading={branchList}
            rows={getAllBranch?.branches}
            selectedData
            //   openModal
          />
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
        //   handleBranchUpdate={handleBranchUpdate}
          handleBranchUpdateSave={handleBranchUpdateSave}
        />
      </Card>
    </div>
  );
};

export default Branch;
