// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { instance } from "../utills/instance";
// import Helpers from "../utills/Helpers";

// // Fetch resource API
// async function getResource({ resourceType, group_id = null, id = null, applicantId = null}) {
//   let url = `${resourceType}`;
//   if (group_id && id) {
//     url += `?group_id=${group_id}&id=${id}`;
//   } else if (group_id) {
//     url += `?group_id=${group_id}`;
//   } else if (id) {
//     url += `?id=${id}`;
//   } else if (applicantId){
//     url += `?applicant_id=${applicantId}`;
//   }
//   try {
//     const response = await instance.get(url);
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching resource:", error);
//     throw error;
//   }
// }

// // Post resource API
// async function postResource({
//   resourceType,
//   data,
//   id,
//   group_id = null,
//   chit_id = null,
//   emp_id = null,
//   applicantId = null,
//   branchId = null,
//   customHeaders = {},
//   successMessage = null,
//   errorMessage = null,
// }) {
//   let url = `${resourceType}`;
//   if (group_id && id) {
//     url += `?group_id=${group_id}&id=${id}`;
//   } else if (group_id) {
//     url += `?group_id=${group_id}`;
//   } else if (id) {
//     url += `?id=${id}`;
//   } else if (applicantId) {
//     url += `?applicant_id=${applicantId}`;
//   } else if (chit_id) {
//     url += `?chit_id=${chit_id}`;
//   } else if (emp_id) {
//     url += `?emp_id=${emp_id}`;
//   }else if (branchId){
//     url += `?branch_id=${branchId}`;
//   }
//   try {
//     const response = await instance.post(url, data, {
//       headers: {
//         ...customHeaders,
//         successMessage,
//         errorMessage,
//       },
//     });
//     return { data: response.data, status: response.status };
//   } catch (error) {
//     let errorMessageToReturn =
//       "An error occurred: " + (error.response?.data.message || error.message);
//     throw new Error(errorMessageToReturn);
//   }
// }

// async function putResource({
//   resourceType,
//   data,
//   id,
//   group_id = null,
//   applicantId = null,
//   chit_id = null,
//   emp_id = null,
//   name = null,
//   customHeaders = {},
//   successMessage = null,
//   errorMessage = null,
// }) {
//   let url = `${resourceType}`;
//   if (group_id && id) {
//     url += `?group_id=${group_id}&id=${id}`;
//   } else if (group_id) {
//     url += `?group_id=${group_id}`;
//   } else if (id) {
//     url += `?id=${id}`;
//   } else if (applicantId) {
//     url += `?applicant_id=${applicantId}`;
//   } else if (chit_id) {
//     url += `?chit_id=${chit_id}`;
//   } else if (emp_id) {
//     url += `?emp_id=${emp_id}`;
//   }
//   try {
//     const response = await instance.put(url, data, {
//       headers: {
//         "Content-Type": "application/json",
//         ...customHeaders,
//         successMessage,
//         errorMessage,
//       },
//     });

//     return { data: response.data, status: response.status };
//   } catch (error) {
//     let errorMessageToReturn =
//       "An error occurred: " + (error.response?.data.message || error.message);
//     throw new Error(errorMessageToReturn);
//   }
// }

// // AsyncThunk for fetching data
// export const fetchDynamicResource = createAsyncThunk(
//   "resource/fetchDynamic",
//   async ({ resourceType ,applicantId}, { rejectWithValue }) => {
//     try {
//       const data = await getResource({ resourceType, applicantId});
//       return { resourceType, data };
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// export const createDynamicResource = createAsyncThunk(
//   "resource/createDynamic",
//   async ({ ...query }, { rejectWithValue }) => {
//     const {
//       resourceType,
//       data,
//       successMessage,
//       errorMessage,
//       group_id,
//       applicantId,
//       emp_id,
//       name,
//       chit_id,
//       branchId,
//       customHeaders,
//       id
//     } = query;
//     try {
//       const responseData = await postResource({
//         resourceType,
//         data,
//         group_id,
//         successMessage,
//         errorMessage,
//         applicantId,
//         customHeaders,
//         emp_id,
//         name,
//         chit_id,
//         branchId,
//         id
//       });
//       Helpers.notifySuccess(successMessage || responseData.message);
//       return {
//         resourceType,
//         data: responseData.data,
//         status: responseData.status,
//       };
//     } catch (error) {
//       Helpers.notifyError(errorMessage);
//       return rejectWithValue({ message: error.message, status: "error" });
//     }
//   }
// );

