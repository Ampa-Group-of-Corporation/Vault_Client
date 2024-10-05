import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale, Title, Tooltip, Legend } from 'chart.js';
import TableComponent from './TableComponent';
import Modal from '@mui/material/Modal';
import Card from '@mui/material/Card';
import { background_color } from '../utills/style';

// Register Chart.js components
ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Title, Tooltip, Legend);

const heading = [
  { id: 1, head: "Branch" },
  { id: 2, head: "Number of Defaulters" },  
];

const rows = [
  { s_no: 1, branch: "Chennai", numberOfDefaulters: 30 },
  { s_no: 2, branch: "Madurai", numberOfDefaulters: 20 },
  { s_no: 3, branch: "Coimbatore", numberOfDefaulters: 25 },
  { s_no: 4, branch: "Mayiladuthurai", numberOfDefaulters: 15 },
  { s_no: 5, branch: "Trichy", numberOfDefaulters: 10 },
  { s_no: 6, branch: "Tanjore", numberOfDefaulters: 5 },
];

const DefaultRateChart = () => {
  const [chartData, setChartData] = useState(null);
  const [open, setOpen] = useState(false); // State for modal open/close
  const [selectedSeries, setSelectedSeries] = useState(false);
  
  const handleExport = () => {
    const branchNames = rows.map(item => item.branch); // Correct key name
    const defaultersCount = rows.map(item => item.numberOfDefaulters); // Correct key name

    const chartData = {
      labels: branchNames,
      datasets: [
        {
          label: 'Number of Defaulters',
          data: defaultersCount,
          borderColor: 'rgba(75, 192, 192, 1)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          fill: true,
        },
      ],
    };
    
    setChartData(chartData); 
    setOpen(true);
  };

  const onCloseModal = () => {
    setOpen(false);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', margin: '20px' }}>
      <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '10px' }}>
          Default Rate
        </div>
        {/* <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
          <button onClick={handleExport}>Export to Chart</button>
        </div> */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
          <button
            onClick={handleExport}
            style={{
              backgroundColor: '#28a745',   // Green color
              color: '#fff',                // White text
              border: 'none',               // Remove default border
              padding: '10px 20px',         // Padding for better appearance
              fontSize: '16px',             // Font size
              borderRadius: '5px',          // Rounded corners
              cursor: 'pointer',            // Change cursor to pointer
              transition: 'background-color 0.3s ease', // Smooth hover effect
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#218838')}  // Darker green on hover
            onMouseOut={(e) => (e.target.style.backgroundColor = '#28a745')}  // Back to original green
          >
            Export to Chart
          </button>
        </div>

        <TableComponent
          heading={heading}
          rows={rows}
          selectedData={setSelectedSeries}
          openModal={setOpen} // Ensure this is handled properly in TableComponent
        />

        <Modal
          open={open}
          onClose={onCloseModal}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Card
            sx={{
              background: background_color,
              backdropFilter: "blur(10px)",
              width: "600px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {chartData && (
              <div style={{ marginLeft: '20px', width: '600px', height: '300px' }}>
                <h3> <font color="#fff"> Default Rate Line Chart </font></h3>
                <br/>
                <Line
                  data={chartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      x: {
                        type: 'category',
                        title: {
                          display: true,
                          text: 'Branches',
                        },
                      },
                      y: {
                        title: {
                          display: true,
                          text: 'Number of Defaulters',
                        },
                        beginAtZero: true,
                      },
                    },
                    plugins: {
                      legend: {
                        position: 'top',
                      },
                      tooltip: {
                        callbacks: {
                          label: function (context) {
                            return `${context.dataset.label}: ${context.raw}`;
                          },
                        },
                      },
                    },
                  }}
                />
              </div>
            )}
          </Card>
        </Modal>
      </div>
    </div>
  );
};

export default DefaultRateChart;
