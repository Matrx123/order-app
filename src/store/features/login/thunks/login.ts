import { createAsyncThunk } from "@reduxjs/toolkit";
import { login_user } from "../../../../api-client/user";
import type { UserResponse, USER_LOGIN } from "../../../../types/user_reg";

export const loginUser = createAsyncThunk(
  "loginUser",
  async (data: USER_LOGIN, { rejectWithValue }) => {
    try {
      const response: UserResponse = await login_user(data);
      return response;
    } catch (error: any) {
      const response = error.response.data;
      return rejectWithValue(response);
    }
  },
);
