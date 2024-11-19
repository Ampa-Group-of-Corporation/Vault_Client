import React, { useState } from "react";
import ApplicationForm from "./ApplicationForm";
import { FaAddressCard, FaTv, FaUser } from "react-icons/fa";
import { IoDocumentAttach, IoSettings } from "react-icons/io5";

const AddEmployee = () => {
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
  return (
    <div>
      <ApplicationForm
        data={arr}
        configrationText={"employee_created"}
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
        modalForm
        // modelApplication
      />
    </div>
  );
};

export default AddEmployee;
