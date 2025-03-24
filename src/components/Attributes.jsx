import React, { useEffect, useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import {
  background_color,
  bg_color,
  delete_bg_color,
  text_color,
} from "../utills/style";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import { fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import DropDown from "./DropDown";
import Cookies from "universal-cookie";
import TouchButton from "./Buttons/TouchButton";
import local from "../utills/LocalDatabase";

const Attributes = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedValue, setSelectedValue] = useState({
    addAttribute: "",
    updateAttribute: "",
    deleteAttribute: "",
    selectAttribute: "",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAttribute, setSelectedAttribute] = useState(null);
  const getAllAttributes = useSelector((state) =>
    getResourceCode(state, "getAllEmployeeAttributes")
  );

  const dispatch = useDispatch();

  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  useEffect(() => {
    if(!getAllAttributes){
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllEmployeeAttributes",
        })
      );
    }
  }, [dispatch,getAllAttributes]);

  const handleModalClose = () => {
    setModelCreation(false);
    setModalType("");
    // setSelectedDesignation("");
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };
  const transformedRows = [
    ...(getAllAttributes?.departments?.map((department) => ({
      id: department?.id,
      attribute: "Department",
      value: department.department,
      created_by: (
        <span
          style={{
            display: "inline-block",
            width: "100%",
            textAlign: "center",
          }}
        >
          {department?.created_by || "-"}
        </span>
      ),
      updated_by: (
        <span
          style={{
            display: "inline-block",
            width: "100%",
            textAlign: "center",
          }}
        >
          {department?.updated_by || "-"}
        </span>
      ),

      createdAt: department.createdAt
        ? formatDate(department.createdAt)
        : "N/A",
    })) || []),
    ...(getAllAttributes?.designations?.map((designation) => ({
      id: designation?.id,
      attribute: "Designation",
      value: designation?.designation,
      created_by: (
        <span
          style={{
            display: "inline-block",
            width: "100%",
            textAlign: "center",
          }}
        >
          {designation?.created_by || "-"}
        </span>
      ),
      updated_by: (
        <span
          style={{
            display: "inline-block",
            width: "100%",
            textAlign: "center",
          }}
        >
          {designation?.updated_by || "-"}
        </span>
      ),

      createdAt: designation.createdAt
        ? formatDate(designation.createdAt)
        : "N/A",
    })) || []),
    ...(getAllAttributes?.emp_roles?.map((roles) => ({
      id: roles?.id,
      attribute: "Employee Role",
      value: roles?.emp_role,
      created_by: (
        <span
          style={{
            display: "inline-block",
            width: "100%",
            textAlign: "center",
          }}
        >
          {roles?.created_by || "-"}
        </span>
      ),
      updated_by: (
        <span
          style={{
            display: "inline-block",
            width: "100%",
            textAlign: "center",
          }}
        >
          {roles?.updated_by || "-"}
        </span>
      ),
      createdAt: roles.createdAt ? formatDate(roles.createdAt) : "N/A",
    })) || []),
  ];

  const handleAttributeChange = (e) => {
    const value = e.target.value;
    setSelectedValue((prev) => ({
      ...prev,
      selectAttribute: value,
    }));
    setSelectedAttribute(value);
  };

  const filteredRows = transformedRows
    .filter((row) => {
      if (selectedValue.selectAttribute === "Departments") {
        return row.attribute === "Department";
      }
      if (selectedValue.selectAttribute === "Designations") {
        return row.attribute === "Designation";
      }
      if (selectedValue.selectAttribute === "Roles") {
        return row.attribute === "Employee Role";
      }
      return true;
    })
    .filter((row) => {
      if (!searchQuery) return true;
      return row.value.toLowerCase().includes(searchQuery.toLowerCase());
    });

  const handleChange = (value, actionType) => {
    const modalMapping = {
      Designations: {
        add: "desgCreate",
        update: "desgUpdate",
        delete: "desgDelete",
      },
      Departments: {
        add: "deptCreate",
        update: "deptUpdate",
        delete: "deptDelete",
      },
      Roles: {
        add: "roleCreate",
        update: "roleUpdate",
        delete: "roleDelete",
      },
    };

    const modalType = modalMapping[value]?.[actionType];
    if (modalType) {
      setModalType(modalType);
      setModelCreation(true);
    }
  };

  const handleAddChange = (e) => {
    const value = e.target.value;
    setSelectedValue((prev) => ({
      ...prev,
      addAttribute: value,
    }));
    handleChange(value, "add");
  };

  const handleUpdateChange = (e) => {
    const value = e.target.value;
    setSelectedValue((prev) => ({
      ...prev,
      updateAttribute: value,
    }));
    handleChange(value, "update");
  };

  const handleDeleteChange = (e) => {
    const value = e.target.value;
    setSelectedValue((prev) => ({
      ...prev,
      deleteAttribute: value,
    }));
    handleChange(value, "delete");
  };

  const handleReset = () => {
    setSelectedAttribute("");
    setSelectedValue("");
    setSearchQuery("");
  };

  const modalTitles = {
    desgCreate: "Add Designations",
    deptCreate: "Add Departments",
    roleCreate: "Add Roles",
    deptUpdate: "Update Departments",
    desgUpdate: "Update Designations",
    roleUpdate: "Update Roles",
    deptDelete: "Delete Departments",
    desgDelete: "Delete Designations",
    roleDelete: "Delete Roles",
  };

  const selectedProps = {
    deptCreate: "deptCreation",
    deptUpdate: "deptUpdate",
    deptDelete: "deptDeletion",
    desgCreate: "desgCreation",
    desgUpdate: "desgUpdate",
    desgDelete: "desgDeletion",
    roleCreate: "roleCreation",
    roleUpdate: "roleUpdate",
    roleDelete: "roleDeletion",
  };
  const height = ["deptCreate", "desgCreate", "roleCreate"].includes(modalType)
    ? "300px"
    : "auto";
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
              Attributes
            </h2>
          </div>
          <Grid container spacing={2} mt={1} p={1}>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Adding Attributes"}
                data={local.designationList}
                value={selectedValue.addAttribute}
                onChange={handleAddChange}
                resetTrigger
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Update Attributes"}
                data={local.designationList}
                value={selectedValue.updateAttribute}
                onChange={handleUpdateChange}
                resetTrigger
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Delete Attributes"}
                data={local.designationList}
                value={selectedValue.deleteAttribute}
                onChange={handleDeleteChange}
                resetTrigger
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Select Attribute"}
                data={local.designationList}
                value={selectedValue.selectAttribute}
                onChange={handleAttributeChange}
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <TouchButton
                text={"Reset"}
                error
                onClick={handleReset}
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
          <TableComponent
            heading={local.EmployeeAttribute}
            rows={filteredRows}
            selectedData
          />
        </Box>
        <ModalComponent
          title={modalTitles[modalType] || ""}
          selectedProp={selectedProps[modalType] || ""}
          open={modelCreation}
          onClose={handleModalClose}
          width={"400px"}
          height={height}
        />
      </Card>
    </div>
  );
};

export default Attributes;
