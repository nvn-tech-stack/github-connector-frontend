import { Box, Typography } from "@mui/material";
import { useAuth } from "../hooks/auth/index";

const Home = () => {
  const { user, isUserLoading } = useAuth();
  if (isUserLoading || !user) {
    return <h1>Loading....</h1>;
  }
 
  return (
    <div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <Box
          sx={{
            width: "15%",
            textAlign: "center",
            padding: 5,
            borderRadius: 5,
            bgcolor: "white",
          }}
        >
          <img
            src={user.avatar_url}
            alt=""
            width="100px"
            style={{
              borderRadius: "50%",
            }}
          />
          <Box
            sx={{
              display: "flex",
              overflow: "hidden",
              flexWrap: "wrap",
              justifyContent: "space-evenly",
            }}
          >
            <Typography variant="body1">Followers:{user.followers}</Typography>
            <Typography variant="body1">Following:{user.following}</Typography>
          </Box>
          <Typography>{user.login}</Typography>
          <Typography>{user.bio || ""}</Typography>
        </Box>
      </Box>
    </div>
  );
};

export default Home;
