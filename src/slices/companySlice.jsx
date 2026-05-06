import { createSlice } from "@reduxjs/toolkit";

const companySlice = createSlice({
  name: "company",
  initialState,
  reducers: {
    setOrganizations: (state, action) => {
      state.organizations = action.payload ?? [];
    },
    clearOrganizations: (state) => {
      state.organizations = [];
    },
  },
});

export const { setOrganizations, clearOrganizations } = companySlice.actions;
export default companySlice.reducer;
