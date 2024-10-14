import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { instance } from "../utills/instance";


const handleAsyncThunk = async (request, rejectWithValue) => {
  try {
    const response = await request;
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
};

export const createHrsection = createAsyncThunk(
  'hrSection/create', // Unique action type
  async (data, { rejectWithValue }) => {
    try {
      console.log("Data being sent:", data);

      const response = await instance.post("createEmployee", data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 200 || response.status === 201) {
        return response.data;
      } else {
        return rejectWithValue("Failed to create HR section");
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Network error");
    }
  }
);
export const showHrdetails = createAsyncThunk(
  'showHrdetails',
  (_, { rejectWithValue }) => handleAsyncThunk(instance.get(`getAllEmployees`), rejectWithValue)
);

export const updateHrsection = createAsyncThunk(
  'updateHrsection',
  ({ id, data }, { rejectWithValue }) => handleAsyncThunk(instance.put(`updateEmployee/${id}`, data), rejectWithValue)
);


export const HrSectionSlice = createSlice({
  name: 'hrSection',
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createHrsection.pending, (state) => {
        state.loading = true;
      })
      .addCase(createHrsection.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(createHrsection.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(showHrdetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(showHrdetails.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(showHrdetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateHrsection.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateHrsection.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.users.findIndex((user) => user.id === action.payload.id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      .addCase(updateHrsection.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  },
});




export default HrSectionSlice.reducer;
