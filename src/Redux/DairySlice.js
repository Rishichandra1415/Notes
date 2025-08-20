import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const getInitialPastes = () => {
  try {
    const stored = localStorage.getItem("pastes");
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Invalid JSON in localStorage, resetting pastes:", error);
    localStorage.removeItem("pastes");
    return [];
  }
};

const initialState = {
  pastes: getInitialPastes(),
};

export const DairySlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste created successfully");
    },
    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = store.state.pastes.findIndex(
        (item) => item.id === paste.id
      );
      if (index >= 0) {
        state.pastes[index] = paste;

        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("pastes Updated succussfully");
      }
    },
    resetToPastes: (state, action) => {
      state.pastes = [];
      localStorage.removeItem("pastes");
      toast.success("All pastes reset successfully");
    },
    removeFromPastes: (state, action) => {
      const pasteId = action.payload;
      const index = state.pastes.findIndex((item) => item._id === pasteId);
      if (index >= 0) {
        state.pastes.splice(index, 1);
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("paste removed successfully");
      }
    },
  },
});

export const { addToPastes, updateToPastes, resetToPastes, removeFromPastes } =
  DairySlice.actions;

export default DairySlice.reducer;
