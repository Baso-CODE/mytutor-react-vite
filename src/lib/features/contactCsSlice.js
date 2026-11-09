import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getDataSingleLoopContactCS } from "../../Request/FooterCTA/getSingleLoopContactCS.request";
import { ctaBottomListDummy } from "../../data/ctaBottomListDummy";

// Initial state
const initialState = {
  contactCsData: ctaBottomListDummy[0] || null,
  loading: "idle",
  error: null,
};

// Async thunk menggunakan data dummy
export const fetchContactCs = createAsyncThunk(
  "contactCs/fetchContactCs",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getDataSingleLoopContactCS();

      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to get contact CS data");
    }
  },
);

const contactCsSlice = createSlice({
  name: "contactCs",

  initialState,

  reducers: {
    setContactCsData: (state, action) => {
      state.contactCsData = action.payload;
    },

    resetContactCs: (state) => {
      state.contactCsData = ctaBottomListDummy[0] || null;
      state.loading = "idle";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Pending
      .addCase(fetchContactCs.pending, (state) => {
        state.loading = "pending";
        state.error = null;
      })

      // Success
      .addCase(fetchContactCs.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.contactCsData = action.payload;
        state.error = null;
      })

      // Failed
      .addCase(fetchContactCs.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.payload;
      });
  },
});

// Actions
export const { setContactCsData, resetContactCs } = contactCsSlice.actions;

// Reducer
export default contactCsSlice.reducer;

// Selectors
export const selectContactCsData = (state) => state.contactCs.contactCsData;

export const selectContactCsLoading = (state) => state.contactCs.loading;

export const selectContactCsError = (state) => state.contactCs.error;
