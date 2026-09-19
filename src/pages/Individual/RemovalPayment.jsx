import { Box, Grid } from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import DropDown from "../../components/DropDown";
import TableComponent from "../../components/TableComponent";
import local from "../../utills/LocalDatabase";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../components/loader/Loader";
import { background_color } from "../../utills/style";
import InputComponent from "../../components/InputComponent";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import Cookies from "universal-cookie";
import Helpers from "../../utills/Helpers";
import Swal from "sweetalert2";
import SearchComponent from "../../components/SearchComponent";

const RemovalPayment = () => {
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [selectedRemoval, setSelectedRemoval] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const gridRef = React.useRef();
  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits,
  );

  const getRemoval = useSelector((state) =>
    getResourceCode(state, "getAllRemovedApplication"),
  ) || { data: [] };

  const BankDetails = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  // const applications = useSelector(
  //   (state) => state.resource.globalStore.getAllApplications,
  // );
  
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    branchFilter: "",
  });

  const dispatch = useDispatch();
  const cookies = new Cookies();
  const branch = cookies.get("branch");
  const headOffice = ["mayiladuturai", "head office"].includes(
    branch?.toLowerCase(),
  );
  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
    }));
  };

  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: searchValue.toLowerCase(),
    }));
  };

  const handleBranch = (e) => {
    const branch = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: branch,
    }));
  };

  useEffect(() => {
    setFilterState((prev) => ({
      ...prev,
      branchFilter: headOffice ? "" : branch,
    }));
  }, [branch, headOffice]);

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  useEffect(() => {
    if (!BankDetails) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, BankDetails]);

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  const sortedChit = getAllChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  const allBankDetails = headOffice
    ? [
        ...new Map(
          BankDetails?.branches
            ?.flatMap((b) => b.bank_details || [])
            .map((item) => [item.bank_account, item]), // unique key
        ).values(),
      ]
    : BankDetails?.branches?.find((b) => b.branch === branch)?.bank_details ||
      [];

  const bankList = allBankDetails?.map((item, i) => ({
    id: `${i + 1}`,
    name: item.bank_account,
  }));

  const handleCurrentPage = (currentPage) => {
    setCurrentPage(currentPage);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    handleCurrentPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
  };

  // useEffect(() => {
  //   if (!applications) {
  //     dispatch(
  //       fetchDynamicResource({
  //         resourceType: "getAllApplications",
  //       }),
  //     );
  //   }
  // }, [dispatch, applications]);

  useEffect(() => {
    if (getRemoval?.data?.length === 0) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllRemovedApplication",
        }),
      );
    }
  }, [dispatch, getRemoval?.data?.length > 0]);

  const RemovalApp = getRemoval?.data?.filter(
    (app) => app?.removal_final_approval,
  );

  const removalHeadings = [
    ...local.removalCreation,
    {
      id: 16,
      head: "settlement_status",
      transform: (e) => {
        return !e ? "Settlement Not Initiated" : e;
      },
    },
  ];

  const filterBySearch = RemovalApp?.filter((e) => {
    const chitMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const nameMatch = filterState.searchFilter
      ? e.full_name
          ?.toLowerCase()
          .includes(filterState.searchFilter.toLowerCase())
      : true;

    const branchMatch = filterState.branchFilter
      ? e.branch?.toLowerCase().includes(filterState.branchFilter.toLowerCase())
      : true;

    return chitMatch && nameMatch && branchMatch;
  });

  const handleApprovalOpen = (data) => {
    setSelectedRemoval(data);
  };

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
      branchFilter: headOffice ? "" : branch,
    });
  };

  return (
    <div className="scroll-to-top" ref={gridRef}>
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
          <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
            <DropDown
              isLabel
              label="Chit Id"
              isSearch
              data={sortedChit}
              value={filterState.filteredall}
              onChange={handleAll}
            />
          </Grid>
          <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
            <SearchComponent
              isLabel
              labelSearch={"Member Name"}
              placeholder="Search Member Name"
              value={filterState.searchFilter}
              onChange={handleSearch}
            />
          </Grid>
          <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={2.5}>
            <TouchButton
              text={"Reset"}
              sx={{ float: "right" }}
              onClick={handleReset}
              error
            />
          </Grid>
        </Grid>
        <TableComponent
          heading={removalHeadings}
          rows={filterBySearch}
          selectedData={handleApprovalOpen}
          openModal
          style={{ marginTop: 1 }}
          getTotalPage={handleCurrentPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          initialCurrentPage={currentPage}
          initialRowsPerPage={rowsPerPage}
        />
      </Box>
      <ModalComponent
        title={"Removal Approval Form"}
        open={selectedRemoval}
        onClose={() => setSelectedRemoval(false)}
        selectedProp="suitRemovalCreation"
        selectedData={selectedRemoval}
        width={"650px"}
        update={getRemoval}
        bankingList={bankList}
      />
    </div>
  );
};

export default RemovalPayment;
