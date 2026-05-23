import React, { memo } from "react";
import InputComponent from "../../InputComponent";
import DropDown from "../../DropDown";
import DateComponent from "../../DateComponent";
import FieldGrid, { FieldGridItem } from "../components/FieldGrid";

const EmployeeSection = ({
  selected,
  pathname,
  newHrData,
  setNewHrData,
  errorValidation,
  employeeList,
}) => {
  const isEmployeePath = pathname === "/hr" || pathname?.includes("employee");

  if (!isEmployeePath) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setNewHrData((previousState) => ({
      ...previousState,
      [name]: value,
    }));
  };

  return (
    <>
      {selected === "personal_details" && (
        <FieldGrid>
          <FieldGridItem>
            <InputComponent
              isLabel
              label="Full Name"
              name="full_name"
              value={newHrData?.full_name || ""}
              onChange={handleChange}
              error={errorValidation?.full_name}
              validationMessage="Full Name is Required *"
              capital
            />
          </FieldGridItem>

          <FieldGridItem>
            <DateComponent
              label="Date Of Birth"
              name="dob"
              value={newHrData?.dob || ""}
              onChange={handleChange}
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Mobile Number"
              name="mobile_no"
              value={newHrData?.mobile_no || ""}
              onChange={handleChange}
              number
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Email"
              name="email"
              value={newHrData?.email || ""}
              onChange={handleChange}
            />
          </FieldGridItem>
        </FieldGrid>
      )}

      {selected === "address_details" && (
        <FieldGrid>
          <FieldGridItem xs={12} sm={12} md={12} lg={12} xl={12}>
            <InputComponent
              isLabel
              label="Address"
              name="address"
              value={newHrData?.address || ""}
              onChange={handleChange}
              multiline
            />
          </FieldGridItem>

          <FieldGridItem xl={4} lg={4} md={4}>
            <InputComponent
              isLabel
              label="City"
              name="city"
              value={newHrData?.city || ""}
              onChange={handleChange}
            />
          </FieldGridItem>

          <FieldGridItem xl={4} lg={4} md={4}>
            <InputComponent
              isLabel
              label="State"
              name="state"
              value={newHrData?.state || ""}
              onChange={handleChange}
            />
          </FieldGridItem>

          <FieldGridItem xl={4} lg={4} md={4}>
            <InputComponent
              isLabel
              label="Pincode"
              name="pincode"
              value={newHrData?.pincode || ""}
              onChange={handleChange}
              number
            />
          </FieldGridItem>
        </FieldGrid>
      )}

      {selected === "roles&rights" && (
        <FieldGrid>
          <FieldGridItem>
            <DropDown
              isLabel
              label="Employee Role"
              name="emp_role"
              value={newHrData?.emp_role || ""}
              onChange={handleChange}
              data={employeeList}
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Password"
              name="password"
              type="password"
              value={newHrData?.password || ""}
              onChange={handleChange}
            />
          </FieldGridItem>
        </FieldGrid>
      )}
    </>
  );
};

export default memo(EmployeeSection);
