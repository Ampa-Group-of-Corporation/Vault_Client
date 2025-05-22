import { Box, Card, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";
import spinImg from "../components/assets/Images/logo.png";
import { Wheel } from "react-custom-roulette";
import InputComponent from "./InputComponent";
import SubmitButton from "./Buttons/SubmitButton";
import { background_color, bg_color, font3 } from "../utills/style";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";
import { BiSolidLeftArrow } from "react-icons/bi";
import { useFlash } from "../middleware/FlashContext";

const Spinner = ({ userList, onSubmit, spinStyle, onClick }) => {
  const [selectedMembers, setSelectedMembers] = useState(6);
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [data, setData] = useState([]);
  const [winner, setWinner] = useState(null);
  const [backgroundColors, setBackgroundColors] = useState([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const { isFlashing, triggerFlash } = useFlash();
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const selected = userList?.slice(0, selectedMembers)?.map((member) => ({
      option: `${member?.full_name}`,
    }));
    setData(selected);
  }, [selectedMembers]);

  useEffect(() => {
    setBackgroundColors(Array(data?.length).fill("#2c3d74"));
  }, [data?.length]);

  useEffect(() => {
    if (!mustSpin && prizeNumber !== null) {
      setBackgroundColors(
        userList?.map((member) =>
          member?.applicant_id === prizeNumber ? "#82757d" : "#2c3d74"
        )
      );
    }
  }, [mustSpin, prizeNumber, userList]);

  const handleSpinClick = () => {
    if (data?.length === 0) {
      return Swal.fire("Error", "No members available to spin!", "error");
    }

    if (!isSpinning) {
      const newPrizeNumber = Math.floor(Math.random() * data.length);
      setPrizeNumber(newPrizeNumber);
      setMustSpin(true);
      setIsSpinning(true);

      setBackgroundColors(Array(data.length).fill("#2c3d74"));
      setWinner(null);
    }
  };
  const handleSpinEnd = async () => {
    setMustSpin(false);
    setIsSpinning(false);

    setBackgroundColors((prevColors) =>
      prevColors?.map((color, index) =>
        index === prizeNumber ? "#82757d" : "#2c3d74"
      )
    );

    const selectedWinnerName = data[prizeNumber]?.option?.split("\n")[0];
    const winnerData = userList?.find(
      (member) => member?.full_name === selectedWinnerName
    );

    if (!winnerData) {
      return Swal.fire("Error", "Winner not found!", "error");
    }

    const winnerInfo = {
      memberId: winnerData.applicant_id,
      memberName: winnerData.full_name,
      chitId: winnerData.chit_id,
      auctionNumber: winnerData.auction_no,
      bidAmount: winnerData.bid_amount,
      prizeAmount: winnerData.prize_amount,
      winner_ss_url: "Screenshot.png",
    };

    setPrizeNumber(winnerData.applicant_id);
    setWinner(winnerInfo);

    confetti({
      particleCount: 200,
      spread: 360,
      origin: { x: 0.5, y: 0.5 },
      zIndex: 9999,
    });

    triggerFlash();
  };

  return (
    <Card
      sx={{
        background: background_color,
        backdropFilter: "blur(10px)",
        width: "95%",
        padding: 1.1,
        margin: "1px auto",
        // overflowY: "hidden",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": {
          width: "0px",
        },
        "@media (max-width:600px)": {
          overflowY: "scroll",
        },
      }}
      style={{ ...spinStyle }}
    >
      <Grid container spacing={2}>
        <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
          <h2
            style={{
              color: "#ffff",
              fontSize: 16,
              fontFamily: font3,
              // textAlign: "center",
              marginLeft: 25,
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
              background: " #7d726c",
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              overflow: "hidden",
              position: "relative",
              left: "10%",
              transition: "transform 0.5s ease-in-out",
              transform: "rotate(10deg)",
              marginTop: 10,
            }}
          >
            {data?.length > 0 ? (
              <Wheel
                mustStartSpinning={mustSpin}
                prizeNumber={prizeNumber}
                data={data}
                backgroundColors={backgroundColors}
                textColors={["#ffff"]}
                outerBorderColor={" #7d726c"}
                outerBorderWidth={15}
                innerRadius={10}
                innerBorderColor={["#710103", "#c78220"]}
                innerBorderWidth={8}
                radiusLineColor={"#04195E"}
                radiusLineWidth={1}
                fontSize={20}
                animationDuration={3}
                spinDuration={1}
                disableInitialAnimation={true}
                pointerProps={{
                  style: { display: "none" },
                }}
                animationEase="linear"
                onStopSpinning={handleSpinEnd}
              />
            ) : (
              <p>Loading spinner...</p>
            )}
            <div
              style={{
                position: "absolute",
                width: "80px",
                height: "80px",
                background: "radial-gradient(circle, #04195E, #04195E)",
                borderRadius: "50%",
                boxShadow: "0 0 10px #04195E)",
                transition: "transform 0.5s ease-in-out",
                transform: "rotate(-10deg)",
              }}
            >
              <img
                src={spinImg}
                alt="M"
                style={{ width: 52, height: 45, marginLeft: 14, marginTop: 17 }}
              />
            </div>
          </div>
        </Grid>
        <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
          <div style={{ display: "flex", gap: 15 }}>
            <BiSolidLeftArrow
              size={40}
              color="#7e726c"
              // style={{ marginLeft: "15rem", marginTop: 2 }}
              className="arrow-icon"
            />
            <SubmitButton
              text={"S P I N"}
              onClick={handleSpinClick}
              className="spin-btn"
              buttonStyle={{
                background: bg_color,
                fontFamily: font3,
                letterSpacing: 1,
                fontSize: 12,
                width: 70,
                height: 30,
                // marginTop: "7px",
              }}
            />
            {/* <Button
              variant="contained"
              onClick={handleSpinClick}
              className="spin-btn"
              style={{width: 80, height:30}}
            >
              S P I N
            </Button> */}
          </div>
        </Grid>
        <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
          <Box
            sx={{
              padding: 3,
              background: bg_color,
              width: "65vh",
              height: "88vh",
            }}
          >
            <h2
              style={{
                color: "#ffff",
                fontSize: 16,
                fontFamily: font3,
                textAlign: "center",
                // marginLeft:25,
                padding: 2,
              }}
            >
              Winner Announcement
            </h2>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1}>
              <InputComponent
                isLabel
                label={"Member Name:"}
                size={"small"}
                style={{ width: 315 }}
                name={"memberName"}
                value={winner?.memberName || ""}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1}>
              <InputComponent
                isLabel
                label={"Chit Id:"}
                size={"small"}
                style={{ width: 315 }}
                name={"chitId"}
                value={winner?.chitId || ""}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1}>
              <InputComponent
                isLabel
                label={"Auction Number:"}
                size={"small"}
                style={{ width: 315 }}
                name={"auctionNumber"}
                value={winner?.auctionNumber || ""}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1}>
              <InputComponent
                isLabel
                label={"Bid Amount:"}
                size={"small"}
                style={{ width: 315 }}
                name={"bidAmount"}
                value={winner?.bidAmount || ""}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1}>
              <InputComponent
                isLabel
                label={"Prize Amount:"}
                size={"small"}
                style={{ width: 315 }}
                name={"prizeAmount"}
                value={winner?.prizeAmount || ""}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1}>
              <InputComponent
                isLabel
                label={"Winner SS Url:"}
                size={"small"}
                style={{ width: 315 }}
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
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12} m={1}>
              <div style={{ float: "right", padding: 5 }}>
                <SubmitButton
                  text={"Submited"}
                  onClick={onClick}
                  buttonStyle={{ background: background_color }}
                />
                {/* {isSubmitted && (
                  <SubmitButton
                    text={"Take Screenshot"}
                    onClick={onClick}
                    buttonStyle={{ background: background_color }}
                  />
                )} */}
              </div>
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </Card>
  );
};

export default Spinner;
