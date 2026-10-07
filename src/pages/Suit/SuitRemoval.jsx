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

const SuitRemoval = () => {
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [modelCreation, setModelCreation] = useState(false);
  const [selectedRemoval, setSelectedRemoval] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const gridRef = React.useRef();
  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits,
  );

  const getGroups = useSelector((state) => getResourceCode(state, "getGroups"));

  const winnerList = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails"),
  );

  const BankDetails = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  const applications = useSelector(
    (state) => state.resource.globalStore.getAllApplicationDetails,
  );
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
  });

  const dispatch = useDispatch();
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const branch = cookies.get("branch");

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

  const handleRemovalOpen = () => {
    setModelCreation(true);
  };
  const handleCloseModal = () => {
    setModelCreation(false);
  };

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  useEffect(() => {
    if (!winnerList) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" }),
      );
    }
  }, [dispatch, winnerList]);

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

  useEffect(() => {
    if (!getGroups) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getGroups",
        }),
      );
    }
  }, [dispatch, getGroups]);

  const startedGroups = useMemo(() => {
    return (getGroups || [])
      .filter((g) => g.active_status === "Started")
      .map((g, i) => ({
        id: g.group_id,
        name: g.chit_id,
      }));
  }, [getGroups]);

  const allBankDetails =
    branch?.toLowerCase() === "mayiladuturai"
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

  const sortedChit = getAllChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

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

  useEffect(() => {
    if (!applications) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllApplicationDetails",
        }),
      );
    }
  }, [dispatch, applications]);

  const getRemoval = useSelector((state) =>
    getResourceCode(state, "getAllRemovedApplication"),
  ) || { data: [] };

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
    (app) => !app?.removal_final_approval,
  );

  const filterBySearch = RemovalApp?.filter((e) => {
    const chitMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const nameMatch = filterState.searchFilter
      ? e.full_name
          ?.toLowerCase()
          .includes(filterState.searchFilter.toLowerCase())
      : true;

    return chitMatch && nameMatch;
  });

  const handleApprovalOpen = (data) => {
    setSelectedRemoval(data);
  };

  const handleFirstRemoval = async () => {
    if (role !== "General Manager-Development") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "removeFirstApproval",
          params: {
            applicant_id: selectedRemoval?.applicant_id,
          },
          data: {
            removal_first_approval: true,
          },
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setSelectedRemoval(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllRemovedApplication" }),
        );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };

  const handleFinalRemoval = async () => {
    if (role !== "Senior Manager-Development") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "removeFinalApproval",
          params: {
            applicant_id: selectedRemoval?.applicant_id,
          },
          data: {
            removal_final_approval: true,
            updated_by: role,
          },
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setSelectedRemoval(false);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllRemovedApplication" }),
        );
        // await dispatch(
        //   fetchDynamicResource({ resourceType: "getAllApplicationDetails" }),
        // );
      }
    } catch (e) {
      Helpers.notifyError(e);
    }
  };
  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
    });
  };

  const finalizedWinners = useMemo(() => {
    const winners =
      winnerList?.filter((item) => {
        return item.winner_status === "Auction Final Approved";
      }) || [];
    return winners;
  });

  const exitingHeading = local.removalCreation.filter((_, i) => i !== 3);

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
            <div style={{ display: "flex", gap: 20 }}>
              <TouchButton text={"Add"} onClick={handleRemovalOpen} success />
              <TouchButton
                text={"Reset"}
                sx={{ float: "right" }}
                onClick={handleReset}
                error
              />
            </div>
          </Grid>
        </Grid>
        <TableComponent
          heading={exitingHeading}
          rows={filterBySearch}
          selectedData={handleApprovalOpen}
          openModal
          style={{ marginTop: 1 }}
          getTotalPage={handleCurrentPage}
          getTotalRowPage={handleCurrentRowPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          initialCurrentPage={currentPage}
          initialRowsPerPage={rowsPerPage}
        />
      </Box>
      <ModalComponent
        title={"Removal Details"}
        open={modelCreation}
        key={modelCreation ? "open" : "closed"}
        applications={applications?.data}
        onClose={handleCloseModal}
        selectedProp="suitRemovalCreation"
        width={"650px"}
        update={getRemoval}
        dropDownData={startedGroups}
        selectedData={selectedRemoval}
        winnerList={finalizedWinners}
      />
      <Box>
        <ModalComponent
          title={"Removal Approval Form"}
          open={selectedRemoval}
          onClose={() => setSelectedRemoval(false)}
          onSubmit={handleFirstRemoval}
          onFinalApprove={handleFinalRemoval}
          selectedProp="suitRemovalCreation"
          selectedData={selectedRemoval}
          width={"650px"}
          update={getRemoval}
          winnerList={finalizedWinners}
          bankingList={bankList}
        />
      </Box>
    </div>
  );
};

export default SuitRemoval;
