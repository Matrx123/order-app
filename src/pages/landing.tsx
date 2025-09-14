import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <Container>
      <Stack direction="column" spacing={2}>
        <Box flexGrow={1}>
          <AppBar position="static" color="transparent">
            <Toolbar>
              <IconButton>
                <MenuIcon />
              </IconButton>
              <Stack direction="row" spacing={1}>
                <Button
                  variant="contained"
                  color="warning"
                  onClick={() => {
                    navigate("/login");
                  }}
                >
                  Login
                </Button>
                <Button
                  variant="contained"
                  color="success"
                  onClick={() => {
                    navigate("/register");
                  }}
                >
                  Register
                </Button>
              </Stack>
            </Toolbar>
          </AppBar>
        </Box>
        <Typography variant="h5" color="primary">
          Welcom to the order App
        </Typography>
      </Stack>
    </Container>
  );
}
