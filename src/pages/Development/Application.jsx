import { Box, Button, Card, Checkbox, FormGroup, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";
import TabComponent from "../../components/Tabs/TabComponent";
import { background_color } from "../../utills/style";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAccusoft, FaAddressCard, FaMdb, FaUser } from "react-icons/fa";
import { PiUserCirclePlusFill, PiWalletFill } from "react-icons/pi";
import { GiWallet } from "react-icons/gi";
import { MdFamilyRestroom } from "react-icons/md";
import { IoDocuments } from "react-icons/io5";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import Dialog from "@mui/material/Dialog";
import Loader from "../../components/loader/Loader";
import { useDispatch, useSelector } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import DropDown from "../../components/DropDown";
import SearchComponent from "../../components/SearchComponent";
import { IoIosArrowBack } from "react-icons/io";
import Helpers from "../../utills/Helpers";
import Cookies from "universal-cookie";
import local from "../../utills/LocalDatabase";
import TooltipHover from "../../utills/Tooltip";

const rejectedHeadings = [
  {
    id: 1,
    head: "lot_no",
    change: () => "S.No",
    transform: (e, i) => {
      return i + 1;
    },
  },
  { id: 1, head: "lot_no" },
  { id: 2, head: "branch" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "applicant_id" },
  { id: 5, head: "full_name" },
  { id: 6, head: "created_by" },
  // { id: 7, head: "updated_by" },
  { id: 8, head: "reject_reason" },
];

const reConsiderHeadings = [
  {
    id: 1,
    head: "lot_no",
    change: () => "S.No",
    transform: (e, i) => {
      return i + 1;
    },
  },
  { id: 2, head: "lot_no" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "branch" },
  {
    id: 5,
    head: "full_name",
    change: (e) => {
      return (e.full_name = "Name");
    },
  },
  { id: 6, head: "customer_type" },
  {
    id: 8,
    head: "created_by",
    transform: (e) => {
      return Helpers.transformString(e);
    },
  },
  { id: 8, head: "app_status" },
  { id: 9, head: "reconsider_reason" },
];

