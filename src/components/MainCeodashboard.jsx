import React, { useState } from 'react';
import BusinessChart from './BusinessChart';
import ExecutivePerformanceChart from './ExecutivePerformanceChart ';
import DefaultRateChart from './DefaultRateChart';
import PaymentsDoughnutChart from './PaymentsDoughnutChart';
import CollectionBarChart from './CollectionBarChart';

// Example components
const ComponentA = () => <div>Component A is loaded!</div>;
const ComponentB = () => <div>Component B is loaded!</div>;
const ComponentC = () => <div>Component C is loaded!</div>;
const ComponentD = () => <div>Component D is loaded!</div>;
const ComponentE = () => <div>Component E is loaded!</div>;

// Array of components
const components = [
  <BusinessChart key="A" />,
  <ExecutivePerformanceChart key="B" />,
  <DefaultRateChart key="C" />,
  <PaymentsDoughnutChart key="D" />,
  <CollectionBarChart key="E" />,
];

const MainCeodashboard = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
  
    // Handle Next arrow click
    const handleNext = () => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % components.length);
    };
  
    // Handle Previous arrow click
    const handlePrevious = () => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + components.length) % components.length);
    };
  
    return (
      <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
        {/* Render the current component */}
        <div style={{ fontSize: '24px', marginBottom: '20px' }}>
          {components[currentIndex]}
        </div>
  
        {/* Previous and Next arrows for navigation */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handlePrevious}
            style={{
              padding: '8px 12px',
              fontSize: '20px',
              cursor: 'pointer',
              backgroundColor: '#f0f0f0',
              border: '1px solid #ccc',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ←
          </button>
  
          <button
            onClick={handleNext}
            style={{
              padding: '8px 12px',
              fontSize: '20px',
              cursor: 'pointer',
              backgroundColor: '#f0f0f0',
              border: '1px solid #ccc',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            →
          </button>
        </div>
      </div>
    );
  };
  
  export default MainCeodashboard;