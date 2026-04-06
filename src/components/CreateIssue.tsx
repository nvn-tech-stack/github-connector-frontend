import { Box, Button, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";

import { RxCross2 } from "react-icons/rx";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../hooks/auth";
import toast from "react-hot-toast";

const CreateIssue = () => {
  const navigate = useNavigate();
  const { owner, repo } = useParams();

  const handleCreateIssueCancel = () => {
    navigate("/repos");
  };

  const {
    control,
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    mode: "all",
  });
  const { mutateCreateIssues, token } = useAuth();

  const handleOnSubmit = (data: any) => {
    mutateCreateIssues(
      {
        params: { token: token },
        owner,
        repo,
        data: {
          title: data.name,
          body: data.description,
        },
      },

      {
        onSuccess: () => {
          reset();
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Failed to create Issues",
          );
        },
      },
    );
  };

  return (
    <div>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          marginTop: 5,
        }}
      >
        <form onSubmit={handleSubmit(handleOnSubmit)}>
          <Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box sx={{ marginLeft: "300px" }}>
                <RxCross2
                  onClick={handleCreateIssueCancel}
                  style={{ fontSize: "25px", cursor: "pointer" }}
                />
              </Box>
              <Box>
                <Typography variant="h6">Create issues</Typography>
              </Box>
              <Controller
                name="name"
                control={control}
                rules={{
                  required: "name is required",
                }}
                defaultValue=""
                render={({ field, fieldState: { error } }) => {
                  return (
                    <TextField
                      {...field}
                      label="Name"
                      margin="normal"
                      error={!!error}
                      helperText={error ? error.message : null}
                    />
                  );
                }}
              />
              <Controller
                name="description"
                control={control}
                defaultValue=""
                render={({ field, fieldState: { error } }) => {
                  return (
                    <TextField
                      {...field}
                      label="Description"
                      margin="normal"
                      error={!!error}
                      helperText={error ? error.message : null}
                    />
                  );
                }}
              />

              <Button
                sx={{
                  mt: 2,
                }}
                variant="contained"
                type="submit"
                disabled={isSubmitting}
              >
                Create Issues
              </Button>
            </Box>
          </Box>
        </form>
      </Box>
    </div>
  );
};

export default CreateIssue;
