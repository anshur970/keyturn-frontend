import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  vehicles: [
    {
      id: "v1",
      name: "Toyota Camry",
      year: 2023,
      color: "Pearl White",
      license: "ABC-123",
      mileage: 15420,
      category: "Midsize",
      pricePerDay: 89,
      status: "available",
      nextService: "2024-04-15",
      features: ["Automatic", "AC", "Bluetooth", "+1 more"],
      imageUrl:
        "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=70",
    },
    {
      id: "v2",
      name: "Honda CR-V",
      year: 2023,
      color: "Metallic Blue",
      license: "XYZ-789",
      mileage: 8750,
      category: "SUV",
      pricePerDay: 125,
      status: "rented",
      nextService: "2024-05-01",
      features: ["AWD", "Automatic", "AC", "+2 more"],
      imageUrl:
        "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=70",
    },
    {
      id: "v3",
      name: "BMW 3 Series",
      year: 2024,
      color: "Jet Black",
      license: "BMW-001",
      mileage: 3200,
      category: "Luxury",
      pricePerDay: 199,
      status: "available",
      nextService: "2024-04-30",
      features: ["Automatic", "AC", "Navigation", "+3 more"],
      imageUrl:
        "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=70",
    },
    {
      id: "v4",
      name: "Nissan Sentra",
      year: 2023,
      color: "Silver",
      license: "ECO-456",
      mileage: 22100,
      category: "Economy",
      pricePerDay: 65,
      status: "maintenance",
      nextService: "2024-02-25",
      features: ["Manual", "AC", "Bluetooth"],
      imageUrl:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=70",
    },
  ],
  filters: {
    q: "",
    status: "all",
    category: "all",
  },
};

const fleetSlice = createSlice({
  name: "fleet",
  initialState,
  reducers: {
    setFleetFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    addVehicle: {
      reducer(state, action) {
        state.vehicles.unshift(action.payload);
      },
      prepare(vehicle) {
        return { payload: { id: nanoid(), ...vehicle } };
      },
    },
    removeVehicle(state, action) {
      state.vehicles = state.vehicles.filter((v) => v.id !== action.payload);
    },
  },
});

export const { setFleetFilter, addVehicle, removeVehicle } = fleetSlice.actions;
export default fleetSlice.reducer;
