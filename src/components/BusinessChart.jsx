import React, { useState } from 'react';
import { useTable } from 'react-table';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import TableComponent from './TableComponent';
import Modal from '@mui/material/Modal';
import Card from '@mui/material/Card';
import { background_color } from '../utills/style';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const heading = [
    { id: 1, head: "Branch" },
    { id: 2, head: "Total Groups" },
    { id: 3, head: "New Application" },
    { id: 4, head: "Total Business" },
  ];

  const rows = [
    { s_no: 1, branch: "Chennai",totalGroups: 10, newApplication: 5, totalBusiness: 10000 },
    { s_no: 2, branch: "Madurai", totalGroups: 20, newApplication: 10, totalBusiness: 20000 },
    { s_no: 3, branch: "Coimbatore", totalGroups: 15, newApplication: 8, totalBusiness: 15000 },
    { s_no: 4, branch: "Mayiladuthurai", totalGroups: 30, newApplication: 35, totalBusiness: 45000 },
    { s_no: 5, branch: "Trichy", totalGroups: 20, newApplication: 12, totalBusiness: 23000 },
    { s_no: 6, branch: "Tanjore", totalGroups: 15, newApplication: 18, totalBusiness: 35000 },
  ];
  
  

const BusinessChart = () => {
    const [chartData, setChartData] = useState(null);
    const [selectedBranch, setSelectedBranch] = useState(null);
    const [selectedSeries, setSelectedSeries] = useState(false);
    const [open, setOpen] = useState(false); // State for modal open/close
  
    const handleExport = () => {
        const branchNames = rows.map(branch => branch.branch);
        const totalGroups = rows.map(branch => branch.totalGroups);
        const newApplications = rows.map(branch => branch.newApplication);
        const totalBusiness = rows.map(branch => branch.totalBusiness);

  
        const colors = [
            'rgba(75, 192, 192, 0.6)',  // Color for Chennai
            'rgba(255, 99, 132, 0.6)',   // Color for Madurai
            'rgba(255, 206, 86, 0.6)',    // Color for Coimbatore
            'rgba(153, 102, 255, 0.6)',   // Color for Mayiladuthurai
            'rgba(255, 159, 64, 0.6)',     // Color for Trichy
            'rgba(54, 162, 235, 0.6)',      // Color for Tanjore
        ];

        const dataForChart = {
            labels: branchNames,
            datasets: [
                {
                    label: 'Total Groups',
                    data: totalGroups,
                    backgroundColor: colors,
                    hoverBackgroundColor: colors.map(color => color.replace('0.6', '1.0')), // Darker colors on hover
                },
                {
                    label: 'New Applications',
                    data: newApplications,
                    backgroundColor: colors,
                    hoverBackgroundColor: colors.map(color => color.replace('0.6', '1.0')),
                },
                {
                    label: 'Total Business',
                    data: totalBusiness,
                    backgroundColor: colors,
                    hoverBackgroundColor: colors.map(color => color.replace('0.6', '1.0')),
                },
            ],
        };
        setChartData(dataForChart);
        setOpen(true);
    };
  
    const onCloseModal = () => {
      setOpen(false);
    };

    const handleRowClick = (branch) => {
        setSelectedBranch(branch);
    };

    const centerText = selectedBranch
        ? `${selectedBranch.Branch}\nTotal Groups: ${selectedBranch.TotalGroups}\nNew Applications: ${selectedBranch.NewApplication}\nTotal Business: ${selectedBranch.TotalBusiness}`
        : '';

    return (
        <div style={{ display: 'flex', alignItems: 'flex-start', margin: '20px' }}>
            <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '10px' }}>
             Business 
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
                     <h3><font color="#fff">Business Chart</font></h3>
                     <br/>
                    <Doughnut
                        data={chartData}
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                datalabels: {
                                    color: 'white',
                                    anchor: 'end',
                                    align: 'end',
                                    formatter: (value, context) => {
                                        return `${context.chart.data.labels[context.dataIndex]}: ${value}`;
                                    },
                                },
                                legend: {
                                    display: true,
                                },
                                tooltip: {
                                    enabled: true,
                                },
                            },
                            hover: {
                                mode: 'nearest',
                                intersect: true,
                            },
                        }}
                        plugins={[
                            {
                                beforeDraw: (chart) => {
                                    const { ctx } = chart;
                                    const centerX = chart.chartArea.left + (chart.chartArea.right - chart.chartArea.left) / 2;
                                    const centerY = chart.chartArea.top + (chart.chartArea.bottom - chart.chartArea.top) / 2;

                                    ctx.save();
                                    ctx.font = '16px Arial';
                                    ctx.textAlign = 'center';
                                    ctx.textBaseline = 'middle';
                                    ctx.fillStyle = 'white'; // Text color
                                    ctx.fillText(centerText, centerX, centerY);
                                    ctx.restore();
                                },
                            },
                        ]}
                    />
               </div>
            )}
          </Card>
        </Modal>
      </div>
    </div>
  );
};

export default BusinessChart;
