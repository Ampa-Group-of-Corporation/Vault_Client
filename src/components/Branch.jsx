import React, { useEffect, useRef, useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { background_color, text_color } from "../utills/style";
import TableComponent from "./TableComponent";
import ModalComponent from "./ModalComponent";
import { fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import TouchButton from "./Buttons/TouchButton";
import moment from "moment";
import SearchComponent from "./SearchComponent";

const Branch = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedBranch, setSelectedBranch] = useState(false);
  const loading = useSelector((state) => state.resource?.loading);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const gridRef = useRef();
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  const dispatch = useDispatch();
  const [branchData, setBranchData] = useState([]);
  const [isSearch, setIsSearch] = useState("");

  const handleSearch = (e) => {
    setIsSearch(e.target.value);
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };

  const branchList = [
    { id: 1, head: "id", change: () => "S No" },
    { id: 3, head: "branch" },
    { id: 4, head: "created_by" },
    { id: 5, head: "updated_by" },
    {
      id: 6,
      head: "createdAt",
      transform: (e) => {
        const formatDated = (e) => {
          if (e === null || e === undefined || e === "" || e === "-") {
            return "-";
          }
          const date = moment(e, "MM-DD-YYYY");
          return date.isValid() ? date.format("DD-MM-YYYY") : "-";
        };
        return formatDated(e);
      },
    },
    {
      id: 7,
      head: "updatedAt",
      transform: (e) => {
        const formatDated = (e) => {
          if (e === null || e === undefined || e === "" || e === "-") {
            return "-";
          }
          const date = moment(e, "MM-DD-YYYY");
          return date.isValid() ? date.format("DD-MM-YYYY") : "-";
        };
        return formatDated(e);
      },
    },
  ];

  useEffect(() => {
    if (getAllBranch?.branches) {
      const transformedData = getAllBranch?.branches?.map((branch, index) => {
        return {
          id: branch?.id,
          branch: branch.branch || "",
          branch_id: branch.branch_id,
          bank_details: branch?.bank_details || [],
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
        };
      });

      setBranchData(transformedData);
    }
  }, [getAllBranch]);

  const filtredBranch = branchData?.filter((item) => {
    return item.branch.toLowerCase().includes(isSearch.toLowerCase());
  });

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        }),
      );
    }
  }, [dispatch, getAllBranch]);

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

  const handleModalOpen = (type) => {
    setModalType(type);
    setModelCreation(true);
  };
  const handleModalClose = () => {
    setModelCreation(false);
    setModalType("");
  };
  const handleBranchOpen = (data) => {
    setSelectedBranch(data);
  };
  const handleReset = () => {
    setIsSearch("");
  };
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
            <Grid item xl={4} lg={4} md={4} xs={6}>
              <SearchComponent
                labelSearch={"Branch"}
                placeholder={"Search branch"}
                onChange={handleSearch}
                value={isSearch}
              />
            </Grid>
            <Grid item xl={2} lg={2} md={2} xs={4} mt={3}>
              <TouchButton text={"Reset"} onClick={handleReset} warning />
            </Grid>
            <Grid
              item
              xl={6}
              lg={6}
              md={6}
              xs={12}
              mt={3}
              display={"flex"}
              gap={1}
              alignItems={"center"}
              sx={{
                flexDirection: {
                  xs: "cloumn",
                  md: "row",
                },
                justifyContent: {
                  xs: "flex-start",
                  md: "flex-end",
                },
              }}
            >
              <TouchButton
                text={"Add"}
                onClick={() => handleModalOpen("add")}
                success
              />
              <TouchButton
                text={"Update"}
                onClick={() => handleModalOpen("update")}
              />
              <TouchButton
                text={"Delete"}
                onClick={() => handleModalOpen("delete")}
                error
              />
            </Grid>
          </Grid>
        </Box>
        <Box p={1}>
          <TableComponent
            heading={branchList}
            openModal
            rows={filtredBranch}
            loading={loading}
            selectedData={handleBranchOpen}
            getTotalPage={handleCurrentPage}
            getTotalRowPage={handleCurrentRowPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            initialCurrentPage={currentPage}
            initialRowsPerPage={rowsPerPage}
          />
          {/* <ModalComponent
            title={"Branch Details View"}
            open={selectedBranch}
            key={selectedBranch ? "open" : "closed"}
            onClose={() => setSelectedBranch(false)}
            selectedProp="branchDetailsForm"
            selectedData={selectedBranch}
            width={"500px"}
            height={selectedBranch ? "450px" : "0px"}
          /> */}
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
          key={modelCreation ? "open" : "closed"}
          height={"auto"}
          onClose={handleModalClose}
          selectedProp={"branchCrudOperations"}
          dropDownData={getAllBranch}
          width={"400px"}
          action={
            modalType === "add"
              ? "Add"
              : modalType === "update"
                ? "Update"
                : modalType === "delete"
                  ? "Delete"
                  : ""
          }
        />
      </Card>
    </div>
  );
};

export default Branch;
