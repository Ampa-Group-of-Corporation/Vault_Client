import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ModalComponent from "../../components/ModalComponent";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import { fetchDynamicResource, getResourceCode } from "../../redux/resourceSlice";


const paidHeading = [
    { id: 1, head: "s_no" },
    { id: 1, head: "user_name" },
    { id: 2, head: "branch" },
    { id: 3, head: "introducer_name" },
    { id: 4, head: "no_of_chits" },
    { id: 5, head: "active_status" },

];
const branchList = [
    { id: 1, name: "Mayiladurai" },
    { id: 2, name: "chennai" },
    { id: 3, name: "pondichery" },
    { id: 4, name: "coimbathore" },
    { id: 5, name: "salem" },
    { id: 6, name: "T-nager" },
    { id: 7, name: "Sivakasi" },
    { id: 8, name: "salem" },
    { id: 9, name: "Madurai" },
    { id: 10, name: "Thirunelveli" },
  ];
export default function UserList() {

    const [selectedRowData, setSelectedRowData] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState("");
    const [loading, setLoading] = useState(true);
    const getUser = useSelector((state) => 
        getResourceCode(state,"getAllUsers")
        // state.resource.globalStore.getAllUsers
  )
    const dispatch = useDispatch() ;
    const [filterState, setFilterState] = useState({
        filteredall: "",
        searchFilter: "",
    });
    const [dummyPaidData, setDummyPaidData] = useState([
        {
            s_no: 1,
            user_name: "John Doe",
            branch: "chennai",
            introducer_name: "pollard",
            no_of_chits: 2,
            chits_list: [
                {
                    chit_id: "20000/513/25",
                    lot_no: 3,
                    chit_value: 11500,
                    amount_recived: 4,
                    amount_pending: 50000,
                    total_duration: 30,
                    remaining_duration: 12,
                    chit_status: "Pending"
                },
                {
                    chit_id: "30000/513/25",
                    lot_no: 4,
                    chit_value: 5150000,
                    amount_recived: 4,
                    amount_pending: 200000,
                    total_duration: 50,
                    remaining_duration: 12,
                    chit_status: "Rejected"
                },
            ],
            create_at: "2028-09-31"
        },
        {
            s_no: 2,
            user_name: "Kiran",
            branch: "salem",
            introducer_name: "Madan",
            no_of_chits: 2,
            chits_list: [
                {
                    chit_id: "20000/513/25",
                    lot_no: 3,
                    chit_value: 11500,
                    amount_recived: 4,
                    amount_pending: 1250000,
                    total_duration: 30,
                    remaining_duration: 12,
                    chit_status: "Pending"
                },
                {
                    chit_id: "30000/513/25",
                    lot_no: 4,
                    chit_value: 5150000,
                    amount_recived: 4,
                    amount_pending: 34200000,
                    total_duration: 50,
                    remaining_duration: 12,
                    chit_status: "Completed"
                },
            ],
            create_at: "2022-09-31"
        },
    ]);

    useEffect(()=>{
        if(getUser){
            dispatch(fetchDynamicResource({
                resourceType:"getAllUsers"
            }))
        }
    },[dispatch,getUser])

    useEffect(() => {
        const currentYear = new Date().getFullYear();
        const updatedData = dummyPaidData.map((item) => {
            const itemYear = new Date(item.create_at).getFullYear();
            if (itemYear === currentYear) {
                item.active_status = "current";
            } else if (itemYear < currentYear) {
                const yearsAgo = currentYear - itemYear;
                item.active_status = `${yearsAgo} year ago`;
            } else if (itemYear > currentYear) {
                const yearsLater = itemYear - currentYear;
                item.active_status = `${yearsLater} year later`;
            }
            return item;
        });

        setDummyPaidData(updatedData);
    }, []);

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
    const handleReset = () => {
        setFilterState({ filteredall: "", searchFilter: "" });
      };


      const applicationChitMatch = dummyPaidData?.filter((e) => {
        const chitIdMatch = filterState.filteredall
          ? e.branch?.toLowerCase().includes(filterState.filteredall.toLowerCase())
          : true;
    
        const filterdName = filterState.searchFilter
          ? e.user_name?.toLowerCase().includes(filterState.searchFilter)
          : true;
    
        return chitIdMatch && filterdName; // Match both conditions
      });
    useEffect(() => {
        if (loading) {
            setLoading(true);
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
        setModalType("user_list");
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setModalType("");
    };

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
                        <>
                        <Box sx={{ display: 'flex', flexDirection: 'column', padding: '1rem', gap: "1rem" }}>
                      <Grid container spacing={2} p={1} sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                          <DropDown
                            isLabel
                            label="Branches"
                            isSearch
                            data={branchList}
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
                                        rows={applicationChitMatch}
                                        openModal={true}
                                        selectedData={openApplicationModel}
                                    />
                                )
                            }
                            </Box>
                        </>
                    </Box >
                </Grid >
            </Card>
            <ModalComponent
                open={modalOpen}
                selectedData={selectedRowData}
                onClose={closeModal}
                selectedProp={modalType === "user_list" ? "userCreation" : ""}
                title={
                    modalType === "user_list"
                        ? "User Details"
                        : ""
                }
                width={"50%"}
            />
        </div>
    )
}