import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Card,
  Grid,
  Button,
  TextField,
  useMediaQuery,
  useTheme,
  IconButton,
  Modal,
} from "@mui/material";
import techImage from "../../components/assets/Images/tech_image.png";
import "./Technical.css";
import { MdArrowCircleDown, MdArrowCircleUp } from "react-icons/md";
import DropDown from "../../components/DropDown";
import TextAreaComponent from "../../components/TextAreaComponent";
import CloseIcon from "@mui/icons-material/Close";
import AttachFileIcon from "@mui/icons-material/AttachFile";

const TechnicalCard = () => {
  const [scrollPos, setScrollPos] = useState(0);
  const [buttonsEnabled, setButtonsEnabled] = useState(false);
  const [items, setItems] = useState([{ id: 1, title: "Card 1" }]);
  const [status, setStatus] = useState("");
  const [fileName, setFileName] = useState("");
  const [open, setOpen] = useState(false);
  const intervalRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const itemWeight = 100 / (items.length || 1);

  const handleStep = (direction) => {
    setScrollPos((prev) => {
      const step = itemWeight;
      let next = prev + (direction === "up" ? -step : step);

      const maxPos = Math.max(0, (items.length - 1) * itemWeight);
      if (next < 0) next = 0;
      if (next > maxPos) next = maxPos;
      return Number(next.toFixed(6));
    });
  };

  const startScroll = (direction) => {
    if (!buttonsEnabled) return;
    handleStep(direction);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => handleStep(direction), 300);
  };

  const stopScroll = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopScroll();
  }, []);

  const addItem = () => {
    setItems((prev) => {
      const newItems = [
        ...prev,
        { id: prev.length + 1, title: `Card ${prev.length + 1}` },
      ];
      if (prev.length === 1) setButtonsEnabled(true);
      const newIndex = newItems.length - 1;
      setTimeout(() => {
        setScrollPos(newIndex * (100 / newItems.length));
      }, 30);
      return newItems;
    });
  };

  const goToIndex = (index) => {
    const step = 100 / (items.length || 1);
    setScrollPos(index * step);
  };

  const calculateStyles = (index) => {
    const itemPos = index * itemWeight;
    const difference = scrollPos - itemPos;
    const pOffset = Math.abs(difference);
    const nOffset = (difference > 0 ? -difference : difference) + 100;

    const top = difference + 30;
    const scale = Math.max(nOffset, 70) / 100;
    const opacity = scale;

    return {
      top: `${top}%`,
      transform: `scale(${scale})`,
      opacity,
      transition: "all 0.35s ease-out",
    };
  };

  const getZIndex = (index) => {
    let closestIndex = 0;
    let closestOffset = Infinity;
    items.forEach((_, idx) => {
      const pos = idx * itemWeight;
      const offset = Math.abs(scrollPos - pos);
      if (offset < closestOffset) {
        closestOffset = offset;
        closestIndex = idx;
      }
    });

    const distance = Math.abs(index - closestIndex);
    return items.length - distance;
  };

  const handleShowDetails = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };
  const handleStatusChange = (value) => {
    const newStatus = value?.target?.value || value;
    setStatus(newStatus);
  };

  return (
    <Box
      sx={{
        backgroundImage: `url(${techImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "85vh",
        padding: 4,
      }}
    >
      <Grid container spacing={2}>
        <Grid item xl={4.5} lg={4.5} md={4.5} sm={12} xs={12}>
          <Card
            sx={{
              position: "relative",
              height: "510px",
              width: "327px",
              borderRadius: "1px",
              overflow: "hidden",
              backgroundColor: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <p
              style={{
                fontSize: "14px",
                color: "#FFFFFF",
                fontWeight: "400",
                marginRight: "13rem",
                marginBottom: "6px",
                paddingTop: "7px",
              }}
            >
              Tickets queue
            </p>
            <div className="vcarousel">
              <div
                style={{ marginLeft: "40px", height: "30px", width: "150px" }}
              >
                <DropDown
                  isLabel
                  // label={"Status"}
                  value={status}
                  data={[
                    { id: 1, name: "All" },
                    { id: 2, name: "Open" },
                    { id: 3, name: "Closed" },
                    { id: 4, name: "Complete" },
                  ]}
                  onChange={(e) => handleStatusChange(e.target.value)}
                />
              </div>

              <Button
                variant="contained"
                color="primary"
                sx={{
                  marginBottom: "2rem",
                  backgroundColor: "#7A8199",
                  border: "1px solid #143274BF",
                  zIndex: 1001,
                  position: "absolute",
                  top: "12px",
                  left: "230px",
                  borderRadius: "6px",
                  width: "70px",
                  height: "27px",
                  textTransform: "none",
                }}
                onClick={addItem}
              >
                Add
              </Button>

              {buttonsEnabled && (
                <>
                  <MdArrowCircleUp
                    className="vcarousel__up"
                    size={30}
                    onPointerDown={() => startScroll("up")}
                    onPointerUp={stopScroll}
                    onPointerLeave={stopScroll}
                  />

                  <MdArrowCircleDown
                    className="vcarousel__down"
                    size={30}
                    onPointerDown={() => startScroll("down")}
                    onPointerUp={stopScroll}
                    onPointerLeave={stopScroll}
                  />
                </>
              )}

              <ul>
                {items.map((item, index) => (
                  <li
                    key={item.id}
                    style={{
                      ...calculateStyles(index),
                      zIndex: getZIndex(index),
                      position: "absolute",
                      left: 0,
                      right: 77,
                      height: "200px",
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      className="tech-card"
                      onClick={() => goToIndex(index)}
                      style={{ cursor: "pointer" }}
                    >
                      <div className="title">
                        <p
                          style={{
                            backgroundColor:
                              status === "Open"
                                ? "#F61F1F"
                                : status === "Closed"
                                ? "#279340"
                                : status === "Complete"
                                ? "#007BFF"
                                : "#CCCCCC",
                            borderRadius: "12px",
                            width: "50px",
                            height: "10px",
                            fontSize: "9px",
                            textAlign: "center",
                            color: "#000000",
                            boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
                            marginTop: "15px",
                          }}
                        ></p>
                        <p
                          style={{
                            backgroundColor:
                              status === "Opened"
                                ? "#15B52D"
                                : status === "Closed"
                                ? "#F61F1F"
                                : status === "Complete"
                                ? "#007BFF"
                                : "#15B52D",
                            padding: "10px 10px",
                            borderRadius: "12px",
                            width: "56px",
                            height: "33px",
                            fontSize: "9px",
                            textAlign: "center",
                            color: "#000000",
                            marginLeft: "15px",
                          }}
                        >
                          {status}
                        </p>
                      </div>

                      <div className="bar">
                        <div className="emptybar"></div>
                        <div className="filledbar"></div>
                      </div>
                      <div className="circle">
                        <svg viewBox="0 0 120 120">
                          <circle className="stroke" cx="60" cy="60" r="50" />
                        </svg>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </Grid>

        <Grid item xl={7.5} lg={7.5} md={7.5} sm={12} xs={12}>
          <Card
            sx={{
              position: "relative",
              right: { xl: "50px", lg: "30px", md: "10px", sm: 0, xs: 0 },
              width: {
                xl: "760px",
                lg: "740px",
                md: "100%",
                sm: "100%",
                xs: "100%",
              },
              height: "510px",
              borderRadius: "1px",
              p: { xs: 1, sm: 1, md: 1 },
              backgroundColor: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#fff",
            }}
          >
            <p
              style={{
                fontSize: "14px",
                color: "#FFFFFF",
                fontWeight: "400",
                marginRight: "10rem",
                marginBottom: "10px",
              }}
            >
              Ticket Detail
            </p>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Ticket Title:"
              sx={{
                mb: 1,
                backgroundColor: "#7A8199",
                borderRadius: "6px",
                "& .MuiOutlinedInput-input": { color: "#fff", height: "4px" },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgba(255,255,255,0.3)",
                },
              }}
            />

            <Grid
              container
              spacing={2}
              alignItems="center"
              justifyContent="space-between"
              sx={{ mb: 3 }}
            >
              <Grid item xs={12} sm={4}>
                <p
                  style={{
                    backgroundColor: "#7A8199",
                    padding: "3px",
                    height: "20px",
                    width: "140px",
                    borderRadius: "5px",
                    fontSize: "10px",
                    color: "#fff",
                    textAlign: "center",
                    marginBottom: isMobile ? "10px" : 0,
                  }}
                >
                  Ticket ID - #TK000001
                </p>
              </Grid>

              <Grid
                item
                xs={12}
                sm={8}
                sx={{
                  display: "flex",
                  justifyContent: { xs: "center", sm: "flex-end" },
                  gap: 1,
                }}
              >
                <Button
                  variant="contained"
                  size="small"
                  sx={{
                    backgroundColor: "#E4BB6D",
                    color: "#fff",
                    margin: "8px 0px",
                    padding: "10px 10px",
                    height: "30px",
                    width: "85px",
                    borderRadius: "6px",
                    fontSize: "10px",
                    fontWeight: "400",
                    textTransform: "none",
                    color: "#fff",
                    textAlign: "center",
                    "&:hover": {
                      backgroundColor: "#E4BB6D",
                    },
                  }}
                >
                  Meeting Scheduled
                </Button>
                {/* <div style={{ color: "#fff" }}>
                  {" "}
                  <input
                    type="file"
                    onChange={handleFileChange}
                    style={{
                      backgroundColor: "#7A8199",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "5px",
                      padding: "6px",
                      marginBottom: "5px",
                      color: "#fff",
                      width: isMobile ? "100%" : "140px",
                      height: "30px",
                      fontSize: "10px",
                      fontWeight: "400",
                      cursor: "pointer",
                    }}
                  />{" "}
                </div> */}
                <div style={{ margin: 8 }}>
                  <Button
                    variant="contained"
                    size="small"
                    endIcon={<AttachFileIcon />}
                    component="label"
                    sx={{
                      backgroundColor: "#7A8199",
                      color: "#fff",
                      textTransform: "none",
                      fontSize: "12px",
                      fontWeight: 400,
                      borderRadius: "8px",
                      padding: "6px 14px",
                      height: "30px",
                      width: "auto",
                      justifyContent: "space-between",
                      "&:hover": {
                        backgroundColor: "#8B93AD",
                      },
                    }}
                  >
                    {fileName || "Attachments"}
                    <input
                      type="file"
                      onChange={handleFileChange}
                      style={{ display: "none" }}
                    />
                  </Button>
                </div>
                <Button
                  variant="contained"
                  size="small"
                  sx={{
                    backgroundColor: "#7A8199",
                    color: "#fff",
                    margin: "8px 0px",
                    height: "30px",
                    width: "100px",
                    borderRadius: "6px",
                    fontSize: "10px",
                    fontWeight: "400",
                    textTransform: "none",
                    color: "#fff",
                    textAlign: "center",
                    "&:hover": {
                      backgroundColor: "#7A8199",
                    },
                  }}
                  onClick={handleShowDetails}
                >
                  Show Details
                </Button>
                <Modal
                  open={open}
                  onClose={handleClose}
                  closeAfterTransition
                  BackdropProps={{
                    timeout: 300,
                    sx: {
                      backdropFilter: "blur(2px)", // 👈 Full background blur
                      WebkitBackdropFilter: "blur(2px)",
                      backgroundColor: "rgba(0, 0, 0, 0.3)", // Optional dark tint
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: 350,
                      height: 198,
                      bgcolor: "#7A8199",
                      backdropFilter: "blur(1px)",
                      WebkitBackdropFilter: "blur(1px)",
                      color: "#fff",
                      borderRadius: "10px",
                      boxShadow: 24,
                      p: 3,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2,
                      }}
                    >
                      <p style={{ fontSize: "12px", fontWeight: "600" }}>
                        Show Details
                      </p>
                      <IconButton
                        size="small"
                        onClick={handleClose}
                        sx={{ color: "#000", mt: -2, marginRight: -2 }}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </Box>

                    <p style={{ fontSize: "10px", lineHeight: "1.5" }}>
                      1. Ticket Raised by Assistant Manager - Development -
                      01.01.2026
                      <br />
                      <br />
                      2. Ticket Moved to Developers - 05.01.2026
                      <br />
                      <br />
                      3. Meeting Scheduled - 06.01.2026
                    </p>
                  </Box>
                </Modal>
                <div
                  style={{
                    marginTop: "-3px",
                    height: "30px",
                    width: isMobile ? "100%" : "140px",
                  }}
                >
                  <DropDown
                    isLabel
                    data={[
                      { id: 1, name: "Module" },
                      { id: 2, name: "Finance" },
                      { id: 3, name: "HR" },
                    ]}
                  />
                </div>
              </Grid>
            </Grid>
            <Button
              variant="contained"
              size="small"
              sx={{
                backgroundColor: "#7A8199",
                color: "#fff",
                margin: "1px 0px",
                height: "27px",
                width: "43px",
                borderRadius: "6px",
                fontSize: "10px",
                fontWeight: "400",
                textTransform: "none",
                color: "#fff",
                textAlign: "center",
                float: "right",
                "&:hover": {
                  backgroundColor: "#7A8199",
                },
              }}
            >
              Edit
            </Button>
            {/* <TextAreaComponent
              textAreaLabel={"Description"}
              labelStyle={{
                color: "#FFFFFF",
                fontSize: "14px",
                fontWeight: "600",
                paddingTop: "16px",
              }}
              style={{
                backgroundColor: "#7A8199 !important",
                borderRadius: "6px",
                height: "159px",
                padding: "10px",
                borderColor: "rgba(255,255,255,0.3)",
                color: "#fff",
                zIndex: "1000",
              }}
              size={"large"}
              fullWidth
              placeholder="Enter Description"
            /> */}

            <div style={{ display: "flex", flexDirection: "column" }}>
              <label
                htmlFor="description"
                style={{
                  color: "#FFFFFF",
                  fontSize: "14px",
                  fontWeight: "600",
                  marginTop: "6px",
                }}
              >
                Description:
              </label>
              <textarea
                placeholder="Enter Description"
                style={{
                  backgroundColor: "#7A8199",
                  borderRadius: "6px",
                  height: "159px",
                  width: "725px",
                  padding: "10px",
                  marginTop: "10px",
                  border: "none",
                  outline: "none",
                  color: "#fff",
                  zIndex: "1000",
                }}
              />
            </div>

            <Button
              variant="contained"
              size="small"
              sx={{
                backgroundColor: "#7A8199",
                color: "#fff",
                margin: "8px 0px",
                height: "27px",
                width: "43px",
                borderRadius: "6px",
                fontSize: "10px",
                fontWeight: "400",
                textTransform: "none",
                color: "#fff",
                textAlign: "center",
                float: "right",
                "&:hover": {
                  backgroundColor: "#7A8199",
                },
              }}
            >
              Add
            </Button>
            {/* <TextAreaComponent
              textAreaLabel={"Attachments"}
              labelStyle={{
                color: "#FFFFFF",
                fontSize: "14px",
                fontWeight: "600",
                paddingTop: "20px",
              }}
              style={{
                backgroundColor: "#7A8199",
                borderRadius: "6px",
                height: "66px",
                padding: "10px",
                borderColor: "rgba(255,255,255,0.3)",
                color: "#fff",
              }}
              size={"large"}
              fullWidth
              placeholder="Enter Description"
            /> */}
            <div style={{ display: "flex", flexDirection: "column",marginTop:"10px" }}>
              <label
                htmlFor="Attachments"
                style={{
                  color: "#FFFFFF",
                  fontSize: "14px",
                  fontWeight: "600",
                  marginTop: "6px",
                }}
              >
                Attachments
              </label>
              <textarea
                style={{
                  backgroundColor: "#7A8199",
                  borderRadius: "6px",
                  height: "66px",
                  width: "725px",
                  padding: "10px",
                  marginTop: "10px",
                  border: "none",
                  outline: "none",
                  color: "#fff",
                  zIndex: "1000",
                }}
              />
            </div>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 2,
                flexWrap: "wrap",
                marginTop: 1.1,
              }}
            >
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "rgba(255,255,255,0.15)",
                  color: "#fff",
                  fontSize: "12px",
                  height: "30px",
                  width: "70px",
                  borderRadius: "6px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.25)",
                  },
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#1976d2",
                  fontSize: "12px",
                  height: "30px",
                  width: "70px",
                  borderRadius: "6px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#1565c0",
                  },
                }}
              >
                Submit
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TechnicalCard;
