import { useState } from "react";
import "../App.css";
import {
  Box,
  Button,
  Card,
  Container,
  Link,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { USER_LOGIN } from "../types/user_reg";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loginUser } from "../store/features/login/thunks/login";
import { loginSelector, resetStatus } from "../store/features/login/loginSlice";

function Login() {
  const dispatch = useAppDispatch();
  const { login } = useAppSelector(loginSelector);
  const [user_login, setUserLogin] = useState<string>("");
  const [sec, setSec] = useState<string>("");

  const handleSubmit = () => {
    const form_data: USER_LOGIN = {
      user_login,
      sec,
    };

    dispatch(loginUser(form_data));
  };

  const handleClose = () => {
    dispatch(resetStatus(null));
  };

  return (
    <Container>
      <Card variant="elevation" elevation={7}>
        <Stack direction="column" spacing={2} p={3}>
          <Typography variant="h4" color="primary">
            Sign In
          </Typography>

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

          <Button
            disabled={login.loading}
            variant="contained"
            onClick={handleSubmit}
          >
            {login.loading ? `Signing in....` : `Sign in`}
          </Button>

          <Typography variant="subtitle2" color="text.secondary">
            OR
          </Typography>
          <Stack direction="row" alignItems='center' spacing={2}>
              <Typography variant="subtitle2" color="text.secondary">
                Not Registered ?
              </Typography>
              <Link href="/register">Register Now</Link>
            </Stack>
        </Stack>
      </Card>
      <Snackbar
        open={login?.results}
        autoHideDuration={3000}
        onClose={handleClose}
        message={login?.message}
      />
    </Container>
  );
}

export default Login;
