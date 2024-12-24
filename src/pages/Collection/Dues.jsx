import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useMemo, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { FaRegListAlt } from "react-icons/fa";
import { MdFollowTheSigns } from "react-icons/md";
import { BsCollectionFill } from "react-icons/bs";
import ModalComponent from "../../components/ModalComponent";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { IoIosArrowBack } from "react-icons/io";

const allAplicationHeading = [
  { id: 1, head: "id", change: () => "S No" },
  { id: 2, head: "branch" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "full_name", change: () => "Member Name" },
  { id: 5, head: "ins_no" },
  { id: 6, head: "lot_no" },
  { id: 7, head: "ins_due" },
];

export default function Dues() {
  const [DueShowForm, setDueShowForm] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedRowData, setSelectedRowData] = useState(null);
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const getAllChits = useSelector(
    (state) => state.resource.globalStore.getAllChits
  );
  const getAllUnpaid = useSelector(
    (state) => state.resource.globalStore.getAllUnpaidDues
  );
  // const getAllUnpaid = useSelector((state) => getResourceCode(state,"getAllUnpaidDues"));
  const application = useSelector(
    (state) => state.resource.globalStore.getAllApplications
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

  const getInstaments = async (applicant_id) => {
    if (!applicant_id) return;
    try {
      await dispatch(
        fetchDynamicResource({
          resourceType: "getInstallmentsById",
          applicantId: applicant_id,
        })
      );
    } catch (e) {
      console.error("Error fetching installments:", e);
    }
  };

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setDueShowForm(true);
    if (rowData?.applicant_id) {
      getInstaments(rowData.applicant_id);
    }
  };

  useEffect(() => {
    if (!application)
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
  }, [application]);

  useEffect(() => {
    if (!getAllUnpaid) {
      dispatch(fetchDynamicResource({ resourceType: "getAllUnpaidDues" }));
    }
  }, [getAllUnpaid]);

  let timeout ;

  useEffect(() => {
    if (application?.length > 0) {
      const filteredApplications = application.filter(
        (item) =>
          item?.app_first_approval === true &&
          item?.app_final_approval === true &&
          Array.isArray(item?.installment_dues) &&
          item.installment_dues.length === 0
      );
      if (filteredApplications.length > 0) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          filteredApplications.forEach(({ applicant_id, chit_id }) => {
            dispatch(
              fetchDynamicResource({
                resourceType: `preApplication?applicant_id=${applicant_id}&chit_id=${chit_id}`,
              })
            ).then((response) => {
              if (response?.status === 200) {
                dispatch(fetchDynamicResource({ resourceType: "getAllUnpaidDues" }));
              }
            });
          });
        }, 300);
      }
    }
  }, [application, dispatch]);
  
  const applicationChitMatch = getAllUnpaid?.installments?.filter((e) => {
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

  const openTransferModal = () => {
    setModalType("charges & discount");
    setModalOpen(true);
  };
  // const openApplicationModel = (rowData) => {
  //   setSelectedRowData(rowData);
  //   setDueShowForm(true);
  // };
  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };

  const arr = [
    {
      icon: (
        <FaRegListAlt
          size={hoverIndex === 0 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "dues_latest_details",
    },
    {
      icon: (
        <BsCollectionFill
          size={hoverIndex === 1 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "collection_details",
    },
    {
      icon: (
        <MdFollowTheSigns
          size={hoverIndex === 4 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "records",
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
            {!DueShowForm && (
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
                  // <TableComponent
                  //   heading={allAplicationHeading}
                  //   rows={applicationChitMatch}
                  //   openModal={true}
                  //   selectedData={openApplicationModel}
                  // />
                  <TableComponent
                    heading={allAplicationHeading}
                    rows={applicationChitMatch}
                    openModal={true}
                    selectedData={openApplicationModel} // Pass the row data to the function
                  />
                )}
              </Box>
            )}
            {DueShowForm && (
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
                    setDueShowForm(false);
                  }}
                >
                  Back
                </Button>
                <ApplicationForm
                  data={arr}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modelDues
                  modalForm
                  openTransferModal
                  getIns={getInstaments}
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
        chargesDiscountCretion={modalType === "charges & discount"}
        title={modalType === "charges & discount" ? "Charges & Discounts" : ""}
        width={"50%"}
      />
    </div>
  );
}
