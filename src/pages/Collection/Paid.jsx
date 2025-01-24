import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { BsCollectionFill } from "react-icons/bs";
import { FaMoneyCheck } from "react-icons/fa";
import ModalComponent from "../../components/ModalComponent";
import { fetchDynamicResource, getResourceCode } from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { IoIosArrowBack } from "react-icons/io";
import moment from "moment";
import { instance } from "../../utills/instance";

const paidHeading = [
  { id: 1, head: "id"},
  { id: 2, head: "lot_no" },
  { id: 3, head: "ins_due_date",change:() => "Transation Date" ,transform: (e) => {
    return moment(e).format("DD-MM-YYYY");
  }},
  { id: 4, head: "branch" },
  { id: 5, head: "chit_id" },
  { id: 6, head: "full_name",change : () => "Member Name" },
  { id: 7, head: "ins_due" ,change : () => "Amount" },  
  { id: 8, head: "ins_paid" },
  { id: 9, head: "ins_status",change : () => "Status" },
  { id: 10, head: "ins_approval_status",change : () => "Approval Status" },

];

export default function Paid() {
  const [PaidShowForm, setPaidShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const getAllChits = useSelector((state) => getResourceCode(state,"getAllChits"));
  const getPaid = useSelector((state) => state.resource.globalStore.getAllPaidInstallments);
  // const getPaid = useSelector((state) => getResourceCode(state,"getAllPaidInstallments"));
  const [devApplication,setDevApplication] = useState(getPaid)

  const dispatch = useDispatch()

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

  const applicationChitMatch = getPaid?.installments?.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState.searchFilter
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
  useEffect (() => { 
    if(!getPaid)
    dispatch(fetchDynamicResource({resourceType:"getAllPaidInstallments"}))
  },[getPaid])

  const updateData = async () => {
    try {
      const response = await instance.get("getAllPaidInstallments");
      if (response?.data) {
        setDevApplication(response?.data)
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
    setPaidShowForm(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };
  const backwardModal = () => {
    setPaidShowForm(false);
  }
  const arr = [
    {
      icon: (
        <BsCollectionFill
          size={hoverIndex === 0 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "collecting_details",
    },
    {
      icon: (
        <FaMoneyCheck
          size={hoverIndex === 1 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "payment & receipt_records",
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
            {!PaidShowForm && (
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
                        }}
                      >
                        <Button
                          variant="contained"
                          onClick={handleReset}
                          sx={{
                            marginTop: 5,
                            background: "red",
                            "&:hover": {
                              background: "red",
                            },
                          }}
                        >
                          Reset
                        </Button>
                      </Box>
                    </Grid>
                    {loading ? (
                  <Dialog
                    open={true}
                    sx={{
                      "& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop": {
                        backgroundColor: "#ffffff4f",
                      },
                    }}
                  >
                    <Loader />
                  </Dialog>
                ) : (
                    <TableComponent
                      heading={paidHeading}
                      rows={applicationChitMatch}
                      openModal={true}
                      selectedData={openApplicationModel}
                    />
                  )}
                  </Box>
            )}
            {PaidShowForm && (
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
                    setPaidShowForm(false);
                  }}
                >
                  Back
                </Button>
                <ApplicationForm
                  data={arr}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modelPaid
                  modalForm
                  openTransferModal={openTransferModal}
                  back={backwardModal}
                  updateData={updateData}
                  setShowForm={setPaidShowForm}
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
        paymentTrackCretion={modalType === "payment_track"}
        title={modalType === "payment_track" ? "Payment Track" : ""}
        width={"50%"}
      />
    </div>
  );
}
