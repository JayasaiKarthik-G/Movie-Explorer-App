import { useState } from "react";

import {
  Alert,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  IconButton,
  Snackbar,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { Link } from "react-router-dom";

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [open, setOpen] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      return;
    }

    setOpen(true);

    setForm({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: {
          xs: 4,
          md: 6
        }
      }}
    >

      {/* ================= HERO ================= */}
      <Box
        sx={{
          mb: 6,
          borderRadius: 3,
          p: {
            xs: 4,
            md: 6
          },
          textAlign: "center",
          background:
            "linear-gradient(135deg,#1E1E1E,#2C2E30)",
          border: "1px solid rgba(255,255,255,.08)"
        }}
      >
        <Typography
          variant="h2"
          fontWeight={700}
          color="primary"
          sx={{
            fontSize: {
              xs: "2.5rem",
              sm: "3rem",
              md: "3.5rem"
            } 
          }}
        >
          Contact Us
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            maxWidth: 700,
            mx: "auto",
            mt: 2,
            mb: 1,
            fontSize: {
              xs: 18,
              md: 20
            }
          }}
        >
          Have a question, suggestion, feature request,
          or bug report?
        </Typography>
        <Typography>
          We'd love to hear from you.
          Feel free to reach out using any of the
          contact methods below.
        </Typography>
      </Box>

      {/* ================= CONTENT ================= */}
      <Grid
        container
        spacing={4}
      >
        {/* ================= LEFT SIDE ================= */}
        <Grid
          size={{
            xs: 12,
            sm: 5,
            md: 5
          }}
        >
          <Stack spacing={3}>
            <Card
              sx={{
                borderRadius: 2,
                background:
                  "linear-gradient(135deg,#323232,#262626)",
                border: "1px solid rgba(255,255,255,.08)",
                transition: ".3s",
                "&:hover": {
                  transform: "translateY(-6px)"
                }
              }}
            >
              <CardContent>

                <Stack
                  direction="row"
                  spacing={2}
                  sx={{alignItems: "center"}}
                >
                  <EmailRoundedIcon
                    color="primary"
                    sx={{ fontSize: 32}}
                  />

                  <Box>
                    <Typography
                      variant="h6"
                      fontWeight={600}
                    >
                      Email
                    </Typography>

                    <Typography 
                      color="text.secondary"
                    >
                      support@movieexplorer.com
                    </Typography>
                  </Box>

                </Stack>

              </CardContent>
            </Card>

            <Card
              sx={{
                borderRadius: 2,
                background:
                  "linear-gradient(135deg,#323232,#262626)",
                border: "1px solid rgba(255,255,255,.08)",
                transition: ".3s",
                "&:hover": {
                  transform: "translateY(-6px)"
                }
              }}
            >
              <CardContent>

                <Stack
                  direction="row"
                  spacing={2}
                  sx={{alignItems: "center"}}
                >
                  <PhoneRoundedIcon
                    color="primary"
                    sx={{ fontSize: 32 }}
                  />

                  <Box>

                    <Typography
                      variant="h6"
                      fontWeight={600}
                    >
                      Phone
                    </Typography>

                    <Typography color="text.secondary">
                      +91 XXXXX XXXXX
                    </Typography>

                  </Box>

                </Stack>

              </CardContent>
            </Card>

            <Card
              sx={{
                borderRadius: 2,
                background:
                  "linear-gradient(135deg,#323232,#262626)",
                border: "1px solid rgba(255,255,255,.08)",
                transition: ".3s",
                "&:hover": {
                  transform: "translateY(-6px)"
                }
              }}
            >
              <CardContent>

                <Stack
                  direction="row"
                  spacing={2}
                  sx={{alignItems: "center"}}
                >
                  <PublicRoundedIcon
                    color="primary"
                    sx={{ fontSize: 32 }}
                  />

                  <Box>

                    <Typography
                      variant="h6"
                      fontWeight={600}
                    >
                      Website
                    </Typography>

                    <Typography color="text.secondary">
                      www.movieexplorer.com
                    </Typography>

                  </Box>

                </Stack>

              </CardContent>
            </Card>

            <Card
              sx={{
                borderRadius: 2,
                background:
                  "linear-gradient(135deg,#323232,#262626)",
                border: "1px solid rgba(255,255,255,.08)",
                transition: ".3s",
                "&:hover": {
                  transform: "translateY(-6px)"
                }
              }}
            >
              <CardContent>

                <Stack
                  direction="row"
                  spacing={2}
                  sx={{alignItems: "center"}}
                >
                  <LocationOnRoundedIcon
                    color="primary"
                    sx={{ fontSize: 32 }}
                  />

                  <Box>

                    <Typography
                      variant="h6"
                      fontWeight={600}
                    >
                      Location
                    </Typography>

                    <Typography color="text.secondary">
                      Hyderabad, Telangana, India
                    </Typography>

                  </Box>

                </Stack>

              </CardContent>
            </Card>

            <Card
              sx={{
                borderRadius: 2,
                background:
                  "linear-gradient(135deg,#323232,#262626)",
                border: "1px solid rgba(255,255,255,.08)"
              }}
            >
              <CardContent>

                <Typography
                  variant="h6"
                  fontWeight={600}
                  sx={{mb: 2}}
                >
                  Follow Us
                </Typography>

                <Stack
                  direction="row"
                  spacing={2}
                >
                  <IconButton
                    component={Link}
                    to="/not-found"
                    color="primary"
                    sx={{
                      bgcolor: "rgba(255,255,255,.05)",
                      "&:hover": {
                        bgcolor: "primary.main",
                        color: "#fff"
                      }
                    }}
                  >
                    <GitHubIcon />
                  </IconButton>

                  <IconButton
                    component={Link}
                    to="/not-found"
                    color="primary"
                    sx={{
                      bgcolor: "rgba(255,255,255,.05)",
                      "&:hover": {
                        bgcolor: "primary.main",
                        color: "#fff",
                      },
                    }}
                  >
                    <LinkedInIcon />
                  </IconButton>

                  <IconButton
                    component={Link}
                    to="/not-found"
                    color="primary"
                    sx={{
                      bgcolor: "rgba(255,255,255,.05)",
                      "&:hover": {
                        bgcolor: "primary.main",
                        color: "#fff"
                      }
                    }}
                  >
                    <FacebookIcon />
                  </IconButton>

                  <IconButton
                    component={Link}
                    to="/not-found"
                    color="primary"
                    sx={{
                      bgcolor: "rgba(255,255,255,.05)",
                      "&:hover": {
                        bgcolor: "primary.main",
                        color: "#fff"
                      }
                    }}
                  >
                    <InstagramIcon />
                  </IconButton>

                  <IconButton
                    component={Link}
                    to="/not-found"
                    color="primary"
                    sx={{
                      bgcolor: "rgba(255,255,255,.05)",
                      "&:hover": {
                        bgcolor: "primary.main",
                        color: "#fff"
                      }
                    }}
                  >
                    <XIcon />
                  </IconButton>

                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        {/* ================= RIGHT SIDE ================= */}
        <Grid
          size={{
            xs: 12,
            sm: 7,
            md: 7
          }}
        >
          <Card
            sx={{
              borderRadius: 3,
              background:
                "linear-gradient(135deg,#323232,#262626)",
              border: "1px solid rgba(255,255,255,.08)"
            }}
          >
            <CardContent
              sx={{
                p: {
                  xs: 3,
                  md: 5
                }
              }}
            >
              <Typography
                variant="h4"
                fontWeight={700}
                gutterBottom
              >
                Send a Message
              </Typography>

              <Typography
                color="text.secondary"
                sx={{mb: 2}}
              >
                Fill out the form below and we'll get back
                to you as soon as possible.
              </Typography>

              <Stack
                component="form"
                spacing={2}
                onSubmit={handleSubmit}
              >
                <TextField
                  fullWidth
                  required
                  name="name"
                  label="Full Name"
                  value={form.name}
                  onChange={handleChange}
                />

                <TextField
                  fullWidth
                  required
                  name="email"
                  type="email"
                  label="Email Address"
                  value={form.email}
                  onChange={handleChange}
                />

                <TextField
                  fullWidth
                  name="subject"
                  label="Subject"
                />

                <TextField
                  fullWidth
                  required
                  multiline
                  rows={6}
                  name="message"
                  label="Your Message"
                  value={form.message}
                  onChange={handleChange}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  sx={{
                    height: 50,
                    borderRadius: 1,
                    fontSize: 16,
                    fontWeight: 700
                  }}
                >
                  Send Message
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

      {/* ================= FAQ ================= */}
      <Box sx={{mt: 6}}>

        <Typography
          variant="h4"
          textAlign="center"
          fontWeight={700}
          sx={{
            mb: 3,
            fontSize:{
              xs: "1.5rem",
              md: "2rem"  
            }
          }}
        >
          Frequently Asked Questions
        </Typography>

        <Accordion
          sx={{
            mb: 2,
            borderRadius: "12px !important"
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreRoundedIcon />}
          >
            <Typography fontWeight={600}>
              Is this a movie streaming website?
            </Typography>
          </AccordionSummary>

          <AccordionDetails>
            <Typography color="text.secondary">
              No. This project is created only for learning
              React, Redux Toolkit and Material UI. It does
              not host or distribute copyrighted content.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion
          sx={{
            mb: 2,
            borderRadius: "12px !important"
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreRoundedIcon />}
          >
            <Typography fontWeight={600}>
              Can I report bugs or suggest features?
            </Typography>
          </AccordionSummary>

          <AccordionDetails>
            <Typography color="text.secondary">
              Yes. Use the contact form above to submit
              bug reports, feature requests or feedback.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion
          sx={{
            mb: 2,
            borderRadius: "12px !important"
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreRoundedIcon />}
          >
            <Typography fontWeight={600}>
              Is this project open source?
            </Typography>
          </AccordionSummary>

          <AccordionDetails>
            <Typography color="text.secondary">
              Yes. It is intended as a portfolio project
              demonstrating React, Redux Toolkit and
              Material UI development skills.
            </Typography>
          </AccordionDetails>
        </Accordion>

      </Box>

      {/* ================= SUCCESS MESSAGE ================= */}
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={() => setOpen(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center"
        }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setOpen(false)}
          sx={{
            width: "100%"
          }}
        >
          Thank you! Your message has been sent successfully.
        </Alert>
      </Snackbar>

    </Container>
  );
}

export default Contact;