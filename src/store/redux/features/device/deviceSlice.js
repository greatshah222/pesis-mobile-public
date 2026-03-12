import axios from 'axios';

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { AppConfig } from '@src/config';
import { ORGANIZATION_CONFIG } from '@src/organization-config';

const initialState = {
  deviceId: null,
  deviceType: null,
  deviceTheme: ORGANIZATION_CONFIG.DEVICE_DEFAULT_THEME,
};

export const registerDevice = createAsyncThunk(
  'device/registerDevice',
  async userAgent => {
    let url = `${AppConfig.DEVICE_ID_URL}/devices`;
    let params = {
      organizationId: ORGANIZATION_CONFIG.organizationId,
    };
    let headers = {
      'Content-Type': 'application/json',
      'User-Agent': userAgent,
    };

    const res = await axios.get(url, { params, headers });

    return res?.data?.deviceId;
  },
);

const deviceSlice = createSlice({
  name: 'device',
  initialState,

  reducers: {
    setDeviceId: (state, { payload }) => {
      state.deviceId = payload;
    },
    clearDeviceId: state => {
      state.deviceId = null;
    },
    setDeviceType: (state, { payload }) => {
      state.deviceType = payload;
    },

    setDeviceTheme: (state, { payload }) => {
      state.deviceTheme = payload || ORGANIZATION_CONFIG.DEVICE_DEFAULT_THEME;
    },
  },

  // for async work we define extrareducer

  extraReducers: builder => {
    // dont fucking use async here
    builder.addCase(registerDevice.fulfilled, (state, action) => {
      const { payload } = action;

      state.deviceId = payload;
    });

    builder.addCase(registerDevice.rejected, (state, action) => {
      state.deviceId = null;
    });
  },
});

export const { clearDeviceId, setDeviceId, setDeviceType, setDeviceTheme } =
  deviceSlice.actions;

export default deviceSlice.reducer;

export const getDeviceId = state => state.device.deviceId;
export const getCurrentDeviceType = state => state.device.deviceType;
export const getCurrentDeviceTheme = state => state.device.deviceTheme;
