import React from 'react';
import './style.css';
import logo from '../assets/Images/login-img.png'

const Loader = () => {
  return (
      <div className='loader-overlay'>
        <div className='loader'>
          <img src={logo}
            alt='logo'
            width={100}
            style={{ padding: '3.8px 3.0px 0 0' }}
          />
        </div>
      </div>
  );
};

export default Loader;
