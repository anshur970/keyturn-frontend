import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  customers: [
    { id: "c1", name: "Chris Customer", email: "chris@example.com", phone: "+1 555-1010", verified: true },
    { id: "c2", name: "Maya Driver", email: "maya@example.com", phone: "+1 555-2020", verified: false },
  ],
  filters: { q: "" },
};

const customersSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {
    setCustomerFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    addCustomer: {
      reducer(state, action) {
        state.customers.unshift(action.payload);
      },
      prepare(payload) {
        return { payload: { id: nanoid(), verified: false, ...payload } };
      },
    },
    toggleCustomerVerified(state, action) {
      const c = state.customers.find((x) => x.id === action.payload);
      if (c) c.verified = !c.verified;
    },
    removeCustomer(state, action) {
      state.customers = state.customers.filter((c) => c.id !== action.payload);
    },
  },
});

export const { setCustomerFilter, addCustomer, toggleCustomerVerified, removeCustomer } =
  customersSlice.actions;
export default customersSlice.reducer;
