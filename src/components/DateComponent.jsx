import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { darken } from 'polished';

const background = '#e74c3c';
const selectColor = '#fff';
const selectBackground = '#c0392b';
const selectWidth = '220px';
const selectHeight = '40px';

const GlobalStyle = createGlobalStyle`

 body {
    font-family: 'Lato', Arial, sans-serif;
    color: ${selectColor};
    padding: 20px;
    background-color: ${background};
  }
  h1 {
    font-weight: normal;
    font-size: 40px;
    text-transform: uppercase;

    span {
      font-size: 13px;
      display: block;
      padding-left: 4px;
    }
  }

  p {
    margin-top: 200px;

    a {
      text-transform: uppercase;
      text-decoration: none;
      display: inline-block;
      color: #fff;
      padding: 5px 10px;
      margin: 0 5px;
      background-color: ${darken(0.02, selectBackground)};
      transition: all 0.2s ease-in;

      &:hover {
        background-color: ${darken(0.05, selectBackground)};
      }
    }
  }
`;

const SelectContainer = styled.div`
  cursor: pointer;
  display: inline-block;
  position: relative;
  font-size: 16px;
  color: ${selectColor};
  width: ${selectWidth};
  height: ${selectHeight};
`;

const SelectStyled = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: ${selectBackground};
  padding: 8px 15px;
  transition: all 0.2s ease-in;

  &:after {
    content: "";
    width: 0;
    height: 0;
    border: 7px solid transparent;
    border-color: ${selectColor} transparent transparent transparent;
    position: absolute;
    top: 16px;
    right: 10px;
  }

  &:hover {
    background-color: ${darken(0.02, selectBackground)};
  }

  &:active, &.active {
    background-color: ${darken(0.05, selectBackground)};

    &:after {
      top: 9px;
      border-color: transparent transparent ${selectColor} transparent;
    }
  }
`;

const SelectOptions = styled.ul`
  display: none;
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  z-index: 999;
  margin: 0;
  padding: 0;
  list-style: none;
  background-color: ${darken(0.05, selectBackground)};

  li {
    margin: 0;
    padding: 12px 0;
    text-indent: 15px;
    border-top: 1px solid ${darken(0.1, selectBackground)};
    transition: all 0.15s ease-in;

    &:hover, &.is-selected {
      color: ${selectBackground};
      background: ${selectColor};
    }

    &[rel="hide"] {
      display: none;
    }
  }
`;

const HiddenSelect = styled.select`
  display: none;
  visibility: hidden;
  padding-right: 10px;
`;

const CustomSelect = () => {
  const [month, setMonth] = React.useState('');
  const [year, setYear] = React.useState('');

  const handleMonthChange = (event) => {
    setMonth(event.target.value);
  };

  const handleYearChange = (event) => {
    setYear(event.target.value);
  };

  return (
    <>
      <GlobalStyle />
      <SelectContainer>
        <HiddenSelect value={month} onChange={handleMonthChange}>
          <option value="hide">-- Month --</option>
          <option value="january">January</option>
          <option value="february">February</option>
          <option value="march">March</option>
          <option value="april">April</option>
          <option value="may">May</option>
          <option value="june">June</option>
          <option value="july">July</option>
          <option value="august">August</option>
          <option value="september">September</option>
          <option value="october">October</option>
          <option value="november">November</option>
          <option value="december">December</option>
        </HiddenSelect>
        <SelectStyled className="select-styled">{month || '-- Month --'}</SelectStyled>
        <SelectOptions className="select-options">
          <li rel="hide" onClick={() => setMonth('-- Month --')}>-- Month --</li>
          <li rel="january" onClick={() => setMonth('January')}>January</li>
          <li rel="february" onClick={() => setMonth('February')}>February</li>
          <li rel="march" onClick={() => setMonth('March')}>March</li>
          <li rel="april" onClick={() => setMonth('April')}>April</li>
          <li rel="may" onClick={() => setMonth('May')}>May</li>
          <li rel="june" onClick={() => setMonth('June')}>June</li>
          <li rel="july" onClick={() => setMonth('July')}>July</li>
          <li rel="august" onClick={() => setMonth('August')}>August</li>
          <li rel="september" onClick={() => setMonth('September')}>September</li>
          <li rel="october" onClick={() => setMonth('October')}>October</li>
          <li rel="november" onClick={() => setMonth('November')}>November</li>
          <li rel="december" onClick={() => setMonth('December')}>December</li>
        </SelectOptions>
      </SelectContainer>

      <SelectContainer>
        <HiddenSelect value={year} onChange={handleYearChange}>
          <option value="hide">-- Year --</option>
          <option value="2020">2020</option>
          <option value="2021">2021</option>
          <option value="2022">2022</option>
          <option value="2023">2023</option>
          <option value="2024">2024</option>
          <option value="2025">2025</option>
        </HiddenSelect>
        <SelectStyled className="select-styled">{year || '-- Year --'}</SelectStyled>
        <SelectOptions className="select-options">
          <li rel="hide" onClick={() => setYear('-- Year --')}>-- Year --</li>
          <li rel="2020" onClick={() => setYear('2020')}>2020</li>
          <li rel="2021" onClick={() => setYear('2021')}>2021</li>
          <li rel="2022" onClick={() => setYear('2022')}>2022</li>
          <li rel="2023" onClick={() => setYear('2023')}>2023</li>
          <li rel="2024" onClick={() => setYear('2024')}>2024</li>
          <li rel="2025" onClick={() => setYear('2025')}>2025</li>
        </SelectOptions>
      </SelectContainer>
    </>
  );
};

export default CustomSelect;
