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
import { getIssues } from "../service/api";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/auth";

const IssuesList = () => {
  const { owner, repo } = useParams();
  const { token } = useAuth();
  const { data: issues = [], isLoading: isIssueLoading } = useQuery({
    queryKey: ["issues"],
    queryFn: async () => {
      if (token) {
        const res = await getIssues({ token }, owner, repo);
        return res;
      }
    },
    enabled: !!token,
  });
  if (isIssueLoading) {
    return <h1>Loading....</h1>;
  }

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
                Issues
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
                Name
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                }}
              >
                Descriptions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {issues && issues.length > 0 ? (
              issues.map((d: any) => (
                <TableRow
                  key={d.id}
                  sx={{
                    "&:hover": {
                      backgroundColor: "#d4bebe",
                      cursor: "pointer",
                    },
                  }}
                >
                  <TableCell>{d.title}</TableCell>
                  <TableCell>{d.body || "-"}</TableCell>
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

export default IssuesList;
