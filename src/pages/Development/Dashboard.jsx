import { Box, Grid, Card, Modal } from "@mui/material";
import React, { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import DropDown from "../../components/DropDown";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaRegAddressBook, FaRegUser } from "react-icons/fa";
import { LiaBalanceScaleRightSolid } from "react-icons/lia";
import { GrDocument, GrDocumentStore } from "react-icons/gr";
import DateComponent from "../../components/DateComponent";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import Swal from "sweetalert2";
import Cookies from "universal-cookie";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { Link } from "react-router-dom";
import TooltipHover from "../../utills/Tooltip";
import Helpers from "../../utills/Helpers";

const Dashboard = () => {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [modelCreation, setModelCreation] = useState(false);
  const [adminModal, setAdminModal] = useState(false);
  const getallChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedAdmin, setSelectedAdmin] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [filteredStatus, setFilteredStatus] = useState("");
  const [filterDate, setFilterDate] = useState(false);
  const dispatch = useDispatch();
  const loadingRedux = useSelector((state) => state.resource.loading);
  const getGroups = useSelector((state) => getResourceCode(state, "getGroups"));
  const gridRef = React.useRef();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  const status = [
    { id: 1, name: "PENDING" },
    { id: 2, name: "APPROVED" },
    { id: 3, name: "REJECTED" },
  ];

  const handleAdminOpen = (data) => {
    setSelectedSeries(data);
    setSelectedAdmin(data);
  };

  const heading = [
    {
      id: 1,
      head: "updatedAt",
      transform: (e, i) => {
        return i + 1;
      },
      change: () => "S.No",
    },
    { id: 1, head: "chit_id" },
    { id: 2, head: "member" },
    {
      id: 3,
      head: "amount",
      transform: (e) => {
        return Helpers.priceFormate(e);
      },
    },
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
    {
      id: 9,
      head: "is_employee_chit",
      change: () => "Chit Type",
      transform: (e) => {
        return e ? (
          <TouchButton
            text={"Employee Chit"}
            touchStyle={{
              background: "#135ba4e1",
              "&:hover": {
                background: "#1976d2", // same color on hover
              },
            }}
          />
        ) : (
          <TouchButton
            text={"Normal Chit"}
            touchStyle={{
              background: "#b0b0b0cc",
              "&:hover": {
                background: "#b0b0b0",
              },
            }}
          />
        );
      },
    },
    { id: 6, head: "active_status" },
    {
      id: 7,
      head: "admin_decision_date",
      transform: (e) => {
        if (!e) return "-";
        return moment(e).format("DD-MM-YYYY");
      },
    },
    {
      id: 8,
      head: "chit_id",
      change: () => {
        return "View";
      },
      transform: (rowData) => {
        const matchedGroup = getGroups?.find((item) => {
          return item?.chit_id === rowData && item?.active_status === "Started";
        });

        if (matchedGroup) {
          const encodedValue = encodeURIComponent(matchedGroup?.chit_id);
          return (
            <Link to={`/development/groups/${encodedValue}`}>
              <TouchButton
                onClick={(e) => {
                  handleAdminOpen(false);
                }}
                text={"View App's"}
                touchStyle={{
                  background:
                    "linear-gradient(180deg, rgb(243 178 53) 0%, #cd7e03 50%);",
                  "&:hover": {
                    background:
                      "linear-gradient(180deg, rgb(243 178 53) 0%, #cd7e03 50%);",
                  },
                }}
              />
            </Link>
          );
        }
        return "-";
      },
    },
  ];

  useEffect(() => {
    if (!getGroups) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getGroups",
        }),
      );
    }
  }, [dispatch, getGroups]);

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

  const date = selectedDate
    ? moment(selectedDate?.target?.value).format("DD-MM-YYYY")
    : selectedDate;

  const sortedChit = getallChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  const value = date;
  let day, month, year;

  if (value) {
    [day, month, year] = value.split("-");
  }

  const filterData = getGroups?.filter((e) => {
    const formattedAdminDate = moment(e?.admin_decision_date).format(
      "DD-MM-YYYY",
    );
    const dateMatch =
      day && month && year
        ? formattedAdminDate === `${day}-${month}-${year}`
        : true;

    const chitIdMatch = filteredChitIds
      ? e.chit_id?.toLowerCase().includes(filteredChitIds?.toLowerCase())
      : true;

    const statusMatch = filteredStatus
      ? e.approved_status?.toLowerCase() === filteredStatus?.toLowerCase()
      : true;
    return dateMatch && chitIdMatch && statusMatch;
  });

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

  const groupAccess = [
    "General Manager-Development",
    "Senior Manager-Development",
    "Assistant Manager-Development",
    "Associates-Development",
  ];

  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Group Basic Details"}
          icon={
            <FaRegUser
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "group_basic_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Auction Details"}
          icon={
            <FaRegAddressBook
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "auction_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Tax Details"}
          icon={
            <GrDocument
              size={hoverIndex === 2 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "tax_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Group Deposit Details"}
          icon={
            <LiaBalanceScaleRightSolid
              size={hoverIndex === 3 ? 25 : 23}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "group_deposit_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Group Roc Details"}
          icon={
            <GrDocumentStore
              size={hoverIndex === 4 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "group_roc_details",
    },
  ];

  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card sx={{ background: background_color }}>
        <Box>
          <Grid container spacing={2} p={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Chit Id"}
                isSearch
                data={sortedChit}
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
              <Box sx={{ display: "flex", marginTop: 3 }}>
                {" "}
                {groupAccess.includes(role) && (
                  <TouchButton
                    success
                    onClick={handleSeriesModalOpen}
                    text={"Add"}
                  />
                )}
                &nbsp; &nbsp;
                <TouchButton error text={"Reset"} onClick={handleReset} />
              </Box>
            </Grid>
          </Grid>
          <Box p={1}>
            <TableComponent
              heading={heading}
              sort={"desc"}
              rows={filterData}
              loading={loadingRedux}
              selectedData={(e) => handleAdminOpen(e)}
              openModal
              getTotalPage={handleCurrentPage}
              getTotalRowPage={handleCurrentRowPage}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
              initialCurrentPage={currentPage}
              initialRowsPerPage={rowsPerPage}
            />
          </Box>
          <ModalComponent
            title={"Create Group"}
            key={modelCreation ? "open" : "closed"}
            open={modelCreation}
            onClose={handleonCloseModal}
            selectedProp="seriesCretion"
            width={"600px"}
          />
          {(role === "Admin" || role === "admin") && (
            <ModalComponent
              title={"Admin Approval Status"}
              key={adminOpen ? "open" : "closed"}
              open={adminOpen}
              onClose={() => setAdminOpen(false)}
              selectedProp="seriesCretion"
              selectedData={selectedAdmin}
              width={"600px"}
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
          "& .css-919eu4": {
            backgroundColor: "rgba(0, 10, 73, 0.70)",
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
          />
        </Card>
      </Modal>
    </div>
  );
};

export default Dashboard;
