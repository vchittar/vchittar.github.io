import Paper from "@mui/material/Paper";
import Container from "@mui/material/Container";
import Link from '@mui/material/Link';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function Footer() {
    const iconStyle = {
        marginRight: '16px', // Adjust the margin-right to space out the icons
    };

    return (
        <Paper
            sx={{
                marginTop: "calc(10% + 60px)",
                width: "100%",
                position: "fixed",
                bottom: 0,
            }}
            className="footer"
            component="footer"
            square
            variant="outlined"
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        flexGrow: 1,
                        justifyContent: "center",
                        display: "flex",
                        my: 1,
                    }}
                >
                    <div>
                        <Link href="https://www.linkedin.com/in/vishnuchittari" underline="none" target="_blank" rel="noopener noreferrer">
                            <LinkedInIcon style={iconStyle} />
                        </Link>
                        <Link href="https://www.github.com/vchittar" underline="none" target="_blank" rel="noopener noreferrer">
                            <GitHubIcon style={iconStyle} />
                        </Link>
                        <Typography variant="caption" color="white">
                            Copyright ©2024
                        </Typography>
                    </div>
                </Box>

                <Box
                    sx={{
                        flexGrow: 1,
                        justifyContent: "center",
                        display: "flex",
                        mb: 2,
                    }}
                >
                </Box>
            </Container>
        </Paper>
    );
}
