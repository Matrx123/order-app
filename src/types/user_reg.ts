export type USER_REG = {
  user_name: string;
  user_login: string;
  is_checked: boolean;
  address: string;
  sec: string;
};

export type USER_LOGIN = {
  user_login: string;
  sec: string;
};

export type UserApiRes = {
  message: string;
  results: any | null;
  loading: boolean;
};

export type UserResponse = {
  msg: string;
  results: any | null;
};
