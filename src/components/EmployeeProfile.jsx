import { Box, Card, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import Cookies from "universal-cookie";
import { instance } from "../utills/instance";
import { IoSettings } from "react-icons/io5";
import ChangePassword from "./ChangePassword";

const EmployeeProfile = () => {
  const currentDate = moment(new Date()).format("DD-MM-YYYY");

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

  const handleClick = () => {
    setOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const selectedEmployee = async () => {
      try {
        const response = await instance.get(
          `getSelectedEmployee?emp_id=${empId}`,
          empList
        );
        console.log("Employee group created:", response.data);
        setEmpList(response.data);
      } catch (error) {
        console.error("Error in handling employee:", error.message);
      }
    };
    selectedEmployee();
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
                    borderRadius: 120,
                    width: "200px",
                    height: "200px",
                    boxShadow: "3px 3px 3px",
                    margin: 15,
                    marginLeft: "7rem",
                  }}
                >
                  <img
                    src={empList?.personal_photo}
                    alt="Avatar"
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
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
                  <div style={{ display: "flex", gap: "10px" }}>
                    <h2
                      style={{
                        display: "inline",
                        margin: 0,
                        fontFamily: "garet",
                        color: "#E4BB6D",
                        fontWeight: "800",
                        fontSize: 20,
                        lineHeight: 2,
                        textAlign: "center",
                        marginLeft: 10,
                      }}
                    >
                      {empList?.full_name}
                    </h2>
                  </div>
                  <div>
                    <h2
                      style={{
                        display: "inline",
                        margin: 0,
                        fontFamily: "garet",
                        color: "#E4BB6D",
                        fontWeight: "400",
                        fontSize: 18,
                        lineHeight: 2,
                        textAlign: "center",
                      }}
                    >
                      &nbsp;&nbsp;{empList?.emp_id}
                    </h2>
                  </div>
                  <div>
                    <h2
                      style={{
                        display: "inline",
                        margin: 0,
                        fontFamily: "garet",
                        color: "#E4BB6D",
                        fontWeight: "400",
                        fontSize: 18,
                        lineHeight: 2,
                        textAlign: "center",
                      }}
                    >
                      &nbsp;&nbsp;{empList?.ref_code}
                    </h2>
                  </div>
                </div>
              </Grid>
              <Grid item xl={8} lg={8} md={8} sm={12} xs={12}>
                <div
                  style={{
                    fontSize: 9,
                    fontFamily: "cambria",
                    fontWeight: "400",
                    lineHeight: "20px",
                    color: "#ffff",
                    padding: 0,
                    margin: 8,
                    marginLeft: "7rem",
                  }}
                >
                  <h2
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      letterSpacing: "1px",
                    }}
                  >
                    <span>Joining Date</span>
                    <span>:</span>
                    <span>
                      {empList?.date_of_joining
                        ? new Date(empList.date_of_joining)
                            .toISOString()
                            .split("T")[0]
                        : "N/A"}
                    </span>
                  </h2>
                  <h2
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      letterSpacing: "1px",
                    }}
                  >
                    <span>Branch</span>
                    <span>:</span>
                    <span>{empList?.branch}</span>
                  </h2>

                  <h2
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      letterSpacing: "1px",
                    }}
                  >
                    <span>Department</span>
                    <span>:</span>
                    <span>{empList?.department}</span>
                  </h2>
                  <h2
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      letterSpacing: "1px",
                    }}
                  >
                    <span> Designation</span>
                    <span> : </span>
                    <span>{empList?.designation}</span>
                  </h2>
                  <h2
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      letterSpacing: "1px",
                    }}
                  >
                    <span> Email Id</span>
                    <span> : </span>
                    <span> {empList?.email}</span>
                  </h2>
                  <h2
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      letterSpacing: "1px",
                      letterSpacing: "1px",
                    }}
                  >
                    <span> Contact No </span>
                    <span>: </span>
                    <span> {empList?.mobile_no}</span>
                  </h2>
                  <div style={{ display: "flex", gap: 5, margin: 8 }}>
                    <FaFileDownload
                      size={20}
                      cursor={"pointer"}
                      onClick={handleDownload}
                    />
                    <h2 style={{ color: "#ffff" }}>View Documents</h2>
                  </div>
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
