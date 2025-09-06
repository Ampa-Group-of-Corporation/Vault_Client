import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { TextField } from "@mui/material";
import { keyframes, styled } from "@mui/material/styles";
import  instance  from "../utills/instance";
import { notifyError, notifySuccess } from "./NotificationService/Notification";
import { useDispatch, useSelector } from "react-redux";
import { createDynamicResource } from "../redux/resourceSlice";
import Loader from "./loader/Loader";

const shake = keyframes`
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
`;

const StyledTextField = styled(TextField)(({ hasError, isShaking }) => ({
  border: `1px solid ${hasError ? "red" : "#ccc"}`,
  animation: isShaking ? `${shake} 0.1s` : "none",
  borderRadius: 4,
  margin: 4,
}));

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "#ffffff",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

const OtpConfirmation = ({
  modalopen,
  onClose,
  otp_value,
  setIsChangePwd,
  reset,
  time,
  resendOtp,
  emp_id,
}) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [isOtpIncorrect, setIsOtpIncorrect] = useState(false);
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.resource.loading);
  const inputRefs = useRef([]);
  const handleChange = (event, index) => {
    const { value } = event.target;
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (newOtp.every((val) => val === "")) {
      setIsOtpIncorrect(false);
    }

    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1].focus();
    }

    if (index === otp.length - 1 && value) {
      verifyOtp(newOtp.join(""));
      setIsOtpIncorrect(false);
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };
  const verifyOtp = async (enteredOtp) => {
    try {
      const otpVerify_response = await dispatch(
        createDynamicResource({
          resourceType: `verifedOtp`,
          params: {
            emp_id: `EMP_MFC_${emp_id}`,
            otp: enteredOtp,
          },
        })
      );
      if (otpVerify_response.payload.data.status === 200) {
        setIsChangePwd(true);
        onClose(false);
        setOtp(["", "", "", ""]);
        // reset((data)=>{
        // return (
        //   {...data,emp_id:"",email:''}
        // )
        // })
      }
    } catch (error) {
      setIsOtpIncorrect(true);
      console.log("error in  while otp verified... in front end ..");
    }
  };
  const handleResendClick = () => {
    resendOtp();
    setIsOtpIncorrect(false);
    setOtp(["", "", "", ""]);
    inputRefs.current[0].focus();
  };

  return (
    <div>
      {loading && <Loader />}
      <Modal
        open={modalopen}
        onClose={onClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography variant="h5" component="h2" gutterBottom>
            OTP Verification
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
            {[0, 1, 2, 3].map((index) => (
              <StyledTextField
                key={index}
                id={`otp-input-${index}`}
                value={otp[index]}
                onChange={(event) => handleChange(event, index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                hasError={isOtpIncorrect}
                isShaking={isOtpIncorrect}
                sx={{ width: "45px", mr: 1 }}
                inputProps={{ maxLength: 1 }}
                variant="outlined"
                size="small"
                inputRef={(el) => (inputRefs.current[index] = el)}
              />
            ))}
          </Box>
          <Box p={1} sx={{
            display:"flex",
            alignItems:"center",
            justifyContent:"space-between",
          }}>
            <Typography
            id="modal-modal-description"
            sx={{ mt: 2, color: time === "00:00" ? "red" : "inherit" }}
          >
            {time === "00:00" ?
              "Timeout"
           : `Time remaining: ${time}`}
          </Typography>
          {time === "00:00" && (
            <Button
              variant="contained"
              color="primary"
              onClick={handleResendClick}
              sx={{ mt: 2 }}
            >
              Resend OTP
            </Button>
          )}
          </Box>
        </Box>
      </Modal>
    </div>
  );
};

export default OtpConfirmation;
