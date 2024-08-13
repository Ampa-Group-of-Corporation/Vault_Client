import { Box, Card, Grid, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import SideBarTab from "./SideBarTab";
import { FaUser } from "react-icons/fa";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";

const ApplicationForm = ({ data, hoverIndex, setHoverIndex }) => {
  //   const [hoverIndex, setHoverIndex] = useState(null);
  const [selected, setSelected] = useState("");
  //   const arr = [
  //     {
  //       icon: (
  //         <FaUser size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
  //       ),
  //       name:"personal_details"
  //     },
  //     {
  //       icon: (
  //         <FaUser size={hoverIndex === 1 ? 25 : 20} color="rgb(228, 187, 109)" />
  //       ),
  //       name:'address_details'
  //     },
  //     {
  //       icon: (
  //         <FaUser size={hoverIndex === 2 ? 25 : 20} color="rgb(228, 187, 109)" />
  //       ),
  //       name:'roles_rights'
  //     },
  //     {
  //       icon: (
  //         <FaUser size={hoverIndex === 2 ? 25 : 20} color="rgb(228, 187, 109)" />
  //       ),
  //       name:"documents_details"
  //     },
  //     {
  //       icon: (
  //         <FaUser size={hoverIndex === 3 ? 25 : 20} color="rgb(228, 187, 109)" />
  //       ),
  //       name:"settings"
  //     },
  //   ];
  console.log("checking...", selected);
  const salutation = [
    { id: 1, name: "Mr" },
    { id: 2, name: "Mrs" },
    { id: 3, name: "Ms" },
  ];
  const gender = [
    { id: 1, name: "Male" },
    { id: 2, name: "Female" },
    { id: 3, name: "Others" },
  ];
  const maritalStatus = [
    { id: 1, name: "Single" },
    { id: 2, name: "Married" },
  ];
  const branch = [
    { id: 1, name: "Mayiladurai" },
    { id: 2, name: "Chennai" },
    { id: 3, name: "Pondicherry" },
    { id: 4, name: "Kombakonam" },
    { id: 5, name: "Tanjavur" },
    { id: 6, name: "T-nager" },
    { id: 7, name: "Sivakasi" },
    { id: 8, name: "Karaikudi" },
    { id: 9, name: "Madurai" },
    { id: 10, name: "Thirunelveli" },
   
  ];
  return (
    <Box sx={{ padding: "10px", width: "100%" }}>
      {/* <Typography variant="h6" sx={{ padding: "20px" }}>
              Personal details
            </Typography> */}
      <Grid container spacing={2}>
        <Grid
          item
          xl={2}
          lg={2}
          md={2}
          sm={12}
          xs={12}
          sx={{
            display: {
              sm: "none",
              xs: "none",
              md: "block",
              lg: "block",
              xl: "block",
            },
          }}
        />
        <Grid item xl={6} lg={8} md={8} sm={12} xs={12}>
          <Card sx={{ background: "rgba(255, 255, 255, 0.13)" }}>
            <Grid container spacing={2} p={2}>
              <Grid
                item
                xl={2}
                lg={1}
                md={1}
                sm={12}
                xs={12}
                sx={{
                  display: { xs: "none", sm: "none", md: "block" },
                  background: {
                    xl: "transparent",
                    lg: "transparent",
                    md: "transparent",
                  },
                }}
              />
              <Grid
                item
                xl={2}
                lg={2}
                md={2}
                sm={12}
                xs={12}
                sx={{ display: { xs: "none", sm: "none", md: "block" } }}
              >
                <SideBarTab
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  tabs={data}
                  setSelectedtab={setSelected}
                />
              </Grid>
              <Grid item xl={6} lg={8} md={8} sm={12} xs={12}>
                {/* <TextField size ="small" fullWidth/> */}

                {selected === "personal_details" && (
                  <Grid container spacing={2} pt={8}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"Full Name"}
                        isLabel
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"Father's Name"}
                        isLabel
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"Partner Name"}
                        isLabel
                        size={"small"}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent label={"Email"} isLabel size={"small"} />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        label={"Aadhar Card"}
                        isLabel
                        size={"small"}
                        adhar
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent label={"Date"} isLabel size={"small"} />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown isLabel label={"Branch"} isSearch data={branch}/>
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        label={"Salutation"}
                        data={salutation}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown isLabel label={"Gender"} data={gender} />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown isLabel label={"Marital status"} data={maritalStatus}/>
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                     <SubmitButton text={"Prev"}/>
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={6} xs={6} >
                      <Box sx={{float:'right'}}>
                          
                   <SubmitButton text={"Next"}/>
                          </Box>
                    </Grid>
                  </Grid>
                )}
              </Grid>
              <Grid
                item
                xl={2}
                lg={1}
                md={2}
                sm={12}
                xs={12}
                sx={{ display: { xs: "none", sm: "none", md: "block" } }}
              />
            </Grid>
          </Card>
        </Grid>
        <Grid
          item
          xl={2}
          lg={2}
          md={2}
          sm={12}
          xs={12}
          sx={{
            display: {
              sm: "none",
              xs: "none",
              md: "block",
              lg: "block",
              xl: "block",
            },
          }}
        />
      </Grid>
      {/* <Card sx={{ background: "rgba(255, 255, 255, 0.13)" }}>
        <Grid container spacing={2}>
          <Grid
            item
            xl={2}
            lg={1}
            md={1}
            sm={12}
            xs={12}
            sx={{
              display: { xs: "none", sm: "none", md: "block" },
              background: {
                xl: "transparent",
                lg: "transparent",
                md: "transparent",
              },
            }}
          />
          <Grid
            item
            xl={2}
            lg={2}
            md={2}
            sm={12}
            xs={12}
            sx={{ display: { xs: "none", sm: "none", md: "block" } }}
          >
            <SideBarTab
              hoverIndex={hoverIndex}
              setHoverIndex={setHoverIndex}
              tabs={data}
              setSelectedtab={setSelected}
            />
          </Grid>
          <Grid item xl={6} lg={8} md={8} sm={12} xs={12}>
         
            <Typography variant="h6" sx={{ paddingTop: "20px" }}>
              Personal details
            </Typography>

            {selected === "personal_details" && (
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"First Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"last Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"First Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"last Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent label={"First Name"} isLabel size={"small"} />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown isLabel label={"Chit Id"} isSearch />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
             
                  <DropDown isLabel label={"Chit Id"} isSearch />
                </Grid>
              </Grid>
            )}
          </Grid>
          <Grid
            item
            xl={2}
            lg={1}
            md={1}
            sm={12}
            xs={12}
            sx={{ display: { xs: "none", sm: "none", md: "block" } }}
          />
        </Grid>
      </Card> */}
    </Box>
  );
};

export default ApplicationForm;
