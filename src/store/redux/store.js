// three concept in rudux
// store ->holds the state if the application
// action->describes what happended in the applicationreducer->handles the action and decides how to update the state

// npm i redux-logger->remmener this for logging
import {combineReducers, configureStore} from "@reduxjs/toolkit";

import AsyncStorage from "@react-native-async-storage/async-storage";
import authReducer from "./features/auth/authSlice";
import persistReducer from "redux-persist/es/persistReducer";
import deviceReducer from "./features/device/deviceSlice";

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
};
const rootReducer = combineReducers({
  auth: authReducer,
  device: deviceReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,

  // remove console warning we get while using redux toolkit
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
