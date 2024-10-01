import React from "react";
import styled from "styled-components";

const StyledInput = styled.input`
  display: block;
  height: ${(props) => (props.size === "small" ? "36px" : "38px")};
  background: rgba(255, 255, 255, 0.07);
  border-radius: 3px;
  padding: 0 10px;
  margin-top: 5.8px;
  font-size: 18px;
  color: #fff;
  font-weight: 300;
  font-family: "Garet";
  border: none;
  outline: none;

  &::placeholder {
    color: #ccc;
    font-size: ${(props) => (props.size === "small" ? "12px" : "15px")};
    font-weight: 500;
    font-family: "Cambria";
  }
`;

const SearchComponent = ({
  labelSearch,
  labelStyle,
  size,
  placeholder,
  onChange,
  value,
}) => {

  return (
    <div>
      <span className="search">
        <label>
          <span style={{ color: "#b1d0e0", ...labelStyle }}>{labelSearch}</span>
        </label>
        <StyledInput
          type="text"
          placeholder={placeholder}
          onChange={onChange}
          value={value}
          size={size}
        />
      </span>
    </div>
  );
};

export default SearchComponent;
