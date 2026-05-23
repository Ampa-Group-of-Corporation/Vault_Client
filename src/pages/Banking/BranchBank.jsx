import React, { useEffect, useState } from "react";
import { Box, Card, Grid } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import ModalComponent from "../../components/ModalComponent";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import SearchComponent from "../../components/SearchComponent";
import TouchButton from "../../components/Buttons/TouchButton";
import { background_color } from "../../utills/style";
import TableComponent from "../../components/TableComponent";

const BranchBank = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedBranch, setSelectedBranch] = useState(false);
  const loading = useSelector((state) => state.resource?.loading);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  const dispatch = useDispatch();
  const [branchData, setBranchData] = useState([]);
  const [isSearch, setIsSearch] = useState("");

  const handleSearch = (e) => {
    setIsSearch(e.target.value);
  };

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

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };

  const branchList = [
    {
      id: 1,
      head: "id",
      change: () => "S.No",
      transform: (value, index) => {
        const serialNo = (currentPage - 1) * currentRowPage + index + 1;
        return (
          <div onClick={(event) => event.stopPropagation()}>
            <span>{serialNo}</span>
          </div>
        );
      },
    },
    { id: 3, head: "branch" },
    { id: 4, head: "created_by" },
    { id: 5, head: "updated_by" },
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

  useEffect(() => {
    if (getAllBranch?.branches) {
      const transformedData = getAllBranch?.branches?.map((branch, index) => ({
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
      }));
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

  const handleBranchOpen = (data) => {
    setSelectedBranch(data);
  };
  const handleReset = () => {
    setIsSearch("");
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
          />
          <ModalComponent
            title={"Branch Details View"}
            open={selectedBranch}
            key={selectedBranch ? "open" : "closed"}
            onClose={() => setSelectedBranch(false)}
            selectedProp="branchDetailsForm"
            selectedData={selectedBranch}
            width={"500px"}
            height={selectedBranch ? "450px" : "0px"}
          />
        </Box>
      </Card>
    </div>
  );
};

export default BranchBank;
