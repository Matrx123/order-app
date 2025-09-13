import { useState } from "react";
import "../App.css";
import {
  Box,
  Button,
  Card,
  Checkbox,
  Container,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { USER_REG } from "../types/user_reg";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { registerUser } from "../store/features/register/thunks/register";
import { registerSelector, resetStatus } from "../store/features/register/registerSlice";

function Registration() {
  const dispatch = useAppDispatch();
  const { register } = useAppSelector(registerSelector);
  const [user_name, setUserName] = useState<string>("");
  const [user_login, setUserLogin] = useState<string>("");
  const [is_checked, setIsChecked] = useState<boolean>(false);
  const [sec, setSec] = useState<string>("");
  const [address, setAddress] = useState<string>("");

  const handleSubmit = () => {
    const form_data: USER_REG = {
      user_name,
      user_login,
      is_checked,
      sec,
      address,
    };

    dispatch(registerUser(form_data));
  };

  const handleClose = () => {
    dispatch(resetStatus(null));
  }

  return (
    <Container>
      <Card variant="elevation" elevation={7}>
        <Stack direction="column" spacing={2} p={3}>
          <Typography variant="h4" color="primary">
            Sign Up
          </Typography>
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography variant="subtitle2" color="primary">
              Full Name
            </Typography>
          </Stack>
          <TextField
            placeholder="Your Name"
            value={user_name}
            size="small"
            variant="outlined"
            onChange={(e) => setUserName(e.target.value)}
          />
          <Box sx={{ display: "flex", alignItems: "start" }}>
            <Typography variant="subtitle2" color="primary">
              Email
            </Typography>
          </Box>

          <TextField
            placeholder="your@email.com"
            size="small"
            variant="outlined"
            type="email"
            value={user_login}
            onChange={(e) => setUserLogin(e.target.value)}
          />
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography variant="subtitle2" color="primary">
              Password
            </Typography>
          </Stack>
          <TextField
            size="small"
            placeholder="*****"
            variant="outlined"
            type="password"
            value={sec}
            onChange={(e) => setSec(e.target.value)}
          />
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography variant="subtitle2" color="primary">
              Address
            </Typography>
          </Stack>
          <TextField
            size="small"
            placeholder="Your Address"
            variant="outlined"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <Stack
            direction="row"
            alignItems="center"
            sx={{ justifyContent: "start" }}
          >
            <Checkbox
              size="medium"
              checked={is_checked}
              onChange={(_e) => setIsChecked((prev) => !prev)}
            />
            <Typography variant="subtitle2" color="textSecondary">
              I want to receive updates via email.
            </Typography>
          </Stack>
          <Button
            disabled={register.loading}
            variant="contained"
            onClick={handleSubmit}
          >
            {register.loading ? `Registering User....` : `Sign Up`}
          </Button>
        </Stack>
      </Card>
      <Snackbar
        open={register?.results}
        autoHideDuration={3000}
        onClose={handleClose}
        message={register?.message}
      />
    </Container>
  );
}

export default Registration;
