import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getPullRequests } from "../service/api";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/auth";

const PullRequests = () => {
  const { owner, repo } = useParams();
  const { token } = useAuth();
  const { data: pullRequests = [], isLoading: isRequestLoading } = useQuery({
    queryKey: ["pull-requests"],
    queryFn: async () => {
      if (token) {
        const res = await getPullRequests({ token }, owner, repo);
        return res;
      }
    },
    enabled: !!token,
  });
  if (isRequestLoading) {
    return <h1>Loading....</h1>;
  }
  console.log("pull requests --->", pullRequests);
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        overflowY: "auto",
        marginTop: 10,
      }}
    >
      <TableContainer sx={{ width: "50%", maxHeight: 500 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  fontSize: 20,
                }}
                colSpan={2}
              >
                Pull Requests
              </TableCell>
            </TableRow>
            <TableRow
              sx={{
                background: "red",
                color: "white",
              }}
            >
              <TableCell
                sx={{
                  color: "white",
                }}
              >
                Title
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                }}
              >
                Descriptions
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                }}
              >
                Base Branch
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                }}
              >
                Compare Branch
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {pullRequests && pullRequests.length > 0 ? (
              pullRequests.map((d: any) => (
                <TableRow
                  key={d.id}
                  sx={{
                    "&:hover": {
                      backgroundColor: "#d4bebe",
                      cursor: "pointer",
                    },
                  }}
                >
                  <TableCell>{d?.title || "-"}</TableCell>
                  <TableCell>{d?.body || "-"}</TableCell>
                  <TableCell>{d?.base?.ref || "-"}</TableCell>
                  <TableCell>{d?.head?.ref || "-"}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={2} align="center">
                  No data found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default PullRequests;
