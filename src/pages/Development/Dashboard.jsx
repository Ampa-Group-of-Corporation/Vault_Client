import { Box, Grid, Card, Modal, Dialog, Button } from "@mui/material";
import React, { useEffect, useState } from "react";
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
import { instance } from "../../utills/instance";
import Loader from "../../components/loader/Loader";
import Swal from "sweetalert2";

const Dashboard = () => {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [seriesCreation, setSeriesCreation] = useState();
  const [modelCreation, setModelCreation] = useState(false);
  const [loading, setLoading] = useState(true);
  const [chitIds, setChitIds] = useState([]);
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [popupAlert, setPopupAlert] = useState(false);

  console.log("selectedSeries", selectedSeries);
  const heading = [
    { id: 1, head: "chit_id" },
    { id: 2, head: "member" },
    { id: 3, head: "amount" },
    { id: 4, head: "duration" },
    {
      id: 5,
      head: "approved_status",
      transform: (e) => {
        if (selectedSeries && e === "PENDING") {
          setSelectedSeries(false);
          Swal.fire({
            title: "Warning",
            text: "Admin need to accept for upcoming changes!",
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
  ];
  const getAllGroups = async () => {
    setLoading(true);
    try {
      const response = await instance.get("getGroups");
      setSeriesCreation(response?.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getAllGroups();
  }, []);

  useEffect(() => {
    const fetchChitIds = async () => {
      try {
        const response = await instance.get("getAllChits");
        setChitIds(response?.data);
      } catch (error) {
        console.error("Error fetching chit IDs:", error);
      }
    };

    fetchChitIds();
  }, []);

  const value = selectedDate?.target?.value;
  let day, month, year;

  if (value) {
    [day, month, year] = value.split("-");
  }

  const filterData = seriesCreation?.filter((e) => {
    const dateMatch =
      day && month && year
        ? e?.created_date?.toLowerCase()?.includes(`${day}/${month}/${year}`)
        : true;

    const chitIdMatch = filteredChitIds
      ? e.chit_id?.toLowerCase().includes(filteredChitIds?.toLowerCase())
      : true;

    return dateMatch && chitIdMatch;
  });

  const handleSeriesModalOpen = () => {
    setModelCreation(true);
  };
  const handleonCloseModal = () => {
    setModelCreation(false);

    setSelectedSeries(false);
  };

  if (loading) {
    return (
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
    );
  }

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
      <Card sx={{ background: background_color }}>
        <Box>
          <Grid container spacing={2} p={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Chit Id"}
                isSearch
                data={chitIds}
                value={filteredChitIds}
                onChange={(e) => setFilteredChitIds(e.target.value)}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DateComponent
                label={"Date"}
                format={"DD-MM-YYYY"}
                onChange={(date) => setSelectedDate(date)}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
              <Box sx={{ display: "flex" }}>
                {" "}
                <TouchButton
                  text={"Add"}
                  onClick={handleSeriesModalOpen}
                  style={{ marginTop: 3 }}
                />
                &nbsp; &nbsp;
                <Button
                  variant="contained"
                  onClick={() => {
                    setSelectedDate({
                      ...selectedDate,
                      target: { value: null },
                    });
                    setFilteredChitIds("");
                  }}
                  sx={{
                    marginTop: 3,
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
          </Grid>

          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={filterData}
              selectedData={setSelectedSeries}
              openModal
            />
          </Box>

          <ModalComponent
            title={"Create Group"}
            open={modelCreation}
            onClose={handleonCloseModal}
            seriesCretion
            selectedData={modelCreation}
            width={"400px"}
            update={getAllGroups}
          />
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
            width: "600px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ApplicationForm
            data={arr}
            hoverIndex={hoverIndex}
            setHoverIndex={setHoverIndex}
            modalForm
            selectedData={selectedSeries}
            closeModal={setSelectedSeries}
            updateApi={getAllGroups}
          />
        </Card>
      </Modal>
    </div>
  );
};

export default Dashboard;
