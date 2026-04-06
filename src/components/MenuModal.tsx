import { Box, Button, Modal } from "@mui/material";
import { Link,  useNavigate } from "react-router-dom";

type MenuProps = {
  menuOpen: boolean;
  setMenuOpen: any;
};

function MenuModal({ menuOpen, setMenuOpen }: MenuProps) {
  const navigate = useNavigate();
  const HandleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login", { replace: true });
  };
  return (
    <div>
      <Modal
        open={menuOpen}
        onClose={(prev) => setMenuOpen(!prev)}
        slotProps={{
          backdrop: {
            invisible: true,
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            background: "#eee",
            top: "6%",
            width: "100px",
            outline: "none",
            padding: 1,
            overflow: "hidden",
            borderRadius: 2,
          }}
        >
          <Link to="/home">
            <Button
              sx={{
                transform: "none",
                color: "black",
                textTransform: "none",
              }}
              fullWidth
            >
              Home
            </Button>
          </Link>
          <Link to="/repos">
            <Button
              sx={{
                transform: "none",
                color: "black",
                textTransform: "none",
              }}
              fullWidth
            >
              Repos
            </Button>
          </Link>
          <Button
            onClick={HandleLogout}
            sx={{
              transform: "none",
              color: "white",
              textTransform: "none",
              bgcolor: "#f06b6bee",
            }}
            fullWidth
          >
            Logout
          </Button>
        </Box>
      </Modal>
    </div>
  );
}

export default MenuModal;
