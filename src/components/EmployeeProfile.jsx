import { Box, Card, Dialog, Grid, useTheme } from "@mui/material";
import React, { useEffect, useState } from "react";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import Cookies from "universal-cookie";
import { useDispatch, useSelector } from "react-redux";
import { fetchDynamicResource } from "../redux/resourceSlice";
import Loader from "./loader/Loader";
import DefaultProfileImage from "../components/assets/profileIcon.jpg";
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
          }),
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

  const formatValue = (value) => {
    if (typeof value === "string") {
      return value
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    }
    return value;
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
          minHeight: "100vh",
          width: "100%",
          overflow: "auto",
          "&::-webkit-scrollbar": {
            width: "1px",
          },
        }}
      >
        <Box>
          <Grid container spacing={0} sx={{ width: "100%" }}>
            <Grid item xl={8} lg={8} md={8} sm={12} xs={12} />
            <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
              <div
                style={{
                  background: isMobile ? "none" : "#D9D9D91C",
                  width: "150px",
                  height: "15vh",
                }}
              />
            </Grid>

            <Grid
              item
              xl={8}
              lg={8}
              md={8}
              sm={6}
              xs={6}
              sx={{
                background: "#D9D9D91C",
                display: "flex",
                alignItems: "center",
                justifyContent: isMobile ? "center" : "flex-start",
                padding: isMobile ? "16px 8px" : "0",
              }}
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
                    height: "100px",
                    width: "100px",
                    margin: "8px auto",
                    marginLeft: "auto",
                  },
                  [theme.breakpoints.between(540, 768)]: {
                    height: "130px",
                    width: "130px",
                    margin: "12px",
                    marginLeft: "1rem",
                  },
                }}
              >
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
              sx={{
                background: "#D9D9D91C",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: isMobile ? "8px 4px" : "0",
              }}
            >
              <h2
                style={{
                  color: "#ffff",
                  fontFamily: "garet",
                  fontWeight: "400",
                  fontSize: isMobile ? 14 : 20,
                  lineHeight: 2,
                  marginLeft: isMobile ? "8px" : "38px",
                  marginTop: 0,
                  marginBottom: 0,
                }}
              >
                {`${day}, ${months[parseInt(month)]}, ${year}`}
              </h2>

              <Grid
                container
                style={{
                  color: "#E4BB6D",
                  padding: isMobile ? "4px 8px" : "16px",
                  borderRadius: "8px",
                  marginLeft: isMobile ? 0 : -40,
                }}
              >
                <Grid item xs={12} style={{ marginBottom: "4px" }}>
                  <h2
                    style={{
                      fontFamily: "Cambria",
                      fontWeight: "800",
                      fontSize: isMobile ? "18px" : "30px",
                      lineHeight: "1.4",
                      margin: "0",
                      wordBreak: "break-word",
                    }}
                  >
                    {empList?.full_name
                      ? empList.full_name
                          .split("_")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1),
                          )
                          .join(" ")
                      : ""}
                  </h2>
                </Grid>

                <Grid item xs={12} style={{ marginBottom: "4px" }}>
                  <h2
                    style={{
                      fontFamily: "garet",
                      fontWeight: "400",
                      fontSize: isMobile ? "12px" : "18px",
                      lineHeight: "1.6",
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
                      fontSize: isMobile ? "12px" : "18px",
                      lineHeight: "1.6",
                      margin: "0",
                    }}
                  >
                    Emp Code: {empList?.ref_code?.split("_").pop()}
                  </h2>
                </Grid>
              </Grid>
            </Grid>

            <Grid
              item
              xl={8}
              lg={8}
              md={8}
              sm={12}
              xs={12}
              sx={{ paddingTop: "16px !important" }}
            >
              <div
                style={{
                  marginTop: 8,
                  backgroundColor: "transparent",
                  width: isMobile ? "100%" : "53%",
                  marginLeft: isMobile ? 0 : "6rem",
                  padding: isMobile ? "0 12px" : 0,
                  boxSizing: "border-box",
                }}
              >
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    color: "#fff",
                    tableLayout: "fixed",
                  }}
                >
                  <colgroup>
                    <col style={{ width: isMobile ? "42%" : "38%" }} />
                    <col style={{ width: "8%" }} />
                    <col style={{ width: isMobile ? "50%" : "54%" }} />
                  </colgroup>
                  <tbody>
                    {[
                      {
                        label: "Joining Date",
                        value: empList?.date_of_joining
                          ? moment(empList.date_of_joining).format("DD-MM-YYYY")
                          : "-",
                      },
                      {
                        label: "Branch",
                        value: empList?.branch || "-",
                      },
                      {
                        label: "Department",
                        value: empList?.department || "-",
                      },
                      // {
                      //   label: "Designation",
                      //   value: empList?.designation || "-",
                      // },
                      {
                        label: "Email Id",
                        value: empList?.email || "-",
                      },
                      {
                        label: "Contact No",
                        value: empList?.mobile_no || "-",
                      },
                      {
                        label: "Actions",
                        value: (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                            }}
                          >
                            <FaFileDownload
                              size={isMobile ? 16 : 20}
                              cursor="pointer"
                              color="#E4BB6D"
                              onClick={handleDownload}
                            />
                            <span>View Documents</span>
                          </div>
                        ),
                      },

                      {
                        label: "Share point",
                        value: empList?.ref_amt || "0",
                        example: ":",
                        responsive: true,
                      },
                      {
                        label: "Application Count",
                        value: empList?.applicant_count || "0",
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
                                    word.charAt(0).toUpperCase() +
                                    word.slice(1),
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

            {!isMobile && (
              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <div
                  style={{
                    background: "#D9D9D91C",
                    width: "150px",
                    height: "45vh",
                    marginTop: "16px",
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
                    {empList?.ref_amt || "0"}
                  </h2>
                  <hr style={{ color: "#E4BB6D", marginTop: "0px" }} />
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
                    {empList?.applicant_count || "0"}
                  </h2>
                </div>
              </Grid>
            )}
          </Grid>
        </Box>
      </Card>
    </div>
  );
};

export default EmployeeProfile;
