import { Box, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { BsCollectionFill } from "react-icons/bs";
import { FaMoneyCheck   } from "react-icons/fa";
import ModalComponent from "../../components/ModalComponent";


const paidHeading = [
    { id: 1, head: "Re No" },
    { id: 1, head: "T Date" },
    { id: 2, head: "Branch" },
    { id: 3, head: "Chit Id" },
    { id: 4, head: "Member Name" },
    { id: 5, head: "Amount" },
    { id: 6, head: "Ins Paid" },
    { id: 7, head: "Status" },
    { id: 8, head: "Ch Status" },
    { id: 9, head: "Win Status" },
];

const dummyPaidData = [
    {
        re_no: 1,
        t_date: '2024-09-31',
        chit_id: "20000/514/25",
        member_name: "John Doe",
        branch: "chennai",
        amount: 19850,
        ins_paid: 1,
        status: "Level 1 Approved",
        ch_status: "Realized",
        win_status: "Prized",
    },
    {
        re_no: 2,
        t_date: '2024-09-31',
        chit_id: "20000/513/25",
        member_name: "Kiren Pollard",
        branch: "salem",
        amount: 11500,
        ins_paid: 4,
        status: "Final Level Approved",
        ch_status: "Realized",
        win_status: "Non Prized",
    },
]

export default function Paid() {

    const [PaidShowForm, setPaidShowForm] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState("");
    const [loading, setLoading] = useState(true);
    const [hoverIndex, setHoverIndex] = useState(null);

    useEffect(() => {
        if (loading) {
            setLoading(true);
            setPaidShowForm(false);
            const timer = setTimeout(() => {
                setLoading(false);
            }, 3000);
            return () => clearTimeout(timer);
        } else {
            setLoading(false);
        }
    }, []);

    const openTransferModal = () => {
        setModalType("payment_track");
        setModalOpen(true);
    };

    const openApplicationModel = (rowData) => {
        setSelectedRowData(rowData);
        setPaidShowForm(true);
    };
    const goBackToTable = () => {
        setPaidShowForm(false);
        setSelectedRowData(null);
    };
    const closeModal = () => {
        setModalOpen(false);
        setModalType("");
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
                <BsCollectionFill  size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
            ),
            name: "collecting_details",
        },
        {
            icon: (
                <FaMoneyCheck
                    size={hoverIndex === 1 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                />
            ),
            name: "payment_track & recipt_track",
        }
    ];
    return (
        <div>
            <Card
                sx={{
                    background: background_color,
                    backdropFilter: "blur(10px)",
                    padding: "12px",
                }}
            >
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <Box>

                        {!PaidShowForm && (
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
                                            heading={paidHeading}
                                            rows={dummyPaidData}
                                            openModal={true}
                                            selectedData={openApplicationModel}
                                            filterOptions={AllApplication}

                                        />
                                    )
                                }

                            </>
                        )}

                        {
                            PaidShowForm && (
                                <ApplicationForm
                                    data={arr}
                                    hoverIndex={hoverIndex}
                                    setHoverIndex={setHoverIndex}
                                    selectedData={selectedRowData}
                                    goBackToTable={goBackToTable}
                                    modelPaid
                                    openTransferModal={openTransferModal}
                                />
                            )
                        }
                    </Box >
                </Grid >
            </Card>
            <ModalComponent
                open={modalOpen}
                selectedData={selectedRowData}
                onClose={closeModal}
                paymentTrackCretion={modalType === "payment_track"}
                title={
                    modalType === "payment_track"
                        ? "Payment Track"
                        : ""
                }
                width={"50%"}
            />
        </div>
    )
}