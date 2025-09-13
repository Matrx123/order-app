import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserResponse, UserApiRes } from "../../../types/user_reg";
import { registerUser } from "./thunks/register";
import type { RootState } from "../../store";

const initialState: { register: UserApiRes } = {
  register: {
    message: "",
    results: null,
    loading: false,
  },
};

export const registerSlice = createSlice({
  name: "register",
  initialState,
  reducers: {
    resetStatus: (_state, _action) => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(registerUser.pending, (state) => {
      state.register = {
        ...state.register,
        loading: true,
      };
    });
    builder.addCase(
      registerUser.fulfilled,
      (state, action: PayloadAction<UserResponse>) => {
        state.register = {
          ...state.register,
          message: action.payload.msg,
          results: action.payload.results,
          loading: false,
        };
      },
    );
    builder.addCase(registerUser.rejected, (state, action: any) => {
      state.register = {
        ...state.register,
        message: action.payload?.msg,
        results: action.payload?.results,
        loading: false,
      };
    });
  },
});

export const { resetStatus } = registerSlice.actions;
export const registerSelector = (state: RootState) => state.registerReducer;
export default registerSlice.reducer;
