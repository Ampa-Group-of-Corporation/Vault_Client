import React, { useEffect, useState } from "react";
import "./login.css";
import ForgetPasswordImg from "../../components/assets/vault_image.png";
import InputComponent from "../../components/InputComponent";
import OtpConfirmation from "../../components/OtpConfirmation";
import { useNavigate } from "react-router-dom";
import Bg from "../../components/assets/Images/01.jpg";
import LoginImg1 from "../../components/assets/vault_image.png";
import instance from "../../utills/instance";
import {
  notifyError,
  notifySuccess,
} from "../../components/NotificationService/Notification";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../components/loader/Loader";
import { createDynamicResource } from "../../redux/resourceSlice";
import { toast } from "react-toastify";
// import { auth } from "../../utills/firebase_config";

const ForgetPassword = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [openOtpModal, setOpenOtpModal] = useState(false);
  const loadingRedux = useSelector((state) => state.resource.loading);
  const dispatch = useDispatch();
  const [otp, setOtp] = useState(0);
  const [isChangePwd, setIsChangePwd] = useState(false);
  const navigation = useNavigate();

  const [state, setState] = useState({ emp_id: "", email: "" });
  const [newPwd, setNewPwd] = useState({ newPwd: "", confirm_password: "" });
  const [pwdError, setPwdError] = useState("");
  const [confirmError, setConfirmError] = useState("");
  console.log("pwdError..", pwdError);
  console.log("confirmError..", confirmError);

  const handlechange = async (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };
  const handleNewPasswordChange = (e) => {
    const { name, value } = e.target;

    const passwordRegex = /^[A-Za-z0-9@#$]*$/;

    if (!passwordRegex.test(value)) return;

    if (value.length > 8) return;

    if (name === "newPwd") {
      if (value.length > 0 && value.length < 8) {
        setPwdError("Password must be exactly 8 characters");
      } else {
        setPwdError("");
      }
    }

    if (name === "confirm_password") {
      if (value.length > 0 && value.length < 8) {
        setConfirmError("Password must be exactly 8 characters");
      } else {
        setConfirmError("");
      }
    }

    setNewPwd((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const auth_creditials = async () => {
  //   const postData = {
  //     emp_id: `EMP_MFC_${state.emp_id}`,
  //   };
  //   try {
  //     const response = await dispatch(
  //       createDynamicResource({
  //         resourceType: "auth_creditials",
  //         data: postData,
  //       })
  //     );
  //     console.log(response.payload.data.data, "response from the redux");
  //     return { data: response.payload.data.data, status: response.payload.data.data };
  //   } catch (error) {
  //     // console.log("error while login........", error);
  //     toast.error("Invalid Employee Id")
  //   }
  // };

  const auth_creditials = async () => {
    const postData = {
      emp_id: `EMP_MFC_${state.emp_id}`,
    };

    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "auth_creditials",
          data: postData,
        }),
      );

      const data = response?.payload?.data?.data;

      if (!data) {
        toast.error("Invalid Employee Id");
        return { data: null, status: false };
      }
      return { data, status: true };
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      return { data: null, status: false };
    }
  };

  useEffect(() => {
    if (state?.emp_id?.length === 5) {
      auth_creditials().then((res) => {
        if (res?.status && res?.data?.email) {
          setState((prev) => ({ ...prev, email: res.data.email }));
        } else {
          setState((prev) => ({ ...prev, email: "" }));
        }
      });
    }
  }, [state.emp_id]);

  // ------------------
  const [time, setTime] = useState("");
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(
      2,
      "0",
    )}`;
  };

  let timeInSeconds = 299;

  const startCountdown = () => {
    const intervalId = setInterval(() => {
      setTime(formatTime(timeInSeconds));

      if (timeInSeconds === 0) {
        clearInterval(intervalId);
      } else {
        timeInSeconds--;
      }
    }, 1000);
  };

  // ------------------
  const handleOtpValidation = async () => {
    const payload = {
      emp_id: `EMP_MFC_${state.emp_id}`,
    };
    try {
      const otp_response = await dispatch(
        createDynamicResource({
          resourceType: "forgetPassword",
          data: payload,
        }),
      );
      if (otp_response.payload.data.status === 200) {
        setOpenOtpModal(true);
        startCountdown();
      }
    } catch (error) {
      console.log("error occur  while generate otp validation=====>", error);
    }
  };

  const handleForgetPassword = async () => {
    const { newPwd: password, confirm_password } = newPwd;

    setPwdError("");
    setConfirmError("");

    if (
      (!password || password.trim() === "") &&
      (!confirm_password || confirm_password.trim() === "")
    ) {
      toast.error("Please enter new password and confirm password", {
        position: "top-center",
      });
      return;
    }

    let hasError = false;

    if (!password || password.trim() === "") {
      toast.error("New password is required", {
        position: "top-center",
      });
      hasError = true;
    } else if (password.length !== 8) {
      setPwdError("Password must be exactly 8 characters");
      hasError = true;
    } else {
      const passwordRegex = /^[A-Za-z0-9@#$]{8}$/;
      if (!passwordRegex.test(password)) {
        setPwdError("Password can only contain letters, numbers, @, #, $");
        toast.error("Password can only contain letters, numbers, @, #, $", {
          position: "top-center",
        });
        hasError = true;
      }
    }

    if (!confirm_password || confirm_password.trim() === "") {
      toast.error("Please confirm your password", {
        position: "top-center",
      });
      hasError = true;
    } else if (password && password !== confirm_password) {
      toast.error("Passwords do not match", {
        position: "top-center",
      });
      hasError = true;
    }

    if (hasError) return;

    const payload = {
      email: state.email,
      newPassword: confirm_password,
    };

    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "resetPassword",
          data: payload,
        }),
      );

      if (response?.payload?.data?.status === 200) {
        setNewPwd({ newPwd: "", confirm_password: "" });
        setPwdError("");
        setConfirmError("");
        navigation("/login");
      }
    } catch (error) {
      console.log("error while change the password ...", error);
      toast.error("Failed to change password. Please try again.", {
        position: "top-center",
      });
    }
  };

  return (
    <div style={{ width: "100%" }}>
      {loadingRedux && <Loader />}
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
          <h3
            style={{
              fontFamily: "Cambria",
            }}
          >
            {!isChangePwd ? "Forget Password" : "Change Password"}
          </h3>
          {!isChangePwd ? (
            <>
              {" "}
              <InputComponent
                placeholder={"Enter your Emp Id"}
                prefix={state.emp_id.length > 0 && "EMP - "}
                name={"emp_id"}
                value={state.emp_id}
                onChange={handlechange}
                inputProps={{
                  style: {
                    fontWeight: 600,
                    fontFamily: "Cambria",
                    fontSize: "14px",
                  },
                }}
                number
                maxLength={5}
              />
              {state.email.length > 0 && (
                <InputComponent
                  value={state.email}
                  inputProps={{
                    style: {
                      fontWeight: 600,
                      fontFamily: "Cambria",
                      fontSize: "14px",
                    },
                  }}
                />
              )}
              {state.email.length > 0 && (
                <button
                  className="login_btn"
                  onClick={handleOtpValidation}
                  style={{
                    fontFamily: "Cambria",
                  }}
                >
                  Request OTP
                </button>
              )}
              <div>
                <p
                  onClick={() => navigation("/login")}
                  style={{
                    color: "#8f1212",
                    fontWeight: 600,
                    fontFamily: "Cambria",
                  }}
                >
                  Back to login ?
                </p>
              </div>
            </>
          ) : (
            <>
              <InputComponent
                placeholder={"Enter your new password"}
                name={"newPwd"}
                value={newPwd.newPwd}
                onChange={handleNewPasswordChange}
                maxLength={8}
                errorText={pwdError}
              />
              {pwdError && (
                <span
                  style={{
                    color: "#d32f2f",
                    fontWeight: 600,
                    fontFamily: "Garet",
                    fontSize: "10px",
                    textDecoration: "none",
                    marginLeft: "5px",
                    lineHeight: "1",
                    letterSpacing: "1.5px",
                  }}
                >
                  {pwdError}
                </span>
              )}
              <InputComponent
                placeholder={"confirm password"}
                name={"confirm_password"}
                value={newPwd.confirm_password}
                onChange={handleNewPasswordChange}
                maxLength={8}
                errorText={confirmError}
              />
              {confirmError && (
                <span
                  style={{
                    color: "#d32f2f",
                    fontWeight: 600,
                    fontFamily: "Garet",
                    fontSize: "10px",
                    textDecoration: "none",
                    marginLeft: "5px",
                    lineHeight: "1",
                    letterSpacing: "1.5px",
                  }}
                >
                  {confirmError}
                </span>
              )}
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
        emp_id={state.emp_id}
      />
    </div>
  );
};

export default ForgetPassword;
