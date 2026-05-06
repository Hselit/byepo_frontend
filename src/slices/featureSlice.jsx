import { createSlice} from "@reduxjs/toolkit";

const featureSlice = createSlice({
  name: "feature",
  initialState,
  reducers: {
    setFlags: (state, action) => {
      state.flags = action.payload ?? [];
    },
    clearFlags: (state) => {
      state.flags = [];
    },
  },
});

export const { setFlags, clearFlags } = featureSlice.actions;
export default featureSlice.reducer;
