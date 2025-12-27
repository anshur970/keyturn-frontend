import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  invoices: [
    { id: "i1", number: "INV-1001", customer: "Chris Customer", amount: 178, status: "paid", issuedAt: "2024-04-02" },
    { id: "i2", number: "INV-1002", customer: "Maya Driver", amount: 299, status: "unpaid", issuedAt: "2024-04-04" },
  ],
  filters: { q: "", status: "all" },
};

const invoicesSlice = createSlice({
  name: "invoices",
  initialState,
  reducers: {
    setInvoiceFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    addInvoice: {
      reducer(state, action) {
        state.invoices.unshift(action.payload);
      },
      prepare(payload) {
        const today = new Date().toISOString().slice(0, 10);
        return { payload: { id: nanoid(), issuedAt: today, status: "unpaid", ...payload } };
      },
    },
    markInvoicePaid(state, action) {
      const inv = state.invoices.find((x) => x.id === action.payload);
      if (inv) inv.status = "paid";
    },
    removeInvoice(state, action) {
      state.invoices = state.invoices.filter((i) => i.id !== action.payload);
    },
  },
});

export const { setInvoiceFilter, addInvoice, markInvoicePaid, removeInvoice } = invoicesSlice.actions;
export default invoicesSlice.reducer;
