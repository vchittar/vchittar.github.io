import "../../../../global.css";
import { AppBar } from "@mui/material";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

import Container from "@mui/material/Container";
import AdbIcon from "@mui/icons-material/Adb";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import AppPaths from "../../contants/paths";

export default function Header() {
  return (
    <nav>
      <AppBar position="static">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
            {AppPaths.main.map((page) => {
              return (
                <Typography
                key={page.name}
                  variant="h6"
                  noWrap
                  component="a"
                  href={page.path}
                  sx={{
                    mr: 2,
                    display: { xs: "none", md: "flex" },
                    fontFamily: "monospace",
                    fontWeight: 700,
                    letterSpacing: ".3rem",
                    color: "inherit",
                    textDecoration: "none",
                  }}
                >
                  {page.name}
                </Typography>
              );
            })}
          </Toolbar>
        </Container>
      </AppBar>
    </nav>
  );
}
