import axios from 'axios';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { queryClient } from '@src/utils/queryClient';
import { AppConfig } from '@src/config';

import { ACTIONS } from '@src/constants/action/index.js';
import { ORGANIZATION_CONFIG } from '@src/organization-config';

const initialState = {
  user: {},
  isLoggedIn: false,
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk('auth/loginUser', async body => {
  let role = ACTIONS.USER;

  let url = `${AppConfig.BASE_URL_MY}/login?action=authenticate`;

  const response = await axios.get(url, {
    params: {
      organizationId: ORGANIZATION_CONFIG.organizationId,
      eMail: body.EMAIL,
      password: body.PASSWORD,
      getSecret: true,

      role,
    },
  });

  console.log('response', response);

  return response?.data;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {
    logout: state => {
      state.isLoggedIn = false;

      state.user = {};
      state.loading = false;
      state.error = null;

      // clear all cache
      queryClient.clear();
    },
    updateProfile: (state, { payload }) => {
      state.user.name = payload.firstName;
    },

    updateToken: (state, { payload }) => {
      let user = { ...state.user };

      user.token = payload;
      state.user = user;
    },
    clearAuthState: state => {
      // we have to clear error and loading
      state.loading = false;
      state.error = null;
    },
  },

  // for async work we define extrareducer

  extraReducers: builder => {
    builder.addCase(loginUser.pending, state => {
      state.loading = true;
      state.error = null;
    });

    // dont fucking use async here
    builder.addCase(loginUser.fulfilled, (state, action) => {
      // if payload has error ->let say wrong credentials

      console.log('action', action);

      const { payload } = action;

      if (payload.status !== 'ok') {
        console.log('payload', payload);

        const currentErrorMessage =
          payload?.errorCode === 'WRONGCREDENTIALS' ||
          payload?.errorCode === 'NOUSER'
            ? 'login.invalidCredentails'
            : 'shared.errorGeneric';

        state.isLoggedIn = false;
        state.error = currentErrorMessage;
      } else {
        let user = { ...payload };

        state.isLoggedIn = true;
        state.user = user;
      }
      state.loading = false;
    });

    builder.addCase(loginUser.rejected, (state, action) => {
      const { payload } = action;
      const currentErrorMessage =
        payload?.errorCode === 'WRONGCREDENTIALS'
          ? 'login.invalidCredentails'
          : 'shared.errorGeneric';

      state.loading = false;
      state.error = currentErrorMessage;
    });
  },
});

export const { logout, clearAuthState, updateProfile, updateToken } =
  authSlice.actions;

export default authSlice.reducer;

export const selectIsLoggedIn = state => state.auth.isLoggedIn;
