import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import React, { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { BsCollectionFill } from "react-icons/bs";
import { FaMoneyCheck } from "react-icons/fa";
import ModalComponent from "../../components/ModalComponent";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { IoIosArrowBack } from "react-icons/io";
import instance from "../../utills/instance";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import TooltipHover from "../../utills/Tooltip";
import Helpers from "../../utills/Helpers";
import moment from "moment";

export default function Paid() {
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [isWinner, setIsWinner] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const gridRef = React.useRef();
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits")
  );
  const getPaid = useSelector(
    (state) => state.resource.globalStore.getAllPaidInstallments
  );
  const getPaymentCharge = useSelector((state) =>
    getResourceCode(state, "getAllPaymentCharges")
  );

  const winnerList = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails")
  );

  // const getPaid = useSelector((state) => getResourceCode(state,"getAllPaidInstallments"));
  const [devApplication, setDevApplication] = useState(getPaid);

  const dispatch = useDispatch();

  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    dropdownFilter: "",
  });

  useEffect(() => {
    if (!getPaymentCharge) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllPaymentCharges",
        })
      );
    }
  }, [dispatch, getPaymentCharge]);


  useEffect(() => {
    if (!winnerList) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" })
      );
    }
  }, [dispatch, winnerList]);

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

  const paymentPaidHeading = [
    ...latestListHead,
    { id: 1, head: "trans_id", change: () => "Transaction ID" },
    {
      id: 2,
      head: "applicant_id",
      transform: (e) => {
        let auctionNum;
        auctionNum = winnerList?.find((winner) => winner.applicant_id === e)
          ?.application_details?.branch;
        return auctionNum;
      },
      change: () => "Branch",
    },
    {
      id: 3,
      head: "applicant_id",
      transform: (e) => {
        let auctionDate;
        auctionDate = winnerList?.find(
          (winner) => winner.applicant_id === e
        )?.auction_date;
        return auctionDate
          ? moment(auctionDate).add(30, "days").format("DD-MM-YYYY")
          : "";
      },
      change: () => "Due Date",
    },
    {
      id: 4,
      head: "trans_date",
      change: () => "Transaction Date",
      transform: (e) => {
        return moment(e).format("DD-MM-YYYY");
      },
    },
    {
      id: 5,
      head: "applicant_id",
      transform: (e) => {
        let chitId;
        chitId = winnerList?.find(
          (winner) => winner.applicant_id === e
        )?.chit_id;
        return chitId;
      },
      change: () => "Chit ID",
    },
    {
      id: 6,
      head: "applicant_id",
      transform: (e) => {
        let lotNo;
        lotNo = winnerList?.find((winner) => winner.applicant_id === e)?.lot_no;
        return lotNo;
      },
      change: () => "Lot Number",
    },
    {
      id: 7,
      head: "applicant_id",
      transform: (e) => {
        let fullName;
        fullName = winnerList?.find(
          (winner) => winner.applicant_id === e
        )?.full_name;
        return fullName;
      },
      change: () => "Member Name",
    },
    {
      id: 8,
      head: "applicant_id",
      transform: (e) => {
        let auctionNum;
        auctionNum = winnerList?.find(
          (winner) => winner.applicant_id === e
        )?.auction_no;
        return auctionNum;
      },
      change: () => "Auction Number",
    },
    {
      id: 9,
      head: "applicant_id",
      transform: (e) => {
        let priceAmt;
        priceAmt = winnerList?.find(
          (winner) => winner.applicant_id === e
        )?.prize_amount;
        return priceAmt ? Helpers.priceFormate(priceAmt) : "";
      },
      change: () => "Prize Amount",
    },
    {
      id: 10,
      head: "applicant_id",
      transform: (e) => {
        let GST;
        GST = winnerList?.find(
          (winner) => winner.applicant_id === e
        )?.company_commission;
        if (!GST) {
          return 0;
        }
        return Helpers.priceFormate(Math.round((GST * 18) / 100));
      },
      change: () => "GST(-)",
    },
    {
      id: 11,
      head: "paying_amount",
      transform: (e) => {
        return Helpers.priceFormate(e);
      },
    },
    { id: 12, head: "payment_status" },
  ];

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
    }));
  };
  const handleStatusfilter = (e) => {
    const status = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      dropdownFilter: status,
    }));
  };
  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: searchValue.toLowerCase(),
    }));
  };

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

  const filteredTransaction =
    getPaymentCharge?.data?.filter(
      (e) =>
        Boolean(e.trans_id) &&
        (e.payment_status === "Final Level Approved" ||
          e.payment_status === "Payment Completed")
    ) || [];


  const applicationChitMatch = filteredTransaction.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState.searchFilter
      ? e.full_name?.toLowerCase().includes(filterState.searchFilter)
      : true;

    const fileredStatus = filterState?.dropdownFilter
      ? e.payment_status?.toLowerCase() ===
        filterState?.dropdownFilter?.toLowerCase()
      : true;

    return chitIdMatch && filterdName && fileredStatus;
  });
  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
      dropdownFilter: "",
    });
  };

  useEffect(() => {
    if (!getPaid)
      dispatch(
        fetchDynamicResource({ resourceType: "getAllPaidInstallments" })
      );
  }, [dispatch, getPaid]);

  const updateData = async () => {
    try {
      const response = await instance.get("getAllPaidInstallments");
      if (response?.data) {
        setDevApplication(response?.data);
        if (selectedRowData) {
          const updatedSelected = response?.data?.installments?.find(
            (row) => row.id === selectedRowData.id
          );
          setSelectedRowData(updatedSelected || {});
        }
      }
    } catch (err) {
      console.error(err);
    }
  };
  // useEffect(()=>{
  //   updateData()
  // },[])

  const openTransferModal = () => {
    setModalType("payment_track");
    setModalOpen(true);
  };

  const openApplicationModel = (rowData) => {
    const winnerDetails = winnerList?.filter(
      (item) => item?.applicant_id === rowData?.applicant_id
    );
    const paymentCharge = getPaymentCharge?.data?.filter(
      (item) => rowData?.applicant_id === item.applicant_id
    );
    setIsWinner(winnerDetails);
    setSelectedRowData(paymentCharge);
    setShowForm(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };
  const backwardModal = () => {
    setShowForm(false);
  };
  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Payment Paid Detail"}
          icon={
            <BsCollectionFill
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment_paid_detail",
    },
    {
      icon: (
        <TooltipHover
          title={"Payment Paid Track"}
          icon={
            <FaMoneyCheck
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment_paid_track",
    },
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
                  <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                    <DropDown
                      isLabel
                      label="Chit Id"
                      isSearch
                      data={getAllChits}
                      value={filterState.filteredall}
                      onChange={handleAll}
                    />
                  </Grid>
                  <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                    <SearchComponent
                      isLabel
                      labelSearch={"User Name"}
                      placeholder="Search Username"
                      value={filterState.searchFilter}
                      onChange={handleSearch}
                    />
                  </Grid>
                  <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                    <DropDown
                      isLabel
                      label="Payment Status"
                      isSearch
                      data={local.paymentStatus}
                      value={filterState.dropdownFilter}
                      onChange={handleStatusfilter}
                    />
                  </Grid>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "2rem",
                      marginTop: 5,
                    }}
                  >
                    <TouchButton error text={"Reset"} onClick={handleReset} />
                  </Box>
                </Grid>
                <TableComponent
                  heading={paymentPaidHeading}
                  rows={applicationChitMatch}
                  loading={loading}
                  openModal={true}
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
                  data={arr}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  // modelPaymentPaid
                  modalForm
                  openTransferModal={openTransferModal}
                  back={backwardModal}
                  isWinner={isWinner}
                  updateData={updateData}
                  setShowForm={setShowForm}
                />
              </Box>
            )}
          </Box>
        </Grid>
      </Card>
      <ModalComponent
        open={modalOpen}
        key={modalOpen ? "open" : "closed"}
        selectedData={selectedRowData}
        onClose={closeModal}
        selectedProp={modalType === "payment_track" ? "paymentTrack" : ""}
        title={modalType === "payment_track" ? "Payment Track" : ""}
        width={"50%"}
      />
    </div>
  );
}
