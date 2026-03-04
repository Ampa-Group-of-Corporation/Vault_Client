import React, { useState, useRef, useEffect } from "react";
import "./SpinWheel.css";
import spinImg from "../components/assets/Images/spin-img1.jpg";
import { Box, Card, Grid } from "@mui/material";
import { background_color, bg_color, font3, success } from "../utills/style";
import InputComponent from "./InputComponent";
import { RiCloseLargeFill } from "react-icons/ri";
import SubmitButton from "./Buttons/SubmitButton";
import confetti from "canvas-confetti";
import { useFlash } from "../middleware/FlashContext";
import { toast } from "react-toastify";
import DropDown from "./DropDown";

const styles = {
  backdrop: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
};

const SpinWheel = ({
  userList,
  spinStyle,
  onClick,
  closeModale,
  selectedData,
}) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [data, setData] = useState([]);
  const [isOpen, setIsOpen] = useState(true);
  const { isFlashing, triggerFlash } = useFlash();
  const [winnerIndex, setWinnerIndex] = useState(null);
  const [winnerError, setWinnerError] = useState(false);
  const containerRef = useRef();
  const [isSpinner, setIsSpinner] = useState({
    full_name: "",
    lot_no: "",
    chit_id: "",
    auction_no: "",
    bid_amount: "",
    prize_amount: "",
  });

  const boxRef = useRef(null);
  const currentRotation = useRef(0);
  const textRef = useRef(null);

  useEffect(() => {
    const selected =
      Array.isArray(userList) && userList.length > 0
        ? userList
            .filter((member) => member?.full_name && member?.lot_no)
            .map((member) => ({
              fullName: member?.full_name,
              lotNo: member?.lot_no,
            }))
        : [];
    setData(selected);
  }, [userList]);

  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }

  const handleSpinnerChange = (e) => {
    const { name, value } = e.target;

    if (name === "full_name") {
      setWinner(removeId(value));
      setIsSpinner((prev) => ({
        ...prev,
        lot_no: removeId(value),
      }));
    }
    setIsSpinner((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (!selectedData?.length) return;
    setIsSpinner((prev) => ({
      ...prev,
      chit_id: selectedData[0]?.chit_id,
      auction_no: selectedData[0]?.auction_no,
      bid_amount: selectedData[0]?.groupDetails?.min_bid_amount,
      prize_amount: selectedData[0]?.groupDetails?.min_prize_amount,
    }));
  }, [selectedData]);

  const filteredUserList = userList?.map((item, index) => ({
    id: index + 1,
    name: `${item.full_name}(${item.lot_no})`,
  }));

  const handleSpinRotate = () => {
    if (isSpinning || data.length === 0) return;
    setIsSpinning(true);
    setWinner(null);
    setWinnerIndex(null);

    const numberOfSegments = data.length;
    const sliceAngle = 360 / numberOfSegments;
    const rounds = 8;
    const chosenIndex = Math.floor(Math.random() * numberOfSegments);
    setWinnerIndex(chosenIndex);

    const winnerAngle = chosenIndex * sliceAngle + sliceAngle / 2;

    const pointerAngle = 90;
    const currentAngle = currentRotation.current % 360;
    let additionalRotation =
      (360 + pointerAngle - ((currentAngle + winnerAngle) % 360)) % 360;

    const totalRotation =
      currentRotation.current + rounds * 360 + additionalRotation;

    if (boxRef.current) {
      boxRef.current.style.transition = "transform 5s ease-out";
      boxRef.current.style.transform = `rotate(${totalRotation}deg)`;
    }

    if (textRef.current) {
      textRef.current.style.transition = "transform 5s ease-out";
      textRef.current.style.transform = `rotate(${totalRotation}deg)`;
    }

    currentRotation.current = totalRotation;

    setTimeout(() => {
      const winnerData = data[chosenIndex];
      if (!winnerData) return;

      const fullWinnerData = userList?.find(
        (member) => member?.full_name === winnerData.fullName,
      );
      if (!fullWinnerData) return alert("Winner not found!");

      const winnerInfo = {
        fullName: fullWinnerData.full_name,
        lotNo: fullWinnerData.lot_no,
        chitId: fullWinnerData.chit_id,
        auctionNumber: fullWinnerData.auction_no,
        bidAmount: fullWinnerData.bid_amount,
        prizeAmount: fullWinnerData.prize_amount,
        winner_ss_url: "Screenshot.png",
      };

      setWinner(winnerInfo);

      confetti({
        particleCount: 200,
        spread: 360,
        origin: { x: 0.5, y: 0.5 },
        zIndex: 9999,
      });

      triggerFlash?.();
      // onSubmit?.(fullWinnerData);

      setIsSpinning(false);
    }, 5000);
  };

  const handleClose = () => {
    setIsOpen(false);
    closeModale(false);
  };

  const createSegmentPath = (index, total) => {
    const angle = 360 / total;
    const startAngle = index * angle;
    const endAngle = startAngle + angle;

    const centerX = 200;
    const centerY = 200;
    const radius = 196;

    const startAngleRad = ((startAngle - 90) * Math.PI) / 180;
    const endAngleRad = ((endAngle - 90) * Math.PI) / 180;

    const x1 = centerX + radius * Math.cos(startAngleRad);
    const y1 = centerY + radius * Math.sin(startAngleRad);
    const x2 = centerX + radius * Math.cos(endAngleRad);
    const y2 = centerY + radius * Math.sin(endAngleRad);

    const largeArcFlag = angle > 180 ? 1 : 0;

    return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

  const fullWinnerData = userList?.find(
    (member) => String(member?.lot_no) === winner,
  );

  const handleClick = () => {
    if (!fullWinnerData) {
      toast.error("Please Select the Member Name!");
      return;
    }
    containerRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    onClick(fullWinnerData);
  };

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {isOpen && (
        <div style={styles.backdrop} onClick={handleClose}>
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
          >
            <Card
              // sx={{
              //   background: background_color,
              //   backdropFilter: "blur(10px)",
              //   width: "70%",
              //   maxHeight: "90vh",
              //   padding: 1.1,
              //   margin: "1px auto",
              //   overflowY: "auto",
              //   overflowX: "hidden",
              //   scrollbarWidth: "thin",
              //   scrollbarColor: "rgba(255,255,255,0.3) transparent",
              //   "&::-webkit-scrollbar": {
              //     width: "8px",
              //   },
              //   "&::-webkit-scrollbar-track": {
              //     background: "transparent",
              //   },
              //   "&::-webkit-scrollbar-thumb": {
              //     background: "rgba(255,255,255,0.3)",
              //     borderRadius: "10px",
              //     "&:hover": {
              //       background: "rgba(255,255,255,0.5)",
              //     },
              //   },
              // }}
              // style={{ ...spinStyle }}
              ref={containerRef}
              sx={{
                background: background_color,
                backdropFilter: "blur(10px)",
                width: "60vw",
                padding: "10px",
                height: "80vh",
                overflowY: "scroll",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                "&::-webkit-scrollbar": {
                  width: "0",
                },
              }}
            >
              <Grid container spacing={2}>
                {/* <div className="close-icon-wrapper">
              <RiCloseLargeFill
                size={20}
                color="red"
                onClick={handleClose}
                style={{
                  boxShadow: "0px 1px 1px #000000",
                  borderRadius: "10%",
                }}
              />
            </div> */}
                {/* <Grid item xl={6} lg={6} md={12} sm={12} xs={12}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    alignItems: "center",
                    gap: { xs: 2, md: "0.5rem" },
                    width: "100%",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <h2
                      style={{
                        color: "#ffff",
                        fontFamily: font3,
                        textAlign: "center",
                        margin: 0,
                        padding: "15px 0 10px",
                      }}
                      sx={{
                        fontSize: { xs: "14px", sm: "16px", md: "18px" },
                      }}
                    >
                      Spin Wheel For Winner
                    </h2>
                    <Box
                      sx={{
                        width: {
                          xs: "280px",
                          sm: "350px",
                          md: "400px",
                          lg: "415px",
                        },
                        height: {
                          xs: "280px",
                          sm: "350px",
                          md: "400px",
                          lg: "415px",
                        },
                        background: "#7d726c",
                        borderRadius: "50%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        overflow: "hidden",
                        position: "relative",
                        transition: "transform 0.5s ease-in-out",
                        transform: "rotate(0deg)",
                        margin: { xs: "0 auto", md: "0" },
                      }}
                    >
                      {data?.length > 0 ? (
                        <div
                          className={`wheel-container ${
                            isSpinning ? "animate" : ""
                          }`}
                          style={{ width: "100%", height: "100%" }}
                        >
                          <svg
                            width="100%"
                            height="100%"
                            viewBox="0 0 400 400"
                            preserveAspectRatio="xMidYMid meet"
                            style={{
                              position: "absolute",
                              transition: "transform 5s ease-out",
                            }}
                            ref={boxRef}
                          >
                            {data.map((item, index) => {
                              const isCurrentWinner =
                                winner &&
                                winner.fullName === item.fullName &&
                                winner.lotNo === item.lotNo;

                              const segmentColor = isCurrentWinner
                                ? "#7d726c"
                                : index % 2 === 0
                                ? "#2c3d74"
                                : "#2c3d74";

                              return (
                                <g key={index}>
                                  <path
                                    d={createSegmentPath(index, data.length)}
                                    fill={segmentColor}
                                    stroke="rgba(255,255,255,0.1)"
                                    strokeWidth="1"
                                  />
                                </g>
                              );
                            })}
                          </svg>

                          <div
                            style={{
                              position: "absolute",
                              width: "100%",
                              height: "100%",
                              transition: "transform 5s ease-out",
                            }}
                            ref={(el) => {
                              if (el && boxRef.current) {
                                el.style.transform =
                                  boxRef.current.style.transform;
                              }
                            }}
                          >
                            {data.map((item, index) => {
                              const containerSize =
                                window.innerWidth <= 375
                                  ? 280
                                  : window.innerWidth <= 425
                                  ? 320
                                  : window.innerWidth <= 768
                                  ? 380
                                  : window.innerWidth <= 1024
                                  ? 400
                                  : 415;
                              const center = containerSize / 2; // center of circle
                              const anglePerSegment = 360 / data.length;
                              const segmentCenterAngle =
                                index * anglePerSegment + anglePerSegment / 2;
                              const textRadius = containerSize * 0.3;
                              const textAngleRad =
                                ((segmentCenterAngle - 90) * Math.PI) / 180;
                              const textX =
                                center + textRadius * Math.cos(textAngleRad);
                              const textY =
                                center + textRadius * Math.sin(textAngleRad);
                              const isWinner =
                                winner &&
                                winner.fullName === item.fullName &&
                                winner.lotNo === item.lotNo;

                              const fontSize =
                                window.innerWidth <= 375
                                  ? "8px"
                                  : window.innerWidth <= 425
                                  ? "9px"
                                  : window.innerWidth <= 768
                                  ? "10px"
                                  : window.innerWidth <= 1024
                                  ? "11px"
                                  : "12px";
                              return (
                                <div
                                  key={`text-${index}`}
                                  style={{
                                    position: "absolute",
                                    left: textX,
                                    top: textY,
                                    width: "100px",
                                    height: "40px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: isWinner ? "#fff" : "#fff",
                                    fontWeight: isWinner ? "bolder" : "bold",
                                    textAlign: "center",
                                    textShadow: "3px 3px 10px rgba(0,0,0,0.8)",
                                    pointerEvents: "none",
                                    transform: `translate(-50%, -50%) rotate(${
                                      segmentCenterAngle - 90
                                    }deg)`,
                                    whiteSpace: "pre-line",
                                    lineHeight: "1.2",
                                    fontSize: fontSize,
                                  }}
                                >
                                  {`${item.fullName}\n${item.lotNo}`}
                                </div>
                              );
                            })}
                          </div>

                          <div className="center-logo">
                            <img
                              src={spinImg}
                              alt="M"
                              style={{ maxWidth: "100%" }}
                            />
                          </div>

                          <div className="arrow-pointer"></div>
                        </div>
                      ) : (
                        <p
                          style={{
                            color: "#fff",
                            fontSize: "14px",
                            textAlign: "center",
                            padding: "0 20px",
                          }}
                        >
                          Add members to the list to spin!
                        </p>
                      )}
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      marginTop: { xs: 2, md: "3.5rem" },
                    }}
                  >
                    <SubmitButton
                      text={isSpinning ? "SPINNING..." : "S P I N"}
                      onClick={handleSpinRotate}
                      buttonStyle={{
                        background: bg_color,
                        fontFamily: font3,
                        letterSpacing: 1,
                        fontSize: 12,
                        padding: 8,
                      }}
                      disabled={isSpinning || data.length === 0}
                    />
                  </Box>
                </Box>
              </div>
            </Grid> */}
                <RiCloseLargeFill
                  size={20}
                  color="red"
                  onClick={handleClose}
                  style={{
                    boxShadow: "0px 1px 1px #464646",
                    borderRadius: "10%",
                    top: "0.5rem",
                    left: "0.5rem",
                    position: "relative",
                  }}
                />
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                  <Box
                    sx={{
                      padding: 3,
                      background: bg_color,
                      height: "auto",
                      // marginTop: 4,
                      // marginLeft: { xl: 3, lg: 3, md: 0, sm: 0, xs: 0 },
                    }}
                  >
                    <h2
                      style={{
                        color: "#ffff",
                        fontSize: 16,
                        fontFamily: font3,
                        textAlign: "center",
                        padding: 2,
                      }}
                    >
                      Winner Announcement
                    </h2>
                    {/* <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <InputComponent
                    isLabel
                    label={"Member Name:"}
                    size={"small"}
                    // name={"memberName"}
                    // value={winner?.fullName || ""}
                    onChange={handleSpinnerChange}
                    name={"full_name"}
                    value={isSpinner.full_name}
                  />
                </Grid> */}
                    <Grid
                      item
                      xl={12}
                      lg={12}
                      md={12}
                      sm={12}
                      xs={12}
                      m={1}
                      mt={2}
                    >
                      <DropDown
                        isLabel
                        isSearch
                        label={"Member Name"}
                        data={filteredUserList}
                        onChange={handleSpinnerChange}
                        name={"full_name"}
                        value={isSpinner.full_name}
                      />
                    </Grid>
                    <Grid
                      item
                      xl={12}
                      lg={12}
                      md={12}
                      sm={12}
                      xs={12}
                      m={1}
                      mt={2}
                    >
                      <InputComponent
                        isLabel
                        label={"Lot No:"}
                        size={"small"}
                        // name={"lotNo"}
                        // value={winner?.lotNo || ""}
                        disabled
                        name={"lot_no"}
                        value={isSpinner.lot_no}
                      />
                    </Grid>
                    <Grid
                      item
                      xl={12}
                      lg={12}
                      md={12}
                      sm={12}
                      xs={12}
                      m={1}
                      mt={2}
                    >
                      <InputComponent
                        isLabel
                        label={"Chit Id:"}
                        size={"small"}
                        // name={"chitId"}
                        // value={winner?.chitId || ""}
                        name={"chit_id"}
                        value={selectedData?.[0]?.chit_id}
                        disabled
                      />
                    </Grid>
                    <Grid
                      item
                      xl={12}
                      lg={12}
                      md={12}
                      sm={12}
                      xs={12}
                      m={1}
                      mt={2}
                    >
                      <InputComponent
                        isLabel
                        label={"Auction Number:"}
                        size={"small"}
                        // name={"auctionNumber"}
                        // value={winner?.auctionNumber || ""}
                        name={"auction_no"}
                        value={selectedData?.[0]?.auction_no}
                        disabled
                      />
                    </Grid>
                    <Grid
                      item
                      xl={12}
                      lg={12}
                      md={12}
                      sm={12}
                      xs={12}
                      m={1}
                      mt={2}
                    >
                      <InputComponent
                        isLabel
                        label={"Bid Amount:"}
                        size={"small"}
                        // name={"bidAmount"}
                        // value={winner?.bidAmount || ""}
                        name={"bid_amount"}
                        value={selectedData?.[0]?.groupDetails?.min_bid_amount}
                        disabled
                      />
                    </Grid>
                    <Grid
                      item
                      xl={12}
                      lg={12}
                      md={12}
                      sm={12}
                      xs={12}
                      m={1}
                      mt={2}
                    >
                      <InputComponent
                        isLabel
                        label={"Prize Amount:"}
                        size={"small"}
                        // name={"prizeAmount"}
                        // value={winner?.prizeAmount || ""}
                        name={"prize_amount"}
                        value={
                          selectedData?.[0]?.groupDetails?.min_prize_amount
                        }
                        disabled
                      />
                    </Grid>
                    {/* <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <InputComponent
                    isLabel
                    label={"Winner SS Url:"}
                    size={"small"}
                    name={"winner_ss_url"}
                    value={winner?.winner_ss_url || ""}
                    // onChange={(e) =>
                    //   setWinner((prev) => ({
                    //     ...prev,
                    //     winner_ss_url: e.target.value,
                    //   }))
                    // }
                    readOnly
                  />
                </Grid> */}
                    <Grid
                      item
                      xl={12}
                      lg={12}
                      md={12}
                      sm={12}
                      xs={12}
                      m={1}
                      mt={2}
                    >
                      <div style={{ padding: 5 }}>
                        {/* {winner && ( */}
                        <SubmitButton
                          text={"Submit"}
                          onClick={handleClick}
                          buttonStyle={{ background: success }}
                          // disabled={isSpinning}
                        />
                        {/* )} */}
                      </div>
                    </Grid>
                  </Box>
                </Grid>
              </Grid>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpinWheel;
