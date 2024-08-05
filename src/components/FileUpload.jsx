import React, { useState } from 'react';
import styled from 'styled-components';
import {Grid} from '@mui/material';

const FileUploadContainer = styled.div`
  display: block;
  text-align: center;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 12px;
`;

const FileSelect = styled.div`
  display: block;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius:10px;
  color: #202020;
  cursor: pointer;
  height: 40px;
  line-height: 40px;
  text-align: left;
  background: #ffffff;
  overflow: hidden;
  position: relative;

  &:hover {
    border-color: #fffff;
    transition: all 0.2s ease-in-out;
  }

  &:hover .file-select-button {
    background: #34495e;
    color: #ffffff;
    transition: all 0.2s ease-in-out;
  }

  &.active {
    border-color: #3fa46a;
    transition: all 0.2s ease-in-out;
  }

  &.active .file-select-button {
    background: #3fa46a;
    color: #ffffff;
    transition: all 0.2s ease-in-out;
  }
`;

const FileSelectButton = styled.div`
  background: #000A49;
  padding: 0 10px;
  display: inline-block;
  height: 40px;
  line-height: 40px;
  color: #fff;
  letter-spacing: 1.2px;

`;

const FileSelectName = styled.div`
  line-height: 40px;
  display: inline-block;
  padding: 0 10px;
  width:200px;
 background: #305074de;
 color:#ffff;
`;

const FileInput = styled.input`
  z-index: 100;
  cursor: pointer;
  position: absolute;
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  opacity: 0;
`;

const FileUpload = () => {
    const [fileName, setFileName] = useState('No file chosen...');
    const [isActive, setIsActive] = useState(false);
  
    const handleFileChange = (event) => {
      const file = event.target.files[0];
      if (file) {
        setFileName(file.name);
        setIsActive(true);
      } else {
        setFileName('No file chosen...');
        setIsActive(false);
      }
    };
  
    return (
      <Grid container direction="column" alignItems="center" spacing={2}>
        <Grid item>
          <FileUploadContainer>
            <FileSelect className={isActive ? 'active' : ''}>
              <FileSelectButton>Choose File</FileSelectButton>
              <FileSelectName>{fileName}</FileSelectName>
              <FileInput type="file" name="chooseFile" id="chooseFile" onChange={handleFileChange} />
            </FileSelect>
          </FileUploadContainer>
        </Grid>
      </Grid>
    );
  };

export default FileUpload;
