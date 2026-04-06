import { Box, Button, styled } from "@mui/material";
import { IoLogoGithub } from "react-icons/io";

import { env } from "../config/env";

const BoxContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  width: "100%",
  minHeight: "100vh",
  alignItems: "center",
});

const Login = () => {
  const handleLogin = () => {
    window.location.href = `${env.API_BASE_URL}/auth/github/login`;
  };
  return (
    <div>
      <BoxContainer>
        <Box>
          <Button
            sx={{
              textTransform: "none",
              backgroundColor: "black",
              color: "white",
              p: 1,
            }}
            startIcon={<IoLogoGithub />}
            onClick={handleLogin}
          >
            Login with Github
          </Button>
        </Box>
      </BoxContainer>
    </div>
  );
};

export default Login;
