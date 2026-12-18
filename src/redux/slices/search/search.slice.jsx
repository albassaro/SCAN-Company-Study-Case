import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {sendCustomRequest} from '../../api/baseApiService.jsx'
import {transformSearchFormData} from '../../transformers/searchTransformer.jsx'

export const getSearchHystagramAsync = createAsyncThunk(
  "search/getSearchHystagram",
  async (formData) => {
    try {
      return await sendCustomRequest('/objectsearch/histograms',formData)
    } catch (error) {
      return error;
    }
  }
);

export const getSearchObjectsAsync = createAsyncThunk(
  "search/getSearchObjectsAsync",
  async (formData, ) => {
    try {
      return await sendCustomRequest('/objectsearch',transformSearchFormData(formData))
    } catch (error) {
      return error;
    }
  }
);

export const getDocumentsSearchAsync = createAsyncThunk(
  "search/getDocumentsSearchAsync",
  async (action) => {
    try {
      const response = await fetch(
        "https://gateway.scan-interfax.ru/api/v1/documents",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${
              JSON.parse(localStorage.getItem("token")).accessToken
            }`
          },
          body: JSON.stringify({
            ids: action
          })
        }
      );

      return await response.json();

    } catch (error) {
      return error;
    }
  }
);


 const searchSlice = createSlice({
  name: 'search',
  initialState: {
    isLoading: false,
    userSearchObjects: [],
    formSubmitClicked: false,
    error: null
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getSearchHystagramAsync.pending, (state) => {
        state.formSubmitClicked = true;
      })
      .addCase(getSearchHystagramAsync.fulfilled, (state, action) => {
        if (action.payload.errorCode && action.payload.message) {
          state.formSubmitClicked = false;
        } else {
          state.formSubmitClicked = false;

          localStorage.setItem("hystogramData", JSON.stringify(action.payload.data))
          localStorage.setItem("formData", JSON.stringify(action.meta.arg))

        }
      })
      .addCase(getSearchHystagramAsync.rejected, (state) => {
        state.formSubmitClicked = false;
        state.error = true;
      })

      .addCase(getSearchObjectsAsync.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(getSearchObjectsAsync.fulfilled, (state, action) => {
        if (action.payload.errorCode && action.payload.message) {
          state.isLoading = false;
        } else {
          state.userSearchObjects = action.payload.items
          state.isLoading = false;
        }
      })
      .addCase(getSearchObjectsAsync.rejected, (state) => {
        state.error = true;
      })

      .addCase(getDocumentsSearchAsync.rejected, (state) => {
        state.error = true;
      })

  }
})

export default searchSlice.reducer