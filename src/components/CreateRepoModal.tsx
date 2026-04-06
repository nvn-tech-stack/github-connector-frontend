import {
  Box,
  Button,
  Checkbox,
  Modal,
  TextField,
  Typography,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useAuth } from "../hooks/auth";
import toast from "react-hot-toast";

type MenuProps = {
  repoOpen: boolean;
  setRepoOpen: any;
};

function CreateRepoModal({ repoOpen, setRepoOpen }: MenuProps) {
  const { mutateCreateRepo, token } = useAuth();
  const {
    control,
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    mode: "all",
  });

  const handleOnSubmit = (data: any) => {
    mutateCreateRepo(
      {
        params: { token: token },
        data: {
          name: data.name,
          description: data.description,
          private: data.private,
        },
      },
      {
        onSuccess: () => {
          reset();
          window.location.reload();
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Failed to create repository",
          );
        },
      },
    );
  };
  return (
    <div>
      <Modal
        open={repoOpen}
        onClose={(prev) => setRepoOpen(!prev)}
        slotProps={{
          backdrop: {
            invisible: true,
          },
        }}
      >
        <form onSubmit={handleSubmit(handleOnSubmit)}>
          <Box
            sx={{
              position: "absolute",
              background: "#ffffff",
              top: "30%",
              left: "30%",
              width: "500px",
              outline: "none",
              padding: 5,
              overflow: "hidden",
              borderRadius: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-evenly",
                flexDirection: "column",
              }}
            >
              <Controller
                name="name"
                control={control}
                rules={{
                  required: "Repository name is required",
                }}
                defaultValue=""
                render={({ field, fieldState: { error } }) => {
                  return (
                    <TextField
                      {...field}
                      label="Repository name"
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
              <Controller
                name="private"
                control={control}
                defaultValue={false}
                render={({ field }) => {
                  return (
                    <Typography>
                      Private :
                      <Checkbox
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                      />
                    </Typography>
                  );
                }}
              />
            </Box>

            <Button
              sx={{
                transform: "none",
                color: "white",
                textTransform: "none",
                bgcolor: "#0011ffee",
              }}
              type="submit"
              disabled={isSubmitting}
              fullWidth
            >
              Create
            </Button>
          </Box>
        </form>
      </Modal>
    </div>
  );
}

export default CreateRepoModal;
