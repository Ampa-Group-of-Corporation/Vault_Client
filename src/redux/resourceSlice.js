import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import instance from "../utills/instance";
import Helpers from "../utills/Helpers";
import { errorService } from "../services/errorService";

const ID_KEYS = ["id", "_id", "resource_id", "branch_id", "employee_id"];

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const hasValue = (value) => value !== null && value !== undefined;

const assertResourceType = (resourceType) => {
  if (typeof resourceType !== "string" || !resourceType.trim()) {
    throw new Error("resourceType is required");
  }
  return resourceType.trim();
};

function buildQueryParams(params = {}, order = []) {
  const searchParams = new URLSearchParams();

  Object.entries(params)
    .filter(([, value]) => hasValue(value))
    .sort(([keyA], [keyB]) => {
      const indexA = order.indexOf(keyA);
      const indexB = order.indexOf(keyB);

      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return 0;
    })
    .forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value
          .filter(hasValue)
          .forEach((item) => searchParams.append(key, item));
        return;
      }

      searchParams.append(key, value);
    });

  return searchParams.toString();
}

function buildResourceUrl({ resourceType, params = {}, order = [] }) {
  const endpoint = assertResourceType(resourceType);
  const queryString = buildQueryParams(params, order);

  if (!queryString) return endpoint;

  return `${endpoint}${endpoint.includes("?") ? "&" : "?"}${queryString}`;
}

const toSerializableResponse = (response) => ({
  data: response?.data,
  status: response?.status,
  statusText: response?.statusText,
});

const getErrorMessage = (error, fallback = "Something went wrong") =>
  error?.message ||
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  error?.response?.data ||
  fallback;

const getResponsePayload = (response) => {
  const body = response?.data ?? response;

  if (isPlainObject(body)) {
    return body.data ?? body.result ?? body.rows ?? body.items ?? body;
  }

  return body;
};

const getRecordId = (...records) => {
  for (const record of records) {
    if (!isPlainObject(record)) continue;

    for (const key of ID_KEYS) {
      if (hasValue(record[key])) return record[key];
    }
  }

  return undefined;
};

async function requestResource({
  method,
  resourceType,
  data,
  params,
  headers,
  order,
}) {
  const url = buildResourceUrl({ resourceType, params, order });
  const config = { headers };

  try {
    if (method === "get") {
      const response = await instance.get(url, config);
      return response.data;
    }

    if (method === "delete") {
      const response = await instance.delete(url, { ...config, data });
      return toSerializableResponse(response);
    }

    const response = await instance[method](url, data, config);
    return toSerializableResponse(response);
  } catch (error) {
    throw errorService.handleError(error, {
      operation: method,
      resourceType,
      params,
    });
  }
}

export const fetchDynamicResource = createAsyncThunk(
  "resource/fetchDynamic",
  async ({ resourceType, params, order } = {}, { rejectWithValue }) => {
    try {
      const data = await requestResource({
        method: "get",
        resourceType,
        params,
        order,
      });

      return { resourceType, data };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to fetch resource"),
      );
    }
  },
);

export const createDynamicResource = createAsyncThunk(
  "resource/createDynamic",
  async (
    {
      resourceType,
      data,
      params,
      headers,
      order,
      successMessage,
      errorMessage,
    } = {},
    { rejectWithValue },
  ) => {
    try {
      const response = await requestResource({
        method: "post",
        resourceType,
        data,
        params,
        headers,
        order,
      });

      Helpers.notifySuccess(
        successMessage || response?.data?.message || response?.data,
      );
      const requestData =
        data instanceof FormData ? Object.fromEntries(data.entries()) : data;
      return { resourceType, data: response, requestData, params };
    } catch (error) {
      const message = getErrorMessage(
        error,
        errorMessage || "Failed to create resource",
      );
      Helpers.notifyError(errorMessage || message);
      return rejectWithValue(message);
    }
  },
);

