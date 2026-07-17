import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
  Typography
} from "@mui/material";

import PlayDisabledRoundedIcon from "@mui/icons-material/PlayDisabledRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

function TrailerDialog({ movie, open, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="lg"
      PaperProps={{
        sx: {
          bgcolor: "black",
          borderRadius: 2,
          overflow: "hidden",
          m: {
            xs: 1,
            sm: 2,
          },
        },
      }}
    >
      <IconButton
        onClick={onClose}
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          zIndex: 2,
          color: "#fff",
          bgcolor: "rgba(0,0,0,.45)",

          "&:hover": {
            bgcolor: "rgba(0,0,0,.7)",
          },
        }}
      >
        <CloseRoundedIcon />
      </IconButton>

      <DialogContent
        sx={{
          p: 0,
          overflow: "hidden",
          bgcolor: "#000",
        }}
      >
        {movie.trailer ? (
          <Box
            component="video"
            controls
            autoPlay
            preload="metadata"
            sx={{
              display: "block",
              width: "100%",
              height: {
                xs: "auto",
                sm: "60vh",
                md: "70vh",
                lg: "75vh",
              },
              maxHeight: "80vh",
              objectFit: "contain",
              bgcolor: "#000",
            }}
          >
            <source
              src={movie.trailer}
              type="video/mp4"
            />
          </Box>
        ) : (
          <Box
            sx={{
              height: {
                xs: 220,
                md: 350,
              },
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              textAlign: "center",
            }}
          >
            <PlayDisabledRoundedIcon
              color="primary"
              sx={{
                fontSize: {
                  xs: 60,
                  md: 80,
                },
              }}
            />

            <Typography
              variant="h6"
              fontWeight={600}
            >
              Trailer Not Available
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                maxWidth: 350,
                mx: 2,
              }}
            >
              Sorry, the trailer for this movie is currently unavailable.
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default TrailerDialog;