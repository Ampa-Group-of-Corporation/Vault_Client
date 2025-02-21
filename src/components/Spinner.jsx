import { Button, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";
import { Wheel } from "react-custom-roulette";
import spinImg from "../components/assets/Images/logo.png";

const Spinner = () => {
  const [selectedMembers, setSelectedMembers] = useState(4);
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [data, setData] = useState([]);

  useEffect(() => {
    const generateRandomNumbers = (count, exclude) => {
      const numbers = [];
      while (numbers.length < count) {
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        if (randomNum !== exclude && !numbers.includes(randomNum)) {
          numbers.push(randomNum);
        }
      }
      return numbers;
    };

    const staticNumbers = generateRandomNumbers(selectedMembers, null);
    if (staticNumbers.length > 0) {
      const formattedData = staticNumbers.map((num) => ({
        option: num.toString(),
      }));
      setData(formattedData);
    }
  }, [selectedMembers]);

  const handleSpinClick = () => {
    if (data.length === 0) return;
    if (!mustSpin) {
      const newPrizeNumber = Math.floor(Math.random() * data.length);
      setPrizeNumber(newPrizeNumber);
      setMustSpin(true);

      setTimeout(() => {
        setMustSpin(false);
      }, 0);
    }
  };

  return (
    <div>
      <Grid container spacing={2}>
        <div>
          <label>Select number of members:</label>
          <select
            value={selectedMembers}
            onChange={(e) => setSelectedMembers(Number(e.target.value))}
          >
            <option value={2}>2 Members</option>
            <option value={4}>4 Members</option>
            <option value={8}>8 Members</option>
            <option value={12}>12 Members</option>
            <option value={14}>14 Members</option>
          </select>
        </div>

        <div
          style={{
            width: "478px",
            height: "478px",
            background:
              "radial-gradient(circle, rgb(251, 231, 120) 58%, rgb(114 70 16) 72%)",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
            position: "relative",
            left: "10%",
            transition: "transform 0.5s ease-in-out",
            transform: mustSpin ? "rotate(360deg)" : "rotate(0deg)",
            marginTop: 10,
          }}
        >
          {data.length > 0 ? (
            <Wheel
              mustStartSpinning={mustSpin}
              prizeNumber={prizeNumber}
              data={data}
              backgroundColors={["#c80003", "#f3d0b1"]}
              textColors={["#b98230", "#c80003"]}
              outerBorderColor={"#ab6c20"}
              outerBorderWidth={6}
              innerRadius={10}
              innerBorderColor={["#710103", "#c78220"]}
              innerBorderWidth={8}
              radiusLineColor={"#aa6c1f"}
              radiusLineWidth={0}
              fontSize={20}
              animationDuration={1}
              animationEase="cubic-bezier(0.68, -0.55, 0.27, 1.55)"
            />
          ) : (
            <p>Loading spinner...</p>
          )}

          <div
            style={{
              position: "absolute",
              width: "80px",
              height: "80px",
              background: "radial-gradient(circle, #504123, #594a1c)",
              borderRadius: "50%",
              boxShadow: "0 0 10px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src={spinImg}
              alt="M"
              style={{ width: 52, height: 45, marginLeft: 14, marginTop: 17 }}
            />
          </div>
        </div>

        <Grid item xl={12} lg={12} md={12} sm={12} xs={12} mt={-10} ml={10}>
          <Button
            variant="contained"
            color="success"
            onClick={handleSpinClick}
            disabled={data.length === 0}
          >
            Spin
          </Button>
        </Grid>
      </Grid>
    </div>
  );
};

export default Spinner;
