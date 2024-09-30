import React, { useState } from "react";
import "./login.css";
import ForgetPasswordImg from "../../components/assets/vault_image.png";
import InputComponent from "../../components/InputComponent";
import OtpConfirmation from "../../components/OtpConfirmation"; // Import OtpConfirmation modal

const ForgetPassword = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [openOtpModal, setOpenOtpModal] = useState(false); // State to control OTP modal

  const handleOtpRequest = (e) => {
    e.preventDefault();
    // Logic to send OTP
    setOtpSent(true);
    setOpenOtpModal(true); // Open OTP modal after sending OTP
  };

  const handleOtpClose = () => {
    setOpenOtpModal(false); // Close the OTP modal when verified
  };

  return (
    <div style={{ width: "100%" }}>
      <div style={{ width: "350px" }}>
        <img
          src={ForgetPasswordImg}
          alt="forget_password_image"
          style={{ width: "100%" }}
        />
      </div>

      <div>
        <div className="background">
        </div>
        <form onSubmit={handleOtpRequest}>
          <h3>Forget Password</h3>

          <InputComponent
            label={"Employee ID"}
            placeholder={"Enter your Employee ID"}
            value={employeeId}
            onChange={setEmployeeId}
            required
          />
          <InputComponent
            label={"Email"}
            placeholder={"Your associated email"}
            value={email}
            onChange={setEmail}
            disabled={true} // Disable the email input
          />

          <button className="reset_btn" type="submit">
            Request OTP
          </button>
        </form>

        {/* OTP Confirmation Modal */}
        <OtpConfirmation open={openOtpModal} handleClose={handleOtpClose} />
      </div>
    </div>
  );
};

export default ForgetPassword;
