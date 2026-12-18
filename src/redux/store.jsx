import {configureStore} from "@reduxjs/toolkit";
import searchReducer from "./slices/search/search.slice";
import userReducer from "./slices/user/user.slice";


export const store = configureStore({
  reducer: {
    user: userReducer,
    search: searchReducer
  }
});


