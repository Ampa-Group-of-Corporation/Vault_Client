import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import {  instance } from "../utills/instance";
const handleAsyncThunk = async (request, rejectWithValue) => {
  try {
    const response = await request;
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || error.message);
  }
};

export const createHrsection = createAsyncThunk(
  'createHrsection',
  async (data, { rejectWithValue }) => {
   
console.log("dataaaaa.....",data)
    const request = await instance.post("createEmployee", data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return handleAsyncThunk(request, rejectWithValue);
  }
);
export const showHrdetails = createAsyncThunk(
  'showHrdetails',
  (_, { rejectWithValue }) => handleAsyncThunk(instance.get(`getAllEmployees`), rejectWithValue)
);

export const updateHrsection = createAsyncThunk(
  'updateHrsection',
  ({ id, data }, { rejectWithValue }) => handleAsyncThunk(axios.put(`https://jsonplaceholder.typicode.com/posts/${id}`, data), rejectWithValue)
);

export const deleteHrsection = createAsyncThunk(
  'deleteHrsection',
  (id, { rejectWithValue }) => handleAsyncThunk(axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`), rejectWithValue)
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
      .addCase(deleteHrsection.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteHrsection.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter((user) => user.id !== action.payload);
      })
      .addCase(deleteHrsection.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
    });
  },
});




export default HrSectionSlice.reducer;
