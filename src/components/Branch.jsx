import React, { useEffect, useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import { fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import TouchButton from "./Buttons/TouchButton";
import local from "../utills/LocalDatabase";

const Branch = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [modalType, setModalType] = useState("");
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );

  const dispatch = useDispatch();
  const [branchData, setBranchData] = useState([]);

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };

  useEffect(() => {
    if (getAllBranch?.branches) {
      const transformedData = getAllBranch?.branches?.map((branch, index) => ({
        id: branch.id,
        branch: branch.branch || "",
        created_by: (
          <span
            style={{
              display: "inline-block",
              width: "100%",
              textAlign: "center",
            }}
          >
            {branch?.created_by || "-"}
          </span>
        ),
        createdAt: branch?.createdAt ? formatDate(branch?.createdAt) : "-",
        updatedAt: branch?.updatedAt ? formatDate(branch?.updatedAt) : "-",
        updated_by: (
          <span
            style={{
              display: "inline-block",
              width: "100%",
              textAlign: "center",
            }}
          >
            {branch?.updated_by || "-"}
          </span>
        ),
      }));
      setBranchData(transformedData);
    }
  }, [getAllBranch]);

  useEffect(() => {
    if(!getAllBranch){
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        })
      );
    }
  }, [dispatch,getAllBranch]);

  const handleModalOpen = (type) => {
    setModalType(type);
    setModelCreation(true);
  };
  const handleModalClose = () => {
    setModelCreation(false);
    setModalType("");
  };
  const selectedProp =
    modalType === "add"
      ? "branchCreation"
      : modalType === "update"
      ? "branchUpdate"
      : modalType === "delete"
      ? "branchDeletion"
      : "";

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
          <Grid
            container
            spacing={2}
            mt={1}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              padding: "1rem 1.5rem",
              gap: "1rem",
            }}
          >
            <TouchButton
              text={"Add Branch"}
              onClick={() => handleModalOpen("add")}
              success
            />
            <TouchButton
              text={"Update Branch"}
              onClick={() => handleModalOpen("update")}
            />
            <TouchButton
              text={"Delete Branch"}
              onClick={() => handleModalOpen("delete")}
              error
            />
          </Grid>
        </Box>
        <Box p={1}>
          <TableComponent
            heading={local.branchList}
            rows={branchData}
            selectedData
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
          height={modalType === "add" ? "300px" : "auto"}
          onClose={handleModalClose}
          selectedProp={selectedProp}
          width={"400px"}
        />
      </Card>
    </div>
  );
};

export default Branch;
