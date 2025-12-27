import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  reports: [
    {
      id: "d1",
      vehicleName: "Honda CR-V",
      summary: "Scratch on rear bumper",
      severity: "minor", // minor | moderate | severe
      estimate: 150,
      status: "open", // open | closed
      createdAt: "2024-04-02",
    },
    {
      id: "d2",
      vehicleName: "BMW 3 Series",
      summary: "Cracked side mirror",
      severity: "moderate",
      estimate: 320,
      status: "open",
      createdAt: "2024-04-03",
    },
  ],
  filters: {
    q: "",
    status: "all",
    severity: "all",
  },
};

const damageReportsSlice = createSlice({
  name: "damageReports",
  initialState,
  reducers: {
    setDamageFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    addDamageReport: {
      reducer(state, action) {
        state.reports.unshift(action.payload);
      },
      prepare(payload) {
        const today = new Date().toISOString().slice(0, 10);
        return { payload: { id: nanoid(), status: "open", createdAt: today, ...payload } };
      },
    },
    updateDamageReport(state, action) {
      const { id, patch } = action.payload;
      const r = state.reports.find((x) => x.id === id);
      if (r) Object.assign(r, patch);
    },
    removeDamageReport(state, action) {
      state.reports = state.reports.filter((r) => r.id !== action.payload);
    },
  },
});

export const {
  setDamageFilter,
  addDamageReport,
  updateDamageReport,
  removeDamageReport,
} = damageReportsSlice.actions;

export default damageReportsSlice.reducer;
