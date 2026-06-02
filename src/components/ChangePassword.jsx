import React, { useEffect, useState } from "react";
import SubmitButton from "./Buttons/SubmitButton";
import InputComponent from "./InputComponent";
import { Box, Card, Grid } from "@mui/material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
  updateDynamicResource,
} from "../redux/resourceSlice";
import Cookies from "universal-cookie";
import Loader from "./loader/Loader";
import { background_color } from "../utills/style";

const ChangePassword = () => {
  const [empList, setEmpList] = useState({
    oldPassword: "",
    email: "",
    mobile_no: "",
    newPassword: "",
    retypePassword: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({});
  const cookies = new Cookies();
  const empId = cookies.get("emp_id");
  const loadingRedux = useSelector((state) => state.resource.loading);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await dispatch(
          fetchDynamicResource({
            resourceType: `getSelectedEmployee?emp_id=${empId}`,
          }),
        );
        setEmployee(response.payload.data);
      } catch (error) {
        console.log("error", error.message);
      }
    };

    fetchData();
  }, [empId]);

  useEffect(() => {
    if (employee) {
      setEmpList((prev) => ({
        ...prev,
        email: employee?.email || "",
        mobile_no: employee?.mobile_no || "",
        oldPassword: employee?.password || "",
      }));
    }
  }, [employee]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    if (name === "mobile_no" && (!/^\d*$/.test(value) || value.length > 10))
      return;

    if (name === "email") {
      const newEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value && !newEmailRegex.test(value)) return;
    }
    if (name === "newPassword" || name === "retypePassword") {
      const passwordRegex = /^[A-Za-z0-9@#$]*$/;
      if (!passwordRegex.test(value) || value.length > 8) return;
    }

    if (name === "newPassword" || name === "retypePassword") {
      const passwordRegex = /^[A-Za-z0-9@#$]*$/;
      if (!passwordRegex.test(value) || value.length > 8) return;
    }

    setEmpList((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdatePassword = async () => {
    const { newPassword, retypePassword, email, mobile_no, oldPassword } =
      empList;

    if (!newPassword || !retypePassword) {
      toast.error("Please fill both password fields", {
        position: "top-center",
        style: { fontSize: "16px" },
      });
      return false;
    }

    if (newPassword !== retypePassword) {
      toast.error("Passwords do not match", {
        position: "top-center",
        style: { fontSize: "16px" },
      });
      return false;
    }

    const payload = {
      password: newPassword || oldPassword,
      email,
      mobile_no,
    };

    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateEmployee",
          data: payload,
          params: { emp_id: empId },
          headers: { "Content-Type": "multipart/form-data" },
        }),
      );

      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getSelectedEmployee",
            params: { emp_id: empId },
          }),
        );
        setEmpList((prev) => ({
          ...prev,
          newPassword: "",
          retypePassword: "",
        }));
        return true;
      }

      return false;
    } catch (error) {
      console.error("Error:", error);
      return false;
    }
  };

  return (
    <div>
      {loadingRedux && <Loader />}
      <ToastContainer />
      <Card
        sx={{
          background: background_color,
          padding: "12px",
          backdropFilter: "blur(10px)",
          marginTop: "1.5rem",
        }}
      >
        <Grid container spacing={2} p={3}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Old Password"}
              isLabel
              size="small"
              name={"oldPassword"}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList?.oldPassword}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"New Password"}
              isLabel
              size="small"
              type="text"
              name="newPassword"
              maxLength={8}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList.newPassword}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Retype Password"}
              isLabel
              size="small"
              type="text"
              name="retypePassword"
              maxLength={8}
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList.retypePassword}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Change Mobile No"}
              isLabel
              size="small"
              name="mobile_no"
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList.mobile_no}
              onChange={handleInputChange}
              prefix={"+91"}
              number
              maxLength={10}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Change Email ID"}
              isLabel
              size="small"
              name="email"
              labelStyle={{
                margin: 5,
                color: "#b1d0e0",
                fontSize: 16,
                fontWeight: 600,
              }}
              value={empList.email}
              onChange={handleInputChange}
              disabled
            />
          </Grid>
          <Grid item lg={12} md={12} sm={12} xs={12} mt={6}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <SubmitButton
                text="Cancel"
                buttonStyle={{ marginTop: 10 }}
                onClick={() => navigate("/hr/employeeprofile")}
              />
              <SubmitButton
                text="Update"
                buttonStyle={{ marginTop: 10 }}
                onClick={async () => {
                  const success = await handleUpdatePassword();
                  if (success) {
                    navigate("/#")
                  }
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Card>
    </div>
  );
};

export default ChangePassword;
