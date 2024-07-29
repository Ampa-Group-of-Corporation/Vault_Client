import React from "react";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { side_bar_bg } from "../utills/style";
import { Avatar, Divider } from "@mui/material";
import avatar_img from './assets/avatar.jpg'
import PowerSettingsNewOutlinedIcon from '@mui/icons-material/PowerSettingsNewOutlined';
import '../components/dashboard/dashboard.css'
const SideBarComponent = () => {
  return (
    <div style={{ position: "relative", borderRadius: "20px" }} className="mobile_sideBar">
      <Sidebar
        style={{
          position: "absolute",
          top: "0%",
          left: "0",
          backdropFilter: "blur(1rem)",
          zIndex: 2,
          borderRadius: "0px 10px 10px 0",
          background: "#40688260",
          padding:'10px',
          width:'200px',
          minWidth:'200px'
        }}
        rootStyles={{
          [`.css-dip3t8`]: {
            background: "none",
            border: "none",
          },
          [`.css-a6u2eu`]: {
            borderColor: "none",
          },

          [`.css-6h09gd`]: {
            borderColor: "red",
          },
        
        }}
      >
        <div style={{display:'flex',justifyContent:"space-between",alignItems:'center',padding:'15px'}}>
          <div>
            <Avatar
              alt="Remy Sharp"
              src={avatar_img}
              style={{ width: "minContent" }}
            />
          </div>
          <div style={{ color: "#b1d0e0"}}>
            <h3 style={{color:'rgba(255, 255, 255, 0.5)',fontSize:'12px'}}> software Developer</h3>
            <p style={{fontSize:'14px'}}>Gowtham Raj</p>
          </div>
        </div>
        <Menu
          style={{  height: "100vh" }}
          rootStyles={{
            [`.ps-menu-button:hover `]: {
              background: "#0004",
              borderRadius: "40px",
            },
            color: "#b1d0e0",
            [`.css-18unl23`]: {
              background: "none",
            },
          }}
        >
          <SubMenu label="Home">
            <MenuItem> Example 1 </MenuItem>
            <MenuItem> Example 2 </MenuItem>
          </SubMenu>
          <Divider  component="li" sx={{ borderColor:'rgb(233 233 233 / 12%)' }} />
          <SubMenu label="Group">
            <MenuItem> Example 1 </MenuItem>
            <MenuItem> Example 2 </MenuItem>
          </SubMenu>
          <Divider  component="li" sx={{ borderColor:'rgb(233 233 233 / 12%)' }} />

          <div style={{position:'absolute',bottom:'100px',width:'100%',textAlign:'center'}}>
          

            <Divider  component="li" sx={{borderColor:'rgb(233 233 233 / 12%)'}} />
            
            <p style={{padding:'5px',display:'flex',justifyContent:'center',alignItems:'center',cursor:'pointer'}}><PowerSettingsNewOutlinedIcon />&nbsp; Sign out</p>
            </div>
     
        </Menu>
      
       
      </Sidebar>
      
    </div>
  );
};

export default SideBarComponent;
