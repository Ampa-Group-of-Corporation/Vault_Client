import { Box, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { FaRegListAlt } from "react-icons/fa";
import { MdFollowTheSigns } from "react-icons/md";
import { BsCollectionFill } from "react-icons/bs";
import ModalComponent from "../../components/ModalComponent";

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

    const [DueShowForm, setDueShowForm] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState("");
    const [selectedRowData, setSelectedRowData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [hoverIndex, setHoverIndex] = useState(null);

    useEffect(() => {
        if (loading) {
            setLoading(true);
            setDueShowForm(false);
            const timer = setTimeout(() => {
                setLoading(false);
            }, 3000);
            return () => clearTimeout(timer);
        } else {
            setLoading(false);
        }
    }, []);

    const openTransferModal = () => {
        setModalType("charges & discount");
        setModalOpen(true);
    };
    const openApplicationModel = (rowData) => {
        setSelectedRowData(rowData);
        setDueShowForm(true);
    };
    const goBackToTable = () => {
        setDueShowForm(false);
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
                <FaRegListAlt size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
            ),
            name: "dues_latest_details",
        },
        {
            icon: (
                <BsCollectionFill
                    size={hoverIndex === 1 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                />
            ),
            name: "collection_details",
        },
        {
            icon: (
                <MdFollowTheSigns
                    size={hoverIndex === 4 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                />
            ),
            name: "installments_due & recipt_track",
        },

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

                        {!DueShowForm && (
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
                            DueShowForm && (
                                <ApplicationForm
                                    data={arr}
                                    hoverIndex={hoverIndex}
                                    setHoverIndex={setHoverIndex}
                                    selectedData={selectedRowData}
                                    goBackToTable={goBackToTable}
                                    modelDues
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
                chargesDiscountCretion={modalType === "charges & discount"}
                title={
                    modalType === "charges & discount"
                        ? "Charges & Discounts"
                        : ""
                }
                width={"50%"}
            />
        </div>


    )
}