import { configureStore } from "@reduxjs/toolkit";
import  DairyReducer  from './Redux/DairySlice';
export default configureStore({
  reducer: {
paste:DairyReducer,
  },
});
