import { Box, Card, Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import TabComponent from "../../components/Tabs/TabComponent";
import { background_color, text_color } from "../../utills/style";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAddressCard, FaUser } from "react-icons/fa";
import { PiWalletFill } from "react-icons/pi";
import { GiWallet } from "react-icons/gi";
import { MdFamilyRestroom } from "react-icons/md";
import { IoDocuments } from "react-icons/io5";
const Application = () => {
  const [selected, setSelected] = useState(0);
  const tabNames = [
    { id: 1, name: "All" },
    { id: 2, name: "Add" },
    { id: 1, name: "Transfer" },
    { id: 2, name: "Convert" },
    { id: 2, name: "Removed" },
    { id: 2, name: "Rejected" },
  ];

  const heading = [
    { id: 1, head: "S No" },
    { id: 2, head: "Chit Id" },
    // { id: 3, head: "Applicant Id" },
    { id: 4, head: "Name" },
    { id: 5, head: "Branch" },
    { id: 6, head: "Customer Type" },
    { id: 7, head: "Canvasser Name" },
    { id: 8, head: "Transfer Status" },
  ];
  function createData(
    s_no,
    chit_id,
    // applicant_id,
    name,
    branch,
    customer_type,
    canvasser_name,
    transfer_status
  ) {
    return {
      s_no,
      chit_id,
      // applicant_id,
      name,
      branch,
      customer_type,
      canvasser_name,
      transfer_status
    };
  }

  const rows = [
    createData(1, "20000/513/25",  "Gopalakrishnan", "Mayiladurai", "New", "Ganeshan","No"),
    createData(2, "MC10L/2020/0001",  "Gowtham raj", "Chennai", "Existing", "Ganeshan","yes"),
    createData(3, "MC15L/2020/0001", "Kalai Mathi", "T-nager", "New","Ganeshan","No"),
    createData(4, "MC4L/2021/0001",  "Nijara","Kombakonam", "Existing", "Krishnaveni","Yes"),
    createData(5, "MC10L/2021/0001",  "Seenivasan", "Theni", "New", "Ganeshan","No"),
  ];
  console.log(selected);
  const [hoverIndex, setHoverIndex] = useState(null);
    const arr = [
      {
        icon: (
          <FaUser size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
        ),
        name:"personal_details"
      },
      {
        icon: (
          <FaAddressCard size={hoverIndex === 1 ? 25 : 20} color="rgb(228, 187, 109)" />
        ),
        name:'address_details'
      },
     
      {
        icon: (
          <GiWallet size={hoverIndex === 2 ? 25 : 20} color="rgb(228, 187, 109)" />
        ),
        name:"surety_details"
      },
      
      {
        icon: (
          <PiWalletFill size={hoverIndex === 3 ? 25 : 20} color="rgb(228, 187, 109)" />
        ),
        name:"surety_to_others"
      },
      {
        icon: (
          <MdFamilyRestroom size={hoverIndex === 4 ? 25 : 20} color="rgb(228, 187, 109)" />
        ),
        name:"family_chit_details"
      },
      {
        icon: (
          <IoDocuments size={hoverIndex === 5 ? 25 : 20} color="rgb(228, 187, 109)" />
        ),
        name:"document_details"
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
              {selected===1&&(
               
                <ApplicationForm data={arr} hoverIndex={hoverIndex} setHoverIndex={setHoverIndex}/>
              )}
            </Box>
          </Grid>
        </Grid>
      </Card>
    </div>
  );
};

export default Application;
