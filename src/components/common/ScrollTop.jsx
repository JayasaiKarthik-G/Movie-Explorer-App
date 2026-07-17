import {
  Fab,
  Zoom
} from "@mui/material";

import KeyboardArrowUpRoundedIcon
from "@mui/icons-material/KeyboardArrowUpRounded";

import {
  useEffect,
  useState
} from "react";

function ScrollTop() {

  const [show, setShow] =
    useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setShow(window.scrollY > 300);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  return (
    <Zoom in={show}>
      <Fab
        color="primary"
        sx={{
          position: "fixed",
          bottom: 25,
          right: 25
        }}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth"
          })
        }
      >
        <KeyboardArrowUpRoundedIcon />
      </Fab>
    </Zoom>
  );
}

export default ScrollTop;