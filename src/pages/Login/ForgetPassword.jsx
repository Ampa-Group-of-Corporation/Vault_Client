import React, { useEffect, useState } from "react";
import "./login.css";
import ForgetPasswordImg from "../../components/assets/vault_image.png";
import InputComponent from "../../components/InputComponent";
import OtpConfirmation from "../../components/OtpConfirmation";
import { useNavigate } from "react-router-dom";
import Bg from "../../components/assets/Images/01.jpg";
import LoginImg1 from "../../components/assets/vault_image.png";
import { instance } from "../../utills/instance";
import {
  notifyError,
  notifySuccess,
} from "../../components/NotificationService/Notification";
import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../../utills/firebase_config";

const ForgetPassword = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [openOtpModal, setOpenOtpModal] = useState(false);
  const [otp, setOtp] = useState(0);
  const [isChangePwd, setIsChangePwd] = useState(false);
  const navigation = useNavigate();

  const [state, setState] = useState({ emp_id: "", email: "" });
  const [newPwd, setNewPwd] = useState({ newPwd: "", confirm_password: "" });
  const handlechange = async (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };
  const handleNewPasswordChange = (e) => {
    const { name, value } = e.target;
    setNewPwd({ ...newPwd, [name]: value });
  };

  const auth_creditials = async () => {
    try {
      const response = await instance.post(`/auth_creditials`, {
        emp_id: `EMP_MFC_${state.emp_id}`,
      });
      return { data: response.data, status: response.status };
    } catch (error) {
      console.log("error while login........", error);
    }
  };

  useEffect(() => {
    if (state?.emp_id?.length === 5) {
      auth_creditials().then((res) =>
        setState({ ...state, email: res?.data?.email })
      );
    }
  }, [state.emp_id]);
  // ------------------
  const [time, setTime] = useState("");
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(
      2,
      "0"
    )}`;
  };

  let timeInSeconds = 59;

  const startCountdown = () => {
    const intervalId = setInterval(() => {
      setTime(formatTime(timeInSeconds));
      // console.log("Formatted time:", formatTime(timeInSeconds)); 

      if (timeInSeconds === 0) {
        clearInterval(intervalId);
        console.log("Countdown finished!");
      } else {
        timeInSeconds--;
      }
    }, 1000);
  };

  // ------------------
  const handleOtpValidation = async () => {
    try {
      const otp_response = await instance.post(
        `/otp_verfication?emp_id=${state.emp_id}&email=${state.email}`
      );
      if (otp_response.status === 200) {
        notifySuccess("OTP has sent to your email ..!");
        setOpenOtpModal(true);
        setOtp(otp_response.data.otp);
        startCountdown();
      }
    } catch (error) {
      console.log("error occur  while generate otp validation=====>", error);
    }
  };
  // console.log("state values", state);

  const handleForgetPassword = async () => {
    const { email, emp_id } = state;
    try {
      const response = await instance.post(
        `/forgetPassword?emp_id=${emp_id}&confirm_password=${newPwd.confirm_password}`
      );
      if (response.status === 200) {
        notifySuccess("Password  has been changed !");
        // const userCredential=await signInWithEmailAndPassword(auth,state.email,)
        setNewPwd({ ...newPwd, newPwd: "", confirm_password: "" });
        navigation("/login");
      }
    } catch (error) {
      console.log("error while change the password ...", error);
      notifyError("Something went wrong !");
    }
  };
  return (
    <div style={{ width: "100%" }}>
      <div style={{ width: "100%", height: "100vh", position: "relative" }}>
        <div
          className="background"
          style={{
            backgroundImage: `url(${Bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            zIndex: -1,
            opacity: " 25% ",
          }}
        ></div>
        <div style={{ zIndex: 1, position: "relative" }}></div>
        <div style={{ width: "350px" }}>
          <img src={LoginImg1} alt="login_image" style={{ width: "100%" }} />
        </div>
        <div className="form">
          <h3>{!isChangePwd ? "Forget Password" : "Change Password"}</h3>
          {!isChangePwd ? (
            <>
              {" "}
              <InputComponent
                placeholder={"Enter your Emp Id"}
                prefix={state.emp_id.length > 0 && "EMP - "}
                name={"emp_id"}
                value={state.emp_id}
                onChange={handlechange}
                number
              />
              {state.email.length > 0 && <InputComponent value={state.email} />}
              {state.email.length > 0 && (
                <button className="login_btn" onClick={handleOtpValidation}>
                  Request OTP
                </button>
              )}
              <div>
                <p onClick={() => navigation("/login")}>Back to login ?</p>
              </div>
            </>
          ) : (
            <>
              <InputComponent
                placeholder={"Enter your new password"}
                name={"newPwd"}
                value={newPwd.newPwd}
                onChange={handleNewPasswordChange}
              />
              <InputComponent
                placeholder={"confirm password"}
                name={"confirm_password"}
                value={newPwd.confirm_password}
                onChange={handleNewPasswordChange}
              />
              <button className="login_btn" onClick={handleForgetPassword}>
                Save
              </button>
            </>
          )}
        </div>
      </div>
      <OtpConfirmation
        resendOtp={handleOtpValidation}
        otp_value={otp}
        time={time}
        modalopen={openOtpModal}
        onClose={() => setOpenOtpModal(false)}
        setIsChangePwd={setIsChangePwd}
        reset={setState}
      />
    </div>
  );
};

export default ForgetPassword;
