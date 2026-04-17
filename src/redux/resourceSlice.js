import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import instance from "../utills/instance";
import Helpers from "../utills/Helpers";
import { errorService } from "../services/errorService";

function buildQueryParams(params, order = []) {
  const filteredParams = Object.entries(params).filter(
    ([_, value]) => value !== null && value !== undefined,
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
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(value)}`,
    )
    .join("&");
}

async function fetchResource({ resourceType, params = {}, order = [] }) {
  const queryString = buildQueryParams(params, order);
  const url = queryString ? `${resourceType}?${queryString}` : resourceType;

  try {
    const response = await instance.get(url);
    return response.data;
  } catch (error) {
    const processedError = errorService.handleError(error, {
      operation: "fetchResource",
      resourceType,
      params,
    });
    throw processedError;
  }
}
async function modifyResource({
  method,
  resourceType,
  data,
  params = {},
  headers = {},
  order = [],
}) {
  const queryString = buildQueryParams(params, order);
  const url = queryString ? `${resourceType}?${queryString}` : resourceType;

  try {
    const response = await instance[method](url, data, { headers });
    return response;
  } catch (error) {
    const processedError = errorService.handleError(error, {
      operation: "fetchResource",
      resourceType,
      params,
    });
    throw processedError;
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
  },
);

export const createDynamicResource = createAsyncThunk(
  "resource/createDynamic",
  async (
    { resourceType, data, params, headers, order, errorMessage },
    { rejectWithValue }
  ) => {
    try {
      const response = await modifyResource({
        method: "post",
        resourceType,
        data,
        params,
        headers,
        order,
        errorMessage
      });
      Helpers.notifySuccess(
        response?.data?.message || response?.data,
      );
      return { resourceType, data: response };
    } catch (error) {
      console.log(error);
      Helpers.notifyError(
       errorMessage || error.response?.data?.message || error.response?.data || error.message
      );
      return rejectWithValue(error.message);
    }
  },
);

export const updateDynamicResource = createAsyncThunk(
  "resource/updateDynamic",
  async (
    { resourceType, data, params, headers, successMessage, order },
    { rejectWithValue },
  ) => {
    try {
      const response = await modifyResource({
        method: "put",
        resourceType,
        data,
        params,
        headers,
        order,
      });
      Helpers.notifySuccess(
        successMessage ||
          response?.data?.message ||
          "Resource updated successfully",
      );
      return { resourceType, data: response };
    } catch (error) {
      Helpers.notifyError(
        error?.response?.data?.message ||
          error.message ||
          "Failed to update resource",
      );
      return rejectWithValue(error.message);
    }
  },
);

export const deleteDynamicResource = createAsyncThunk(
  "resource/deleteDynamic",
  async (
    { resourceType, params, headers, successMessage, order },
    { rejectWithValue },
  ) => {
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
  },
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
      state.resources[resourceType] = [
        ...state.resources[resourceType],
        ...data,
      ];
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
        state.resources[resourceType] = [
          ...state.resources[resourceType],
          data,
        ];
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
        const index = state.resources[resourceType].findIndex(
          (item) => item.id === data.id,
        );
        if (index !== -1) {
          state.resources[resourceType][index] = data;
        } else {
          state.resources[resourceType] = [
            ...state.resources[resourceType],
            data,
          ];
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
            (item) => item.id !== data.id,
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

export const getResourceCode = (state, resourceType) =>
  state.resource.resources[resourceType];
export const { setResource, storeFetchedData } = ResourceSlice.actions;
export default ResourceSlice.reducer;
