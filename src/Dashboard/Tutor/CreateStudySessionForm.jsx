"use client";

import React, { use } from "react";
import {
  TextField,
  Box,
  Typography,
  Grid,
  Button,
  MenuItem,
  Paper,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { AuthContext } from "../../components/Context/AuthContext";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
 
const CreateStudySession = ({ isAdmin }) => {
  const { user } = use(AuthContext); // ✅ getting user from context
const axiosSecure = useAxiosSecure()
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
     const sessionData = {
      tutorName: user?.displayName || "",
      tutorEmail: user?.email || "",
      ...data,
      status: "pending",
      createdAt: new Date(),
    };
     try {
         axiosSecure.post("/sessions", sessionData)
         .then(res=>{
          console.log(res)
         })
       Swal.fire({
        icon: "success",
        title: "Study Session Created!",
        text: "Your session has been saved successfully.",
        background: "#343455",
        color: "white",
      });
      reset();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Failed to Create",
        text: "Something went wrong. Please try again.",
        background: "#343455",
        color: "white",
      });
      console.error("Submission Error:", error);
    }
    console.log("Study Session Data:", sessionData);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#343455",
        minHeight: "100vh",
        py: 6,
        px: 2,
        color: "#ffffff",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          maxWidth: 700,
          mx: "auto",
          p: 4,
          backgroundColor: "#45456B",
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          gutterBottom
          sx={{ color: "#ffffff" }}
        >
          Create Study Session
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Name */}
          <TextField
            label="Tutor Name"
            fullWidth
            margin="normal"
            value={user?.displayName || ""}
            InputProps={{ readOnly: true }}
            sx={{ input: { color: "#ffffff" }, label: { color: "#ffffff" } }}
          />

          {/* Email */}
          <TextField
            label="Tutor Email"
            fullWidth
            margin="normal"
            value={user?.email || ""}
            InputProps={{ readOnly: true }}
            sx={{ input: { color: "#ffffff" }, label: { color: "#ffffff" } }}
          />

          {/* Description */}
          <TextField
            label="Session Description"
            fullWidth
            multiline
            rows={4}
            margin="normal"
            {...register("description", { required: true })}
            error={!!errors.description}
            helperText={errors.description && "Description is required"}
            sx={{
              textarea: { color: "#ffffff" },
              label: { color: "#ffffff" },
            }}
          />

          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Grid container spacing={2} mt={2}>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="registrationStart"
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <DatePicker
                      label="Registration Start"
                      {...field}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          fullWidth
                          error={!!errors.registrationStart}
                          helperText={
                            errors.registrationStart && "Required"
                          }
                          sx={{
                            input: { color: "#ffffff" },
                            label: { color: "#ffffff" },
                          }}
                        />
                      )}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="registrationEnd"
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <DatePicker
                      label="Registration End"
                      {...field}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          fullWidth
                          error={!!errors.registrationEnd}
                          helperText={
                            errors.registrationEnd && "Required"
                          }
                          sx={{
                            input: { color: "#ffffff" },
                            label: { color: "#ffffff" },
                          }}
                        />
                      )}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="classStart"
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <DatePicker
                      label="Class Start"
                      {...field}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          fullWidth
                          error={!!errors.classStart}
                          helperText={errors.classStart && "Required"}
                          sx={{
                            input: { color: "#ffffff" },
                            label: { color: "#ffffff" },
                          }}
                        />
                      )}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="classEnd"
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <DatePicker
                      label="Class End"
                      {...field}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          fullWidth
                          error={!!errors.classEnd}
                          helperText={errors.classEnd && "Required"}
                          sx={{
                            input: { color: "#ffffff" },
                            label: { color: "#ffffff" },
                          }}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </LocalizationProvider>

          {/* Duration */}
          <TextField
            label="Session Duration (e.g. 4 weeks)"
            fullWidth
            margin="normal"
            {...register("duration", { required: true })}
            error={!!errors.duration}
            helperText={errors.duration && "Duration is required"}
            sx={{ input: { color: "#ffffff" }, label: { color: "#ffffff" } }}
          />

          {/* Fee */}
          <TextField
            label="Registration Fee"
            type="number"
            fullWidth
            margin="normal"
            defaultValue={0}
            {...register("fee")}
            InputProps={{ readOnly: !isAdmin }}
            sx={{ input: { color: "#ffffff" }, label: { color: "#ffffff" } }}
          />

          {/* Status */}
          <TextField
            label="Status"
            select
            defaultValue="pending"
            fullWidth
            margin="normal"
            {...register("status")}
            sx={{
              input: { color: "#ffffff" },
              label: { color: "#ffffff" },
              "& .MuiSelect-select": { color: "#ffffff" },
            }}
          >
            <MenuItem value="pending">Pending</MenuItem>
            
          </TextField>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              backgroundColor: "#be1f1f",
              color: "#fff",
              "&:hover": {
                backgroundColor: "#9e1a1a",
              },
            }}
          >
            Create Session
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default CreateStudySession;
