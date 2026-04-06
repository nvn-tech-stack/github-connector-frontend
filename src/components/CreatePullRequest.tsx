import { Box, Button, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { RxCross2 } from "react-icons/rx";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../hooks/auth";
import toast from "react-hot-toast";

const CreatePullRequest = () => {
  const navigate = useNavigate();
  const { owner, repo } = useParams();
  const { mutateCreatePullRequest, token } = useAuth();
  const handleCreatePullCancel = () => {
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

  const handleOnSubmit = (data: any) => {
    mutateCreatePullRequest(
      {
        params: { token: token },
        owner,
        repo,
        data: {
          title: data.title,
          head: data.compare,
          base: data.base,
          body: data.description,
        },
      },

      {
        onSuccess: () => {
          reset();
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Failed to create pull request",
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
                  onClick={handleCreatePullCancel}
                  style={{ fontSize: "25px", cursor: "pointer" }}
                />
              </Box>
              <Box>
                <Typography variant="h6">Create pull request</Typography>
              </Box>
              <Controller
                name="title"
                control={control}
                rules={{
                  required: "name is required",
                }}
                defaultValue=""
                render={({ field, fieldState: { error } }) => {
                  return (
                    <TextField
                      {...field}
                      label="Title"
                      margin="normal"
                      error={!!error}
                      helperText={error ? error.message : null}
                    />
                  );
                }}
              />
              <Controller
                name="base"
                control={control}
                rules={{
                  required: "Base branch is required",
                }}
                defaultValue=""
                render={({ field, fieldState: { error } }) => {
                  return (
                    <TextField
                      {...field}
                      label="Base branch"
                      margin="normal"
                      error={!!error}
                      helperText={error ? error.message : null}
                    />
                  );
                }}
              />
              <Controller
                name="compare"
                control={control}
                rules={{
                  required: "Compare branch is required",
                }}
                defaultValue=""
                render={({ field, fieldState: { error } }) => {
                  return (
                    <TextField
                      {...field}
                      label="Compare branch"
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
                      label="description branch"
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
                disabled={isSubmitting}
                type="submit"
              >
                Create Pull Request
              </Button>
            </Box>
          </Box>
        </form>
      </Box>
    </div>
  );
};

export default CreatePullRequest;