export const updateDynamicResource = createAsyncThunk(
  "resource/updateDynamic",
  async (
    { resourceType, data, params, headers, successMessage, order } = {},
    { rejectWithValue },
  ) => {
    try {
      const response = await requestResource({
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

      return { resourceType, data: response, requestData: data, params };
    } catch (error) {
      const message = getErrorMessage(error, "Failed to update resource");
      Helpers.notifyError(message);
      return rejectWithValue(message);
    }
  },
);

export const deleteDynamicResource = createAsyncThunk(
  "resource/deleteDynamic",
  async (
    { resourceType, data, params, headers, successMessage, order } = {},
    { rejectWithValue },
  ) => {
    try {
      const response = await requestResource({
        method: "delete",
        resourceType,
        data,
        params,
        headers,
        order,
      });

      Helpers.notifySuccess(
        successMessage ||
          response?.data?.message ||
          "Resource deleted successfully",
      );

      return { resourceType, data: response, requestData: data, params };
    } catch (error) {
      const message = getErrorMessage(error, "Failed to delete resource");
      Helpers.notifyError(message);
      return rejectWithValue(message);
    }
  },
);

const initialState = {
  resources: {},
  globalStore: {},
  loading: false,
  error: null,
  pendingCount: 0,
  loadingByResource: {},
  errorsByResource: {},
};

const setResourceData = (state, resourceType, data) => {
  if (!resourceType) return;

  state.resources[resourceType] = data;
  state.globalStore[resourceType] = data;
};

const appendResourceData = (state, resourceType, data) => {
  if (!resourceType || data === undefined) return;

  const current = state.resources[resourceType];
  const currentList = Array.isArray(current) ? current : [];
  const nextItems = Array.isArray(data) ? data : [data];

  setResourceData(state, resourceType, [...currentList, ...nextItems]);
};

const upsertResourceData = (state, resourceType, data, params) => {
  if (!resourceType || data === undefined) return;

  if (Array.isArray(data)) {
    setResourceData(state, resourceType, data);
    return;
  }

  const current = state.resources[resourceType];
  const currentList = Array.isArray(current) ? current : [];
  const id = getRecordId(data, params);

  if (!hasValue(id)) {
    appendResourceData(state, resourceType, data);
    return;
  }

  const existingIndex = currentList.findIndex(
    (item) => getRecordId(item) === id,
  );

  if (existingIndex === -1) {
    setResourceData(state, resourceType, [...currentList, data]);
    return;
  }

  currentList[existingIndex] = {
    ...currentList[existingIndex],
    ...data,
  };
  setResourceData(state, resourceType, currentList);
};

const removeResourceData = (
  state,
  resourceType,
  params,
  requestData,
  response,
) => {
  if (!resourceType || !Array.isArray(state.resources[resourceType])) return;

  const id = getRecordId(getResponsePayload(response), requestData, params);
  if (!hasValue(id)) return;

  setResourceData(
    state,
    resourceType,
    state.resources[resourceType].filter((item) => getRecordId(item) !== id),
  );
};

const getMutationCachePayload = ({ response, requestData, params }) => {
  const responsePayload = getResponsePayload(response);
  const id = getRecordId(responsePayload, requestData, params);

  if (Array.isArray(responsePayload)) return responsePayload;

  if (isPlainObject(responsePayload)) {
    return {
      ...requestData,
      ...responsePayload,
      ...(hasValue(id) ? { id } : {}),
    };
  }

  if (isPlainObject(requestData)) {
    return {
      ...requestData,
      ...(hasValue(id) ? { id } : {}),
    };
  }

  return responsePayload;
};

const markPending = (state, action) => {
  const resourceType = action.meta.arg?.resourceType;

  state.pendingCount += 1;
  state.loading = true;
  state.error = null;

  if (resourceType) {
    state.loadingByResource[resourceType] = true;
    delete state.errorsByResource[resourceType];
  }
};

const markSettled = (state, action, error) => {
  const resourceType =
    action.meta.arg?.resourceType || action.payload?.resourceType;

  state.pendingCount = Math.max(0, state.pendingCount - 1);
  state.loading = state.pendingCount > 0;

  if (resourceType) {
    state.loadingByResource[resourceType] = false;
  }

  if (error) {
    state.error = error;
    if (resourceType) state.errorsByResource[resourceType] = error;
  }
};

const resourceThunks = [
  fetchDynamicResource,
  createDynamicResource,
  updateDynamicResource,
  deleteDynamicResource,
];

const ResourceSlice = createSlice({
  name: "resource",
  initialState,
  reducers: {
    setResource(state, action) {
      const { resourceType, data } = action.payload;
      appendResourceData(state, resourceType, data);
    },
    storeFetchedData(state, action) {
      const { key, data } = action.payload;
      state.globalStore[key] = data;
    },
    clearResource(state, action) {
      const resourceType = action.payload;
      if (!resourceType) return;

      delete state.resources[resourceType];
      delete state.globalStore[resourceType];
      delete state.loadingByResource[resourceType];
      delete state.errorsByResource[resourceType];
    },
    clearResourceError(state, action) {
      const resourceType = action.payload;

      if (resourceType) {
        delete state.errorsByResource[resourceType];
      } else {
        state.errorsByResource = {};
      }

      state.error = null;
    },
  },
  extraReducers: (builder) => {
    resourceThunks.forEach((thunk) => {
      builder.addCase(thunk.pending, markPending);
    });

    builder
      .addCase(fetchDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data } = action.payload;
        markSettled(state, action);
        setResourceData(state, resourceType, data);
      })
      .addCase(createDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data, requestData, params } = action.payload;
        markSettled(state, action);
        appendResourceData(
          state,
          resourceType,
          getMutationCachePayload({ response: data, requestData, params }),
        );
      })
      .addCase(updateDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data, requestData, params } = action.payload;
        markSettled(state, action);
        upsertResourceData(
          state,
          resourceType,
          getMutationCachePayload({ response: data, requestData, params }),
          params,
        );
      })
      .addCase(deleteDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data, requestData, params } = action.payload;
        markSettled(state, action);
        removeResourceData(state, resourceType, params, requestData, data);
      });

    resourceThunks.forEach((thunk) => {
      builder.addCase(thunk.rejected, (state, action) => {
        markSettled(state, action, action.payload || action.error?.message);
      });
    });
  },
});

export const getResourceCode = (state, resourceType) =>
  state.resource.resources[resourceType];

export const getResourceLoading = (state, resourceType) =>
  resourceType
    ? Boolean(state.resource.loadingByResource[resourceType])
    : state.resource.loading;

export const getResourceError = (state, resourceType) =>
  resourceType
    ? state.resource.errorsByResource[resourceType] || null
    : state.resource.error;

export const getGlobalStoreData = (state, key) =>
  state.resource.globalStore[key];

export const {
  setResource,
  storeFetchedData,
  clearResource,
  clearResourceError,
} = ResourceSlice.actions;

export default ResourceSlice.reducer;
