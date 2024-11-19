import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { BsCollectionFill } from "react-icons/bs";
import { FaMoneyCheck } from "react-icons/fa";
import ModalComponent from "../../components/ModalComponent";
import { selectAllChits } from "../../redux/resourceSlice";
import { useSelector } from "react-redux";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";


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
    const getAllChits = useSelector(selectAllChits)
    const [filterState, setFilterState] = useState({
        filteredall: "",
        searchFilter: "",
    });
    const handleAll = (e) => {
        const chitId = e.target.value;
        setFilterState((prevState) => ({
            ...prevState,
            filteredall: chitId,
        }));
    }
    const handleSearch = (e) => {
        const searchValue = e.target.value;
        setFilterState((prevState) => ({
            ...prevState,
            searchFilter: searchValue.toLowerCase(),
        }));
    }

    const applicationChitMatch = dummyPaidData?.filter((e) => {
        const chitIdMatch = filterState.filteredall
            ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
            : true;

        const filterdName = filterState.searchFilter
            ? e.member_name?.toLowerCase().includes(filterState.searchFilter)
            : true;

        return chitIdMatch && filterdName;
    });

    const handleReset = () => {
        setFilterState({
            filteredall: "",
            searchFilter: ""
        });
    }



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

    const arr = [
        {
            icon: (
                <BsCollectionFill size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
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
                                        <Box>
                                            <Grid container spacing={2} p={1} sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                                                <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                                                    <DropDown
                                                        isLabel
                                                        label="Chit Id"
                                                        isSearch
                                                        data={getAllChits}
                                                        value={filterState.filteredall}
                                                        onChange={handleAll}
                                                    />
                                                </Grid>
                                                <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                                                    <SearchComponent
                                                        isLabel
                                                        labelSearch={"User Name"}
                                                        placeholder="Search Username"
                                                        value={filterState.searchFilter}
                                                        onChange={handleSearch}
                                                    />
                                                </Grid>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                                    <Button
                                                        variant="contained"
                                                        onClick={handleReset}
                                                        sx={{
                                                            marginTop: 5,
                                                            background: "red",
                                                            "&:hover": {
                                                                background: "red",
                                                            },
                                                        }}
                                                    >
                                                        Reset
                                                    </Button>
                                                </Box>
                                            </Grid>
                                            <TableComponent
                                                heading={paidHeading}
                                                rows={applicationChitMatch}
                                                openModal={true}
                                                selectedData={openApplicationModel}
                                            />
                                        </Box>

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
                                    modalForm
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