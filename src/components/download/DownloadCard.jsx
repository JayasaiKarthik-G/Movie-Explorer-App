import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Snackbar,
  Typography
} from "@mui/material";

import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";

function DownloadCard({ movie }) {
  const [seconds, setSeconds] = useState(30);
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (seconds === 0) {
      setEnabled(true);
      return;
    }

    const timer = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  const handleDownload = () => {
    setOpen(true);

    const link = document.createElement("a");
    link.href = movie.download;
    link.download = `${movie.title}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Card
        sx={{
          maxWidth: 500,
          mx: "auto",
          mt: 8,
          py: 4,
          borderRadius: 2,
          bgcolor: "#2C2E30"
        }}
      >
        <CardContent>

          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{fontSize: {xs: "1.2rem", md: "2rem"}}}
          >
            Download Movie
          </Typography>

          <Typography
            align="center"
            color="grey.400"
            sx={{mb: 3, fontSize: {xs: "1rem", md: "1.2rem"}}}
          >
            {movie.title}
          </Typography>

          <Box sx={{textAlign: "center"}}>

            <Button
              variant="contained"
              color="success"
              size="large"
              disabled={!enabled}
              startIcon={<DownloadRoundedIcon />}
              onClick={handleDownload}
              sx={{
                fontSize: {xs: "0.85rem", md: "1rem"},
                bgcolor: "primary.main",
                color: "#fff",

                "&:hover": {
                  bgcolor: "primary.dark",
                },

                "&.Mui-disabled": {
                  bgcolor: "primary.main",
                  opacity: 0.5,
                  color: "#fff",
                },
              }}
            >
              {enabled
                ? "Download Now"
                : `Please Wait ${seconds}s`}
            </Button>

          </Box>

        </CardContent>
      </Card>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
      >
        <Alert severity="success">
          Download Started
        </Alert>
      </Snackbar>
    </>
  );
}

export default DownloadCard;