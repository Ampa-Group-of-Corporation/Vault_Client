import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ModalComponent from "../../components/ModalComponent";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import TouchButton from "../../components/Buttons/TouchButton";

const paidHeading = [
  { id: 1, head: "s_no" },
  { id: 2, head: "user_name" },
  { id: 3, head: "no_of_chits" },
  { id: 4, head: "aadhar_no" },
];

export default function UserList() {
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [loading, setLoading] = useState(true);
  const getUser = useSelector((state) => getResourceCode(state, "getAllUsers"));
  const dispatch = useDispatch();
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
  });

  useEffect(() => {
    if (!getUser) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllUsers",
        }),
      );
    }
  }, [dispatch, getUser]);

  const groupedData = Object?.values(
    (getUser?.data || [])?.reduce((acc, item) => {
      const key = item.aadhar_no;

      if (!acc[key]) {
        acc[key] = {
          aadhar_no: item.aadhar_no,
          user_name: item.full_name,
          no_of_chits: 0,
          chits_list: [],
        };
      }
      acc[key].chits_list.push({
        chit_id: item.chit_id,
        active_status: item.active_status,
        amount: item.amount,
        duration: item.duration,
        future_dues: item.future_dues,
        remaining_duration: item.remaining_duration,
        termination_date: item.termination_date,
      });

      acc[key].no_of_chits = acc[key].chits_list.length;

      return acc;
    }, {}),
  )?.map((item, index) => ({
    s_no: index + 1,
    ...item,
  }));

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
  const handleReset = () => {
    setFilterState({ filteredall: "", searchFilter: "" });
  };

  const filteredUserList = groupedData?.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? e.aadhar_no
          ?.toLowerCase()
          .includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState.searchFilter
      ? e.user_name?.toLowerCase().includes(filterState.searchFilter)
      : true;

    return chitIdMatch && filterdName; // Match both conditions
  });
  useEffect(() => {
    if (loading) {
      setLoading(true);
      const timer = setTimeout(() => {
        setLoading(false);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, []);

  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setModalType("user_list");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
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
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box>
            <>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "1rem",
                  gap: "1rem",
                }}
              >
                <Grid
                  container
                  spacing={2}
                  p={1}
                  sx={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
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
                    <SearchComponent
                      isLabel
                      labelSearch={"Aadhar Number"}
                      placeholder="Search Aadhar number"
                      value={filterState.filteredall}
                      onChange={handleAll}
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
                  heading={paidHeading}
                  rows={filteredUserList}
                  openModal={true}
                  selectedData={openApplicationModel}
                  loading={loading}
                />
              </Box>
            </>
          </Box>
        </Grid>
      </Card>
      <ModalComponent
        open={modalOpen}
        key={modalOpen ? "open" : "closed"}
        selectedData={selectedRowData}
        onClose={closeModal}
        selectedProp={modalType === "user_list" ? "userCreation" : ""}
        title={modalType === "user_list" ? "User Details" : ""}
        width={"500px"}
      />
    </div>
  );
}
