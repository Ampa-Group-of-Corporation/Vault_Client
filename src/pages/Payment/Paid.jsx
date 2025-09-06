import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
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
import instance  from "../../utills/instance";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import TooltipHover from "../../utills/Tooltip";
import Helpers from "../../utills/Helpers";

const paymentPaidHeading = [
  { id: 1, head: "due_date" },
  { id: 2, head: "transaction_date" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "ticket_no" },
  { id: 5, head: "member_name" },
  { id: 6, head: "auction_no" },
  {
    id: 7,
    head: "prize_amount",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 8,
    head: "gst",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 9,
    head: "settlement",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 10,
    head: "due_amount",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 11,
    head: "amount_paid",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  { id: 12, head: "comments" },
];

export default function Paid() {
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits")
  );
  const getPaid = useSelector(
    (state) => state.resource.globalStore.getAllPaidInstallments
  );
  // const getPaid = useSelector((state) => getResourceCode(state,"getAllPaidInstallments"));
  const [devApplication, setDevApplication] = useState(getPaid);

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

  const applicationChitMatch = local.paymentPaidData.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState.searchFilter
      ? e.member_name?.toLowerCase().includes(filterState.searchFilter)
      : true;
    return chitIdMatch && filterdName;
  });
  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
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
    setSelectedRowData(rowData);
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
    <div>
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
        selectedData={selectedRowData}
        onClose={closeModal}
        selectedProp={modalType === "payment_track" ? "paymentTrack" : ""}
        title={modalType === "payment_track" ? "Payment Track" : ""}
        width={"50%"}
      />
    </div>
  );
}
