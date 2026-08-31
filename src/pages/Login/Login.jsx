import React, { useState } from "react";
import "./login.css";
import Bg from "../../components/assets/Images/01.jpg";
import LoginImg1 from "../../components/assets/vault_image.png";
import InputComponent from "../../components/InputComponent";
import instance from "../../utills/instance";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../utills/firebase_config";
import { notifySuccess } from "../../components/NotificationService/Notification";
import Cookies from "universal-cookie";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import Loader from "../../components/loader/Loader";

const Login = () => {
  const [state, setState] = useState({ emp_id: "", pwd: "", error: "" });
  const [emp_idError, setEmp_idError] = useState({});
  const [empRole, setEmpRole] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fontLoaded, setFontLoaded] = useState(false);
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const cookies = new Cookies();

  const handlechange = (e) => {
    const { name, value } = e.target;
    if (name === "emp_id") {
      // if (!/^\d*$/.test(value)) return;
      // if (value.length > 5) return;
    }
    if (name === "pwd") {
      if (!/^[A-Za-z0-9@$&*#]*$/.test(value)) return;
      if (value.length > 15) return;
    }
    setState({ ...state, [name]: value });

    setEmp_idError({ ...emp_idError, error: "" });

    if (state.error) {
      setState({ ...state, error: "" });
    }
  };

  let current_pwd;
  const showAlert = (title, text) => {
    Swal.fire({
      icon: "error",
      title: title,
      text: text,
      showConfirmButton: false,
      showCloseButton: true,
      width: "450px",
      customClass: {
        title: "swal2-title-small",
        popup: "swal2-popup-small",
        htmlContainer: "swal2-text-small",
      },
    });
  };

  const auth_creditials = async () => {
    if (!state.emp_id) {
      showAlert("Please enter your Employee ID and Password for Login.");
      setLoading(false);
      return;
    }
    if (!state.pwd) {
      showAlert("Please enter your Password for Login.");
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      current_pwd = state.pwd;
      const response = await instance.post(`/auth_creditials`, {
        emp_id: `EMP_MFC_${state.emp_id}`,
        pwd: state.pwd,
      });

      console.log("response***",response);
      

      const cookieOptions = {
        path: "/",
        httpOnly: false,
        secure: process.env.NODE_ENV === "production", // HTTPS only in production
        sameSite: "strict",
        maxAge: 60 * 60 * 8, // 8 hours
      };      

      if (response.status === 200) {
        cookies.set("emp_role", response.data.emp_role, cookieOptions);
        cookies.set("department", response.data.department, cookieOptions);
        cookies.set("designation", response.data.designation, cookieOptions);
        cookies.set("email", response.data.email, cookieOptions);
        cookies.set("emp_rights", response.data.emp_rights, cookieOptions);
        cookies.set("emp_id", response.data.emp_id, cookieOptions);
        cookies.set("emp_name", response.data.full_name, cookieOptions);
        cookies.set("branch", response.data.branch, cookieOptions);
        cookies.set("canvasser_activity", response.data.canvasser_activity, cookieOptions);
        setEmpRole(response.data);
        setLoading(false);
      }

      return { data: response.data, status: response.status };
    } catch (error) {
      setEmp_idError({
        ...emp_idError,
        error: error.response?.data?.error || "Unknown error",
      });
      showAlert(
        "Login Failed",
        error.response?.data?.error || "Invalid credentials!",
      );
    } finally {
      setLoading(false); // ✅ always reset loading
    }
  };

  React.useEffect(() => {
    document.fonts.ready.then(() => {
      setFontLoaded(true);
    });
  }, []);

  if (!fontLoaded) return <Loader />;
  const handleLogInSubmit = async (e) => {
    // if (e) e.preventDefault();

    if (state.emp_id.trim() === "" && state.pwd.trim() === "") {
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Please enter Employee ID and Password.",
        showConfirmButton: false,
        showCloseButton: true,
        width: "450px",
        customClass: {
          title: "swal2-title-small",
          popup: "swal2-popup-small",
          htmlContainer: "swal2-text-small",
        },
      });
      return;
    }
    // 2️⃣ Emp ID blank & Password invalid
    else if (
      state.emp_id.trim() === "" &&
      !/^[A-Za-z0-9@$&*#]+$/.test(state.pwd)
    ) {
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Employee ID is blank and Password is invalid.",
        showConfirmButton: false,
        showCloseButton: true,
        width: "450px",
        customClass: {
          title: "swal2-title-small",
          popup: "swal2-popup-small",
          htmlContainer: "swal2-text-small",
        },
      });
      return;
    }

    // 3️⃣ Emp ID blank only
    else if (state.emp_id.trim() === "") {
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Please enter Employee ID.",
        showConfirmButton: false,
        showCloseButton: true,
        width: "450px",
        customClass: {
          title: "swal2-title-small",
          popup: "swal2-popup-small",
          htmlContainer: "swal2-text-small",
        },
      });
      return;
    }
    // 4️⃣ Password invalid only
    else if (!/^[A-Za-z0-9@$&*#]+$/.test(state.pwd)) {
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Please enter your Password.",
        showConfirmButton: false,
        showCloseButton: true,
        width: "450px",
        customClass: {
          title: "swal2-title-small",
          popup: "swal2-popup-small",
          htmlContainer: "swal2-text-small",
        },
      });
      return;
    }
    try {
      const auth_response = await auth_creditials();
      if (auth_response.status === 200) {
        const email = auth_response?.data?.email;
        setLoading(true);
        try {
          const userCredential = await signInWithEmailAndPassword(
            auth,
            auth_response?.data?.email,
            state.pwd,
          );
          const user = userCredential.user;
          if (user) {
            const idToken = await user.getIdToken();
            const response = await instance.post("/login", {
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${idToken}`,
              },
              body: JSON.stringify({ email }),
            });
            console.log("response..",response);
            
            if (response) {
              setLoading(false);
              window.location.href = "/";
              notifySuccess("Login successfully");
            }
          }
        } catch (firebaseError) {
          setLoading(false);
          setState({
            ...state,
            error: "Invalid email or password!",
            pwd: "",
          });
          Swal.fire({
            icon: "error",
            title: "Login Failed",
            text: "Password incorrect. Please enter the correct password!",
            showConfirmButton: false,
            showCloseButton: true,
            width: "450px",
            customClass: {
              title: "swal2-title-small",
              popup: "swal2-popup-small",
              htmlContainer: "swal2-text-small",
            },
          });
        }
      }
    } catch (error) {
      setLoading(false);
      console.log("Unexpected error:", error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      // e.preventDefault();
      handleLogInSubmit(e);
    }
  };

  return (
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
        <img
          src={LoginImg1}
          alt="login_image"
          data-testid="login_image"
          style={{ width: "100%" }}
        />
      </div>
      <div className="form">
        <h3
          style={{
            fontFamily: "Cambria",
            fontWeight: "700",
            letterSpacing: 5,
          }}
          data-testid="login_heading"
        >
          Login
        </h3>
        <InputComponent
          label={"Emp-ID"}
          placeholder={"Enter your Emp Id"}
          inputProps={{
            style: {
              fontWeight: 600,
              fontFamily: "Cambria",
              fontSize: "14px",
            },
          }}
          prefix={state.emp_id.length > 0 && "EMP - "}
          name={"emp_id"}
          value={state.emp_id}
          onChange={handlechange}
          errorText={emp_idError.error}
          test_id={"emp_id"}
          onKeyPress={handleKeyPress}
          number
          minLength={5}
        />
        <InputComponent
          label={"Password"}
          placeholder={"Password"}
          inputProps={{
            style: {
              fontWeight: 600,
              fontFamily: "Cambria",
              fontSize: "14px",
            },
          }}
          type={"password"}
          name={"pwd"}
          value={state.pwd}
          password
          onChange={handlechange}
          pswdIcon
          test_id={"emp_password"}
          errorText={state.error}
          onKeyPress={handleKeyPress}
          // minLength={6}
        />
        <button
          className={!loading ? "login_btn" : "login_btn_loading"}
          onClick={handleLogInSubmit}
          disabled={loading}
          data-testid="login_btn"
        >
          {loading ? (
            <span className="spinner"></span>
          ) : (
            <span
              style={{
                fontWeight: 600,
                fontFamily: "Cambria",
                fontSize: "16px",
                color: "black",
              }}
            >
              Log In
            </span>
          )}
        </button>

        <div
          style={{
            paddingTop: "16px",
          }}
        >
          <Link
            to="/forgetPassword"
            // onClick={() => navigation("/forgetPassword")}
            data-testid="forgot_btn"
            style={{
              color: "#8f1212",
              fontWeight: 600,
              fontFamily: "Cambria",
            }}
          >
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
