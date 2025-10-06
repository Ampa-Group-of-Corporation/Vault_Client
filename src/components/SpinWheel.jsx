import React, { useState, useRef, useEffect } from "react";
import "./SpinWheel.css";
import spinImg from "../components/assets/Images/spin-img1.jpg";
import { Box, Card, Grid } from "@mui/material";
import { background_color, bg_color, font3 } from "../utills/style";
import InputComponent from "./InputComponent";
import { RiCloseLargeFill } from "react-icons/ri";
import SubmitButton from "./Buttons/SubmitButton";
import confetti from "canvas-confetti";
import { useFlash } from "../middleware/FlashContext";

const SpinWheel = ({ userList, onSubmit, spinStyle, onClick, closeModale }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [data, setData] = useState([]);
  const [isOpen, setIsOpen] = useState(true);
  const { isFlashing, triggerFlash } = useFlash();
  const [winnerIndex, setWinnerIndex] = useState(null);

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

    console.log("Debug:", {
      chosenIndex,
      winnerAngle,
      currentAngle,
      additionalRotation,
      totalRotation,
    });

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
        (member) => member?.full_name === winnerData.fullName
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
      onSubmit?.(fullWinnerData);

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

  return (
    <div>
      {isOpen && (
        <Card
          sx={{
            background: background_color,
            backdropFilter: "blur(10px)",
            width: "100%",
            height: "90vh",
            padding: 1.1,
            margin: "1px auto",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              width: "0px",
            },
            "@media (max-width:1280px)": {
              overflowY: "scroll",
            },
          }}
          style={{ ...spinStyle }}
        >
          <Grid container spacing={2}>
            <Grid item xl={7} lg={7} md={12} sm={12} xs={12}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "2.25rem",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <RiCloseLargeFill
                    size={30}
                    color="#f0b549ff"
                    style={{ cursor: "pointer", marginLeft: 15 }}
                    onClick={handleClose}
                  />
                  <h2
                    style={{
                      color: "#ffff",
                      fontSize: 18,
                      fontFamily: font3,
                      marginTop: -15,
                      textAlign: "center",
                    }}
                  >
                    Spin Wheel For Winner
                  </h2>
                  <div
                    style={{
                      width: "70vw",
                      maxWidth: "415px",
                      height: "70vw",
                      maxHeight: "415px",
                      background: "#7d726c",
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden",
                      position: "relative",
                      left: "10%",
                      transition: "transform 0.5s ease-in-out",
                      transform: "rotate(0deg)",
                      marginTop: 10,
                    }}
                  >
                    {data?.length > 0 ? (
                      <div
                        className={`wheel-container ${
                          isSpinning ? "animate" : ""
                        }`}
                      >
                        <svg
                          width="400"
                          height="400"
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
                            width: "400px",
                            height: "400px",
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
                            const anglePerSegment = 360 / data.length;
                            const segmentCenterAngle =
                              index * anglePerSegment + anglePerSegment / 2;
                            const textRadius = 120;

                            const textAngleRad =
                              ((segmentCenterAngle - 90) * Math.PI) / 180;
                            const textX =
                              200 + textRadius * Math.cos(textAngleRad);
                            const textY =
                              200 + textRadius * Math.sin(textAngleRad);

                            return (
                              <div
                                key={`text-${index}`}
                                style={{
                                  position: "absolute",
                                  left: textX - 50,
                                  top: textY - 20,
                                  width: "100px",
                                  height: "40px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  color: "#fff",
                                  fontWeight: "bold",
                                  fontSize: "11px",
                                  textAlign: "center",
                                  textShadow: "1px 1px 2px rgba(0,0,0,0.8)",
                                  pointerEvents: "none",
                                  // transform: `rotate(${segmentCenterAngle}deg)`,
                                  transformOrigin: "center",
                                  whiteSpace: "pre-line",
                                  lineHeight: "1.2",
                                }}
                              >
                                {`${item.fullName}\n${item.lotNo}`}
                              </div>
                            );
                          })}
                        </div>

                        <div className="center-logo">
                          <img src={spinImg} alt="M" />
                        </div>

                        {/* Arrow */}
                        <div className="arrow-pointer"></div>
                      </div>
                    ) : (
                      <p style={{ color: "#fff" }}>
                        Add members to the list to spin!
                      </p>
                    )}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    marginTop: "3.5rem",
                    marginLeft: 10,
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
                </div>
              </div>
            </Grid>
            <Grid item xl={5} lg={5} md={12} sm={12} xs={12}>
              <Box
                sx={{
                  padding: 3,
                  background: bg_color,
                  height: "116vh",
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
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <InputComponent
                    isLabel
                    label={"Member Name:"}
                    size={"small"}
                    name={"memberName"}
                    value={winner?.fullName || ""}
                    readOnly
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <InputComponent
                    isLabel
                    label={"Lot No:"}
                    size={"small"}
                    name={"lotNo"}
                    value={winner?.lotNo || ""}
                    readOnly
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <InputComponent
                    isLabel
                    label={"Chit Id:"}
                    size={"small"}
                    name={"chitId"}
                    value={winner?.chitId || ""}
                    readOnly
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <InputComponent
                    isLabel
                    label={"Auction Number:"}
                    size={"small"}
                    name={"auctionNumber"}
                    value={winner?.auctionNumber || ""}
                    readOnly
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <InputComponent
                    isLabel
                    label={"Bid Amount:"}
                    size={"small"}
                    name={"bidAmount"}
                    value={winner?.bidAmount || ""}
                    readOnly
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <InputComponent
                    isLabel
                    label={"Prize Amount:"}
                    size={"small"}
                    name={"prizeAmount"}
                    value={winner?.prizeAmount || ""}
                    readOnly
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <InputComponent
                    isLabel
                    label={"Winner SS Url:"}
                    size={"small"}
                    name={"winner_ss_url"}
                    value={winner?.winner_ss_url || ""}
                    onChange={(e) =>
                      setWinner((prev) => ({
                        ...prev,
                        winner_ss_url: e.target.value,
                      }))
                    }
                  />
                </Grid>
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1} mt={2}>
                  <div style={{ float: "left", padding: 5 }}>
                    <SubmitButton
                      text={"Submit"}
                      onClick={onClick}
                      buttonStyle={{ background: background_color }}
                      disabled={!winner}
                    />
                  </div>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Card>
      )}
    </div>
  );
};

export default SpinWheel;
