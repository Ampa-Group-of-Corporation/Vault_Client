import { Box, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAddressCard, FaUser } from "react-icons/fa";

const allAplicationHeading = [
    { id: 1, head: "S No" },
    { id: 2, head: "Branch" },
    { id: 3, head: "Chit Id" },
    { id: 4, head: "Member Name" },
    { id: 5, head: "No Of Ins Dues" },
    { id: 6, head: "Net Due" },
    { id: 7, head: "Excess" },
    { id: 8, head: "Un Approved" }
];
const applicationDummy = [
    {
        s_no: 1,
        chit_id: "20000/514/25",
        member_name: "John Doe",
        branch: "chennai",
        no_of_ins_dues: 1,
        net_due: 3750,
        excess: 0,
        un_approved: 0,
    },
    {
        s_no: 2,
        chit_id: "20000/513/25",
        member_name: "Smith",
        branch: "pondichery",
        no_of_ins_dues: 1,
        net_due: 5000,
        excess: 0,
        un_approved: 3750,
    },
]

export default function Dues() {

    const [showForm, setShowForm] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [hoverIndex, setHoverIndex] = useState(null);

    useEffect(() => {
        if (loading) {
            setLoading(true);
            setShowForm(false);
            const timer = setTimeout(() => {
                setLoading(false);
            }, 3000);
            return () => clearTimeout(timer);
        } else {
            setLoading(false);
        }
    }, []);

    const openApplicationModel = (rowData) => {
        setSelectedRowData(rowData);
        setShowForm(true);
    };
    const goBackToTable = () => {
        setShowForm(false);
        setSelectedRowData(null);
    };

    const AllApplication = {
        searchFields: [
            { key: "chit_id", label: "ChitID", placeholder: "Search by ChitID" },
        ],
         dropdownFields: [
            {
              key: "branch",
              label: "Branch",
              options: [
                { id: 11, name: "All" },
                { id: 1, name: "Mayiladurai" },
                { id: 2, name: "chennai" },
                { id: 3, name: "pondichery" },
                { id: 4, name: "Kombakonam" },
                { id: 5, name: "Tanjavur" },
                { id: 6, name: "T-nager" },
                { id: 7, name: "Sivakasi" },
                { id: 8, name: "Karaikudi" },
                { id: 9, name: "Madurai" },
                { id: 10, name: "Thirunelveli" },
              ],
            },
          ],
    };
    const arr = [
        {
            icon: (
                <FaUser size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
            ),
            name: "dues_latest_details",
        },
        {
            icon: (
                <FaAddressCard
                    size={hoverIndex === 1 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                />
            ),
            name: "collection_details",
        },

    ];
    return (
        <Card
            sx={{
                background: background_color,
                backdropFilter: "blur(10px)",
                padding: "12px",
            }}
        >
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <Box>

                    {!showForm && (
                        <>
                            {
                                loading ? (
                                    <Dialog open={true} sx={{
                                        '& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop': {
                                            backgroundColor: "#ffffff4f"
                                        }
                                    }}>
                                        <Loader />
                                    </Dialog>
                                ) : (
                                    <TableComponent
                                        heading={allAplicationHeading}
                                        rows={applicationDummy}
                                        openModal={true}
                                        selectedData={openApplicationModel}
                                        filterOptions={AllApplication}
                                    />
                                )
                            }

                        </>
                    )}

                    {
                        showForm && (
                            <ApplicationForm
                                data={arr}
                                hoverIndex={hoverIndex}
                                setHoverIndex={setHoverIndex}
                                selectedApplication={selectedRowData}
                                goBackToTable={goBackToTable}
                                modelDues
                            />
                        )
                    }

                </Box >
            </Grid >
        </Card>
    )
}