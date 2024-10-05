import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import TableComponent from './TableComponent';
import Modal from '@mui/material/Modal';
import Card from '@mui/material/Card';
import { background_color } from '../utills/style';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const heading = [
  { id: 1, head: "Branch" },
  { id: 2, head: "Collection Due" },
  { id: 3, head: "Collected" },
];

const rows = [
  { s_no: 1, branch: "Chennai", collectionDue: 10000, collected: 13000 },
  { s_no: 2, branch: "Madurai", collectionDue: 20000, collected: 18000},
  { s_no: 3, branch: "Coimbatore", collectionDue: 10000, collected: 9000 },
  { s_no: 4, branch: "Mayiladuthurai", collectionDue: 25000, collected: 22000},
  { s_no: 5, branch: "Trichy", collectionDue: 18000, collected: 15000},
  { s_no: 6, branch: "Tanjore", collectionDue: 30000, collected: 28000},
];

const CollectionBarChart = () => {
  const [chartData, setChartData] = useState(null);
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [open, setOpen] = useState(false); // State for modal open/close

  const handleExport = () => {
    const branchNames = rows.map(branch => branch.branch);
    const collectionDue = rows.map(branch => branch.collectionDue);
    const collected = rows.map(branch => branch.collected);

    const chartData = {
      labels: branchNames,
      datasets: [
        {
          label: 'Collection Due',
          data: collectionDue,
          backgroundColor: 'rgba(255, 99, 132, 0.6)',
        },
        {
          label: 'Collected',
          data: collected,
          backgroundColor: 'rgba(75, 192, 192, 0.6)',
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
             Collection 
            </div>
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
              <div style={{ marginLeft: '20px', width: '400px', height: '650px' }}>
                <h3> <font color="#fff">Collection Chart </font></h3>
                <br/>
                <Bar
                  data={chartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      x: {
                        title: {
                          display: true,
                          text: 'Branches',
                        },
                      },
                      y: {
                        title: {
                          display: true,
                          text: 'Amount',
                        },
                        beginAtZero: true,
                      },
                    },
                    plugins: {
                      legend: {
                        display: true,
                        position: 'top',
                      },
                      tooltip: {
                        callbacks: {
                          label: function (context) {
                            return `${context.dataset.label}: ${context.parsed.y}`; // Removed dollar sign
                          },
                        },
                      },
                    },
                    interaction: {
                      mode: 'nearest',
                      intersect: true,
                    },
                    elements: {
                      bar: {
                        borderWidth: 2,
                        hoverBorderColor: 'rgba(0, 0, 0, 1)',
                        hoverBackgroundColor: 'rgba(255, 206, 86, 0.6)', // Change color on hover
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

export default CollectionBarChart;
