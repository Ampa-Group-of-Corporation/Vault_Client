// import { IconButton, InputAdornment, TextField } from "@mui/material";
// import React, { useState } from "react";
// // import "./Login/login.css";

// import { IoIosEye } from "react-icons/io";
// import { FaEyeSlash } from "react-icons/fa";

// const InputComponent = ({
//   label,
//   name,
//   value ,
//   onChange,
//   error,
//   required,
//   placeholder,
//   type,
//   password,
//   isLabel,
//   size,
//   adhar,
//   edit,
//   capital,
//   email,
//   errorText,
//   style,
//   labelStyle,
//   multiline,
// }) => {
//   const [isvisible, setIsVisible] = useState(false);
//   const emailValidation =
//     /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
//   return (
//     <div
//       style={{
//         marginTop: isLabel ? "3px" : "30px",
//         marginLeft: isLabel ? "1px" : "",
//       }}
//     >
//       {isLabel && (
//         <label for="same" style={{ color: "#b1d0e0" ,...labelStyle}}>
//           {label}
//         </label>
//       )}
//       <TextField
//         fullWidth
//         placeholder={placeholder}
//         value={value}
//         size={size}
//         name={name}
//         onChange={(event) => {
//           if (onChange) {
//             let formattedValue = event.target.value; 
//             onChange(event); // Pass the whole event object
//           }
//         }}
//         multiline={multiline}
//         sx={{
//           ...style,
//           display: "block",
//           height: size === "small" ? "36px" : "50px",
//           background: "rgba(255,255,255,0.07)",
//           borderRadius: "3px",
//           padding: "0 10px",
//           marginTop: "5.8px",
//           fontSize: "14px",
//           fontWeight: "300",
//           fontFamily:'garet',
//           "& .MuiOutlinedInput-root": {
//             "& fieldset": {
//               borderColor: "transparent",
//             },
//             "&:hover fieldset": {
//               borderColor: "transparent",
//             },
//             "&.Mui-focused fieldset": {
//               borderColor: "transparent",
//             },
//           },
//           input: { color: "#e5e5e5" },
//           "& .MuiFormHelperText-root": {
//             color: "red",
//             lineHeight: "1",
//             margin: 0,
//           },
//           '& .css-1gejjct-MuiFormControl-root-MuiTextField-root':{
//             height:'auto'
//           }
//         }}
//         InputProps={{
//           endAdornment: (
//             <InputAdornment position="end">
//               {!password ? (
//                 <IconButton
//                   sx={{ color: "red", fontSize: "20px", cursor: "none" }}
//                 >
//                   {email &&
//                     !emailValidation.test(String(value).toLowerCase()) &&
//                     error &&
//                     "!"}
//                 </IconButton>
//               ) : (
//                 <IconButton onClick={() => setIsVisible(!isvisible)}>
//                   {isvisible ? <IoIosEye /> : <FaEyeSlash />}
//                 </IconButton>
//               )}
//             </InputAdornment>
//           ),
//         }}
//         type={type === "password" && isvisible ? "text" : type}
      
//         helperText={
//           email &&
//           !emailValidation.test(String(value).toLowerCase()) && (
//             <span style={{ color: "#d32f2f" }}>{errorText}</span>
//           )
//         }
       
//       />
//     </div>
//   );
// };

// export default InputComponent;

