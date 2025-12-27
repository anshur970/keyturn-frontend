import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  reservations: [
    {
      id: "r1",
      customerName: "Chris Customer",
      vehicleName: "Toyota Camry",
      startDate: "2024-04-10",
      endDate: "2024-04-12",
      status: "hold", // hold | active | extended | cancelled
      createdAt: "2024-04-01",
    },
    {
      id: "r2",
      customerName: "Amina Agent",
      vehicleName: "Honda CR-V",
      startDate: "2024-04-05",
      endDate: "2024-04-09",
      status: "active",
      createdAt: "2024-03-30",
    },
  ],
  filters: {
    q: "",
    status: "all",
  },
};

const reservationsSlice = createSlice({
  name: "reservations",
  initialState,
  reducers: {
    setReservationFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    addReservation: {
      reducer(state, action) {
        state.reservations.unshift(action.payload);
      },
      prepare(payload) {
        const today = new Date().toISOString().slice(0, 10);
        return { payload: { id: nanoid(), status: "hold", createdAt: today, ...payload } };
      },
    },
    updateReservation(state, action) {
      const { id, patch } = action.payload;
      const r = state.reservations.find((x) => x.id === id);
      if (r) Object.assign(r, patch);
    },
    removeReservation(state, action) {
      state.reservations = state.reservations.filter((r) => r.id !== action.payload);
    },
  },
});

export const {
  setReservationFilter,
  addReservation,
  updateReservation,
  removeReservation,
} = reservationsSlice.actions;

export default reservationsSlice.reducer;
