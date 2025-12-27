import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  agents: [
    { id: "a1", name: "Amina Agent", email: "amina@agency.com", role: "Agent", active: true },
    { id: "a2", name: "Sam Support", email: "sam@agency.com", role: "Agent", active: false },
  ],
  filters: { q: "" },
};

const agentsSlice = createSlice({
  name: "agents",
  initialState,
  reducers: {
    setAgentFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    addAgent: {
      reducer(state, action) {
        state.agents.unshift(action.payload);
      },
      prepare(payload) {
        return { payload: { id: nanoid(), active: true, role: "Agent", ...payload } };
      },
    },
    toggleAgentActive(state, action) {
      const a = state.agents.find((x) => x.id === action.payload);
      if (a) a.active = !a.active;
    },
    removeAgent(state, action) {
      state.agents = state.agents.filter((a) => a.id !== action.payload);
    },
  },
});

export const { setAgentFilter, addAgent, toggleAgentActive, removeAgent } = agentsSlice.actions;
export default agentsSlice.reducer;
