import React, { useEffect, useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, bg_color, text_color } from "../utills/style";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import { fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import DropDown from "./DropDown";
import Cookies from "universal-cookie";
import TouchButton from "./Buttons/TouchButton";

const EmployeeAttribute = [
  { id: 1, head: "id" },
  { id: 2, head: "attribute" },
  { id: 3, head: "value" },
  { id: 4, head: "created_by" },
  { id: 4, head: "updated_by" },
  { id: 5, head: "createdAt" },
];

const designationList = [
  { id: 1, name: "Departments" },
  { id: 2, name: "Designations" },
  { id: 3, name: "Roles" },
];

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
    dispatch(
      fetchDynamicResource({
        resourceType: "getAllEmployeeAttributes",
      })
    );
  }, [dispatch]);

  const handleModalClose = () => {
    setModelCreation(false);
    setModalType("");
    // setSelectedDesignation("");
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    console.log("date", date);
    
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
      value: department.department ,
      created_by: department?.created_by,
      updated_by: department?.updated_by,
      createdAt: department.createdAt ? formatDate(department.createdAt) : "N/A",
    })) || []),
    ...(getAllAttributes?.designations?.map((designation) => ({
      id: designation?.id,
      attribute: "Designation",
      value: designation?.designation,
      created_by: designation?.created_by,
      updated_by: designation?.updated_by,
      createdAt: designation.createdAt ? formatDate(designation.createdAt) : "N/A",

    })) || []),
    ...(getAllAttributes?.emp_roles?.map((roles) => ({
      id:roles?.id,
      attribute: "Employee Role",
      value: roles?.emp_role ,
      created_by: roles?.created_by,
      updated_by: roles?.updated_by,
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
        add: "designations",
        update: "designation",
        delete: "designationss",
      },
      Departments: {
        add: "departments",
        update: "department",
        delete: "departmentss",
      },
      Roles: {
        add: "roles",
        update: "role",
        delete: "roless",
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
                data={designationList}
                value={selectedValue.addAttribute}
                onChange={handleAddChange}
                resetTrigger
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Update Attributes"}
                data={designationList}
                value={selectedValue.updateAttribute}
                onChange={handleUpdateChange}
                resetTrigger
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Delete Attributes"}
                data={designationList}
                value={selectedValue.deleteAttribute}
                onChange={handleDeleteChange}
                resetTrigger
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Select Attribute"}
                data={designationList}
                value={selectedValue.selectAttribute}
                onChange={handleAttributeChange}
                
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <TouchButton
                text={"Reset"}
                onClick={handleReset}
                touchStyle={{
                  width: 150,
                  background: bg_color,
                  "&:hover": {
                    background: bg_color,
                  },
                }}
              />
            </Grid>
          </Grid>
        </Box>
        <Box p={1}>
          <TableComponent
            heading={EmployeeAttribute}
            rows={filteredRows}
            selectedData
          />
        </Box>
        <ModalComponent
          title={
            modalType === "designations"
              ? "Add Designations"
              : modalType === "departments"
              ? "Add Departments"
              : modalType === "roles"
              ? "Add Roles"
              : modalType === "department"
              ? "Update Departments"
              : modalType === "designation"
              ? "Update Designations"
              : modalType === "role"
              ? "Update Roles"
              : modalType === "departmentss"
              ? "Delete Departments"
              : modalType === "designationss"
              ? "Delete Designations"
              : modalType === "roless"
              ? "Delete Roles"
              : ""
          }
          departmentCretion={modalType === "departments"}
          designationCretion={modalType === "designations"}
          rolesCretion={modalType === "roles"}
          updateDepartmentCretion={modalType === "department"}
          updateDesignationCretion={modalType === "designation"}
          updateRoleCretion={modalType === "role"}
          deleteDepartmentCretion={modalType === "departmentss"}
          deleteDesignationCretion={modalType === "designationss"}
          deleteRolesCretion={modalType === "roless"}
          open={modelCreation}
          onClose={handleModalClose}
          width={"400px"}
          height={200}
        />
      </Card>
    </div>
  );
};

export default Attributes;
