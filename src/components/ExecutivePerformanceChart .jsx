import React, { useState } from 'react';
import { useTable } from 'react-table';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import TableComponent from './TableComponent';
import Modal from '@mui/material/Modal';
import Card from '@mui/material/Card';
import { background_color } from '../utills/style';


// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);


const heading = [
    { id: 1, head: "Branch" },
    { id: 2, head: "Executive Name" },  
    { id: 3, head: "Application Total" },  
    { id: 4, head: "Application Transferred" },  
    { id: 5, head: "Application Cancelled" },  
    { id: 6, head: "Collection Collected" },  
    { id: 7, head: "Collection Pending" },  
    { id: 8, head: "Collection Default" },  
  
  ];
  
  const rows = [
    { s_no: 1, branch: "Chennai", executiveName: 'John Doe', applicationTotal: 100,  applicationTransferred: 20,  applicationCancelled: 5,  collectionCollected: 80000,  collectionPending: 20000,  collectionDefault: 10000 },
    { s_no: 2, branch: "Madurai", executiveName: 'Jane Smith', applicationTotal: 150,  applicationTransferred: 30,  applicationCancelled: 10,  collectionCollected: 95000,  collectionPending: 25000,  collectionDefault: 15000 },
   
  ];

  

const ExecutivePerformanceChart = () => {
  const [chartData, setChartData] = useState(null);
  const [open, setOpen] = useState(false); // State for modal open/close
  const [selectedSeries, setSelectedSeries] = useState(false);

  const handleExport = () => {
    const executiveNames = rows.map(item => item.executiveName);
    const collectedAmounts = rows.map(item => item.collectionCollected);

    const chartData = {
      labels: executiveNames,
      datasets: [
        {
          label: 'Collection Collected',
          data: collectedAmounts,
          backgroundColor: [
            'rgba(75, 192, 192, 0.6)',
            'rgba(255, 99, 132, 0.6)',
            'rgba(255, 206, 86, 0.6)',
          ],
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
          Executive Performance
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
        <div style={{ marginLeft: '20px', width: '400px', height: '600px' }}>
          <h3> <font color="#fff"> Executive Performance Chart </font></h3>
          <br/>
          <Doughnut
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'top',
                },
                tooltip: {
                  callbacks: {
                    label: function (context) {
                      return `${context.label}: ${context.raw}`; // Display executive name and amount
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

export default ExecutivePerformanceChart;
