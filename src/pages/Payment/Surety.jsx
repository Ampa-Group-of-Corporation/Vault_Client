import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useMemo, useRef, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAddressCard, FaUser } from "react-icons/fa";
import { PiWalletFill } from "react-icons/pi";
import { GiWallet } from "react-icons/gi";
import { MdFamilyRestroom } from "react-icons/md";
import { IoDocuments } from "react-icons/io5";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { IoIosArrowBack } from "react-icons/io";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import TooltipHover from "../../utills/Tooltip";
import moment from "moment";
import Helpers from "../../utills/Helpers";
import Cookies from "universal-cookie";

const suretyStatus = [
  { id: 1, name: "Payment Surety Approved" },
  { id: 2, name: "Payment Surety Created" },
  { id: 3, name: "Surety Not Initiated" },
];

export default function Surety() {
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [installment, setIntallment] = useState([]);
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const gridRef = useRef();
  const cookies = new Cookies();
  const branch = cookies.get("branch");
  const headOffice = ["mayiladuturai", "head office"].includes(
    branch?.toLowerCase(),
  );
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const application = useSelector((state) =>
    getResourceCode(state, "getAllApplications"),
  );

  const winnerList = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails"),
  );

  const getGroup = useSelector((state) => getResourceCode(state, "getGroups"));
  const dispatch = useDispatch();

  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    dropdownFilter: "",
    branchFilter: "",
  });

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

  const handleStatusfilter = (e) => {
    const status = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      dropdownFilter: status,
    }));
  };

  const handleSelectBranch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: searchValue,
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
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  const branchList = getAllBranch?.branches?.map((item) => ({
    id: item?.id,
    name: item?.branch,
  }));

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

  const getInstaments = async (applicant_id) => {
    if (!applicant_id) return;
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getInstallmentsById",
          params: {
            applicant_id: applicant_id,
          },
        }),
      );
      setIntallment(response.payload.data.installments);
    } catch (e) {
      console.error("Error fetching installments:", e);
    }
  };

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setShowForm(true);
  };

  useEffect(() => {
    if (!application) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!winnerList) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" }),
      );
    }
  }, [dispatch, winnerList]);

  useEffect(() => {
    if (!getGroup) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, getGroup]);

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  const latestListHead = [
    {
      id: 1,
      head: "updatedAt",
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
  ];

  const applicationHeading = [
    ...latestListHead,
    { id: 1, head: "branch" },

    {
      id: 2,
      head: "auction_no",
      change: () => "Auction Number",
    },
    {
      id: 3,
      head: "auction_date",
      transform: (e) => (e ? moment(e).format("DD-MM-YYYY") : "-"),
      change: () => "Auction Date",
    },

    { id: 4, head: "chit_id" },
    { id: 5, head: "lot_no" },

    { id: 6, head: "full_name", change: () => "Member Name" },

    {
      id: 7,
      head: "prize_amount",
      change: () => "Prize Amount",
    },
    {
      id: 8,
      head: "winner_status",
      transform: (e) => Helpers.transformString(e),
      change: () => "Auction Status",
    },

    {
      id: 9,
      head: "surety_details",
      transform: (e) => {
        let status = e?.final_surety_status || "Surety Not Initiated";
        return Helpers.transformString(status);
      },
      change: () => "Surety Status",
    },
  ];

  const filteredWinner = application?.filter(
    (e) =>
      e?.is_auction_winner === true &&
      winnerList?.some((winner) => {
        return (
          winner.applicant_id === e.applicant_id &&
          winner.winner_status === "Auction Final Approved"
        );
      }),
  );

  const winnerMap = Object.fromEntries(
    (winnerList || []).map((item) => [item.applicant_id, item]),
  );

  const updatedTableData = (filteredWinner || []).map((row) => {
    const winner = winnerMap[row.applicant_id];

    return {
      ...row,
      auction_no: winner?.auction_no || "",
      auction_date: winner?.auction_date || "",
      prize_amount: winner?.prize_amount || "",
      winner_status: winner?.winner_status || "",
    };
  });

  const applicationChitMatch = updatedTableData?.filter((e) => {
    const chitIdMatch = filterState?.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState?.searchFilter
      ? e.branch?.toLowerCase().includes(filterState.searchFilter)
      : true;

    const status = Helpers.transformString(
      e?.surety_details?.final_surety_status || "surety_not_initiated",
    )?.toLowerCase();

    const fileredStatus = filterState?.dropdownFilter
      ? status === filterState.dropdownFilter.toLowerCase()
      : true;

    const fileredBranch = filterState?.branchFilter
      ? e.branch?.toLowerCase() === filterState?.branchFilter?.toLowerCase()
      : true;

    return chitIdMatch && filterdName && fileredStatus && fileredBranch;
  });

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
      branchFilter: headOffice ? "" : branch,
      dropdownFilter: "",
    });
  };

  const arr1 = [
    {
      icon: (
        <TooltipHover
          title={"Personal Details"}
          icon={
            <FaUser
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "personal_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Other Details"}
          icon={
            <FaAddressCard
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "other_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Document Details"}
          icon={
            <IoDocuments
              size={hoverIndex === 2 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "document_details",
    },
  ];

  const arr2 = [
    {
      icon: (
        <TooltipHover
          title={"Proposed Surety"}
          icon={
            <GiWallet
              size={hoverIndex === 3 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "proposed_surety",
    },
    {
      icon: (
        <TooltipHover
          title={"Final Payment Surety"}
          icon={
            <PiWalletFill
              size={hoverIndex === 4 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "final_payment_surety",
    },
    // {
    //   icon: (
    //     <TooltipHover
    //       title={"Family Chit Details"}
    //       icon={
    //         <MdFamilyRestroom
    //           size={hoverIndex === 5 ? 25 : 20}
    //           color="rgb(228, 187, 109)"
    //         />
    //       }
    //     />
    //   ),
    //   name: "family_chit_details",
    // },
  ];

  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box>
            {!showForm && (
              <Box>
                <Grid
                  container
                  spacing={2}
                  p={1}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  {headOffice && (
                    <Grid item xl={3.5} lg={3.5} md={3.5} sm={5.5} xs={12}>
                      <DropDown
                        isLabel
                        label={"Branch"}
                        isSearch
                        data={branchList}
                        placeholder="Search Branches"
                        value={filterState.branchFilter}
                        onChange={handleSelectBranch}
                      />
                    </Grid>
                  )}
                  <Grid item xl={3.5} lg={3.5} md={3.5} sm={5.5} xs={12}>
                    <DropDown
                      isLabel
                      label="Chit Id"
                      isSearch
                      data={getAllChits}
                      value={filterState.filteredall}
                      onChange={handleAll}
                    />
                  </Grid>
                  <Grid item xl={3.5} lg={3.5} md={3.5} sm={5.5} xs={12}>
                    <SearchComponent
                      isLabel
                      labelSearch={"Branch"}
                      placeholder="Search Branches"
                      value={filterState.searchFilter}
                      onChange={handleSearch}
                    />
                  </Grid>
                  <Grid item xl={3.5} lg={3.5} md={3.5} sm={5.5} xs={12}>
                    <DropDown
                      isLabel
                      label="Surety Status"
                      isSearch
                      data={suretyStatus}
                      value={filterState.dropdownFilter}
                      onChange={handleStatusfilter}
                    />
                  </Grid>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginTop: 3,
                      pt: "1rem",
                      pl: "1rem",
                    }}
                  >
                    <TouchButton error text={"Reset"} onClick={handleReset} />
                  </Box>
                </Grid>
                <TableComponent
                  heading={applicationHeading}
                  rows={applicationChitMatch}
                  openModal={true}
                  loading={loading}
                  selectedData={openApplicationModel}
                  getTotalPage={handleCurrentPage}
                  getTotalRowPage={handleCurrentRowPage}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  initialCurrentPage={currentPage}
                  initialRowsPerPage={rowsPerPage}
                />
              </Box>
            )}
            {showForm && (
              <Box p={3}>
                <Button
                  variant="outlined"
                  startIcon={<IoIosArrowBack />}
                  sx={{
                    borderColor: "white",
                    color: "white",
                    "&:hover": {
                      borderColor: "white",
                    },
                  }}
                  onClick={() => {
                    setShowForm(false);
                  }}
                >
                  Back
                </Button>
                <ApplicationForm
                  data={[...arr1, ...arr2]}
                  configrationText={"application_update"}
                  modalForm
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modelApplication
                  setShowForm={setShowForm}
                  getInstaments={getInstaments}
                  installment={installment}
                  getGroup={getGroup}
                />
              </Box>
            )}
          </Box>
        </Grid>
      </Card>
    </div>
  );
}
