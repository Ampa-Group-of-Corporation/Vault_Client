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

export default function PaymentCharge() {
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [installment, setIntallment] = useState([]);
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [modelCreation, setModelCreation] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const gridRef = useRef();

  const paymentCharges = useSelector((state) =>
    getResourceCode(state, "getAllPaymentCharges"),
  );
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );

  const application = useSelector((state) =>
    getResourceCode(state, "getAllApplications"),
  );

  const winnerList = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails"),
  );

  const dispatch = useDispatch();

  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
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

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setModelCreation(true);
    setShowForm(true);
  };

  useEffect(() => {
    if (!paymentCharges) {
      dispatch(fetchDynamicResource({ resourceType: "getAllPaymentCharges" }));
    }
  }, [dispatch, paymentCharges]);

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
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  const winnerChitsList = useMemo(() => {
    if (!getAllChits || !winnerList) return [];
    return getAllChits?.filter((chit) =>
      winnerList?.some((winner) => winner.chit_id === chit.name),
    );
  }, [getAllChits, winnerList]);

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
    // ...latestListHead,
    { id: 1, head: "chit_id" },
    {
      id: 2,
      head: "receipt_no",
      transform: (e) => e || "-",
    },
    { id: 3, head: "lot_no" },
    { id: 4, head: "full_name" },
    { id: 5, head: "charge_type" },
    { id: 6, head: "payment_charge_status", change: () => "Status" },
    // {
    //   id: 7,
    //   head: "charge_created_date",
    // },
    {
      id: 7,
      head: "charge_created_date",
      // transform: (e) => {
      //   if (!e) return "-";

      //   if (moment(e, moment.ISO_8601, true).isValid()) {
      //     return moment(e).format("DD-MM-YYYY");
      //   }

      //   if (moment(e, "DD-MM-YYYY", true).isValid()) {
      //     return e;
      //   }
        
      //   return "-";
      // },
    },
  ];

  const paymentChargeList =
    (paymentCharges?.data ?? [])?.flatMap((item) => {
      const rows = [];

      // ✅ Incidental Charge
      if (item?.incidental_charge_value) {
        rows.push({
          ...item,
          receipt_no:
            item?.incidental_charge_value?.receipt_no ||
            item?.receipt_no ||
            "-",
          charge_type: item.incidental_charge_value.charge_type,
          payment_charge_status:
            item.incidental_charge_value.payment_charge_status,
          type: "incidental",
          charge_created_date:
            item.incidental_charge_value.charge_created_date ?? null,
        });
      }

      // ✅ Property Advocate Charge
      if (item?.property_advocate_charge_value) {
        rows.push({
          ...item,
          receipt_no:
            item?.property_advocate_charge_value?.receipt_no ||
            item?.receipt_no ||
            "-",
          charge_type: item.property_advocate_charge_value.charge_type,
          payment_charge_status:
            item.property_advocate_charge_value.payment_charge_status,
          type: "advocate",
          charge_created_date:
            item.property_advocate_charge_value.charge_created_date ?? null,
        });
        console.log("charge_created_date..",item.property_advocate_charge_value.charge_created_date);
        
      }

      return rows;
    }) || [];
  const applicationChitMatch = paymentChargeList?.filter((e) => {
    const chitIdMatch = filterState?.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState?.searchFilter
      ? e.full_name?.toLowerCase().includes(filterState.searchFilter)
      : true;

    return chitIdMatch && filterdName;
  });

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
    });
  };

  const handleModalOpen = () => {
    setModelCreation(true);
  };

  const handleCloseModal = () => {
    setModelCreation(false);
    setSelectedRowData([]);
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
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box>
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
                    labelSearch={"Member Name"}
                    placeholder="Search Member Name"
                    value={filterState.searchFilter}
                    onChange={handleSearch}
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
                  <TouchButton
                    success
                    text={"Payment Charges"}
                    onClick={handleModalOpen}
                  />
                </Box>
              </Grid>
              <TableComponent
                heading={applicationHeading}
                rows={applicationChitMatch}
                sort={"desc"}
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
          </Box>
          <ModalComponent
            title={"Payment Charges"}
            open={modelCreation}
            key={modelCreation ? "open" : "closed"}
            onClose={handleCloseModal}
            selectedProp="ChargeFormCreation"
            width={"650px"}
            applications={application}
            selectedData={[winnerChitsList, winnerList, selectedRowData]}
          />
        </Grid>
      </Card>
    </div>
  );
}
