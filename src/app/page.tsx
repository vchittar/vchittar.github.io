import * as React from "react";
import { Typography, Divider, Box } from "@mui/material";

export default function Home() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      height="100vh"
    >
      <Typography
        variant="h6"
        noWrap
        component="a"
        color="#00ff00"
        sx={{
          fontFamily: "monospace",
          fontWeight: 700,
          letterSpacing: ".3rem",
          color: "white",
          textDecoration: "none",
        }}
      >
        welcome to my page
      </Typography>
      <Divider
        sx={{
          width: "50%", // Adjust the width of the divider as needed
          borderColor: "white",
          marginTop: 2, // Adjust the margin top as needed
        }}
      />
    </Box>
  );
}
