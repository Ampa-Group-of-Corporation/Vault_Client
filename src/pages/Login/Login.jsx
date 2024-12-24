import React, { useEffect, useState } from "react";
import "./login.css";
import Bg from "../../components/assets/Images/01.jpg";
import LoginImg1 from "../../components/assets/vault_image.png";
import InputComponent from "../../components/InputComponent";
import { instance } from "../../utills/instance";
import { useLocation, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../utills/firebase_config";
import { notifySuccess } from "../../components/NotificationService/Notification";
import Cookies from "universal-cookie";
import Loader from "../../components/loader/Loader";

const Login = () => {
  const [state, setState] = useState({ emp_id: "", pwd: "", error: "" });
  const [emp_idError, setEmp_idError] = useState({});
  const [empRole, setEmpRole] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigate();
  const cookies = new Cookies();
  const handlechange = (e) => {
    const { name, value } = e.target;

    setState({ ...state, [name]: value });
    setEmp_idError({ ...emp_idError, error: "" });
    if (state.error) {
      setState({ ...state, error: "" });
    }
  };
  let current_pwd;
  const auth_creditials = async () => {
    if (state.pwd === "") {
      setState({ ...state, error: "Please enter the password !" });
    }
    try {
      current_pwd = state.pwd;
      const response = await instance.post(`/auth_creditials`, {
        emp_id: `EMP_MFC_${state.emp_id}`,
        pwd: state.pwd,
      });

      if (response.status === 200) {
        cookies.set("emp_role", response.data.emp_role,{path:'/'});
        cookies.set("department", response.data.department,{path:'/'});
        cookies.set("emp_id", response.data.emp_id,{path:'/'});
        cookies.set("emp_name", response.data.full_name,{path:'/'});
        setEmpRole(response.data);
      }

      return { data: response.data, status: response.status };
    } catch (error) {
      setEmp_idError({ ...emp_idError, error: error.response.data.error });
    }
  };
 

  const handleLogInSubmit = async (e) => {
    
    try {
      const auth_response = await auth_creditials();
      if (auth_response.status === 200) {
        const email = auth_response?.data?.email;
        try {
          const userCredential = await signInWithEmailAndPassword(
            auth,
            auth_response?.data?.email,
            state.pwd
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
            if (response) {
              window.location.href = "/home";
              notifySuccess("Login successfully");
            
            }
          
          }
        } catch (firebaseError) {
          setLoading(false);
          setState({
            ...state,
            error: firebaseError?.code?.split("/")[1],
            pwd: "",
          });
        }
      }
    } catch (error) {
      setLoading(false);
      if (error.response) {
        setState({
          ...state,
          error: error.response.data.message || "Something went wrong!",
        });
      } else {
        console.log("Unexpected error:", error);
      }
    }
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleLogInSubmit();
    }
  };

  // const logout = async () => {
  //   try {
  //     const currentUser = auth.currentUser;
  //     if (!currentUser) {
  //       console.error("No current user is logged in");
  //       return;
  //     }
  //     const idToken = await currentUser.getIdToken(true);

  //     const response = await instance.post(
  //       "/logout",

  //       {
  //         headers: {
  //           Authorization: `Bearer ${idToken}`,
  //         },
  //       }
  //     );

  //     if (response.status === 200) {
  //       await auth.signOut();
  //       console.log("User signed out successfully");
  //       navigation("/development/group");
  //     }
  //   } catch (error) {
  //     console.log("Front end error during logout...", error);
  //   }
  // };

  // console.log("current user=====>",auth.currentUser)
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
        <img src={LoginImg1} alt="login_image" style={{ width: "100%" }} />
      </div>
      <div className="form">
        <h3>Login</h3>
        <InputComponent
          label={"Emp-ID"}
          placeholder={"Enter your Emp Id"}
          prefix={state.emp_id.length > 0 && "EMP - "}
          name={"emp_id"}
          value={state.emp_id}
          onChange={handlechange}
          number
          errorText={emp_idError.error}
          onKeyPress={handleKeyPress}
        />
        <InputComponent
          label={"Password"}
          placeholder={"Password"}
          type={"password"}
          name={"pwd"}
          value={state.pwd}
          password
          onChange={handlechange}
          pswdIcon
          errorText={state.error}
          onKeyPress={handleKeyPress}
        />
        {/* <button className="login_btn" onClick={handleLogInSubmit}>
          Log In
        </button> */}

        <button
          className="login_btn"
          onClick={handleLogInSubmit}
          disabled={loading}
        >
          {loading ? <span className="spinner"></span> : "Log In"}
        </button>

        {/* <div>
          <p onClick={() => navigation("/forgetPassword")}>Forgot password?</p>
        </div> */}
      </div>
      {loading&&<Loader/>}
    </div>
  );
};

export default Login;
