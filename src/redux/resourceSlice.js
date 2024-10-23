import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { instance } from "../utills/instance";
import Helpers from "../utills/Helpers";

export const getResource = async ({ resourceType, group_id = null, id = null }) => {
  let url = `${resourceType}`;
  if (group_id && id) {
    url += `?group_id=${group_id}&id=${id}`;
  } else if (group_id) {
    url += `?group_id=${group_id}`;
  } else if (id) {
    url += `?id=${id}`;
  }
  try {
    // const response = await instance.get(url);
    const response = await instance.get(url);
    return response.data; 
  } catch (error) {
    console.error("Error fetching resource:", error);
    throw error;
  }
};

export const postResource = async ({ resourceType, data, group_id = null, id = null, customHeaders = {} }) => {
    let url = `${resourceType}`;
    if (group_id && id) {
      url += `?group_id=${group_id}&id=${id}`;
    } else if (group_id) {
      url += `?group_id=${group_id}`;
    } else if (id) {
      url += `?id=${id}`;
    }
  try {
    const response = await instance.post(url, data, {
      headers: {
        "Content-Type": "application/json",
        //  Authorization: "Bearer your-token", 
        ...customHeaders,
      },
    });
    return response.data; 
  } catch (error) {
    console.error("Error creating resource:", error);
    throw error;
  }
};

export const fetchDynamicResource = createAsyncThunk(
  "resource/fetchDynamic",
  async ({ resourceType, group_id = null, id = null }, { rejectWithValue }) => {
    try {
      const data = await getResource({ resourceType, group_id, id });
      return { resourceType, data };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createDynamicResource = createAsyncThunk(
  "resource/createDynamic",
  async ({ resourceType, data, group_id = null, customHeaders = {} }, { rejectWithValue }) => {
    try {
      const responseData = await postResource({ resourceType, data, group_id, customHeaders });
      return { resourceType, data: responseData };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const encodeBase64 = (data) => {
  return btoa(JSON.stringify(data));
};

const decodeBase64 = (data) => {
  return JSON.parse(atob(data));
};

const saveToLocalStorage = (key, data) => {
  // const encodedData = encodeBase64(data);
  localStorage.setItem(key, data);
};

const loadFromLocalStorage = (key) => {
  // const encodedData = localStorage.getItem(key);
  // return encodedData ? decodeBase64(encodedData) : [];
  return localStorage.getItem(key) ;
};

const ResourceSlice = createSlice({
  name: "resource",
  initialState: {
    resources: {
      users: loadFromLocalStorage("posts") || [],
      employees: loadFromLocalStorage("getAllEmployees") || [],
      chits: loadFromLocalStorage("getAllChits") || [],
    },
    loading: false,
    error: null,
  },
  reducers: {
    setResource(state, action) {
      const { resourceType, data } = action.payload;
      state.resources[resourceType] = [
        ...state.resources[resourceType], 
        ...data 
      ];
    },
  },
  extraReducers: (builder) => {
    // Handle fetch (GET)
    builder
      .addCase(fetchDynamicResource.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data } = action.payload;
        state.loading = false;
        state.resources[resourceType] = data;
        saveToLocalStorage(resourceType, data);
      })
      .addCase(fetchDynamicResource.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Handle create (POST)
      .addCase(createDynamicResource.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createDynamicResource.fulfilled, (state, action) => {
        const { resourceType, data } = action.payload;
        state.loading = false;
        state.resources[resourceType].push(data);
        saveToLocalStorage(resourceType, state.resources[resourceType]);
      })
      .addCase(createDynamicResource.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  },
});

export const { setResource } = ResourceSlice.actions;
export default ResourceSlice.reducer;