const Application = () => {
  const [selectedChit, setSelectedChit] = useState("");
  const [selected, setSelected] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(false);
  const Cookie = new Cookies();
  const role = Cookie.get("emp_role");
  const employeeList = useSelector(
    (state) => getResourceCode(state, "getAllEmployees")
    // state.resource.globalStore.getAllEmployees
  );
  const applications = useSelector(
    (state) => getResourceCode(state, "getAllApplications")
    // state.resource.globalStore.getAllApplications
  );

  const getMainApplication = useSelector((state) =>
    getResourceCode(state, "getMainApplication")
  );

  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );

  const getAllRemovedApplication =
    useSelector((state) =>
      getResourceCode(state, "getAllRemovedApplication")
    ) || [];

  const tabNames = [
    { id: 1, name: "All" },
    { id: 2, name: "Add" },
    { id: 3, name: "Transfer" },
    // { id: 4, name: "Convert" },
    { id: 5, name: "Removed" },
    { id: 6, name: "Rejected" },
    // { id: 7, name: "Surety" },
    ...(role === "Associates-Development"
      ? [{ id: 8, name: "ReConsider" }]
      : []),
  ];

  const getAllChits = useSelector(
    (state) => getResourceCode(state, "getAllChits")
    // state.resource.globalStore.getAllChits
  );
  const getTransferedApplications = useSelector((state) =>
    getResourceCode(state, "getAllTransferedApplications")
  );

  const loadingRedux = useSelector((state) => state.resource.loading);
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState("");
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [chitIds, setChitIds] = useState();
  const [selectedRemoval, setSelectedRemoval] = useState(false);
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
  });
  const [removalState, setRemovalState] = useState({
    filteredall: "",
    searchFilter: "",
  });
  const [rejectState, setRejectState] = useState({
    filteredall: "",
    searchFilter: "",
  });
  const [suretyState, setSuretyState] = useState({
    filteredall: "",
    searchFilter: "",
  });

  useEffect(() => {
    const resourceMapping = {
      2: ["getAllTransferedApplications"],
      3: ["getAllRemovedApplication"],
    };

    if (resourceMapping[selected]) {
      resourceMapping[selected].forEach((resourceType) => {
        dispatch(fetchDynamicResource({ resourceType }));
      });
    }
  }, [selected, dispatch]);

  useEffect(() => {
    if (!employeeList) {
      dispatch(fetchDynamicResource({ resourceType: "getAllEmployees" }));
    }
  }, [dispatch, employeeList]);

  useEffect(() => {
    if (!applications) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, applications]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  const branchList = getAllBranch?.branches?.map((item) => ({
    id: item?.id,
    name: item?.branch,
  }));

  const allAplicationHeading = [
    { id: 1, head: "applicant_id" },
    { id: 2, head: "lot_no" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "branch" },
    {
      id: 5,
      head: "full_name",
      change: (e) => {
        return (e.full_name = "Name");
      },
    },
    { id: 7, head: "customer_type" },
    {
      id: 8,
      head: "created_by",
      transform: (e) => {
        return Helpers.transformString(e);
      },
    },
    { id: 9, head: "app_status" },
  ];

  useEffect(() => {
    setChitIds(getAllChits);
  });
  const insNoOneApplications = getMainApplication?.applications?.filter(
    (item) =>
      item.ins_no === 1 &&
      (item?.ins_first_approval && item.ins_final_approval) === true
  );

  const rejectedApp = applications?.filter((item) => item.reject_app === true);
  console.log(rejectedApp, "rejectedApp");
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

  const handleTransferApproved = async (id) => {
    const PostData = {
      updated_by: role,
      ...(role === "General Manager-Development"
        ? { transfer_first_approval: true }
        : role === "Senior Manager-Development"
        ? { transfer_final_approval: true }
        : null),
    };
    const response = await dispatch(
      createDynamicResource({
        resourceType:
          role === "General Manager-Development"
            ? "transferFirstApproval"
            : role === "Senior Manager-Development"
            ? "transferFinalApproval"
            : null,
        params: {
          applicant_id: id,
        },
        data: PostData,
      })
    );
    if (response?.payload?.data?.status === 200) {
      setModalOpen(false);
      setModalType("");
      await dispatch(
        fetchDynamicResource({
          resourceType: "getAllTransferedApplications",
        })
      );
    } else {
      console.error("Failed to approve transfer");
    }
  };

  const fillteredApp = applications?.filter(
    (app) =>
      app?.app_status !== "Application Transfered" &&
      app?.app_status !== "Application Reconsider" &&
      app.app_status !== "Application Rejected" &&
      app.app_status !== "Application Removed"
  );

  const applicationChitMatch = fillteredApp?.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const filterdName = filterState.searchFilter
      ? e.full_name?.toLowerCase().includes(filterState.searchFilter)
      : true;

    return chitIdMatch && filterdName;
  });

  const handleApprovalOpen = (data) => {
    setSelectedRemoval(data);
  };

  useEffect(() => {
    if (!getAllRemovedApplication) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllRemovedApplication",
        })
      );
    }
  }, [dispatch]);

  const RemovalApp = getAllRemovedApplication?.data?.filter(
    (app) => app?.removal_status === "Final Approval Approved"
  );

  const removalFilter =
    selected === 2
      ? getTransferedApplications?.data
      : selected === 4
      ? local.formattedData?.filter((e) => {
          const chitIdMatch = removalState.filteredall
            ? e.branch
                ?.toLowerCase()
                .includes(removalState.filteredall.toLowerCase())
            : true;

          const filteredName = removalState.searchFilter
            ? e.name
                ?.toLowerCase()
                .includes(removalState.searchFilter.toLowerCase())
            : true;

          return chitIdMatch && filteredName;
        })
      : [];

  const rejectdFilter = rejectedApp?.filter((e) => {
    const chitIdMatch = rejectState.filteredall
      ? e.chit_id?.toLowerCase().includes(rejectState.filteredall.toLowerCase())
      : true;

    const filterdName = rejectState.searchFilter
      ? e.name?.toLowerCase().includes(rejectState.searchFilter)
      : true;

    return chitIdMatch && filterdName;
  });
  const suretyFilter = local.suretyDetailsList.filter((e) => {
    const filterdName = suretyState.searchFilter
      ? e.created_by?.toLowerCase().includes(suretyState.searchFilter)
      : true;

    return filterdName;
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
  const getapplicantids = filteredData
    ?.filter((item) => selectedIds?.includes(item.id))
    .map((filteredItem) => filteredItem.applicant_id);

  const getMemberNamesMap = applications?.map((item) => ({
    id: item.applicant_id,
    name: item.full_name,
  }));

  const getMemberName = (id) => {
    const member = getMemberNamesMap?.find((item) => item.id === id);
    return member ? member.name : "Name not found";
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
    { id: 2, head: "lot_no" },
    { id: 2, head: "chit_id" },
    {
      id: 3,
      head: "applicant_id",
      change: (e) => {
        return (e.applicant_id = "Member Name");
      },
      transform: (value) => {
        const applicantIds = Array.isArray(value) ? value : [value];
        const memberDetails = applicantIds.map((id) => {
          const name = getMemberName(id);
          return { id, name };
        });
        return (
          <div onClick={(event) => event.stopPropagation()}>
            {memberDetails.map((member, index) => (
              <p key={index}>{member.name}</p>
            ))}
          </div>
        );
      },
    },
    { id: 4, head: "ins_no" },
    { id: 5, head: "ins_due" },
    {
      id: 6,
      head: "ins_approval_status",
      change: (e) => {
        return (e.ins_approval_status = "Status");
      },
    },
  ];

  useEffect(() => {
    setShowForm(false);
  }, [selected]);

  const openTransferModal = (rowData) => {
    setModalType("transfer");
    setSelectedRowData(rowData);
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

  const [hoverIndex, setHoverIndex] = useState(null);
  const finalsuretyadmin = [
    "Assistant Manager-Development",
    "Associates-Development",
    "General Manager-Development",
    "Senior Manager-Development",
    "Assistant Manager-Payment",
    "Associates-Payment",
    "General Manager-Payment",
    "Senior Manager-Payment",
  ];

  const arr1 = [
    {
      icon: (
        <TooltipHover
          title={"Personal Details"}
          icon={
            <FaUser
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "personal_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Other Details"}
          icon={
            <FaAddressCard
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "other_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Document Details"}
          icon={
            <IoDocuments
              size={hoverIndex === 5 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "document_details",
    },
  ];

  const arr2 = [
    {
      icon: (
        <TooltipHover
          title={"Proposed Surety"}
          icon={
            <GiWallet
              size={hoverIndex === 2 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "proposed_surety",
    },
    ...(finalsuretyadmin.includes(role)
      ? [
          {
            icon: (
              <TooltipHover
                title={"Final Payment Surety"}
                icon={
                  <PiWalletFill
                    size={hoverIndex === 3 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                  />
                }
              />
            ),
            name: "final_payment_surety",
          },
        ]
      : []),
    {
      icon: (
        <TooltipHover
          title={"Family Chit Details"}
          icon={
            <MdFamilyRestroom
              size={hoverIndex === 4 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "family_chit_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Md Details"}
          icon={
            <PiUserCirclePlusFill
              size={hoverIndex === 5 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "md_details",
    },
  ];

  const ReconsiderApp = applications?.filter(
    (app) => app?.reconsider_app == true
  );

  const filterData = insNoOneApplications?.filter((e) => {
    const chitIdMatch = filteredChitIds
      ? e.chit_id?.toLowerCase().includes(filteredChitIds?.toLowerCase())
      : true;

    return chitIdMatch;
  });

  const handleConvert = async () => {
    if (getapplicantids?.length === 0) return;

    // const postData = {

    // };
    await dispatch(
      createDynamicResource({
        resourceType: "convertMainApplication",
        params: {
          chit_id: filteredChitIds,
        },
        data: {
          applicant_id: getapplicantids,
        },
      })
    );
  };
  const separatedData = applications?.map(({ id, full_name, lot_no }) => {
    return {
      id,
      name: `${full_name} (${lot_no})`,
    };
  });

  const applicantData = applications?.map((item, index) => ({
    id: index,
    name: `${item.applicant_id}`,
  }));

  const [selectedQuery, setSelectedQuery] = useState({
    transfer_on: "",
    chit_id: "",
  });
  const handleselectedQuery = (e) => {
    const { name, value } = e.target;
    setSelectedQuery({ ...selectedQuery, [name]: value });
  };

  const value = selectedQuery.transfer_on;
  let day, month, year;

  if (value) {
    [day, month, year] = value.split("-");
  }

  const filteringData = getTransferedApplications?.data?.filter((e) => {
    const dateMatch =
      day && month && year
        ? e?.transfer_on?.toLowerCase()?.includes(`${day}-${month}-${year}`)
        : true;

    const chitIdMatch = selectedQuery?.chit_id
      ? e.chit_id?.toLowerCase().includes(selectedQuery?.chit_id?.toLowerCase())
      : true;

    return dateMatch && chitIdMatch;
  });

  const handleReset = () => {
    setSelectedQuery({
      transfer_on: "",
      chit_id: "",
    });
    setFilterState({
      filteredall: "",
      searchFilter: "",
    });
    setRemovalState({
      filteredall: "",
      searchFilter: "",
    });
    setRejectState({
      filteredall: "",
      searchFilter: "",
    });
    setSuretyState({
      filteredall: "",
      searchFilter: "",
    });
    setSelectedDate(null);
    setFilteredChitIds("");
  };
  const selectedProp =
    modalType === "transfer"
      ? "transferCreation"
      : modalType === "removal"
      ? "removalCreation"
      : modalType === "surety"
      ? "suretyCreation"
      : "";
  return (
    <div>
      {loadingRedux && <Loader />}
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Grid container spacing={2}>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            {selectedRowData && showForm ? (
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
                onClick={() => {
                  setSelectedRowData(false);
                  setShowForm(false);
                }}
              >
                Back
              </Button>
            ) : (
              <TabComponent data={tabNames} setSelected={setSelected} />
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <Box>
              {selected === 0 && !showForm && (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      padding: "1rem",
                      gap: "1rem",
                    }}
                  >
                    <Grid
                      container
                      spacing={2}
                      p={1}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                      }}
                    >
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
                          labelSearch={"Full Name"}
                          placeholder="Search Fullname"
                          value={filterState.searchFilter}
                          onChange={handleSearch}
                          size={"small"}
                        />
                      </Grid>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "2rem",
                          marginTop: 5,
                        }}
                      >
                        <TouchButton
                          error
                          text={"Reset"}
                          onClick={handleReset}
                        />
                      </Box>
                    </Grid>
                    <TableComponent
                      heading={allAplicationHeading}
                      rows={applicationChitMatch}
                      openModal
                      selectedData={(e) => {
                        setSelectedRowData(e);
                        setShowForm(true);
                      }}
                    />
                  </Box>
                </>
              )}
              {showForm && (
                <ApplicationForm
                  data={[...arr1, ...arr2]}
                  configrationText={"application_update"}
                  modalForm
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modelApplication
                  setShowForm={setShowForm}
                />
              )}
              {selected === 1 && (
                <ApplicationForm
                  configrationText={"application_created"}
                  data={arr1}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  modalForm
                  employeeList={employeeList}
                />
              )}
              {selected === 2 && (
                <Box>
                  <>
                    <Grid container spacing={2} pt={2}>
                      <Grid item xl={3.5} lg={3.5} md={3.5} sm={3.5} xs={12}>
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
                      {/* <Grid item xl={2.4} lg={2.4} md={2.4} sm={12} xs={12}>
                          <DateComponent
                            name={"transfer_on"}
                            format={"DD-MM-YYYY"}
                            label={"joining Date"}
                            onChange={(date) => handleselectedQuery(date)}
                          />
                        </Grid> */}
                      <Grid
                        item
                        xl={8.5}
                        lg={8.5}
                        md={8.5}
                        sm={8.5}
                        xs={12}
                        sx={{
                          display: "flex",
                          justifyContent: "flex-start",
                          alignItems: "center",
                          padding: "12px",
                          marginTop: "25px",
                          gap: "1rem",
                        }}
                      >
                        <TouchButton
                          success
                          variant="contained"
                          sx={{ float: "right" }}
                          onClick={openTransferModal}
                          text={"Add"}
                        />
                        <TouchButton
                          error
                          text={"Reset"}
                          onClick={handleReset}
                        />
                      </Grid>
                    </Grid>
                    <TableComponent
                      heading={local.transferCreation}
                      style={{ marginTop: 1 }}
                      rows={filteringData}
                      selectedData={openTransferModal}
                      openModal
                    />
                  </>
                </Box>
              )}

              {/* {selected === 3 && (
                <>
                  <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        width: "full",
                        gap: "2rem",
                      }}
                    >
                      <Box sx={{ width: "300px" }}>
                        <DropDown
                          isLabel
                          label={"Chit Id"}
                          isSearch
                          data={chitIds}
                          value={filteredChitIds}
                          onChange={handleChitId}
                        />
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "2rem",
                          marginTop: 3,
                        }}
                      >
                        <TouchButton
                          error
                          text={"Reset"}
                          onClick={handleReset}
                        />
                        {getapplicantids?.length !== 0 && (
                          <TouchButton
                            text={"Convert"}
                            onClick={handleConvert}
                          />
                        )}
                      </Box>
                    </Box>
                    <TableComponent
                      heading={convertHeading}
                      style={{ marginTop: 1 }}
                      // openModal
                      // selectedData={openSuretyModel}
                      rows={filterData}
                    />
                  </Box>
                </>
              )} */}
              {selected === 3 && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "1rem",
                    gap: "1rem",
                  }}
                >
                  <Grid
                    container
                    spacing={2}
                    p={1}
                    sx={{ display: "flex", alignItems: "center", gap: "1rem" }}
                  >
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
                      <DropDown
                        isLabel
                        label="Chit Id"
                        isSearch
                        data={chitIds}
                        value={removalState.filteredall}
                        onChange={handleAll}
                      />
                    </Grid>
                    <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                      <SearchComponent
                        isLabel
                        size={"small"}
                        labelSearch={"Name"}
                        placeholder="Search Name"
                        value={removalState.searchFilter}
                        onChange={handleSearch}
                      />
                    </Grid>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "2rem",
                        marginTop: 5,
                      }}
                    >
                      <TouchButton error text={"Reset"} onClick={handleReset} />
                    </Box>
                  </Grid>
                  {loadingRedux ? (
                    <Dialog
                      open={true}
                      sx={{
                        "& .css-yiavyu-MuiBackdrop-root-MuiDialog-backdrop": {
                          backgroundColor: "#ffffff4f",
                        },
                      }}
                    >
                      <Loader />
                    </Dialog>
                  ) : (
                    <TableComponent
                      heading={local.removalCreation}
                      rows={RemovalApp}
                      selectedData={handleApprovalOpen}
                      openModal
                      style={{ marginTop: 1 }}
                    />
                  )}
                  <Box>
                    <ModalComponent
                      title={"Application Removal"}
                      open={selectedRemoval}
                      onClose={() => setSelectedRemoval(false)}
                      selectedProp="suitRemovalCreation"
                      selectedData={selectedRemoval}
                      width={"440px"}
                      // update={getRemoval}
                    />
                  </Box>
                </Box>
              )}
              {selected === 4 && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "1rem",
                    gap: "1rem",
                  }}
                >
                  <Grid
                    container
                    spacing={2}
                    p={1}
                    sx={{ display: "flex", alignItems: "center", gap: "1rem" }}
                  >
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
                        size={"small"}
                        labelSearch={"Full Name"}
                        placeholder="Search Fullname"
                        value={rejectState.searchFilter}
                        onChange={handleSearch}
                      />
                    </Grid>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "2rem",
                        marginTop: 5,
                      }}
                    >
                      <TouchButton error text={"Reset"} onClick={handleReset} />
                    </Box>
                  </Grid>
                  <TableComponent
                    heading={rejectedHeadings}
                    rows={rejectdFilter}
                    style={{ marginTop: 1 }}
                  />
                </Box>
              )}
              {/* {selected === 5 && (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      padding: "1rem",
                      gap: "1rem",
                    }}
                  >
                    <Grid
                      container
                      spacing={2}
                      p={1}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                      }}
                    >
                      <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                        <SearchComponent
                          isLabel
                          size={"small"}
                          labelSearch={"Creater Name"}
                          placeholder="Search Creatername"
                          value={suretyState.searchFilter}
                          onChange={handleSearch}
                        />
                      </Grid>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "2rem",
                          marginTop: 5,
                        }}
                      >
                        <TouchButton
                          error
                          text={"Reset"}
                          onClick={handleReset}
                        />
                      </Box>
                    </Grid>
                    <TableComponent
                      heading={local.suretyHeadings}
                      style={{ marginTop: 1 }}
                      openModal
                      selectedData={openSuretyModel}
                      rows={suretyFilter}
                    />
                  </Box>
                </>
              )} */}
              {(selected === 5 && !showForm)  && (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      padding: "1rem",
                      gap: "1rem",
                    }}
                  >
                    <Grid
                      container
                      spacing={2}
                      p={1}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                      }}
                    >
                      <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                        <SearchComponent
                          isLabel
                          labelSearch={"Name"}
                          size={"small"}
                          placeholder="Search name"
                          value={suretyState.searchFilter}
                          onChange={handleSearch}
                        />
                      </Grid>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "2rem",
                          marginTop: 5,
                        }}
                      >
                        <TouchButton
                          error
                          text={"Reset"}
                          onClick={handleReset}
                        />
                      </Box>
                    </Grid>
                    <TableComponent
                      heading={reConsiderHeadings}
                      style={{ marginTop: 1 }}
                      rows={ReconsiderApp}
                      openModal
                      selectedData={(e) => {
                        setSelectedRowData(e);
                        setShowForm(true);
                      }}
                    />
                  </Box>
                </>
              )}
            </Box>
          </Grid>
        </Grid>
      </Card>
      <ModalComponent
        transferedByName={separatedData}
        dropDownData={chitIds}
        applications={applications}
        open={modalOpen}
        selectedData={selectedRowData}
        onClose={closeModal}
        selectedProp={selectedProp}
        onSubmit={() => handleTransferApproved(selectedRowData?.applicant_id)}
        title={
          modalType === "transfer"
            ? "Transfer Details"
            : modalType === "removal"
            ? "Removal Details"
            : modalType === "surety"
            ? "Surety Details"
            : ""
        }
        width={"400px"}
      />
    </div>
  );
};

export default Application;
