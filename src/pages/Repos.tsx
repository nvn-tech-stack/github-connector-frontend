import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useAuth } from "../hooks/auth";
import CreateRepoModal from "../components/CreateRepoModal";
import { useState } from "react";
import { HiDotsVertical } from "react-icons/hi";
import RepoMenuModal from "../components/RepoMenuModal";

export default function Repos() {
  const [selectedRepo, setSelectedRepo] = useState<{
    name: string;
    owner: {
      login: string;
    };
  } | null>(null);
  const [repoOpen, setRepoOpen] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleRepoMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    repo: any,
  ) => {
    setSelectedRepo(repo);
    setAnchorEl(event.currentTarget);
  };

  const { repos } = useAuth();

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleRepoOpen = () => {
    setRepoOpen(true);
  };

  console.log("repos", repos);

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
              <TableCell colSpan={2}>
                {!repoOpen ? (
                  <Button onClick={handleRepoOpen} variant="contained">
                    Create
                  </Button>
                ) : (
                  <Button
                    sx={{
                      bgcolor: "red",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={handleRepoOpen}
                    variant="contained"
                  >
                    Cancel
                  </Button>
                )}
                <CreateRepoModal
                  setRepoOpen={setRepoOpen}
                  repoOpen={repoOpen}
                />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell
                sx={{
                  fontSize: 20,
                }}
                colSpan={2}
              >
                Repositories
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
                Visibility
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
              ></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {repos && repos.length > 0 ? (
              repos.map((d: any) => (
                <TableRow
                  key={d.id}
                  sx={{
                    "&:hover": {
                      backgroundColor: "#d4bebe",
                      cursor: "pointer",
                    },
                  }}
                >
                  <TableCell>{d.name}</TableCell>
                  <TableCell>{d.private ? "Private" : "Public"}</TableCell>
                  <TableCell>{d.description || "-"}</TableCell>
                  <TableCell>
                    <HiDotsVertical
                      onClick={(e) => handleRepoMenuOpen(e, d)}
                      style={{ fontSize: "25px", cursor: "pointer" }}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={2} align="center">
                  No data found
                </TableCell>
              </TableRow>
            )}
            {selectedRepo && (
              <RepoMenuModal
                anchorEl={anchorEl}
                handleClose={handleClose}
                ownerName={selectedRepo.owner?.login}
                repoName={selectedRepo.name}
              />
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
