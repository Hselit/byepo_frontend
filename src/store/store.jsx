import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice.jsx";
import companyReducer from "../slices/companySlice.jsx";
import featureReducer from "../slices/featureSlice.jsx";

const store = configureStore({
  reducer: {
    user: userReducer,
    company: companyReducer,
    feature: featureReducer,
  },
});

export default store;