// export const updateDynamicResource = createAsyncThunk(
//   "resource/updateDynamic",
//   async (
//     {
//       resourceType,
//       data,
//       id,
//       group_id = null,
//       name = null,
//       applicantId = null,
//       emp_id = null,
//       customHeaders = {},
//       successMessage = null,
//       errorMessage = null,
//     },
//     { rejectWithValue }
//   ) => {
//     try {
//       const responseData = await putResource({
//         resourceType,
//         data,
//         id,
//         group_id,
//         name,
//         emp_id,
//         applicantId,
//         successMessage,
//         errorMessage,
//         customHeaders
//       });
//       Helpers.notifySuccess(successMessage || responseData.message);
//       return {
//         resourceType,
//         data: responseData.data,
//         status: responseData.status,
//       };
//     } catch (error) {
//       Helpers.notifyError(errorMessage || error.message);
//       return rejectWithValue({ message: error.message, status: "error" });
//     }
//   }
// );

// const ResourceSlice = createSlice({
//   name: "resource",
//   initialState: {
//     resources: {
//       getAllApplications: [], 
//       getAllChits: [],
//       getMainApplication: [],
//       getAllEmployees: [],
//       getAllTransferedApplications: [],
//       getAllBranches: [],
//       getAllUnpaidDues: [],
//       getAllPaidInstallments:[],
//       getGroups:[],
//       getInstallmentsById:[],
//       getAllAttributes: [],
//       getAllEmployeeAttributes:[],
//       getAllUsers:[]
//     },
//     globalStore: {}, 
//     loading: false,
//     error: null,
//   },
//   reducers: {
//     setResource(state, action) {
//       const { resourceType, data } = action.payload;
//       state.resources[resourceType] = [
//         ...state.resources[resourceType],
//         ...data,
//       ];
//     },
//     storeFetchedData(state, action) {
//       const { key, data } = action.payload;
//       state.globalStore[key] = data; 
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchDynamicResource.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchDynamicResource.fulfilled, (state, action) => {
//         const { resourceType, data } = action.payload;
//         state.loading = false;
//         state.resources[resourceType] = data;
//         state.globalStore[resourceType] = data;
//       })
//       .addCase(fetchDynamicResource.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       .addCase(createDynamicResource.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(createDynamicResource.fulfilled, (state, action) => {
//         const { resourceType, data } = action.payload;
//         state.loading = false;

//         if (!state.resources[resourceType]) {
//           state.resources[resourceType] = [];
//         }
//         state.resources[resourceType].push(data);
//         state.globalStore[resourceType] = state.resources[resourceType];
//       })
//       .addCase(createDynamicResource.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       .addCase(updateDynamicResource.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(updateDynamicResource.fulfilled, (state, action) => {
//         const { resourceType, data } = action.payload;
//         state.loading = false;
//         if (!state.resources[resourceType]) {
//           state.resources[resourceType] = [];
//         }

//         const index = state.resources[resourceType]?.findIndex(
//           (item) => item?.id === data?.id
//         );

//         if (index !== -1) {
//           state.resources[resourceType][index] = data;
//         } else {
//           state.resources[resourceType].push(data);
//         }
//         state.globalStore[resourceType] = state.resources[resourceType];
//       })
//       .addCase(updateDynamicResource.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });
// export const getResourceCode = (state, resourceType) => state.resource.resources[resourceType] ;

// export const { setResource, storeFetchedData } = ResourceSlice.actions;
// export default ResourceSlice.reducer;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { instance } from "../utills/instance";
import Helpers from "../utills/Helpers";

function buildQueryParams(params, order = []) {
  const filteredParams = Object.entries(params).filter(
    ([_, value]) => value !== null && value !== undefined
  );

  const sortedParams = filteredParams.sort(([keyA], [keyB]) => {
    const indexA = order.indexOf(keyA);
    const indexB = order.indexOf(keyB);
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return 0;
  });

  return sortedParams
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");
}

async function fetchResource({ resourceType, params = {}, order = [] }) {
  const queryString = buildQueryParams(params, order);
  const url = queryString ? `${resourceType}?${queryString}` : resourceType;

  try {
    const response = await instance.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching resource:", error);
    throw error;
  }
}
async function modifyResource({ method, resourceType, data, params = {}, headers = {}, order = [] }) {
  const queryString = buildQueryParams(params, order);
  const url = queryString ? `${resourceType}?${queryString}` : resourceType;

  try {
    const response = await instance[method](url, data, { headers });
    return response;
  } catch (error) {
    console.error(`Error with ${method.toUpperCase()} operation:`, error);
    throw error;
  }
}

export const fetchDynamicResource = createAsyncThunk(
  "resource/fetchDynamic",
  async ({ resourceType, params, order }, { rejectWithValue }) => {
    try {
      const data = await fetchResource({ resourceType, params, order });
      return { resourceType, data };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createDynamicResource = createAsyncThunk(
  "resource/createDynamic",
  async ({ resourceType, data, params, headers, order }, { rejectWithValue }) => {
    try {
      const response = await modifyResource({
        method: "post",
        resourceType,
        data,
        params,
        headers,
        order,
      });
      Helpers.notifySuccess(`${response?.data?.message}`);
      return { resourceType, data: response };
    } catch (error) {
      Helpers.notifyError(
        error.response?.data?.message || error.response?.data 
      );      
      return rejectWithValue(error.message);
    }
  }
);

export const updateDynamicResource = createAsyncThunk(
  "resource/updateDynamic",
  async ({ resourceType, data, params, headers, successMessage, order }, { rejectWithValue }) => {
    try {
      const response = await modifyResource({
        method: "put",
        resourceType,
        data,
        params,
        headers,
        order,
      });
      Helpers.notifySuccess(successMessage || "Resource updated successfully");
      return { resourceType, data: response };
    } catch (error) {
      Helpers.notifyError(error.message || "Failed to update resource");
      return rejectWithValue(error.message);
    }
  }
);

export const deleteDynamicResource = createAsyncThunk(
  "resource/deleteDynamic",
  async ({ resourceType, params, headers, successMessage, order }, { rejectWithValue }) => {
    try {
      const response = await modifyResource({
        method: "delete",
        resourceType,
        params,
        headers,
        order,
      });
      Helpers.notifySuccess(successMessage || "Resource deleted successfully");
      return { resourceType, data: response };
    } catch (error) {
      Helpers.notifyError(error.message || "Failed to delete resource");
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  resources: {},
  globalStore: {},
  loading: false,
  error: null,
};

const ResourceSlice = createSlice({
  name: "resource",
  initialState,
  reducers: {
    setResource(state, action) {
      const { resourceType, data } = action.payload;
      if (!state.resources[resourceType]) {
        state.resources[resourceType] = [];
      }
      state.resources[resourceType] = [...state.resources[resourceType], ...data];
    },
    storeFetchedData(state, action) {
      const { key, data } = action.payload;
      state.globalStore[key] = data;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDynamicResource.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data } = action.payload;
        state.loading = false;
        state.resources[resourceType] = data;
        state.globalStore[resourceType] = data;
      })
      .addCase(fetchDynamicResource.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createDynamicResource.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data } = action.payload;
        state.loading = false;
        if (!state.resources[resourceType]) {
          state.resources[resourceType] = [];
        }
        state.resources[resourceType] = [...state.resources[resourceType], data];
        state.globalStore[resourceType] = state.resources[resourceType];
      })
      .addCase(createDynamicResource.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateDynamicResource.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data } = action.payload;
        state.loading = false;
        if (!state.resources[resourceType]) {
          state.resources[resourceType] = [];
        }
        const index = state.resources[resourceType].findIndex((item) => item.id === data.id);
        if (index !== -1) {
          state.resources[resourceType][index] = data;
        } else {
          state.resources[resourceType] = [...state.resources[resourceType], data];
        }
        state.globalStore[resourceType] = state.resources[resourceType];
      })
      .addCase(updateDynamicResource.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteDynamicResource.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data } = action.payload;
        state.loading = false;
        if (state.resources[resourceType]) {
          state.resources[resourceType] = state.resources[resourceType].filter(
            (item) => item.id !== data.id
          );
        }
        state.globalStore[resourceType] = state.resources[resourceType];
      })
      .addCase(deleteDynamicResource.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const getResourceCode = (state, resourceType) => state.resource.resources[resourceType];
export const { setResource, storeFetchedData } = ResourceSlice.actions;
export default ResourceSlice.reducer;
