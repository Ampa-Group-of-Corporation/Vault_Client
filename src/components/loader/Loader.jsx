import React from 'react';
import './style.css';

const Loader = () => {
  return (
    <div className='loader-overlay'>
      <div className='loader'>
        <img src='https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.facebook.com%2Fthinkmfc%2F&psig=AOvVaw2DFFk7Th-geQ1APYGts7LS&ust=1729243421390000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCIif_vCLlYkDFQAAAAAdAAAAABAE' alt='logo' width={100} 
        style={{padding: '3.8px 3.0px 0 0'}}
        />
      </div>
    </div>
  );
};

export default Loader;
