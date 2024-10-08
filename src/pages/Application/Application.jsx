import { Box, Card, Grid, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import TabComponent from "../../components/Tabs/TabComponent";
import { background, background_color, bg_color, side_bar_bg, success, text_color, touchbtn_bg } from "../../utills/style";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAddressCard, FaUser } from "react-icons/fa";
import { PiWalletFill } from "react-icons/pi";
import { GiWallet } from "react-icons/gi";
import { MdFamilyRestroom } from "react-icons/md";
import { IoDocuments } from "react-icons/io5";
import SubmitButton from "../../components/Buttons/SubmitButton";
import InputComponent from "../../components/InputComponent";
import DateComponent from "../../components/DateComponent";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
// import Loader from "../../components/loader/Loader";


const Application = () => {
  const [selected, setSelected] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  // const  [loader, setLoader] = useState(false);
  // const [data, setData] = useState([]);


  // useEffect(() => {
  //   const fetchData = async () => {
  //     setLoader(true); // Show loader
  //     try {
  //       // Simulate an API call
  //       const response = await fetch("/api/data"); // Replace with your API call
  //       const result = await response.json();
  //       setData(result);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     } finally {
  //       setLoader(false); // Hide loader after data is fetched
  //     }
  //   };

  //   fetchData();
  // }, [selected]);  


  const openTransferModal = () => {
    setModalType("transfer");
    setModalOpen(true);
  };

  const openRemovalModal = () => {
    setModalType("removal");
    setModalOpen(true);
  };
  const openSuretyModel = (rowData) => {
    setModalType("surety");
    setSelectedRowData(rowData);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalType(""); // Reset modal type when closing
  };


  const tabNames = [
    { id: 1, name: "All" },
    { id: 2, name: "Add" },
    { id: 1, name: "Transfer" },
    { id: 2, name: "Convert" },
    { id: 2, name: "Removed" },
    { id: 2, name: "Rejected" },
    { id: 1, name: "Surety" }
  ];

  const heading = [
    { id: 2, head: "ChitId" },
    // { id: 3, head: "Applicant Id" },
    { id: 4, head: "Name" },
    { id: 5, head: "Branch" },
    { id: 6, head: "CustomerType" },
    { id: 7, head: "CanvasserName" },
    { id: 8, head: "TransferStatus" },
  ];
  const suretyHeadings = [
    { id: 1, head: "Applicant ID" },
    { id: 2, head: "Created By" },
    { id: 3, head: "Final Level Status" },
    { id: 4, head: "First Level Status" },
    { id: 5, head: "Full Name" },
    { id: 6, head: "Member Name" },
    { id: 7, head: "S No" },
    { id: 8, head: "Surety ID" },
    { id: 9, head: "Surety Info" },
  ]
  const transferCreation = [
    { id: 1, head: "Lot No" },
    { id: 2, head: "Branch" },
    { id: 3, head: "Chit Id" },
    { id: 4, head: "Transfer at" },
    { id: 5, head: "Transfer by" },
    { id: 6, head: "Transfer On" },
    { id: 7, head: "Transfer To" },
    { id: 8, head: "Total Amount" },
    { id: 9, head: "Received Amount" },
    { id: 10, head: "Due Amount" },
    { id: 11, head: "Total Duration" },
    { id: 12, head: "Remaining Duration" },
  ];
  const removalCreation = [
    { id: 1, head: "Lot No" },
    { id: 2, head: "Branch" },
    { id: 3, head: "Chit Id" },
    { id: 4, head: "Name" },
    { id: 5, head: "Removal Date" },
    { id: 6, head: "Total Duration" },
    { id: 7, head: "Remaining Duration" },
    { id: 8, head: "Due Amount" },
  ];
const suretyDetailsList = [
  { applicant_id: "AP12345",
    created_by: "Admin",
    final_level_status: "Pending",
    first_level_status: "Approved",
    full_name: "John Doe",
    member_name: "Jane Doe",
    s_no: 1,
    surety_id: "SURETY001",
    surety_info: "House as Surety"},
    {
      applicant_id: "AP67890",
      created_by: "User123",
      final_level_status: "Approved",
      first_level_status: "Pending",
      full_name: "Alex Smith",
      member_name: "Sam Smith",
      s_no: 2,
      surety_id: "SURETY002",
      surety_info: "Car as Surety"
    },
    {
      applicant_id: "AP11223",
      created_by: "Officer007",
      final_level_status: "Approved",
      first_level_status: "Approved",
      full_name: "Chris Evans",
      member_name: "Rebecca Evans",
      s_no: 3,
      surety_id: "SURETY003",
      surety_info: "Bank Guarantee as Surety"
    },
    {
      applicant_id: "AP44556",
      created_by: "Clerk789",
      final_level_status: "Pending",
      first_level_status: "Approved",
      full_name: "Sophia Brown",
      member_name: "Henry Brown",
      s_no: 4,
      surety_id: "SURETY004",
      surety_info: "Gold as Surety"
    }
  ]
  const rows = [
    {
      lot_no: 1,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 2,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 3,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 4,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 5,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 6,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 7,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 8,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 9,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 10,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
    {
      lot_no: 11,
      chit_id: "20000/513/25",
      transfer_at: "-",
      transfer_by: "-",
      transfer_on: "-",
      transfer_to: "-",
      total_amount: "-",
      received_amount: "-",
      due_amount: "-",
      total_duration: "-",
      remaining_duration: "-",
    },
  ];
  console.log(selected);
  const [hoverIndex, setHoverIndex] = useState(null);
  const arr = [
    {
      icon: (
        <FaUser size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
      ),
      name: "personal_details",
    },
    {
      icon: (
        <FaAddressCard
          size={hoverIndex === 1 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "address_details & nominee_details",
    },

    {
      icon: (
        <GiWallet
          size={hoverIndex === 2 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "introducer & surety_details",
    },

    {
      icon: (
        <PiWalletFill
          size={hoverIndex === 3 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "surety_to_others",
    },
    {
      icon: (
        <MdFamilyRestroom
          size={hoverIndex === 4 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "family_chit_details",
    },
    {
      icon: (
        <IoDocuments
          size={hoverIndex === 5 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "document_details",
    },
  ];



  return (
    <div>
      {/* {loader &&  <Loader />} */}

      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Grid container spacing={2}>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TabComponent data={tabNames} setSelected={setSelected} />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <Box>
              {selected === 0 && (
                <TableComponent
                  heading={heading}
                  rows={rows}
                // selectedData={setSelectedSeries}
                />
              )}
              {selected === 1 && (
                <ApplicationForm
                  data={arr}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                />
              )}
              {selected === 2 && (
                <Box>
                  {/* <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <TouchButton
                      text={"Add"}
                      style={{ float: "right" }}
                      onClick={openTransferModal}
                    />
                  </Grid> */}
                  <Grid container spacing={2}>
                    <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                      <InputComponent isLabel label={"Search"} size={"small"} />
                    </Grid>
                    <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                      <DateComponent label={"From"} />
                    </Grid>
                    <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3}>
                      <TouchButton text={"Reset"} style />
                    </Grid>
                    <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3}>
                      <TouchButton
                        text={"Add"}
                        style={{ float: "right" }}
                        onClick={openTransferModal}
                        touchStyle={{
                          background: success, "& .css-6h10dy-MuiButtonBase-root-MuiButton-root:hover": {
                            background: '#32a852'
                          }
                        }}
                      />
                    </Grid>
                  </Grid>
                  <TableComponent
                    heading={transferCreation}
                    style={{ marginTop: 1 }}
                    rows={rows}
                  // selectedData={setSelectedSeries}
                  />
                </Box>
              )}
              {selected === 4 && (
                <Box>

                  <Grid container spacing={2}>
                    <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                      <InputComponent isLabel label={"Search"} size={"small"} />
                    </Grid>
                    <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
                      <DateComponent label={"From"} />
                    </Grid>
                    <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3}>
                      <TouchButton text={"Reset"} style />
                    </Grid>
                    <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3}>
                      <TouchButton
                        text={"Add"}
                        style={{ float: "right" }}
                        onClick={openRemovalModal}
                        touchStyle={{
                          background: success, "& .MuiButtonBase-root-MuiButton-root:hover": {
                            background: '#32a852',
                          }
                        }}
                      />
                    </Grid>
                  </Grid>
                  <TableComponent
                    heading={removalCreation}
                    rows={rows}
                    style={{ marginTop: 1 }}
                  // selectedData={setSelectedSeries}
                  />
                </Box>
              )}
              {selected === 6 && (
                <TableComponent 
                heading={suretyHeadings}
                style={{marginTop:1}}
                openModal
                selectedData={openSuretyModel}
                rows={suretyDetailsList}
                />
              )} 
            </Box>
          </Grid>
        </Grid>
      </Card>
      <ModalComponent
        open={modalOpen}
        selectedData={selectedRowData}
        onClose={closeModal}
        transferCretion={modalType === "transfer"}
        removalCretion={modalType === "removal"}
        seriesCretion ={modalType === "series"}
        suretyCreations={modalType === "surety"}
        title={
          modalType === "transfer"
            ? "Transfer Details"
            : modalType === "removal"
            ? "Removal Details"
            : modalType === "series"
            ? "Series Creation Details"
            : modalType === "surety"
            ? "Surety Details"
            : ""
        }
      />
    </div>
  );
};

export default Application;