import { IconButton, InputAdornment, TextField } from "@mui/material";
import React, { useState } from "react";
import { IoIosEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa";

const InputComponent = ({
  label,
  name,
  value,
  onChange,
  error,
  required,
  placeholder,
  type,
  password,
  isLabel,
  size,
  adhar,
  edit,
  capital,
  email,
  errorText,
  style,
  labelStyle,
  multiline,
  disabled,
}) => {
  const [isvisible, setIsVisible] = useState(false);

  // Email validation regex pattern
  const emailValidation =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  // const handleInputChange = (event) => {
  //   let { value } = event?.target || {}; 
  //   if (!event.target) return;

  //   if (adhar) {
  //     value = value.replace(/[^0-9]/g, "").slice(0, 12); 
  //     let parts = [];
  //     for (let i = 0; i < value.length; i += 4) {
  //       parts.push(value.substr(i, 4));
  //     }
  //     value = parts.join(" ");
  //   }

  //   else if (capital) {
  //     value = value.charAt(0).toUpperCase() + value.slice(1);
  //   }
  //   onChange(event);
  // };
  

    const handleInputChange = (event) => {
      if (typeof onChange !== 'function') {
        console.error('onChange prop is not a function');
        return;
      }
  
      let { value } = event?.target || {};
      if (!event?.target) return;
  
      if (adhar) {
        value = value.replace(/[^0-9]/g, "").slice(0, 12);
        let parts = [];
        for (let i = 0; i < value.length; i += 4) {
          parts.push(value.substr(i, 4));
        }
        value = parts.join(" ");
      } else if (capital) {
        value = value.charAt(0).toUpperCase() + value.slice(1);
      }
  
      onChange({ target: { name, value } }); 
    };
  

  
  const isValidAadhaar = (value) => {
    const aadhaarValidation = /^[0-9]{12}$/;
    return aadhaarValidation.test(value.replace(/\s+/g, "")); // Remove spaces before testing
  };
  const getHelperText = () => {
    if (email && !emailValidation.test(String(value).toLowerCase())) {
      return errorText || "Invalid email address"; 
    }

    if (adhar && !isValidAadhaar(value)) {
      return "Aadhaar must be 12 digits long"; 
    }

    if (capital && value !== value.charAt(0).toUpperCase() + value.slice(1)) {
      return "First letter must be capitalized"; 
    }

    return ""; 
  };
  return (
    <div
      style={{
        marginTop: isLabel ? "3px" : "30px",
        marginLeft: isLabel ? "1px" : "",
      }}
    >
      {isLabel && (
        <label htmlFor={name} style={{ color: "#b1d0e0", ...labelStyle }}>
          {label}
        </label>
      )}
      <TextField
        fullWidth
        placeholder={placeholder}
        value={value}
        size={size}
        name={name}
        onChange={handleInputChange} // Use the internal onChange handler
        multiline={multiline}
        disabled={disabled}
        rows={4}
        sx={{
          ...style,
          display: "block",
          height: size === "small" ? "36px" : "50px",
          background: "rgba(255,255,255,0.07)",
          borderRadius: "3px",
          padding: "0 10px",
          marginTop: "5.8px",
          fontSize: "14px",
          fontWeight: "300",
          fontFamily: "garet",
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "transparent",
            },
            "&:hover fieldset": {
              borderColor: "transparent",
            },
            "&.Mui-focused fieldset": {
              borderColor: "transparent",
            },
            "&.css-154xyx0-MuiInputBase-root-MuiOutlinedInput-root.Mui-disabled .MuiOutlinedInput-notchedOutline":
              {
                borderColor: "transparent",
              },
          },
          input: { color: "#e5e5e5" },
          "& .MuiFormHelperText-root": {
            color: "red",
            lineHeight: "1",
            margin: 0,
          },
          '& .css-1gejjct-MuiFormControl-root-MuiTextField-root': {
            height: 'auto'
          }
        }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              {!password ? (
                <IconButton sx={{ color: "red", fontSize: "20px", cursor: "none" }}>
                  {email &&
                    !emailValidation.test(String(value).toLowerCase()) &&
                    error &&
                    "!"}
                </IconButton>
              ) : (
                <IconButton onClick={() => setIsVisible(!isvisible)}>
                  {isvisible ? <IoIosEye /> : <FaEyeSlash />}
                </IconButton>
              )}
            </InputAdornment>
          ),
        }}
        type={type === "password" && isvisible ? "text" : type}
        helperText={getHelperText()}
      />
    </div>
  );
};

export default InputComponent;

