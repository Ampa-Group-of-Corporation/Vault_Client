import { Box, Card, Dialog, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import Cookies from "universal-cookie";
import { instance } from "../utills/instance";
import { IoSettings } from "react-icons/io5";
import ChangePassword from "./ChangePassword";
import { useDispatch, useSelector } from "react-redux";
import { fetchDynamicResource } from "../redux/resourceSlice";
import Loader from "./loader/Loader";

const EmployeeProfile = () => {
  const currentDate = moment(new Date()).format("DD-MM-YYYY");
  const dispatch = useDispatch();
  const [day, month, year] = currentDate.split("-");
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

  const [open, setOpen] = useState(false);
  const [empList, setEmpList] = useState("");
  const loadingRedux = useSelector((state) => state.resource.loading);
  const handleClick = () => {
    setOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await dispatch(fetchDynamicResource({ resourceType: `getSelectedEmployee?emp_id=${empId}` }))
        setEmpList(response.payload.data);
      }catch (error) {
        console.log("error",error.message);
      }
    }
    fetchData();
  },[empId]);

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
          height: 490,
          width: "100%",
          overflow: "auto",
          "&::-webkit-scrollbar": {
            width: "1px",
          },
        }}
      >
        {!open ? (
          <Box
            sx={{
              borderRadius: "1px",
            }}
          >
            <Grid container spacing={2} sx={{ width: "100%" }} ml={0.1}>
              <Grid item xl={8} lg={8} md={8} sm={12} xs={12}>
                <h2
                  style={{
                    fontFamily: "garet",
                    fontWeight: "700",
                    color: "#ffff",
                    padding: 20,
                    lineHeight: "28.96%",
                    marginLeft: "6.1rem",
                  }}
                >
                  Employee Profile
                </h2>
              </Grid>
              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <div
                  style={{
                    background: "#D9D9D91C",
                    width: "120px",
                    height: "45px",
                    textAlign: "left",
                  }}
                ></div>
              </Grid>
              <Grid
                item
                xl={8}
                lg={8}
                md={8}
                sm={12}
                xs={12}
                sx={{ background: "#D9D9D91C" }}
                // p={1}
              >
                <div
                  style={{
                    borderRadius: "70%",
                    width: "200px",
                    // height: '10px',
                    boxShadow: "2px 2px 2px",
                    margin: 15,
                    marginLeft: "7rem",
                  }}
                >
                  <img
                    src={empList?.personal_photo}
                    alt="Avatar"
                    style={{
                      width: "100%",
                      height: "200px",
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </Grid>
              <Grid
                item
                xl={4}
                lg={4}
                md={4}
                sm={12}
                xs={12}
                sx={{ background: "#D9D9D91C" }}
              >
                <div style={{ marginLeft: -30 }}>
                  <div
                    style={{ display: "flex", justifyContent: "space-around" }}
                  >
                    <h2
                      style={{
                        color: "#ffff",
                        fontFamily: "garet",
                        fontWeight: "400",
                        fontSize: 20,
                        lineHeight: 2,
                        marginLeft: 80,
                      }}
                    >{`${months[new Date().getMonth() + 1]},${day}`}</h2>
                    <div>
                      <IoSettings
                        size={25}
                        cursor="pointer"
                        color="#fff"
                        onClick={handleClick}
                      />
                    </div>
                  </div>
                  <Grid
                    container
                    style={{
                      color: "#E4BB6D",
                      padding: "16px",
                      borderRadius: "8px",
                      textAlign: "center",
                    }}
                  >
                    <Grid item xs={12} style={{ marginBottom: "8px" }}>
                      <h2
                        style={{
                          fontFamily: "garet",
                          fontWeight: "800",
                          fontSize: "20px",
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
                          : "N/A"}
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
                        {empList?.emp_id || "N/A"}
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
                        {empList?.ref_code || "N/A"}
                      </h2>
                    </Grid>
                  </Grid>
                </div>
              </Grid>
              <Grid item xl={8} lg={8} md={8} sm={12} xs={12}>
                <div
                  style={{
                    marginTop: 16,
                    backgroundColor: "transparent",
                    width: "60%",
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
                            padding: "8px",
                            textAlign: "left",
                            fontWeight: "bold",
                          }}
                        ></th>
                        <th
                          style={{
                            padding: "8px",
                            textAlign: "left",
                            fontWeight: "bold",
                          }}
                        ></th>
                        <th
                          style={{
                            padding: "8px",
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
                            ? moment(empList.date_of_joining).format(
                                "DD-MM-YYYY"
                              )
                            : "N/A",
                          example: ":",
                        },
                        {
                          label: "Branch",
                          value: empList?.branch || "N/A",
                          example: ":",
                        },
                        {
                          label: "Department",
                          value: empList?.department || "N/A",
                          example: ":",
                        },
                        {
                          label: "Designation",
                          value: empList?.designation || "N/A",
                          example: ":",
                        },
                        {
                          label: "Email Id",
                          value: empList?.email || "N/A",
                          example: ":",
                        },
                        {
                          label: "Contact No",
                          value: empList?.mobile_no || "N/A",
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
                      ].map((row, index) => (
                        <tr key={index}>
                          <td
                            style={{
                              padding: "8px",
                              fontSize: "15px",
                              fontFamily: "garet",
                            }}
                          >
                            {row.label}
                          </td>
                          <td
                            style={{
                              padding: "8px",
                              fontSize: "15px",
                              fontFamily: "garet",
                            }}
                          >
                            {row.example}
                          </td>
                          <td
                            style={{
                              padding: "8px",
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
                                      word.slice(1)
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

              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <div
                  style={{
                    background: "#D9D9D91C",
                    width: "120px",
                    height: "182px",
                  }}
                >
                  <h2
                    style={{
                      color: "#FBF9F9",
                      fontWeight: "400",
                      lineHeight: "23.17px",
                      fontFamily: "cambria",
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
                      fontWeight: "400",
                      lineHeight: "21.72px",
                      fontFamily: "cambria",
                      padding: 6,
                      margin: 3,
                      textAlign: "center",
                    }}
                  >
                    {empList?.ref_amt}
                  </h2>
                  <hr style={{ color: "#E4BB6D" }} />
                  <h2
                    style={{
                      color: "#FBF9F9",
                      fontSize: 15,
                      fontWeight: "400",
                      lineHeight: "23.17px",
                      fontFamily: "cambria",
                      padding: 4,
                      margin: 1,
                      textAlign: "center",
                    }}
                  >
                    Application Count
                  </h2>
                  <h2
                    style={{
                      color: "#E4BB6D",
                      fontSize: 24,
                      fontWeight: "400",
                      lineHeight: "21.72px",
                      fontFamily: "cambria",
                      padding: 3,
                      margin: 1,
                      textAlign: "center",
                    }}
                  >
                    {empList?.id}
                  </h2>
                </div>
              </Grid>
            </Grid>
          </Box>
        ) : (
          <div>
            <ChangePassword
              reset={() => setOpen(false)}
              selectedData={empList}
            />
          </div>
        )}
      </Card>
    </div>
  );
};

export default EmployeeProfile;
