import React, { useCallback, useEffect, useRef, useState } from "react";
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
import instance from "../utills/instance";
import Loader from "./loader/Loader";
import moment from "moment";

const Attributes = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [modalType, setModalType] = useState("");
  const loading = useSelector((state) => state.resource.loading);
  const [selectedValue, setSelectedValue] = useState({
    addAttribute: "",
    updateAttribute: "",
    deleteAttribute: "",
    selectAttribute: "",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAttribute, setSelectedAttribute] = useState(null);
  const [label, setLabel] = useState(null);
  const [action, setAction] = useState(null);
  const [getAttributeList, setGetAttributeList] = useState([]);
  const getAllAttributes = useSelector((state) =>
    getResourceCode(state, "getAllEmployeeAttributes"),
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const gridRef = useRef();
  const dispatch = useDispatch();

  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  useEffect(() => {
    if (!getAllAttributes) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllEmployeeAttributes",
        }),
      );
    }
  }, [dispatch, getAllAttributes]);

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  const handleCurrentPage = (currentPage) => {
    setCurrentPage(currentPage);
  };

  const handleCurrentRowPage = (currentPage) => {
    setCurrentRowPage(currentPage);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    handleCurrentPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
    handleCurrentRowPage(newRowsPerPage);
  };

  const handleModalClose = () => {
    setModelCreation(false);
    setModalType("");
  };

  const handleDepartment = useCallback(async () => {
    try {
      const response = await instance.get(`getAllEmployeeAttributes`);
      if (response.status === 200) {
        const {
          departments = [],
          designations = [],
          emp_roles = [],
        } = response.data || {};

        const formattedDepartment = departments.map((item) => ({
          id: item.id,
          name: item.department,
        }));

        const formattedDesignation = designations.map((item) => ({
          id: item.id,
          name: item.designation,
        }));

        const formattedEmpRole = emp_roles.map((item) => ({
          id: item.id,
          name: item.emp_role,
        }));

        setGetAttributeList({
          department: formattedDepartment,
          designation: formattedDesignation,
          empRole: formattedEmpRole,
        });
      }
    } catch (error) {
      console.error("Error fetching employee attributes:", error);
    }
  }, [action, dispatch]);

  useEffect(() => {
    handleDepartment();
  }, [handleDepartment]);

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };

  const attributeConfig = [
    { key: "departments", label: "Department", valueKey: "department" },
    { key: "designations", label: "Designation", valueKey: "designation" },
    { key: "emp_roles", label: "Employee Role", valueKey: "emp_role" },
  ];

  const transformedRows = attributeConfig.flatMap(({ key, label, valueKey }) =>
    (getAllAttributes?.[key] || []).map((item) => ({
      id: item?.id,
      attribute: label,
      value: item?.[valueKey],
      created_by: (
        <span
          style={{
            display: "inline-block",
            width: "100%",
            textAlign: "center",
          }}
        >
          {item?.created_by || "-"}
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
          {item?.updated_by === "NULL" || !item?.updated_by
            ? "-"
            : item?.updated_by}
        </span>
      ),
      createdAt: item?.createdAt ? formatDate(item.createdAt) : "-",
      updatedAt: item?.createdAt ? formatDate(item.updatedAt) : "-",
    })),
  );

  const handleAttributeChange = (e) => {
    const value = e.target.value;
    setSelectedValue((prev) => ({
      ...prev,
      selectAttribute: value,
    }));
    setSelectedAttribute(value);
  };

  const filteredAttribute = transformedRows?.filter(
    (item) => item.value !== "NULL",
  );

  const EmployeeAttribute = [
    {
      id: 1,
      head: "id",
      transform: (value, index) => {
        const serialNo = (currentPage - 1) * currentRowPage + index + 1;
        return (
          <div onClick={(event) => event.stopPropagation()}>
            <span>{serialNo}</span>
          </div>
        );
      },
    },
    { id: 2, head: "attribute" },
    { id: 3, head: "value" },
    { id: 4, head: "created_by" },
    { id: 4, head: "updated_by" },
    {
      id: 6,
      head: "createdAt",
      transform: (e) => {
        return moment(e).format("DD-MM-YYYY");
      },
    },
    {
      id: 7,
      head: "updatedAt",
      transform: (e) => {
        return moment(e).format("DD-MM-YYYY");
      },
    },
  ];

  const filteredRows = filteredAttribute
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
        Add: "desgCreate",
        Update: "desgUpdate",
        Delete: "desgDelete",
      },
      Departments: {
        Add: "deptCreate",
        Update: "deptUpdate",
        Delete: "deptDelete",
      },
      Roles: {
        Add: "roleCreate",
        Update: "roleUpdate",
        Delete: "roleDelete",
      },
    };

    const modalType = modalMapping[value]?.[actionType];
    if (modalType) {
      setModalType(modalType);
      setModelCreation(true);
      setAction(actionType);
      setLabel(value);
    }
  };

  const handleAddChange = (e) => {
    const value = e.target.value;
    setSelectedValue((prev) => ({
      ...prev,
      addAttribute: value,
    }));
    handleChange(value, "Add");
  };

  const handleUpdateChange = (e) => {
    const value = e.target.value;
    setSelectedValue((prev) => ({
      ...prev,
      updateAttribute: value,
    }));
    handleChange(value, "Update");
  };

  const handleDeleteChange = (e) => {
    const value = e.target.value;
    setSelectedValue((prev) => ({
      ...prev,
      deleteAttribute: value,
    }));
    handleChange(value, "Delete");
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

  const attributeMapping = {
    Departments: getAttributeList?.department,
    Designations: getAttributeList?.designation,
    Roles: getAttributeList?.empRole,
  };

  const filteredgetAttributeList = attributeMapping[label] || [];

  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Box>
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
            <Grid
              item
              xl={3}
              lg={3}
              md={3}
              sm={12}
              xs={12}
              sx={{
                mt: 0,
                "@media (min-width:1536px)": {
                  mt: 3.25,
                },
              }}
            >
              <TouchButton text={"Reset"} error onClick={handleReset} />
            </Grid>
          </Grid>
        </Box>
        <Box p={1}>
          <TableComponent
            heading={EmployeeAttribute}
            rows={filteredRows}
            loading={loading}
            selectedData
            getTotalPage={handleCurrentPage}
            getTotalRowPage={handleCurrentRowPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            initialCurrentPage={currentPage}
            initialRowsPerPage={rowsPerPage}
          />
        </Box>
        <ModalComponent
          title={modalTitles[modalType] || ""}
          selectedProp={"AttributeCurdOperation"}
          action={action}
          label={label}
          open={modelCreation}
          key={modelCreation ? "open" : "closed"}
          onClose={handleModalClose}
          width={"400px"}
          height={"auto"}
          dropDownData={filteredgetAttributeList}
          update={handleDepartment}
        />
      </Card>
    </div>
  );
};

export default Attributes;
