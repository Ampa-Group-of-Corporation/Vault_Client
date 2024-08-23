import { Box, Card, Grid, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import SideBarTab from "./SideBarTab";
import { FaUser } from "react-icons/fa";
import InputComponent from "./InputComponent";
import DropDown from "./DropDown";
import SubmitButton from "./Buttons/SubmitButton";
import FileUpload from "./FileUpload";
import UploadComponent from "./UploadComponent";
import FileUploadGrid from "./FileUpload";
import DynamicDatePicker from "./DateComponent";
import ChangePassword from "./ChangePassword";

const ApplicationForm = ({ data, hoverIndex, setHoverIndex }) => {
  //   const [hoverIndex, setHoverIndex] = useState(null);
  const [selected, setSelected] = useState("");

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

  const PersonalDetails = () => {
    return (
      <>
        {selected === "personal_details" && (
          <Box>
            <h1
              style={{
                fontFamily: "Cambria",
                color: "#daceb8",
                fontSize: 20,
                marginLeft: 15,
              }}
            >
              Personal Info
            </h1>
            <Grid container spacing={2} p={2}>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Full Name"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Father's Name"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Partner Name"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Email"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Aadhar Card"}
                  isLabel
                  size={"small"}
                  adhar
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                {/* <InputComponent
                  label={"Date"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                /> */}
                <DynamicDatePicker
                  dateLabel={"Date"}
                  DateStyle={{ background: "rgba(255,255,255,0.07)" }}
                  placement={"bottomLeft"}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Branch"}
                  isSearch
                  data={branch}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Salutation"}
                  data={salutation}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Gender"}
                  data={gender}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Marital status"}
                  data={maritalStatus}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <SubmitButton text={"Prev"} />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <Box sx={{ float: "right" }}>
                  <SubmitButton text={"Next"} />
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </>
    );
  };
  const AddressDetails = () => {
    return (
      <>
        {selected === "address_details" && (
          <Box>
            <h1
              style={{
                fontFamily: "Cambria",
                color: "#daceb8",
                fontSize: 20,
                marginLeft: 10,
              }}
            >
              Address Details
            </h1>
            <Grid container spacing={2} pt={2} pl={1}>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12} mt={1}>
                <DropDown
                  isLabel
                  label={"Address Type"}
                  isSearch
                  data={branch}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12} mt={1}>
                <InputComponent
                  label={"State"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    // marginTop: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"City"}
                  isSearch
                  data={branch}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Country"}
                  isSearch
                  data={branch}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Pincode"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Mobile No"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Alternative No"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Door No/Street/Locality"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <SubmitButton text={"Prev"} />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <Box sx={{ float: "right" }}>
                  <SubmitButton text={"Next"} />
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </>
    );
  };
  const RolesRights = () => {
    return (
      <>
        {selected === "roles_rights" && (
          <Box>
            <h1
              style={{
                fontFamily: "Cambria",
                color: "#daceb8",
                fontSize: 20,
                marginLeft: 10,
              }}
            >
              Roles & Rights
            </h1>
            <Grid container spacing={2} pt={2} pl={1}>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Role"}
                  isSearch
                  data={branch}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  label={"Date of Joining"}
                  isLabel
                  size={"small"}
                  labelStyle={{
                    // margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Department"}
                  isSearch
                  data={branch}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Designation"}
                  isSearch
                  data={branch}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Rights"}
                  isSearch
                  data={branch}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Reporting To"}
                  isSearch
                  data={branch}
                  DropDownStyle={{
                    //  margin: 5,
                    color: "rgb(228, 187, 109)",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <SubmitButton text={"Prev"} />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                <Box sx={{ float: "right" }}>
                  <SubmitButton text={"Next"} />
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </>
    );
  };
  const DocumentDetails = () => {
    const arr = [
      "Personal Photo",
      "Aadhar Card",
      "PAN Card",
      "Bank Passbook",
      "Signature",
      "Driving License",
      "Voter ID",
      "Smart Card",
    ];
    return (
      <>
        {selected === "documents_details" && (
          <div>
            <Box>
              <h1
                style={{
                  fontFamily: "Cambria",
                  color: "#daceb8",
                  fontSize: 20,
                  marginLeft: 15,
                }}
              >
                Document Details
              </h1>
              <Grid container spacing={3} pt={2} pl={1}>
                <Box>
                  <FileUploadGrid label={arr} fieldLength={8} />
                </Box>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={6} ml={8}>
                  <Box sx={{ float: "right" }}>
                    <SubmitButton text={"Submit"} />
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </div>
        )}
      </>
    );
  };
  const Settings = () => {
    return (
      <>
        {selected === "settings" && (
          <div>
            <Box>
              <h1
                style={{
                  fontFamily: "Cambria",
                  color: "#daceb8",
                  fontSize: 20,
                  // marginLeft: 15,
                  textAlign: "center",
                }}
              >
                Change Password
              </h1>
              <ChangePassword />
              {/* <Card style={styles.mainCard}>
                <Grid container spacing={2} p={2}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Old Password"}
                      isLabel
                      size={"small"}
                      labelStyle={{
                        margin: 5,
                        color: "rgb(228, 187, 109)",
                        fontSize: 16,
                        fontWeight: 700,
                      }}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"New Password"}
                      isLabel
                      size={"small"}
                      labelStyle={{
                        margin: 5,
                        color: "rgb(228, 187, 109)",
                        fontSize: 16,
                        fontWeight: 700,
                      }}
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <SubmitButton text={"Close"} />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <SubmitButton text={"Save"} />
                  </Grid>
                </Grid>
                <Grid container spacing={3} p={2}>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Change Mobile NO"}
                      isLabel
                      size={"small"}
                      labelStyle={{
                        margin: 5,
                        color: "rgb(228, 187, 109)",
                        fontSize: 16,
                        fontWeight: 700,
                      }}
                    />
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12} mt={1}>
                      <SubmitButton
                        text={"Update Mobile Number"}
                        buttonStyle={{ width: "30vh" }}
                      />
                    </Grid>
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      label={"Change Email ID"}
                      isLabel
                      size={"small"}
                      labelStyle={{
                        margin: 5,
                        color: "rgb(228, 187, 109)",
                        fontSize: 16,
                        fontWeight: 700,
                      }}
                    />
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12} mt={1}>
                      <SubmitButton
                        text={"Update Email ID"}
                        buttonStyle={{ width: "25vh" }}
                      />
                    </Grid>
                  </Grid>
                </Grid>
              </Card> */}
            </Box>
          </div>
        )}
      </>
    );
  };
  return (
    <Box sx={{ padding: "10px", width: "100%" }}>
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
                <PersonalDetails />
                <AddressDetails />
                <RolesRights />
                <DocumentDetails />
                <Settings />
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
    </Box>
  );
};

const styles = {
  mainCard: {
    backgroundColor: "rgba(255, 255, 255, 0.13)",
    backdropFilter: "blur(10px)",
    transition:
      "opacity 289ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, transform 192ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
    margin: "1vh",
  },
};

export default ApplicationForm;
