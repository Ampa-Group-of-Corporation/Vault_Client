import { Box, Grid, Card, Modal, Dialog, Button } from "@mui/material";
import React, { Fragment, useEffect, useRef, useState } from "react";
import { background_color } from "../../utills/style";
import DropDown from "../../components/DropDown";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaRegAddressBook, FaRegUser, FaTaxi } from "react-icons/fa";
import { LiaBalanceScaleRightSolid } from "react-icons/lia";
import { GrDocument, GrDocumentStore } from "react-icons/gr";
import DateComponent from "../../components/DateComponent";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import Loader from "../../components/loader/Loader";
import Swal from "sweetalert2";
import Cookies from "universal-cookie";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [modelCreation, setModelCreation] = useState(false);
  const [adminModal, setAdminModal] = useState(false);
  const allChits = useSelector(
    (state) => state.resource.globalStore.getAllChits
  );
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedAdmin, setSelectedAdmin] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [filteredStatus, setFilteredStatus] = useState("");
  const [filterDate, setFilterDate] = useState(false);
  const dispatch = useDispatch();
  const loadingRedux = useSelector((state) => state.resource.loading);
  const getGroups =
    useSelector((state) => getResourceCode(state, "getGroups")) || [];

  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  const status = [
    { id: 1, name: "PENDING" },
    { id: 2, name: "APPROVED" },
    { id: 3, name: "REJECTED" },
  ];

  const heading = [
    { id: 1, head: "chit_id" },
    { id: 2, head: "member" },
    { id: 3, head: "amount" },
    { id: 4, head: "duration" },
    {
      id: 5,
      head: "approved_status",
      transform: (e) => {
        if (
          (role === "Admin" || role === "admin") &&
          selectedSeries.approved_status === "PENDING"
        ) {
          setAdminOpen(true);
          // setLoading(true);
        }
        if (selectedSeries && selectedSeries.approved_status === "PENDING") {
          setSelectedSeries(false);
          {
            // role === "Admin"
            role === "Admin" || role === "admin"
              ? setAdminModal(true)
              : Swal.fire({
                  title: "Warning",
                  text: "Admin need to accept for upcoming changes!",
                  icon: "warning",
                  confirmButtonText: "OK",
                });
          }
        } else if (
          (selectedSeries && selectedSeries.approved_status === "REJECTED") ||
          selectedSeries.approved_status === null
        ) {
          setSelectedSeries(false);
          Swal.fire({
            title:
              selectedSeries.approved_status === null
                ? "Waiting for Admin Approval"
                : "REJECTED",
            text:
              selectedSeries.approved_status === null
                ? null
                : "Admin Rejected...!",
            icon: "warning",
            confirmButtonText: "OK",
          });
        } else {
          return (
            <>
              <span
                style={{
                  color:
                    e === "APPROVED"
                      ? "#58e458"
                      : e === "REJECTED"
                      ? "#dd2a2a"
                      : "yellow",
                }}
              >
                {e}
              </span>
            </>
          );
        }
      },
    },
    { id: 6, head: "active_status" },
    {
      id: 8,
      head: "chit_id",
      change: () => {
        return "View";
      },
      transform: (rowData) => {
        const matchedGroup = getGroups?.find((item) => {
          return item?.chit_id === rowData && (item?.active_status === "Ready to Start" || item?.active_status === "Started"); 
        });

        if (matchedGroup) {
          const encodedValue = encodeURIComponent(matchedGroup?.chit_id);
          return (
            <Link to={`/development/groups/${encodedValue}`}>
              <TouchButton
                text={"View App's"}
                touchStyle={{
                  background: "#6082b6 ",
                  "&:hover": {
                    background: "#6082b6",
                  },
                }}
              />
            </Link>
          );
        }
        return null;
      },
    },
  ];

  const getAllGroupsDetails = async () => {
    await dispatch(
      fetchDynamicResource({
        resourceType: "getGroups",
      })
    );
  };

  useEffect(() => {
    getAllGroupsDetails();
  }, []);

  const date = selectedDate
    ? moment(selectedDate?.target?.value).format("DD-MM-YYYY")
    : selectedDate;

  const value = date;
  let day, month, year;

  if (value) {
    [day, month, year] = value.split("-");
  }

  const filterData = getGroups?.filter((e) => {
    const dateMatch =
      day && month && year
        ? e?.created_date?.toLowerCase()?.includes(`${day}/${month}/${year}`)
        : true;
    const chitIdMatch = filteredChitIds
      ? e.chit_id?.toLowerCase().includes(filteredChitIds?.toLowerCase())
      : true;

    const statusMatch = filteredStatus
      ? e.approved_status?.toLowerCase() === filteredStatus?.toLowerCase()
      : true;

    return dateMatch && chitIdMatch && statusMatch;
  });
  console.log(filterData, "filterData===");
  const handleAdminOpen = (data) => {
    setSelectedSeries(data);
    setSelectedAdmin(data);
  };

  const handleSeriesModalOpen = () => {
    setModelCreation(true);
  };
  const handleonCloseModal = () => {
    setModelCreation(false);
    setSelectedSeries(false);
    setAdminModal(false);
  };

  const handleReset = () => {
    setFilteredChitIds("");
    setSelectedDate(null);
    setFilteredStatus("");
  };

  const arr = [
    {
      icon: (
        <FaRegUser
          size={hoverIndex === 0 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "group_basic_details",
    },
    {
      icon: (
        <FaRegAddressBook
          size={hoverIndex === 1 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "auction_details",
    },
    {
      icon: (
        <GrDocument
          size={hoverIndex === 2 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "tax_details",
    },
    {
      icon: (
        <LiaBalanceScaleRightSolid
          size={hoverIndex === 3 ? 25 : 23}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "group_deposit_details",
    },
    {
      icon: (
        <GrDocumentStore
          size={hoverIndex === 4 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "group_roc_details",
    },
  ];

  return (
    <div>
      {loadingRedux && <Loader />}
      <Card sx={{ background: background_color }}>
        <Box>
          <Grid container spacing={2} p={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Chit Id"}
                isSearch
                data={allChits}
                value={filteredChitIds}
                onChange={(e) => setFilteredChitIds(e.target.value)}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DateComponent
                label={"Date"}
                reset={filterDate}
                setDate={setFilterDate}
                value={selectedDate?.target.value}
                onChange={setSelectedDate}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Status"}
                data={status}
                value={filteredStatus}
                onChange={(e) => setFilteredStatus(e.target.value)}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
              <Box sx={{ display: "flex" }}>
                {" "}
                {role !== "Admin" && (
                  // <TouchButton
                  //   text={"Add"}
                  //   onClick={handleSeriesModalOpen}
                  //   style={{ marginTop: 3 }}
                  // />
                  <TouchButton
                    success
                    variant="contained"
                    style={{ marginTop: 3 }}
                    onClick={handleSeriesModalOpen}
                    text={"Add"}
                  />
                )}
                &nbsp; &nbsp;
                <Button
                  variant="contained"
                  onClick={handleReset}
                  sx={{
                    marginTop: 3,
                    background: "red",
                    fontFamily:"Garet",
                    fontWeight:500,
                    fontSize:13,
              
  

                    "&:hover": {
                      background: "red",
                    },
                  }}
                >
                  Reset
                </Button>
              </Box>
            </Grid>
          </Grid>
          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={filterData}
              selectedData={handleAdminOpen}
              openModal
            />
          </Box>
          <ModalComponent
            title={"Create Group"}
            open={modelCreation}
            onClose={handleonCloseModal}
            selectedProp="seriesCretion"
            // selectedData={modelCreation}
            width={"400px"}
            update={getAllGroupsDetails}
          />
          {(role === "Admin" || role === "admin") && (
            <ModalComponent
              title={"Admin Approval Status"}
              open={adminOpen}
              onClose={() => setAdminOpen(false)}
              selectedProp="seriesCretion"
              selectedData={selectedAdmin}
              width={"400px"}
              update={getAllGroupsDetails}
            />
          )}
        </Box>
      </Card>
      <Modal
        open={selectedSeries}
        onClose={handleonCloseModal}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          outline: "none",
          "& .css-i9fmh8-MuiBackdrop-root-MuiModal-backdrop": {
            background: "rgba(0, 10, 73, 0.70)",
            outline: "none",
          },
        }}
      >
        <Card
          sx={{
            background: background_color,
            backdropFilter: "blur(10px)",
            width: "760px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ApplicationForm
            configrationText={"group_update"}
            data={arr}
            hoverIndex={hoverIndex}
            setHoverIndex={setHoverIndex}
            modalForm
            selectedData={selectedSeries}
            closeModal={setSelectedSeries}
            updateApi={getAllGroupsDetails}
          />
        </Card>
      </Modal>
    </div>
  );
};

export default Dashboard;
