import React, { useState } from 'react';
import { useTable } from 'react-table';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import TableComponent from './TableComponent';
import Modal from '@mui/material/Modal'; // Ensure you have this import
import Card from '@mui/material/Card'; // Ensure you have this import
import { background_color } from '../utills/style';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const heading = [
  { id: 2, head: "Branch" },
  { id: 3, head: "Type" },
  { id: 4, head: "Amount" }
];

const rows = [
  { s_no: 1, branch: "Chennai", type: 'Online', amount: 12000 },
  { s_no: 2, branch: "Madurai", type: 'Cash', amount: 8000 },
  { s_no: 3, branch: "Coimbatore", type: 'Cheque', amount: 5000 },
  { s_no: 4, branch: "Mayiladuthurai", type: 'Online', amount: 15000 },
  { s_no: 5, branch: "Trichy", type: 'Cash', amount: 9000 },
  { s_no: 6, branch: "Tanjore", type: 'Cheque', amount: 13000 },
];

const PaymentsDoughnutChart = () => {
  const [chartData, setChartData] = useState(null);
  const [selectedSeries, setSelectedSeries] = useState(false);
  const [open, setOpen] = useState(false); // State for modal open/close

  const handleExport = () => {
    const labels = rows.map(item => `${item.branch} - ${item.type}`);
    const amounts = rows.map(item => item.amount);

    const chartData = {
      labels,
      datasets: [
        {
          label: 'Payments',
          data: amounts,
          backgroundColor: [
            'rgba(255, 99, 132, 0.6)',
            'rgba(75, 192, 192, 0.6)',
            'rgba(255, 206, 86, 0.6)',
            'rgba(153, 102, 255, 0.6)',
            'rgba(255, 159, 64, 0.6)',
            'rgba(54, 162, 235, 0.6)',
          ],
        },
      ],
    };
    setChartData(chartData);
    setOpen(true); // Open the modal when exporting to chart
  };

  const onCloseModal = () => {
    setOpen(false); // Close the modal
  };

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', margin: '20px' }}>
      <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '10px' }}>
             Payments  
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
              background: background_color, // Replace with your actual background color
              backdropFilter: "blur(10px)",
              width: "600px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {chartData && (
              <div style={{ marginLeft: '20px', width: '400px', height: '500px' }}>
                <h3> <font color="#fff">Payments Doughnut Chart</font></h3>
                <br/>
                <br/>
                <Doughnut
                  data={chartData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: 'top',
                      },
                      tooltip: {
                        callbacks: {
                          label: function (context) {
                            return `${context.label}: ${context.raw}`; // Show the amount without dollar sign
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

export default PaymentsDoughnutChart;
