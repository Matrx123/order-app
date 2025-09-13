import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserResponse, UserApiRes } from "../../../types/user_reg";
import { loginUser } from "./thunks/login";
import type { RootState } from "../../store";

const initialState: { login: UserApiRes } = {
  login: {
    message: "",
    results: null,
    loading: false,
  },
};

export const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    resetStatus: (_state, _action) => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginUser.pending, (state) => {
      state.login = {
        ...state.login,
        loading: true,
      };
    });
    builder.addCase(
      loginUser.fulfilled,
      (state, action: PayloadAction<UserResponse>) => {
        state.login = {
          ...state.login,
          message: action.payload.msg,
          results: action.payload.results,
          loading: false,
        };
      },
    );
    builder.addCase(loginUser.rejected, (state, action: any) => {
      state.login = {
        ...state.login,
        message: action.payload?.msg,
        results: action.payload?.results,
        loading: false,
      };
    });
  },
});

export const { resetStatus } = loginSlice.actions;
export const loginSelector = (state: RootState) => state.loginReducer;
export default loginSlice.reducer;
