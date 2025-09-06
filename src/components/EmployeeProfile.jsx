import { Box, Card, Dialog, Grid, useTheme } from "@mui/material";
import React, { useEffect, useState } from "react";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import Cookies from "universal-cookie";
import { useDispatch, useSelector } from "react-redux";
import { fetchDynamicResource } from "../redux/resourceSlice";
import Loader from "./loader/Loader";
import DefaultProfileImage from "../components/assets/profileIcon.jpg"
import FallbackAvatar from "./FallBackAvatar";

const EmployeeProfile = () => {
  const currentDate = moment(new Date()).format("DD-MM-YYYY");
  const dispatch = useDispatch();
  const [day, month, year] = currentDate.split("-");
  const theme = useTheme();
  const months = {
    1: "Jan",
    2: "Feb",
    3: "Mar",
    4: "Apr",
    5: "May",
    6: "Jun",
    7: "Jul",
    8: "Aug",
    9: "Sep",
    10: "Oct",
    11: "Nov",
    12: "Dec",
  };

  const cookies = new Cookies();
  const empId = cookies.get("emp_id");
  const [empList, setEmpList] = useState("");
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await dispatch(
          fetchDynamicResource({
            resourceType: `getSelectedEmployee?emp_id=${empId}`,
          })
        );

        setEmpList(response.payload.data);
      } catch (error) {
        console.log("error", error.message);
      }
    };

    fetchData();
  }, [empId]);

  const files = [
    "aadhar_card",
    "bank_passbook",
    "driving_license",
    "pan_card",
    "personal_photo",
    "signature",
    "smart_card",
    "voter_id",
  ];

  const fileUrls = files.reduce((result, key) => {
    if (empList?.[key]) {
      result.push({ key, url: empList[key] });
    }

    return result;
  }, []);

  const handleDownload = async () => {
    if (fileUrls.length === 0) {
      console.warn("No files available for download.");
      return;
    }

    for (const { url, key } of fileUrls) {
      try {
        const response = await fetch(url, { method: "GET" });
        if (!response.ok) {
          console.error(`Failed to fetch file for key: ${key}`);
          continue;
        }

        const contentType = response.headers.get("Content-Type");
        const blob = await response.blob();
        const fileExtension = contentType?.split("/")[1] || "file";
        const fileName = `${key}.${fileExtension}`;
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (error) {
        console.error(`Error downloading ${key}: ${error.message}`);
      }
    }
  };

  if (loadingRedux) {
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

  return (
    <div>
      <Card
        sx={{
          background: "#04195EFA",
          height: "100vh",
          width: "100%",
          // marginLeft:"55px",
          overflow: "auto",
          "&::-webkit-scrollbar": {
            width: "1px",
          },
          "@media (max-width: 768px)": {
            overflowY: "auto",
          },
          // "@media (min-width: 1366px)": {
          //   minHeight: "600px",
          // },
          // "@media (min-width: 1920px)": {
          //   minHeight: "860px",
          //   margin: "auto",
          // },
          // "@media (min-width: 2560px)": {
          //   minHeight: "900px",
          // },
        }}
      >
        <Box
          sx={{
            borderRadius: "1px",
          }}
        >
          <Grid container spacing={2} sx={{ width: "100%" }} ml={0.1}>
            <Grid item xl={8} lg={8} md={8} sm={12} xs={12}></Grid>
            <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
              <div
                style={{
                  background: isMobile ? "none" : "#D9D9D91C",
                  width: "150px",
                  height: "15vh",
                  textAlign: "left",
                }}
              ></div>
            </Grid>

            <Grid
              item
              xl={8}
              lg={8}
              md={8}
              sm={6}
              xs={6}
              sx={{ background: "#D9D9D91C" }}

              // p={1}
            >
              <Box
                sx={{
                  borderRadius: "70%",
                  height: "200px",
                  width: "200px",
                  boxShadow: "2px 2px 2px",
                  margin: 2,
                  marginLeft: "8rem",
                  [theme.breakpoints.down(540)]: {
                    height: "140px",
                    width: "140px",
                    margin: "16px",
                    marginLeft: "0rem",
                  },
                }}
              >
                {/* <img
                  src={empList?.personal_photo}
                  alt="Avatar"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                /> */}
                <FallbackAvatar 
                 src={empList?.personal_photo}
                 size={"100%"}
                 DefaultProfileImage={DefaultProfileImage}
                />
              </Box>
            </Grid>

            <Grid
              item
              xl={4}
              lg={4}
              md={4}
              sm={6}
              xs={6}
              sx={{ background: "#D9D9D91C" }}
            >
              <h2
                style={{
                  color: "#ffff",
                  fontFamily: "garet",
                  fontWeight: "400",
                  fontSize: 20,
                  lineHeight: 2,
                  marginLeft: "38px",
                }}
              >
                {`${day}, ${months[parseInt(month)]}, ${year}`}
              </h2>

              <Grid
                container
                style={{
                  color: "#E4BB6D",
                  padding: "16px",
                  borderRadius: "8px",
                  // textAlign: "left",
                  marginLeft: -40,
                }}
              >
                <Grid item xs={12} style={{ marginBottom: "8px" }}>
                  <h2
                    style={{
                      fontFamily: "cambria",
                      fontWeight: "800",
                      fontSize: "30px",
                      lineHeight: "2",
                      margin: "0",
                    }}
                  >
                    {empList?.full_name
                      ? empList.full_name
                          .split("_")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1)
                          )
                          .join(" ")
                      : ""}
                  </h2>
                </Grid>

                <Grid item xs={12} style={{ marginBottom: "8px" }}>
                  <h2
                    style={{
                      fontFamily: "garet",
                      fontWeight: "400",
                      fontSize: "18px",
                      lineHeight: "2",
                      margin: "0",
                    }}
                  >
                    Emp ID: {empList?.emp_id?.split("_").pop()}
                  </h2>
                </Grid>

                <Grid item xs={12}>
                  <h2
                    style={{
                      fontFamily: "garet",
                      fontWeight: "400",
                      fontSize: "18px",
                      lineHeight: "2",
                      margin: "0",
                    }}
                  >
                    Emp Code: {empList?.ref_code?.split("_").pop()}
                  </h2>
                </Grid>
              </Grid>
            </Grid>

            <Grid item xl={8} lg={8} md={8} sm={12} xs={12}>
              <div
                style={{
                  marginTop: 1,
                  backgroundColor: "transparent",
                  width: "53%",
                  marginLeft: "6rem",
                }}
              >
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    color: "#fff",
                  }}
                >
                  <thead>
                    <tr>
                      <th
                        style={{
                          padding: "1px",
                          textAlign: "left",
                          fontWeight: "bold",
                        }}
                      ></th>
                      <th
                        style={{
                          // padding: "1px",
                          textAlign: "left",
                          fontWeight: "bold",
                        }}
                      ></th>
                      <th
                        style={{
                          // padding: "1px",
                          textAlign: "left",
                          fontWeight: "bold",
                        }}
                      ></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        label: "Joining Date",
                        value: empList?.date_of_joining
                          ? moment(empList.date_of_joining).utc().format("DD-MM-YYYY")
                          : "-",
                        example: ":",
                      },
                      {
                        label: "Branch",
                        value: empList?.branch || "-",
                        example: ":",
                      },
                      {
                        label: "Department",
                        value: empList?.department || "-",
                        example: ":",
                      },
                      {
                        label: "Designation",
                        value: empList?.designation || "-",
                        example: ":",
                      },
                      {
                        label: "Email Id",
                        value: empList?.email || "-",
                        example: ":",
                      },
                      {
                        label: "Contact No",
                        value: empList?.mobile_no || "-",
                        example: ":",
                      },
                      {
                        label: "Actions",
                        value: (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                            }}
                          >
                            <FaFileDownload
                              size={20}
                              cursor="pointer"
                              color="#fff"
                              onClick={handleDownload}
                            />
                            <span>View Documents</span>
                          </div>
                        ),
                        example: ":",
                      },
                      {
                        label: "Share point",
                        value: empList?.ref_amt || "-",
                        example: ":",
                        responsive: true,
                      },
                      {
                        label: "Application Count",
                        value: empList?.id || "-",
                        example: ":",
                        responsive: true,
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        style={{
                          display: row.responsive
                            ? isMobile
                              ? "table-row"
                              : "none"
                            : "table-row",
                        }}
                      >
                        <td
                          style={{
                            padding: "5px",
                            fontSize: "15px",
                            fontFamily: "garet",
                            marginLeft: "30px",
                          }}
                        >
                          {row.label}
                        </td>
                        <td
                          style={{
                            padding: "1px",
                            fontSize: "15px",
                            fontFamily: "garet",
                          }}
                        >
                          {row.example}
                        </td>
                        <td
                          style={{
                            padding: "3px",
                            fontSize: "15px",
                            fontFamily: "garet",
                          }}
                        >
                          {typeof row.value === "string"
                            ? row.value
                                .split("_")
                                .map(
                                  (word) =>
                                    word.charAt(0).toUpperCase() + word.slice(1)
                                )
                                .join(" ")
                            : row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Grid>
            {!isMobile ? (
              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <div
                  style={{
                    background: isMobile ? "none" : "#D9D9D91C",
                    width: "150px",
                    height: "50vh",
                  }}
                >
                  <h2
                    style={{
                      color: "#FBF9F9",
                      fontWeight: "800",
                      lineHeight: "30px",
                      fontFamily: "garet",
                      padding: 12,
                      margin: 2,
                      textAlign: "center",
                      marginTop: "-16px",
                    }}
                  >
                    Share point
                  </h2>
                  <h2
                    style={{
                      color: "#E4BB6D",
                      fontSize: 24,
                      fontWeight: "800",
                      lineHeight: "21.72px",
                      fontFamily: "garet",
                      padding: 6,
                      margin: 3,
                      textAlign: "center",
                    }}
                  >
                    {empList?.ref_amt}
                  </h2>
                  <hr
                    style={{
                      color: "#E4BB6D",
                      marginTop: "0px",
                      display: isMobile ? "none" : "block",
                    }}
                  />
                  <h2
                    style={{
                      color: "#FBF9F9",
                      fontSize: 15,
                      fontWeight: "800",
                      lineHeight: "23.17px",
                      fontFamily: "garet",
                      padding: 12,
                      marginTop: 10,
                      textAlign: "center",
                    }}
                  >
                    Application Count
                  </h2>
                  <h2
                    style={{
                      color: "#E4BB6D",
                      fontSize: 24,
                      fontWeight: "800",
                      lineHeight: "21.72px",
                      fontFamily: "garet",
                      padding: 12,
                      margin: 1,
                      textAlign: "center",
                    }}
                  >
                    {empList?.id}
                  </h2>
                </div>
              </Grid>
            ) : null}
          </Grid>
        </Box>
      </Card>
    </div>
  );
};

export default EmployeeProfile;
