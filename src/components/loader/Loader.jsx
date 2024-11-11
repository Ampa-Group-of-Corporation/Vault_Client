import React from 'react';
import './style.css';

const Loader = () => {
  return (
    <div className='loader-overlay'>
      <div className='loader'>
        <img src='http://localhost:4000/uploads/1729157481009-login-img.png' alt='logo' width={100} 
        style={{padding: '3.8px 3.0px 0 0'}}
        />
      </div>
    </div>
  );
};

export default Loader;
