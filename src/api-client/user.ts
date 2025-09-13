import axios from "axios";
import type { UserResponse, USER_REG, USER_LOGIN } from "../types/user_reg";
import { axios_config } from "./request_defaults";

const api = axios.create(axios_config);

export const register_user = (data: USER_REG): Promise<UserResponse> => {
  return new Promise(async (res, rej) => {
    try {
      await api
        .post("/users/register", data)
        .then((response) => {
          res(response.data);
        })
        .catch((e) => {
          rej(e);
        });
    } catch (e) {
      rej(e);
    }
  });
};

export const login_user = (data: USER_LOGIN): Promise<UserResponse> => {
  return new Promise(async (res, rej) => {
    try {
      await api
        .post("/users/login", data)
        .then((response) => {
          res(response.data);
        })
        .catch((e) => {
          rej(e);
        });
    } catch (e) {
      rej(e);
    }
  });
};
