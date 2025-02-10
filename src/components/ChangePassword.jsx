import React, { useEffect, useState } from "react";
import SubmitButton from "./Buttons/SubmitButton";
import InputComponent from "./InputComponent";
import { Box, Card, Grid } from "@mui/material";
import { text_color } from "../utills/style";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../redux/resourceSlice";
import Cookies from "universal-cookie";

const ChangePassword = ({ reset, selectedData }) => {
  const [empList, setEmpList] = useState({
    oldPassword: "",
    newPassword: "",
    retypePassword: "",
    mobile_no: "",
    email: "",
  });
  const [ErrorMessage, setErrorMessage] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cookies = new Cookies();
  const empId = cookies.get("emp_id");

  useEffect(() => {
    if (selectedData?.mobile_no || selectedData?.email) {
      setEmpList((prevState) => ({
        ...prevState,
        mobile_no: selectedData.mobile_no,
        email: selectedData.email,
      }));
    }
  }, [selectedData]);

  const validateFields = () => {
    const errors = {};

    if (!empList.oldPassword) {
      errors.oldPassword = "Old password is required.";
    }
    if (!empList.newPassword) {
      errors.newPassword = "New password is required.";
    }
    if (!empList.retypePassword) {
      errors.retypePassword = "Please retype the new password.";
    } else if (empList.newPassword !== empList.retypePassword) {
      errors.retypePassword = "Passwords do not match.";
    }
    if (!empList.mobile_no) {
      errors.mobile_no = "Mobile number is required.";
    } else if (!/^\d{10}$/.test(empList.mobile_no)) {
      errors.mobile_no = "Mobile number must be 10 digits.";
    }
    if (!empList.email) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(empList.email)) {
      errors.email = "Invalid email format.";
    }

    setErrorMessage(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === "mobile_no" && (!/^\d*$/.test(value) || value.length > 10)) {
      return;
    }

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value && !emailRegex.test(value)) {
        return;
      }
    }

    setEmpList((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    setErrorMessage((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleUpdatePassword = async () => {
    const isValid = validateFields();

    if (!isValid) {
      toast.error("Please correct the errors before submitting.");
      return;
    }
    try {
      await dispatch(
        createDynamicResource({
          resourceType: "updateEmpSettings",
          customHeader: {
            "Content-Type": "application/json",
          },
          data: empList,
          emp_id: empId,
          successMessage: "Employee password updated successfully",
          errorMessage: "Failed to update password",
        })
      ).unwrap();
      await dispatch(
        fetchDynamicResource({
          resourceType: `getSelectedEmployee?emp_id=${empId}`,
        })
      ).unwrap();
    } catch (error) {
      console.error("Error fetching password:", error);
      toast.error("Failed to update password.");
    }
  };
  console.log(window.innerHeight, window.innerWidth);
  return (
    <div>
      <ToastContainer />
      <Card
        sx={{
          borderRadius: 3,
          width: "95%",
          height: "80vh",
          background: "#04195EFA",
          boxShadow: "none",
          marginTop: "3rem",
          marginLeft: "1rem",
          "@media (max-width: 768px)": {
            overflowY: "auto",
            // marginLeft: "10rem",
          },
          "@media (min-width: 1366px)": {
            minHeight: "600px",
          },
          "@media (min-width: 1920px)": {
            marginLeft: "10rem",
            width: "80%",
          },
          "@media (min-width: 2560px)": {
            minHeight: "900px",
          },
        }}
      >
        <Grid container spacing={2} p={3} mt={5}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Old Password"}
              isLabel
              size={"small"}
              type={"password"}
              name={"oldPassword"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList.oldPassword}
              onChange={handleInputChange}
              helperText={ErrorMessage.oldPassword}
              error={!!ErrorMessage.oldPassword}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"New Password"}
              isLabel
              size={"small"}
              type={"password"}
              name={"retypePassword"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList?.retypePassword}
              onChange={handleInputChange}
              helperText={ErrorMessage.retypePassword}
              error={!!ErrorMessage.retypePassword}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Confirm Password"}
              isLabel
              size={"small"}
              type={"password"}
              name={"newPassword"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList?.newPassword}
              onChange={handleInputChange}
              helperText={ErrorMessage.newPassword}
              error={!!ErrorMessage.newPassword}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Change Mobile No"}
              isLabel
              size={"small"}
              number
              name={"mobile_no"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList?.mobile_no}
              onChange={handleInputChange}
              helperText={ErrorMessage.mobile_no}
              error={!!ErrorMessage.mobile_no}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Change Email ID"}
              isLabel
              size={"small"}
              email
              name={"email"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList?.email}
              onChange={handleInputChange}
              helperText={ErrorMessage.email}
              error={!!ErrorMessage.email}
            />
          </Grid>

          <Grid item lg={12} md={12} sm={12} xs={12}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <SubmitButton
                  text={"Cancel"}
                  buttonStyle={{ marginTop: 10 }}
                  onClick={() => {
                    navigate("/hr/employeeprofile");
                  }}
                />
              </Box>

              <Box>
                <SubmitButton
                  text={"Update"}
                  buttonStyle={{ marginTop: 10 }}
                  onClick={handleUpdatePassword}
                />
              </Box>
            </div>
          </Grid>
        </Grid>
      </Card>
    </div>
  );
};

export default ChangePassword;
