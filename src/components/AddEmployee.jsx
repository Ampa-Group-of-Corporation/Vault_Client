import React, { useEffect, useState } from "react";
import ApplicationForm from "./ApplicationForm";
import { FaAddressCard, FaTv, FaUser } from "react-icons/fa";
import { IoDocumentAttach, IoSettings } from "react-icons/io5";
import { Card } from "@mui/material";
import { background_color } from "../utills/style";
import { useDispatch, useSelector } from "react-redux";
import { fetchDynamicResource } from "../redux/resourceSlice";
import TooltipHover from "../utills/Tooltip";

const AddEmployee = () => {
  const getAllBranch = useSelector(
    (state) => state.resource.globalStore.getAllBranches
  );
  const getAllAttribute = useSelector(
    (state) => state.resource.globalStore.getAllEmployeeAttributes
  );
    const employeeList = useSelector(
      (state) => state.resource.globalStore.getAllEmployees
    );
  const dispatch = useDispatch();
  const [hoverIndex, setHoverIndex] = useState(null);

  const arr = [
    {
      icon: (
         <TooltipHover
          title={"Personal Details"}
          icon={
            <FaUser
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "personal_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Address Details"}
          icon={
            <FaAddressCard
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "address_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Roles & Rights"}
          icon={
            <FaTv
              size={hoverIndex === 2 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "roles&rights",
    },
    {
      icon: (
        <TooltipHover
          title={"Document Details"}
          icon={
            <IoDocumentAttach
              size={hoverIndex === 3 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "document_details",
    },
  ];
  
  useEffect(() => {
    if (!getAllAttribute) {
      dispatch(
        fetchDynamicResource({ resourceType: "getAllEmployeeAttributes" })
      );
    }
  }, [dispatch,getAllAttribute]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        })
      );
    }
  }, [dispatch,getAllBranch]);

    useEffect(() => {
      if (!employeeList) {
        dispatch(fetchDynamicResource({ resourceType: "getAllEmployees" }));
      }
    }, [dispatch,employeeList]);

  const branchList = getAllBranch?.branches?.map((item) => ({
    id: `${item.id}`,
    name: `${item.branch}`,
  }));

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
          getAllAttribute={getAllAttribute}
          employeeList={employeeList}
        />
      </Card>
    </div>
  );
};

export default AddEmployee;
