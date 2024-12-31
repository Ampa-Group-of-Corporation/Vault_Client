import React, { useEffect, useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import { fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import DropDown from "./DropDown";
import Cookies from "universal-cookie";
import { create } from "@mui/material/styles/createTransitions";
import SearchComponent from "./SearchComponent";

const EmployeeAttribute = [
  { id: 1, head: "id" },
  { id: 2, head: "attribute" },
  { id: 3, head: "value" },
  { id: 4, head: "created_by" },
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
  const [selectedDesignation, setSelectedDesignation] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAttribute, setSelectedAttribute] = useState("");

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
    setSelectedDesignation("");
  };

  let idCounter = 1;
  const transformedRows = [
    ...(getAllAttributes?.departments?.map((department) => ({
      id: `${idCounter++}`,
      attribute: "Department",
      value: department.name || department.department || "Unknown",
      created_by: role,
      createdAt: department.createdAt,
    })) || []),
    ...(getAllAttributes?.designations?.map((designation) => ({
      id: `${idCounter++}`,
      attribute: "Designation",
      value: designation.name || designation.designation || "Unknown",
      created_by: role,
      createdAt: designation.createdAt,
    })) || []),
    ...(getAllAttributes?.emp_roles?.map((roles) => ({
      id: `${idCounter++}`,
      attribute: "Employee Role",
      value: roles.emp_role || "Unknown",
      created_by: role,
      createdAt: roles.createdAt,
    })) || []),
  ];

  const handleAttributeChange = (e) => {
    const selectedValue = e.target.value;
    setSelectedAttribute(selectedValue);
  };

  const filteredRows = transformedRows
    .filter((row) => {
      if (selectedAttribute === "Departments") {
        return row.attribute === "Department";
      }
      if (selectedAttribute === "Designations") {
        return row.attribute === "Designation";
      }
      if (selectedAttribute === "Roles") {
        return row.attribute === "Employee Role";
      }
      return true;
    })
    .filter((row) => {
      if (!searchQuery) return true;
      return row.value.toLowerCase().includes(searchQuery.toLowerCase());
    });

  const handleAddChange = (e) => {
    const selectedValue = e.target.value;

    setSelectedDesignation(selectedValue);

    if (selectedValue === "Designations") {
      setModalType("designations");
      setModelCreation(true);
    } else if (selectedValue === "Departments") {
      setModalType("departments");
      setModelCreation(true);
    } else if (selectedValue === "Roles") {
      setModalType("roles");
      setModelCreation(true);
    }
  };

  console.log("Modal Type...", modalType);
  console.log("Model Creation...", modelCreation);

  const handleUpdateChange = (e) => {
    const selectedValue = e.target.value;
    setSelectedDesignation(selectedValue);
    if (selectedValue === "Designations") {
      setModalType("designation");
      setModelCreation(true);
    } else if (selectedValue === "Departments") {
      setModalType("department");
      setModelCreation(true);
    } else if (selectedValue === "Roles") {
      setModalType("role");
      setModelCreation(true);
    }
  };
  const handleDeleteChange = (e) => {
    const selectedValue = e.target.value;
    setSelectedDesignation(selectedValue);
    if (selectedValue === "Designations") {
      setModalType("designationss");
      setModelCreation(true);
    } else if (selectedValue === "Departments") {
      setModalType("departmentss");
      setModelCreation(true);
    } else if (selectedValue === "Roles") {
      setModalType("roless");
      setModelCreation(true);
    }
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
                onChange={handleAddChange}
                resetOnOpen
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Update Attributes"}
                data={designationList}
                onChange={handleUpdateChange}
                resetOnOpen
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Delete Attributes"}
                data={designationList}
                onChange={handleDeleteChange}
                resetOnOpen
              />
            </Grid>
            <Grid item xl={2} lg={3} md={3} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Select Attribute"}
                data={designationList}
                onChange={handleAttributeChange}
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
        />
      </Card>
    </div>
  );
};

export default Attributes;
