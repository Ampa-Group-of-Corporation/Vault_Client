import { Box, Grid, Card, Modal, Dialog } from "@mui/material";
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
import Cookies from "js-cookie";
import { isValid, format } from "date-fns";
import moment from "moment";

const heading = [
  { id: 1, head: "chit_id" ,
  //   transform:(e)=>{

  //   return( <>
  //   <span style={{color:"red"}}>{e}</span>
  //   </>)
   
  // }
},
  { id: 2, head: "member" },
  { id: 3, head: "amount" },
  { id: 4, head: "duration" },
  { id: 5, head: "approved_status" },
  { 
    id: 6, 
    head: "status", 
    transform: (active_status) => {
      // return (
      //   active_status === "Approved"
      //     ? <><span style={{color:"green"}}>{active_status}</span></>
      //     : active_status === "Rejected"
      //       ? "#cc0000"
      //       : active_status === "Pending"
      //         ? "rgb(228, 187, 109)"
      //         : null 
      // );
      console.log("active_status",active_status)
    } 
  },
];

const Dashboard = () => {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [seriesCreation, setSeriesCreation] = useState();
  const [modelCreation, setModelCreation] = useState(false);
  const [loading, setLoading] = useState(true);
  const [chitIds, setChitIds] = useState([]);
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const roleName = Cookies.get("employee_Role");

  const checking = selectedDate?.target?.value?.split("-");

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
    // console.log("dateeee....", day, month, year);
  } else {
    console.log("selectedDate value is invalid or not provided.");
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
  console.log("selectedDate...", selectedDate?.target?.value);

  const handleSeriesModalOpen = () => {
    setModelCreation(true);
  };
  const handleonCloseModal = () => {
    if (modelCreation) {
      setModelCreation(false);
    }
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
          <Box
            sx={{
              borderRadius: "1px",
            }}
          >
            <Grid
              container
              spacing={2}
              sx={{ width: "100%" }}
              p={1}
              mt={-2}
              ml={-1}
            >
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Chit Id"}
                  isSearch
                  data={chitIds}
                  value={filteredChitIds}
                  onChange={(e) => setFilteredChitIds(e.target.value)}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <DateComponent
                  label={"Date"}
                  defaultValue={selectedDate?.target?.value}
                  onChange={(date) => setSelectedDate(date)}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <TouchButton
                  text={"Add"}
                  onClick={handleSeriesModalOpen}
                  style={{ marginTop: 3 }}
                />
              </Grid>
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                <TouchButton
                  text={"Reset"}
                  onClick={() => {
                    setFilteredChitIds("");
                    setSelectedDate(null);
                  }}
                  style={{ marginTop: 3 }}
                />
              </Grid>
            </Grid>
          </Box>
          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={filterData}
              selectedData={
                roleName === "general_manager"
                  ? setModelCreation
                  : setSelectedSeries
              }
              openModal
            />
          </Box>

          <ModalComponent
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
          />
        </Card>
      </Modal>
    </div>
  );
};

export default Dashboard;
