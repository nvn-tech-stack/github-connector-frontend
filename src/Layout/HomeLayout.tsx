import styled from "@emotion/styled";
import { Box, Typography } from "@mui/material";
import { IoLogoGithub } from "react-icons/io";
import { MdOutlineMenu } from "react-icons/md";
import MenuModal from "../components/MenuModal";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const HeaderStyled = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  background: "black",
  color: "white",
});

function HomeLayout() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  
  return (
    <div>
      <HeaderStyled>
        <Box
          sx={{
            display: "flex",
            height: "50px",
            alignItems: "center",
            pl: 3,
            cursor: "pointer",
          }}
        >
          <MdOutlineMenu
            style={{
              fontSize: "30px",
            }}
            onClick={() => setMenuOpen(true)}
          />
          <MenuModal menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <IoLogoGithub
            style={{
              fontSize: "25px",
              marginLeft: "10px",
            }}
          />
          <Typography>GitHub</Typography>
        </Box>
        <Box></Box>
      </HeaderStyled>
      <Box>
        <Outlet />
      </Box>
    </div>
  );
}

export default HomeLayout;
