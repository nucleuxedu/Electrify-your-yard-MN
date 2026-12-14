import { Box, Container, Link as MuiLink, Typography } from "@mui/material";
import { EMAIL, PHONE } from "@/lib/site-constants";

export default function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: "secondary.main", py: { xs: 4, md: 6 } }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            display: "grid",
            gap: 4,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: '"Space Grotesk", "Inter", sans-serif',
                fontWeight: 700,
                fontSize: "1.125rem",
                color: "#fff",
                mb: 0.75,
              }}
            >
              Electrify Your Yard MN
            </Typography>
            <Typography sx={{ color: "#d5ded8", fontSize: "0.9375rem", mb: 0.75 }}>
              A program of the Frogtown Rondo Black Church Alliance, with the
              Multi Cultural Community Alliance.
            </Typography>
            <Typography sx={{ color: "#d5ded8", fontSize: "0.9375rem" }}>
              [FUNDING ACKNOWLEDGEMENT WORDING, TO BE AGREED WITH MPCA]
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                fontWeight: 600,
                color: "#fff",
                mb: 0.75
              }}>
              Contact
            </Typography>
            <Typography sx={{ color: "#d5ded8", fontSize: "0.9375rem", mb: 0.75 }}>
              1115 Greenbrier Street, Saint Paul, MN 55106
            </Typography>
            <Typography sx={{ color: "#d5ded8", fontSize: "0.9375rem" }}>
              {PHONE} ·{" "}
              <MuiLink href={`mailto:${EMAIL}`} sx={{
                color: "#fff"
              }}>
                {EMAIL}
              </MuiLink>
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                fontWeight: 600,
                color: "#fff",
                mb: 0.75
              }}>
              Report a concern
            </Typography>
            <Typography sx={{ color: "#d5ded8", fontSize: "0.9375rem" }}>
              To report suspected misuse of the program in confidence:
              [REPORTING LINE]
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
