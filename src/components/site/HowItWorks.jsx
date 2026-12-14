import { Box, Card, CardContent, Container, Typography } from "@mui/material";
import { STEPS } from "@/lib/site-constants";

export default function HowItWorks() {
  return (
    <Box
      component="section"
      id="how"
      sx={{
        py: { xs: 4, sm: 6, md: 9 },
        scrollMarginTop: { xs: 8, md: 9 },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Typography
          variant="h2"
          sx={{
            color: "text.primary",
            mb: 2,
          }}
        >
          How it works
        </Typography>
        <Box
          component="ol"
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,
            display: "grid",
            gap: 2.5,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "repeat(4, 1fr)",
            },
          }}
        >
          {STEPS.map(([title, text], index) => (
            <Card key={title} component="li" sx={{ height: "100%" }}>
              <CardContent
                sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Space Grotesk", "Inter", sans-serif',
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    color: "primary.main",
                  }}
                >
                  Step {index + 1}
                </Typography>
                <Typography variant="h3" sx={{
                  color: "text.primary"
                }}>
                  {title}
                </Typography>
                <Typography sx={{
                  color: "text.secondary"
                }}>{text}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
