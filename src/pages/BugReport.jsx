import { useState } from "react";

import {
  Alert,
  Button,
  Card,
  CardContent,
  Container,
  MenuItem,
  Snackbar,
  Stack,
  TextField,
  Typography
} from "@mui/material";

import BugReportRoundedIcon from "@mui/icons-material/BugReportRounded";

function BugReport() {
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 

    setOpen(true);

    setForm({
      name: "",
      email: "",
      type: "",
      description: ""
    });
  };

  return (
    <Container
      maxWidth="md"
      sx={{
        py: 6
      }}
    >
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 1,
          mb: 3,
          fontWeight: 700,
          textAlign: "center",
          fontSize: {
            xs: "1.5rem",
            sm: "2rem",
            md: "2.5rem",
          },
        }}
      >
        <BugReportRoundedIcon
          sx={{
            fontSize: {
              xs: 36,
              sm: 42,
              md: 48,
            },
          }}
        />

        Bug Report
      </Typography>

      <Card>
        <CardContent>
          <Stack
            component="form"
            spacing={3}
            onSubmit={handleSubmit}
          >
            <TextField
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              required
            />

            <TextField
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              fullWidth
              required
            />

            <TextField
              select
              label="Bug Type"
              name="type"
              value={form.type}
              onChange={handleChange}
              fullWidth
              required
            >
              <MenuItem value="UI">
                UI Issue
              </MenuItem>

              <MenuItem value="Performance">
                Performance
              </MenuItem>

              <MenuItem value="Navigation">
                Navigation
              </MenuItem>

              <MenuItem value="Other">
                Other
              </MenuItem>
            </TextField>

            <TextField
              multiline
              rows={6}
              label="Describe the issue"
              name="description"
              value={form.description}
              onChange={handleChange}
              fullWidth
              required
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
            >
              Submit Report
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
      >
        <Alert
          severity="success"
          variant="filled"
        >
          Bug report submitted successfully.
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default BugReport;