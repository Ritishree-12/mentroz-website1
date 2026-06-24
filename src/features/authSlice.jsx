import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: !!localStorage.getItem("authToken"),
  token: localStorage.getItem("authToken") || null,
  deviceToken: null, 
  user: localStorage.getItem("user") || null, 
  requestedSchedule: null,
  finalSchedule: null,
  userCode: localStorage.getItem("userCode") || null, 
  selectedCareerOption: JSON.parse(localStorage.getItem("selectedCareerOption")) || null, 
  contentCode: localStorage.getItem("contentCode") || null,
  subscriptionType: localStorage.getItem("subscriptionType") || null, // Fixed key name
  subscriptionStartDate :localStorage.getItem("subscriptionStartDate") || null, 
  subscriptionEndDate :localStorage.getItem("subscriptionEndDate") || null, 
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.userCode = action.payload.userCode;
      localStorage.setItem("authToken", action.payload.token);
      localStorage.setItem("userCode", action.payload.userCode);
      localStorage.setItem("user", action.payload.user);
      console.log("Redux Login Action - userCode:", action.payload.userCode);
      console.log("Redux Login Action - userCode:", action.payload.user);
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      state.deviceToken = null;
      state.subscriptionType = null; // Clear subscription type on logout
      state.subscriptionStartDate = null;
      localStorage.removeItem("authToken");
      localStorage.removeItem("subscriptionType");
    },
    setRequestedSchedule: (state, action) => {
      state.requestedSchedule = action.payload;
    },
    setFinalSchedule: (state, action) => {
      state.finalSchedule = action.payload;
      localStorage.setItem("finalSchedule", JSON.stringify(action.payload));
    },
    setDeviceToken: (state, action) => {
      state.deviceToken = action.payload;
    },
    setSelectedCareerOption: (state, action) => {
      state.selectedCareerOption = action.payload;
      localStorage.setItem("selectedCareerOption", JSON.stringify(action.payload));
    },
    setContentCode: (state, action) => {
      state.contentCode = action.payload;
      localStorage.setItem("contentCode", action.payload);
    },
    setSubscriptionType: (state, action) => {
      state.subscriptionType = action.payload;
      localStorage.setItem("subscriptionType", action.payload); // Fixed localStorage key
    },
    setSubscriptionStartDate : (state, action) => {
      state.subscriptionStartDate = action.payload;
      localStorage.setItem("subscriptionStartDate", action.payload); // Fixed localStorage key
    },
    setSubscriptionEndDate : (state, action) => {
      state.subscriptionEndDate = action.payload;
      localStorage.setItem("subscriptionEndDate", action.payload); // Fixed localStorage key
    },
  },
});

export const { login, logout, setDeviceToken, setRequestedSchedule, setFinalSchedule, setSelectedCareerOption, setContentCode, setSubscriptionType, setSubscriptionStartDate, setSubscriptionEndDate , } = authSlice.actions;
export default authSlice.reducer;
