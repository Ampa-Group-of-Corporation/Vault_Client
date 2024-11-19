import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { FaRegListAlt } from "react-icons/fa";
import { MdFollowTheSigns } from "react-icons/md";
import { BsCollectionFill } from "react-icons/bs";
import ModalComponent from "../../components/ModalComponent";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { useSelector } from "react-redux";
import { selectAllChits } from "../../redux/resourceSlice";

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

    const applicationChitMatch = applicationDummy?.filter((e) => {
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
                                                heading={allAplicationHeading}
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
                            DueShowForm && (
                                <ApplicationForm
                                    data={arr}
                                    hoverIndex={hoverIndex}
                                    setHoverIndex={setHoverIndex}
                                    selectedData={selectedRowData}
                                    goBackToTable={goBackToTable}
                                    modelDues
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