import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/userSlice";
import contactCsSlice from "./features/contactCsSlice";

// Create and configure the store
export const makeStore = () => {
  return configureStore({
    reducer: {
      user: userReducer,
      contactCs: contactCsSlice,
    },
  });
};

// Create a store instance
export const store = makeStore();
