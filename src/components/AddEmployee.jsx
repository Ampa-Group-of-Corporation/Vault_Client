import React, { useEffect, useState } from "react";
import ApplicationForm from "./ApplicationForm";
import { FaAddressCard, FaTv, FaUser } from "react-icons/fa";
import { IoDocumentAttach, IoSettings } from "react-icons/io5";
import { Card } from "@mui/material";
import { background_color } from "../utills/style";
import { useDispatch, useSelector } from "react-redux";
import { fetchDynamicResource, getResourceCode } from "../redux/resourceSlice";

const AddEmployee = () => {
    const getAllBranch = useSelector((state) => getResourceCode(state,"getAllBranches"))
    const dispatch = useDispatch()
    const [hoverIndex, setHoverIndex] = useState(null);

    const arr = [
        {
          icon: (
            <FaUser size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
          ),
          name: "personal_details",
        },
        {
          icon: (
            <FaAddressCard
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          ),
          name: "address_details",
        },
    
        {
          icon: (
            <FaTv
              size={hoverIndex === 2 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          ),
          name: "roles&rights",
        },
    
        {
          icon: (
            <IoDocumentAttach 
              size={hoverIndex === 3 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          ),
          name: "document_details",
        },
        {
          icon: (
            <IoSettings
              size={hoverIndex === 4 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          ),
          name: "change_password",
        },
      ];

      useEffect(()=>{
       dispatch(fetchDynamicResource({
        resourceType:"getAllBranches"
       }))
      },[dispatch])
   

    const branchList = getAllBranch?.branches?.map((item)=> ({
      id:`${item.id}`,
      name:`${item.branch}`
    }))
   
  return (
    <div>
       <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
      <ApplicationForm
        data={arr}
        configrationText={"employee_created"}
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
        modalForm
        branchList={branchList}
      />
      </Card>
    </div>
  );
};

export default AddEmployee;
