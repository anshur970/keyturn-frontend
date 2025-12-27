import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  ratePlans: [
    { id: "p1", name: "Standard Daily", dailyRate: 89, deposit: 200, insurance: "Basic", active: true },
    { id: "p2", name: "Premium Daily", dailyRate: 125, deposit: 300, insurance: "Premium", active: true },
  ],
  filters: { q: "" },
};

const ratePlansSlice = createSlice({
  name: "ratePlans",
  initialState,
  reducers: {
    setRatePlanFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    addRatePlan: {
      reducer(state, action) {
        state.ratePlans.unshift(action.payload);
      },
      prepare(payload) {
        return { payload: { id: nanoid(), active: true, ...payload } };
      },
    },
    updateRatePlan(state, action) {
      const { id, patch } = action.payload;
      const p = state.ratePlans.find((x) => x.id === id);
      if (p) Object.assign(p, patch);
    },
    removeRatePlan(state, action) {
      state.ratePlans = state.ratePlans.filter((p) => p.id !== action.payload);
    },
  },
});

export const { setRatePlanFilter, addRatePlan, updateRatePlan, removeRatePlan } =
  ratePlansSlice.actions;

export default ratePlansSlice.reducer;
