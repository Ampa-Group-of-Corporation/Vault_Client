import { Link, useParams } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  Checkbox,
  Dialog,
  Grid,
  Typography,
} from "@mui/material";
import { background_color } from "../../utills/style";
import { IoIosArrowBack } from "react-icons/io";
import { FaAddressCard, FaUser } from "react-icons/fa";
import { useEffect, useState } from "react";
import { IoDocuments } from "react-icons/io5";
import { GiWallet } from "react-icons/gi";
import { PiWalletFill } from "react-icons/pi";
import { MdFamilyRestroom } from "react-icons/md";
import DropDown from "../../components/DropDown";
import SearchComponent from "../../components/SearchComponent";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../components/loader/Loader";
import { fetchDynamicResource } from "../../redux/resourceSlice";
import ApplicationForm from "../../components/ApplicationForm";
import TableComponent from "../../components/TableComponent";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import TooltipHover from "../../utills/Tooltip";

export default function GetSingleChit() {
  const { id } = useParams();
  const [hoverIndex, setHoverIndex] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const dispatch = useDispatch();
  const [selectedRowData, setSelectedRowData] = useState(false);
  const [selectedChitList, setSelectedChitList] = useState([]);
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
  });
  const getAllBranch = useSelector(
    (state) => state.resource.globalStore.getAllBranches
  );
  const loadingRedux = useSelector((state) => state.resource.loading);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  const branch = getAllBranch?.branches?.map((item) => ({
    id: item?.id,
    name: item?.branch,
  }));

  const getSingleChitApplication = async () => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllApplicationByChitId?chit_id=${id}`,
        })
      );
      setSelectedChitList([response.payload.data]);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (id) {
      getSingleChitApplication();
    }
  }, [id]);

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
    {
      icon: (
        <TooltipHover
          title={"Personal Surety"}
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
    // {
    //   icon: (
    //     <PiWalletFill
    //       size={hoverIndex === 3 ? 25 : 20}
    //       color="rgb(228, 187, 109)"
    //     />
    //   ),
    //   name: "surety_to_others",
    // },
    // {
    //   icon: (
    //     <TooltipHover
    //       title={"Family Chit Details"}
    //       icon={
    //         <MdFamilyRestroom
    //           size={hoverIndex === 4 ? 25 : 20}
    //           color="rgb(228, 187, 109)"
    //         />
    //       }
    //     />
    //   ),
    //   name: "family_chit_details",
    // },
  ];

  const updateData = async () => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllApplicationByChitId`,
          params: {
            chit_id: id,
          },
        })
      );
      if (response?.payload?.data) {
        if (selectedRowData) {
          const updatedSelected = response?.payload?.data.find(
            (row) => row.id === selectedRowData.id
          );
          setSelectedRowData(updatedSelected || {});
          setSelectedChitList([response.payload.data]);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    updateData();
  }, []);
  const foremanApplication = selectedChitList[0]?.foremanApplications || [];

  const filteredApp =
    selectedChitList[0]?.applications?.filter(
      (app) =>
        app?.app_status !== "Application Transfered" &&
        app?.app_final_approval === true
    ) || [];
  const applicationChitMatch = [...foremanApplication, ...filteredApp]?.filter(
    (e) => {
      const filterdName = filterState.searchFilter
        ? e.full_name?.toLowerCase().includes(filterState.searchFilter)
        : true;
      const branchMatch = filterState?.filteredall
        ? e.branch
            ?.toLowerCase()
            .includes(filterState.filteredall.toLowerCase())
        : true;

      return filterdName && branchMatch;
    }
  );

  const handleAll = (e) => {
    const branch = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: branch,
    }));
  };

  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: searchValue.toLowerCase(),
    }));
  };
  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
    });
  };
  return (
    <>
      <Card
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          padding: "12px",
        }}
      >
        <Grid container spacing={2}>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            {!showForm && (
              <Link to="/development/groups">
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
                >
                  Back
                </Button>
              </Link>
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            {showForm && (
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
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <Box>
              {!showForm && (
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
                          label="Branch"
                          isSearch
                          data={branch}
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
                      heading={local.getsingleappHeading}
                      rows={applicationChitMatch}
                      openModal
                      loading={loadingRedux}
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
                  data={arr1}
                  configrationText={"application_update"}
                  modalForm
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modelApplication
                  updateData={updateData}
                  setShowForm={setShowForm}
                />
              )}
            </Box>
          </Grid>
        </Grid>
      </Card>
    </>
  );
}
