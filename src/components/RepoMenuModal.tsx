import { Menu, MenuItem } from "@mui/material";
import { useNavigate } from "react-router-dom";

type MenuProps = {
  anchorEl: HTMLElement | null;
  handleClose: () => void;
  ownerName: string;
  repoName: string;
};

function RepoMenuModal({
  anchorEl,
  handleClose,
  ownerName,
  repoName,
}: MenuProps) {
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  return (
    <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
      <MenuItem
        onClick={() => navigate(`/create-issue/${ownerName}/${repoName}`)}
      >
        Create Issues
      </MenuItem>

      <MenuItem onClick={() => navigate(`/issues/${ownerName}/${repoName}`)}>
        Issues list
      </MenuItem>
      <MenuItem
        onClick={() =>
          navigate(`/create-pull-request/${ownerName}/${repoName}`)
        }
      >
        Create Pull Request
      </MenuItem>
      <MenuItem
        onClick={() =>
          navigate(`/pull-request-lists/${ownerName}/${repoName}`)
        }
      >
        Pull Request Lists
      </MenuItem>
    </Menu>
  );
}

export default RepoMenuModal;
