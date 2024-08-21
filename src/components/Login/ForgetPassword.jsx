import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
// import 'font-awesome/css/font-awesome.min.css';


const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  width: 430px;
  margin: 25px auto;
  padding: 64px;
  position: relative;
  z-index: 1;
  box-shadow: 0px 15px 20px 0px rgba(128, 128, 128, 0.76);

  &:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, .64);
    z-index: -1;
  }

  @media screen and (max-width: 490px) {
    width: auto;
    height: 100vh;
    margin: 0;
    padding: 28px;
    display: table-cell;
    vertical-align: middle;
  }
`;

const Table = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 6em;

  a {
    text-transform: uppercase;
    margin-right: 40px;
    padding: 11px 4px;
    color: #bbb;
    cursor: pointer;

    &.active {
      border-bottom: 1.5px solid #1061EE;
      color: #fff;
    }
  }
`;

const Form = styled.form`
  margin-bottom: 3.3em;
`;

const FormGroup = styled.div`
  position: relative;
  margin-bottom: 16px;

  label {
    display: block;
    margin-bottom: 6px;
    font-size: 14px;
    margin-left: 14px;
    color: #bbb;
  }

  input {
    width: 100%;
    background: rgba(0, 0, 0, 0.42);
    outline: none;
    padding: 10px 14px;
    color: #fff;
    border: none;
    border-radius: 36px;
    font-family: 'Ubuntu', sans-serif;
    font-size: 16px;
    transition: background 0.5s ease-in-out;

    &:focus {
      background: rgba(0, 0, 0, 0.6);
    }
  }
`;

const ShowPasswordIcon = styled.span`
  position: absolute;
  top: 32px;
  right: 16px;
  cursor: pointer;
`;


const SubmitButton = styled.input`
  background: #1061EE;
  margin-top: 14px;
  cursor: pointer;
`;

const ForgetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [empId, setEmpId] = useState('');
  const [email, setEmail] = useState('');
  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleEmpIdChange = async (e) => {
    const empId = e.target.value;
    setEmpId(empId);

    if (empId) {
      // Assume fetchEmailFromDatabase is a function that fetches email based on empId
      const fetchedEmail = await fetchEmailFromDatabase(empId);
      setEmail(fetchedEmail || '');
    } else {
      setEmail('');
    }
  };

  const fetchEmailFromDatabase = async (empId) => {
    // Replace with your actual API call
    try {
      const response = await fetch(`/api/employee/${empId}`);
      const data = await response.json();
      return data.email; // Assuming the response contains an email field
    } catch (error) {
      console.error('Error fetching email:', error);
      return '';
    }
  };

  return (
    <Wrapper>
      <Table>
        <a className="active">Forget Password</a>
      </Table>
      <div id="signin">
        <Form>
        <FormGroup>
        <label htmlFor="empId">Emp Id</label>
        <input
          type="text"
          id="empId"
          value={empId}
          onChange={handleEmpIdChange}
          autoFocus
        />
      </FormGroup>
      <FormGroup>
        <label htmlFor="email">Email</label>
        <input type="text" id="email" value={email} readOnly />
        <ShowPasswordIcon
          className={`fa ${showPassword ? 'fa-eye' : 'fa-eye-slash'}`}
          onClick={toggleShowPassword}
        />
      </FormGroup>
          <FormGroup>
            <SubmitButton type="submit" value="Submit" />
          </FormGroup>
        </Form>
      </div>
    </Wrapper>
  );
};

export default ForgetPassword;
