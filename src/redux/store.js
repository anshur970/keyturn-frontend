import { configureStore } from "@reduxjs/toolkit";

import fleetReducer from "./slices/fleetSlice";
import reservationsReducer from "./slices/reservationsSlice";
import ratePlansReducer from "./slices/ratePlansSlice";
import damageReportsReducer from "./slices/damageReportsSlice";
import customersReducer from "./slices/customersSlice";
import agentsReducer from "./slices/agentsSlice";
import invoicesReducer from "./slices/invoicesSlice";

export const store = configureStore({
  reducer: {
    fleet: fleetReducer,
    reservations: reservationsReducer,
    ratePlans: ratePlansReducer,
    damageReports: damageReportsReducer,
    customers: customersReducer,
    agents: agentsReducer,
    invoices: invoicesReducer,
  },
});
