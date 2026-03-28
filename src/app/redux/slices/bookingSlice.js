
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeTab: "Outstation",
  tripType: "round",
  activeField: null,
  suggestions: [],
  formData: {
    from: "",
    to: "",
    returnFrom: "",
    returnTo: "",
    pickupDate: "",
    returnDate: "",
    pickupTime: "",
  },
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    setTripType: (state, action) => {
      state.tripType = action.payload;
    },
    setActiveField: (state, action) => {
      state.activeField = action.payload;
    },
    setSuggestions: (state, action) => {
      state.suggestions = action.payload;
    },
    updateForm: (state, action) => {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },
  },
});

export const {
  setActiveTab,
  setTripType,
  setActiveField,
  setSuggestions,
  updateForm,
} = bookingSlice.actions;

export default bookingSlice.reducer;