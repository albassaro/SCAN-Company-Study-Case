import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {authApi} from '../../api/authApi.jsx'
import {userApi} from '../../api/userApi.jsx'
import {removeToken, saveToken} from '../../utils/tokenHelpers.jsx'

export const loginUser = createAsyncThunk(
  'user/loginUser',
  async (credentials, thunkAPI) => {
    try {
      return await authApi.login(credentials)
    } catch (error) {
      return thunkAPI.rejectWithValue({
        status: error.status,
        type: error.type,
        serverMessage: error.serverMessage,
        data: error.data
      });
    }
  }
)

export const getAccountInfo = createAsyncThunk(
  'user/getInfo',
  async (_,thunkAPI) => {
    try {
      return await userApi.getAccountInfo()
    } catch (error) {
      return thunkAPI.rejectWithValue({status: error.status,
        type: error.type,
        serverMessage: error.serverMessage,
        data: error.data}
      );
    }
  }
)


export const userSlice = createSlice({
  name: "user",
  initialState: {
    isLoading: false,
    userIsAuthenticated: false,
    accountLimits: null,
    formSubmitClicked: false,
    errors: {
      auth: null,
      accountInfo: null
    }
  },
  reducers: {
    clearUserError: (state, action) => {
      const errorKey = action.payload
      if (state.errors[errorKey] !== undefined) {
        state.errors[errorKey] = null
      }
    },
    setAuthenticated: (state, action) => {
      state.userIsAuthenticated = action.payload
    },
    logOut: (state) => {
      removeToken()
      state.userIsAuthenticated = false;
      state.accountLimits = null
      state.errors.auth = null
      state.errors.accountInfo = null
    }
  },
  extraReducers: (builder) => {
    builder
      // ===========
      // АВТОРИЗАЦИЯ -  КЕЙСЫ
      // ===========
      .addCase(loginUser.pending, (state) => {
        state.formSubmitClicked = true;
        state.errors.auth = null
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.userIsAuthenticated = true;
        state.formSubmitClicked = false;
        saveToken(action.payload)

      })
      .addCase(loginUser.rejected, (state, action) => {
        state.userIsAuthenticated = false;
        state.formSubmitClicked = false
        state.errors.auth = action.payload
      })


      // ===========
      // КЕЙСЫ ПОЛУЧЕНИЯ ДАННЫХ ПРОФИЛЯ
      // ===========
      .addCase(getAccountInfo.pending, (state) => {
        state.isLoading = true;
        state.errors.accountInfo = null
      })
      .addCase(getAccountInfo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.accountLimits = action.payload;
      })
      .addCase(getAccountInfo.rejected, (state, action) => {
        state.isLoading = false
        state.accountLimits = null
        state.errors.accountInfo = action.payload
      })
  }
});

export const {
  clearUserError,
  setAuthenticated,
  logOut
} = userSlice.actions


export default userSlice.reducer
