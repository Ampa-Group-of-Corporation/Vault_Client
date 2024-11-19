import { Box, Button, Card, Checkbox, Grid, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import TabComponent from "../../components/Tabs/TabComponent";
import {
  background,
  background_color,
  bg_color,
  side_bar_bg,
  success,
  text_color,
  touchbtn_bg,
} from "../../utills/style";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAddressCard, FaUser } from "react-icons/fa";
import { PiWalletFill } from "react-icons/pi";
import { GiWallet } from "react-icons/gi";
import { MdFamilyRestroom } from "react-icons/md";
import { IoDocuments } from "react-icons/io5";
import InputComponent from "../../components/InputComponent";
import DateComponent from "../../components/DateComponent";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import Dialog from "@mui/material/Dialog";
import Loader from "../../components/loader/Loader";
import { useDispatch, useSelector } from "react-redux";
import { createDynamicResource, fetchDynamicResource, selectAllChits } from "../../redux/resourceSlice";
import { CheckBox } from "@mui/icons-material";
import CheckBoxComponent from "../../components/CheckBoxComponent";
import DropDown from "../../components/DropDown";
import { instance } from "../../utills/instance";
import SubmitButton from "../../components/Buttons/SubmitButton";
import SearchComponent from "../../components/SearchComponent";
import { applicationData } from "../../utills/testingArr";
import { IoIosArrowBack } from "react-icons/io";
import { toast } from "react-toastify";
// import { useLoader } from "../../components/loader/UseLoader";

const tabNames = [
  { id: 1, name: "All" },
  { id: 2, name: "Add" },
  { id: 1, name: "Transfer" },
  { id: 2, name: "Convert" },
  { id: 2, name: "Removed" },
  { id: 2, name: "Rejected" },
  { id: 1, name: "Surety" },
];

const allAplicationHeading = [
  { id: 1, head: "id" },
  { id: 2, head: "chit_id" },
  { id: 4, head: "email" },
  { id: 5, head: "full_name" },
  { id: 6, head: "branch" },
  { id: 7, head: "canvasser_comment" },
  { id: 8, head: "app_status" },
];

const suretyHeadings = [
  { id: 1, head: "S No" },
  { id: 2, head: "Created By" },
  { id: 3, head: "Final Level Status" },
  { id: 4, head: "First Level Status" },
  { id: 5, head: "Full Name" },
  { id: 6, head: "Member Name" },
  { id: 7, head: "Applicant ID" },
  { id: 8, head: "Surety ID" },
  { id: 9, head: "Surety Info" },
]

