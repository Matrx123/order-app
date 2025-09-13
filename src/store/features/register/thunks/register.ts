import { createAsyncThunk } from "@reduxjs/toolkit";
import { register_user } from "../../../../api-client/user";
import type { UserResponse, USER_REG } from "../../../../types/user_reg";

export const registerUser = createAsyncThunk(
  "registerUser",
  async (data: USER_REG, { rejectWithValue }) => {
    try {
      const response: UserResponse = await register_user(data);
      return response;
    } catch (error: any) {
      const response = error.response.data;
      return rejectWithValue(response);
    }
  },
);