const transferCreation = [
  { id: 1, head: "Lot No" },
  { id: 2, head: "Chit Id" },
  { id: 3, head: "Branch" },
  { id: 4, head: "Transfer at" },
  { id: 5, head: "Transfer by" },
  { id: 6, head: "Transfer On" },
  { id: 7, head: "Transfer To" },
  { id: 8, head: "Total Amount" },
  { id: 9, head: "Received Amount" },
  { id: 10, head: "Due Amount" },
  { id: 11, head: "Total Duration" },
  { id: 12, head: "Remaining Duration" },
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
const formattedData = [
  {
    lot_no: 1,
    chit_id: "625/218/80",
    branch: "chennai",
    transfer_at: "Main Branch",
    transfer_by: "John Doe",
    transfer_on: "05-01-2023",
    transfer_to: "Jane Smith",
    total_amount: "50,000",
    received_amount: "35,000",
    due_amount: "5000",
    total_duration: "24 months",
    remaining_duration: "6 months",
    removal_date: "26-04-2024",
    name: "Sabari Nanthan",
  },
  {
    lot_no: 2,
    chit_id: "20000/514/25",
    branch: "chennai",
    transfer_at: "LA Branch",
    transfer_by: "Alice Wong",
    transfer_on: "20-02-2024",
    transfer_to: "Bob Johnson",
    total_amount: "50,000",
    received_amount: "35,000",
    due_amount: "5000",
    total_duration: "36 months",
    remaining_duration: "12 months",
    removal_date: "26-11-2023",
    name: "Muthu kumar",
  },
  {
    lot_no: 3,
    chit_id: "20000/515/25",
    branch: "chennai",
    transfer_at: "Chi Branch",
    transfer_by: "Mark Lee",
    transfer_on: "21-12-2015",
    transfer_to: "Emily Davis",
    total_amount: "60,000",
    received_amount: "50,000",
    due_amount: "2500",
    total_duration: "30 months",
    remaining_duration: "9 months",
    removal_date: "26-01-2024",
    name: "Ramanathan",
  },
  {
    lot_no: 4,
    chit_id: "20000/516/25",
    branch: "chennai",
    transfer_at: "Houston Branch",
    transfer_by: "James Green",
    transfer_on: "04-03-2024",
    transfer_to: "Chris Brown",
    total_amount: "60,000",
    received_amount: "45,500",
    due_amount: "15,500",
    total_duration: "18 months",
    remaining_duration: "3 months",
    removal_date: "26-05-2023",
    name: "pollart",
  },
  {
    lot_no: 5,
    chit_id: "20000/517/25",
    branch: "chennai",
    transfer_at: "Miami Branch",
    transfer_by: "Patricia Lee",
    transfer_on: "01-04-2020",
    transfer_to: "Michael White",
    total_amount: "12,0000",
    received_amount: "10,000",
    due_amount: "5,000",
    total_duration: "48 months",
    remaining_duration: "24 months",
    removal_date: "26-04-2023",
    name: "Smith",
  },
  {
    lot_no: 6,
    chit_id: "20000/518/25",
    branch: "salem",
    transfer_at: "SF Branch",
    transfer_by: "Rachel Adams",
    transfer_on: "02-05-2010",
    transfer_to: "Kevin Brown",
    total_amount: "80,500",
    received_amount: "60,500",
    due_amount: "6000",
    total_duration: "30 months",
    remaining_duration: "10 months",
    removal_date: "26-05-2023",
    name: "John Smith",
  },
  {
    lot_no: 7,
    chit_id: "20000/519/25",
    branch: "pondichery",
    transfer_at: "Boston Branch",
    transfer_by: "Susan Clark",
    transfer_on: "04-06-2022",
    transfer_to: "Linda Wright",
    total_amount: "90,000",
    received_amount: "70,000",
    due_amount: "2000",
    total_duration: "36 months",
    remaining_duration: "18 months",
    removal_date: "26-08-2023",
    name: "Latham",
  },
  {
    lot_no: 8,
    chit_id: "20000/520/25",
    branch: "coimbathore",
    transfer_at: "Seattle Branch",
    transfer_by: "David King",
    transfer_on: "08-07-2025",
    transfer_to: "Tom Harris",
    total_amount: "1,10,000",
    received_amount: "90,000",
    due_amount: "2,000",
    total_duration: "42 months",
    remaining_duration: "15 months",
    removal_date: "26-08-2024",
    name: "Tom",
  },
];
const removalCreation = [
  { id: 1, head: "Lot No" },
  { id: 2, head: "Branch" },
  { id: 3, head: "Chit Id" },
  { id: 4, head: "Name" },
  { id: 5, head: "Removal Date" },
  { id: 6, head: "Total Duration" },
  { id: 7, head: "Remaining Duration" },
  { id: 8, head: "Due Amount" },
];
const rejectedHeadings = [
  { id: 1, head: "id" },
  { id: 2, head: "branch" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "applicant_id" },
  { id: 5, head: "full_name" },
  { id: 6, head: "created_by" },
  { id: 7, head: "updated_by" },
  { id: 8, head: "reject_reason" },
];
const suretyDetailsList = [
  {
    applicant_id: "AP12345",
    created_by: "Admin",
    final_level_status: "Pending",
    first_level_status: "Approved",
    full_name: "John Doe",
    member_name: "Jane Doe",
    s_no: 1,
    surety_id: "SURETY001",
    surety_info: "House as Surety",
  },
  {
    applicant_id: "AP67890",
    created_by: "User123",
    final_level_status: "Approved",
    first_level_status: "Pending",
    full_name: "Alex Smith",
    member_name: "Sam Smith",
    s_no: 2,
    surety_id: "SURETY002",
    surety_info: "Car as Surety",
  },
  {
    applicant_id: "AP11223",
    created_by: "Officer007",
    final_level_status: "Approved",
    first_level_status: "Approved",
    full_name: "Chris Evans",
    member_name: "Rebecca Evans",
    s_no: 3,
    surety_id: "SURETY003",
    surety_info: "Bank Guarantee as Surety",
  },
  {
    applicant_id: "AP44556",
    created_by: "Clerk789",
    final_level_status: "Pending",
    first_level_status: "Approved",
    full_name: "Sophia Brown",
    member_name: "Henry Brown",
    s_no: 4,
    surety_id: "SURETY004",
    surety_info: "Gold as Surety",
  },
];

const Application = () => {
  const[selectedTransferedBy,setSelectedTransferedBy]=useState([])
  const[selectedChit,setSelectedChit]=useState('')
  const [selected, setSelected] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadedTabs, setLoadedTabs] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(false);
  const applications = useSelector((state) => state.resource.resources.getAllApplications)
  const getMainApplication = useSelector((state) => state.resource.resources.getMainApplication)
  const getAllChits = useSelector(selectAllChits)
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState(null);
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [chitIds, setChitIds] = useState(getAllChits);
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
  });
  const [removalState, setRemovalState] = useState({
    filteredall: "",
    searchFilter: "",
  })
  const [rejectState, setRejectState] = useState({
    filteredall: "",
    searchFilter: "",
  })
  const [suretyState, setSuretyState] = useState({
    filteredall: "",
    searchFilter: "",
  })
  const insNoOneApplications = getMainApplication?.applications?.filter((item) => item?.ins_no == 1);
  const rejectedApp = applications.filter((item) => item.reject_app === true)

 
  useEffect(() => {
    dispatch(fetchDynamicResource({ resourceType: 'getAllChits' }));
  }, [dispatch]);

  const handleChitId = (e) => {
    const chitId = e.target.value;
    setFilteredChitIds(chitId);
  };

  const filteredData = insNoOneApplications?.filter((e) => {
    return filteredChitIds
      ? e.chit_id?.toLowerCase().includes(filteredChitIds.toLowerCase())
      : true;
  });

  const handleAll = (e) => {
    const chitId = e.target.value;

    if (selected === 0) {
      setFilterState((prevState) => ({
        ...prevState,
        filteredall: chitId,
      }));
    } else if (selected === 4) {
      setRemovalState((prevState) => ({
        ...prevState,
        filteredall: chitId,
      }));
    } else if (selected === 5) {
      setRejectState((prevState) => ({
        ...prevState,
        filteredall: chitId,
      }));
    } else if (selected === 6) {
      setSuretyState((prevState) => ({
        ...prevState,
        filteredall: chitId,
      }));
    }

  };
  const handleSearch = (e) => {
    const searchValue = e.target.value;
    if (selected === 0) {
      setFilterState((prevState) => ({
        ...prevState,
        searchFilter: searchValue.toLowerCase(),
      }));
    } else if (selected === 4) {
      setRemovalState((prevState) => ({
        ...prevState,
        searchFilter: searchValue.toLowerCase(),
      }));
    } else if (selected === 5) {
      setRejectState((prevState) => ({
        ...prevState,
        searchFilter: searchValue.toLowerCase(),
      }));
    } else if (selected === 6) {
      setSuretyState((prevState) => ({
        ...prevState,
        searchFilter: searchValue.toLowerCase(),
      }));
    }
  };

  // Example filter logic combining both states
  const applicationChitMatch = applications?.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState.searchFilter
      ? e.full_name?.toLowerCase().includes(filterState.searchFilter)
      : true;

    return chitIdMatch && filterdName; // Match both conditions
  });

  const removalFilter = formattedData.filter((e) => {
    const chitIdMatch = removalState.filteredall
      ? e.branch?.toLowerCase().includes(removalState.filteredall.toLowerCase())
      : true;

    const filterdName = removalState.searchFilter
      ? e.name?.toLowerCase().includes(removalState.searchFilter)
      : true;

    return chitIdMatch && filterdName; // Match both conditions
  });

  const rejectdFilter = rejectedApp.filter((e) => {
    const chitIdMatch = rejectState.filteredall
      ? e.chit_id?.toLowerCase().includes(rejectState.filteredall.toLowerCase())
      : true;

    const filterdName = rejectState.searchFilter
      ? e.name?.toLowerCase().includes(rejectState.searchFilter)
      : true;

    return chitIdMatch && filterdName; // Match both conditions
  });

  const suretyFilter = suretyDetailsList.filter((e) => {

    const filterdName = suretyState.searchFilter
      ? e.created_by?.toLowerCase().includes(suretyState.searchFilter)
      : true;

    return filterdName; // Match both conditions
  });



  const filteredIds = filteredData?.map((item) => item.id) || [];

  const updateChitIds = (selectedIds) => {
    const selectedFilteredData = insNoOneApplications?.filter((item) =>
      selectedIds.includes(item.id)
    );
    const applicantIds = selectedFilteredData?.map((item) => item.applicant_id);
    setChitIds(applicantIds || []);
  };

  const toggleSelectionAll = () => {
    if (selectedIds.length === filteredIds.length) {
      setSelectedIds([]);
      setChitIds([]);
    } else {
      setSelectedIds(filteredIds);
      updateChitIds(filteredIds);
    }
  };

  const toggleSelection = (id) => {
    setSelectedIds((prevSelectedIds) => {
      const updatedSelectedIds = prevSelectedIds.includes(id)
        ? prevSelectedIds.filter((selectedId) => selectedId !== id)
        : [...prevSelectedIds, id];

      updateChitIds(updatedSelectedIds);
      return updatedSelectedIds;
    });
  };
  const convertHeading = [
    {
      id: 1,
      head: "id",
      change: () => (
        <div onClick={(event) => event.stopPropagation()}>
          <Checkbox
            sx={{ color: "white" }}
            onChange={toggleSelectionAll}
            checked={
              selectedIds.length === filteredIds.length &&
              filteredIds.length > 0
            }
          />
          <span>id</span>
        </div>
      ),
      transform: (value) => (
        <div onClick={(event) => event.stopPropagation()}>
          <Checkbox
            sx={{ color: "white" }}
            onChange={() => toggleSelection(value)}
            checked={selectedIds.includes(value)}
          />
          <span>{value}</span>
        </div>
      ),
    },
    { id: 2, head: "applicant_id" },
    { id: 3, head: "ins_actual_due" },
    { id: 4, head: "ins_due" },
    { id: 5, head: "ins_paid" },
    { id: 8, head: "ins_status" },
    { id: 9, head: "ins_approval_status" },
  ];



  useEffect(() => {
    dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchDynamicResource({ resourceType: "getMainApplication" }));
  }, [dispatch]);


  const openApplicationModel = (rowData) => {
    setSelectedRowData(rowData);
    setShowForm(true);
  };
  useEffect(() => {
    setShowForm(false);
  }, [selected]);

  const getapplicantids = filteredData?.map((item) => item.applicant_id);

  const goBackToTable = () => {
    setShowForm(false);
    setSelectedRowData(null);
  };

  const openTransferModal = () => {
    setModalType("transfer");
    setModalOpen(true);
  };

  const openRemovalModal = () => {
    setModalType("removal");
    setModalOpen(true);
  };
  const openSuretyModel = (rowData) => {
    setModalType("surety");
    setSelectedRowData(rowData);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };

  useEffect(() => {
    if (!loadedTabs[selected]) {
      setLoading(true);
      setShowForm(false);
      const timer = setTimeout(() => {
        setLoading(false);
        setLoadedTabs((prev) => ({ ...prev, [selected]: true }));
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, [selected, loadedTabs]);

  const [hoverIndex, setHoverIndex] = useState(null);

  const arr1 = [
    {
      icon: (
        <FaUser size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
      ),
      name: "personal_details",
    },
    {
      icon: (
        <FaAddressCard
          size={hoverIndex === 1 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "other_details",
    },
    {
      icon: (
        <IoDocuments
          size={hoverIndex === 5 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "document_details",
    },
  ];

  const arr2 = [
    {
      icon: (
        <GiWallet
          size={hoverIndex === 2 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "surety_details",
    },
    {
      icon: (
        <PiWalletFill
          size={hoverIndex === 3 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "surety_to_others",
    },
    {
      icon: (
        <MdFamilyRestroom
          size={hoverIndex === 4 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "family_chit_details",
    },
    // {
    //   icon: (
    //     <IoDocuments
    //       size={hoverIndex === 5 ? 25 : 20}
    //       color="rgb(228, 187, 109)"
    //     />
    //   ),
    //   name: "document_details",
    // },
  ];


  const filterData = insNoOneApplications?.filter((e) => {
    const chitIdMatch = filteredChitIds
      ? e.chit_id?.toLowerCase().includes(filteredChitIds?.toLowerCase())
      : true;

    return chitIdMatch;
  });

  const handleConvert = async () => {
    const postData = {
      applicant_id: getapplicantids,
    };
    await dispatch(
      createDynamicResource({
        resourceType: "convertMainApplication",
        // name:'chit_id',
        chit_id: filteredChitIds,
        data: postData,
        successMessage: "Application created successfully",
        errorMessage: "Failed to create application",
      })
    );
  };



  const allBranch = [
    { id: 1, name: "mayiladurai" },
    { id: 2, name: "chennai" },
    { id: 3, name: "karaikudi" },
  ];
  const [selectedQuery, setSelectedQuery] = useState({
    transfer_on: "",
    chit_id: "",
    branch: "",
  });
  const handleselectedQuery = (e) => {
    console.log("target...", e);
    const { name, value } = e.target;
    setSelectedQuery({ ...selectedQuery, [name]: value });
  };

  const value = selectedQuery.transfer_on;
  let day, month, year;

  if (value) {
    [day, month, year] = value.split("-");
  }

  const filteringData = formattedData?.filter((e) => {
    const dateMatch =
      day && month && year
        ? e?.transfer_on?.toLowerCase()?.includes(`${day}-${month}-${year}`)
        : true;

    const chitIdMatch = selectedQuery?.chit_id
      ? e.chit_id?.toLowerCase().includes(selectedQuery?.chit_id?.toLowerCase())
      : true;

    const filteredBranch = selectedQuery.branch
      ? e.branch?.toLowerCase().includes(selectedQuery?.branch?.toLowerCase())
      : true;
    return dateMatch && chitIdMatch && filteredBranch;
  });

  const handleReset = () => {
    setSelectedQuery({
      transfer_on: "",
      chit_id: "",
      branch: "",
    });
    setFilterState({
      filteredall: "",
      searchFilter: ""
    });
    setRemovalState({ 
      filteredall: "",
       searchFilter: "" 
      });
    setRejectState({ 
      filteredall: "",
       searchFilter: ""
       });
    setSuretyState({ 
      filteredall: "",
       searchFilter: "" 
      });
    setSelectedDate(null);
  };
  const getAllApplicationByChitId=async(chit_id)=>{
 
    try{
      console.log("checkinggg parameter..",chit_id)
      const resoponse=await instance.get(`getAllApplicationByChitId?chit_id=${chit_id}`)
      if(resoponse.status===200){
        setSelectedTransferedBy(resoponse.data)
      }
    }catch(error){
      toast.error("something went to wrong!")
    }
  }
  
  console.log("selectedTransferedBy...", selectedTransferedBy);
  const separatedData = selectedTransferedBy?.map(({ id, full_name, lot_no,installment_dues,chit_id }) => {
    // console.log("installment_dues",installment_dues[0]?.ins_actual_due)
    return {
      id,
      name: `${full_name} (${lot_no})`,
    };
  });
  return (
    <div>
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Grid container spacing={2}>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            {selectedRowData ? (
              <Button
                variant="outlined"
                startIcon={<IoIosArrowBack />}
                sx={{
                  borderColor: "white",
                  color: "white",
                  "&:hover": {
                    borderColor: "white",
                  },
                }}
                onClick={() => setSelectedRowData(false)}
              >
                Back
              </Button>
            ) : (
              <TabComponent data={tabNames} setSelected={setSelected} />
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <Box>
  {
    selected === 0 && !showForm && (
      <>
        <Box sx={{ display: 'flex', flexDirection: 'column', padding: '1rem', gap: "1rem" }}>
          <Grid container spacing={2} p={1} sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label="Chit Id"
                isSearch
                data={chitIds}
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
            {/* <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                          <DateComponent
                            label={"Date"}
                            format={"DD-MM-YYYY"}
                            onChange={(date) => setSelectedDate(date)}
                          />
                        </Grid> */}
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
                heading={allAplicationHeading}
                rows={applicationChitMatch}
                openModal
                selectedData={(e) => { setSelectedRowData(e); setShowForm(true) }}


              />
            )
          }
        </Box>
      </>
    )
  }
  {
    showForm &&
      (
        <ApplicationForm
          data={[...arr1, ...arr2]}
          modalForm
          hoverIndex={hoverIndex}
          setHoverIndex={setHoverIndex}
          selectedData={selectedRowData}
          goBackToTable={goBackToTable}
          modelApplication
        />
      )
  }
  {
    selected === 1 && (
      <ApplicationForm
        data={arr1}
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
        modalForm
      />
    )
  }
   {selected === 2 && (
                <Box>
                  {selectedRowData ? (
                    <ApplicationForm
                      data={arr1}
                      hoverIndex={hoverIndex}
                      setHoverIndex={setHoverIndex}
                      modalForm
                    />
                  ) : (
                    <>
                      <Grid container spacing={2} pt={2}>
                        <Grid item xl={2.4} lg={2.4} md={2.4} sm={12} xs={12}>
                          <DropDown
                            isSearch
                            isLabel
                            label={"Branch"}
                            data={allBranch}
                            name={"branch"}
                            value={selectedQuery.branch}
                            onChange={handleselectedQuery}
                          />
                        </Grid>
                        <Grid item xl={2.4} lg={2.4} md={2.4} sm={12} xs={12}>
                          <DropDown
                            isSearch
                            isLabel
                            label={"Chit Id"}
                            data={chitIds}
                            name={"chit_id"}
                            value={selectedQuery.chit_id}
                            onChange={handleselectedQuery}
                          />
                        </Grid>
                        <Grid item xl={2.4} lg={2.4} md={2.4} sm={12} xs={12}>
                          <DateComponent
                            name={"transfer_on"}
                            format={"DD-MM-YYYY"}
                            label={"joining Date"}
                            onChange={(date) => handleselectedQuery(date)}
                          />
                        </Grid>
                        <Grid
                          item
                          xl={2.4}
                          lg={2.4}
                          md={2.4}
                          sm={12}
                          xs={12}
                          mt={3}
                        >
                          <Grid container spacing={2}>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <TouchButton
                                text={"Add"}
                                sx={{ float: "right" }}
                                onClick={openTransferModal}
                                touchStyle={{
                                  background: success,
                                  "& .css-6h10dy-MuiButtonBase-root-MuiButton-root:hover":
                                    {
                                      background: "#32a852",
                                    },
                                  "&:hover": {
                                    background: "#32a852",
                                  },
                                }}
                              />
                            </Grid>
                            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <TouchButton
                                text={"Reset"}
                                onClick={handleReset}
                              />
                            </Grid>
                          </Grid>
                        </Grid>
                      </Grid>

                      <TableComponent
                        heading={transferCreation}
                        style={{ marginTop: 1 }}
                        rows={filteringData}
                        openModal
                        // filterOptions={TransferfilterOptions}
                        selectedData={setSelectedRowData}
                      />
                    </>
                  )}
                </Box>
              )}
  {
    selected === 5 && (
      <Box sx={{ display: 'flex', flexDirection: 'column', padding: '1rem', gap: "1rem" }}>
        <Grid container spacing={2} p={1} sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
            <DropDown
              isLabel
              label="Chit Id"
              isSearch
              data={chitIds}
              value={rejectState.filteredall}
              onChange={handleAll}
            />
          </Grid>
          <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
            <SearchComponent
              isLabel
              labelSearch={"User Name"}
              placeholder="Search Username"
              value={rejectState.searchFilter}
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
            <Dialog
              open={true}
              sx={{
                '& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop': {
                  backgroundColor: "#ffffff4f"
                }
              }}
            >
              <Loader />
            </Dialog>
          ) : (
            <TableComponent
              heading={rejectedHeadings}
              rows={rejectdFilter}
              style={{ marginTop: 1 }}
            />
          )}
      </Box>
    )
  }
  {
    selected === 4 && (
      <Box sx={{ display: 'flex', flexDirection: 'column', padding: '1rem', gap: "1rem" }}>
        <Grid container spacing={2} p={1} sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
            <DropDown
              isLabel
              label="Branch"
              isSearch
              data={branchList}
              value={removalState.filteredall}
              onChange={handleAll}
            />
          </Grid>
          <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
            <SearchComponent
              isLabel
              labelSearch={"User Name"}
              placeholder="Search Username"
              value={removalState.searchFilter}
              onChange={handleSearch}
            />
          </Grid>
          {/* <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                          <DateComponent
                            label={"Date"}
                            format={"DD-MM-YYYY"}
                            onChange={(date) => setSelectedDate(date)}
                          />
                        </Grid> */}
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
            <Dialog
              open={true}
              sx={{
                '& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop': {
                  backgroundColor: "#ffffff4f"
                }
              }}
            >
              <Loader />
            </Dialog>
          ) : (
            <TableComponent
              heading={removalCreation}
              rows={removalFilter}
              style={{ marginTop: 1 }}

            />
          )}
      </Box>
    )
  }
  {
    selected === 3 && (
      <>
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 'full' }}>
            <Box sx={{ width: '300px' }}>
              <DropDown
                isLabel
                label={"Chit Id"}
                isSearch
                data={chitIds}
                value={filteredChitIds}
                onChange={handleChitId}

              />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              <TouchButton
                text={"Reset"}
                onClick={() => {
                  setFilteredChitIds("");
                }}
                style={{ marginTop: 3 }}
              />
              <Box onClick={handleConvert} sx={{ marginTop: '1.2rem' }}>
                <SubmitButton text={"Convert"} />
              </Box>
            </Box>
          </Box>
          {
            loading ? (
              <Dialog
                open={true}
                sx={{
                  '& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop': {
                    backgroundColor: "#ffffff4f"
                  }
                }}
              >
                <Loader />
              </Dialog>
            ) : (
              <TableComponent
                heading={convertHeading}
                style={{ marginTop: 1 }}
                openModal
                selectedData={openSuretyModel}
                rows={filterData}
              />

            )}
        </Box>
      </>
    )
  }
  {
    selected === 6 && (
      <>
        <Box sx={{ display: 'flex', flexDirection: 'column', padding: '1rem', gap: "1rem" }}>
          <Grid container spacing={2} p={1} sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <SearchComponent
                isLabel
                labelSearch={"User Name"}
                placeholder="Search Username"
                value={suretyState.searchFilter}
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
              <Dialog
                open={true}
                sx={{
                  '& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop': {
                    backgroundColor: "#ffffff4f"
                  }
                }}
              >
                <Loader />
              </Dialog>
            ) : (
              <TableComponent
                heading={suretyHeadings}
                style={{ marginTop: 1 }}
                openModal
                selectedData={openSuretyModel}
                rows={suretyFilter}

              />)}
        </Box>
      </>
    )
  }
            </Box >
          </Grid >
        </Grid >
      </Card >
  <ModalComponent
    transferedByName={separatedData}
    dropDownData={chitIds}
    open={modalOpen}
    selectedData={selectedRowData}
    onClose={closeModal}
    transferCretion={modalType === "transfer"}
    removalCretion={modalType === "removal"}
    seriesCretion={modalType === "series"}
    suretyCreations={modalType === "surety"}
    proposedCretion={modalType === "proposed"}
    title={
      modalType === "transfer"
        ? "Transfer Details"
        : modalType === "removal"
          ? "Removal Details"
          : modalType === "series"
            ? "Series Creation Details"
            : modalType === "surety"
              ? "Surety Details"
              : modalType === "proposed"
                ? "Proposed Details"
                : ""
    }
    width={"400px"}
  />
    </div >
  );
};

export default Application;
