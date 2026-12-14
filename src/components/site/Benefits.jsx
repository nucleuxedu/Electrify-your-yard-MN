import { Box, Card, CardContent, Container, Typography } from "@mui/material";

const ITEMS = [
  {
    title: "Cleaner air at home",
    body: "[BENEFIT WORDING AND SOURCED FIGURE TO BE ADDED]",
  },
  {
    title: "Quieter to run",
    body: "[BENEFIT WORDING AND SOURCED FIGURE TO BE ADDED]",
  },
  {
    title: "Less to maintain",
    body: "[BENEFIT WORDING AND SOURCED FIGURE TO BE ADDED]",
  },
];

export default function Benefits() {
  return (
    <Box
      component="section"
      id="benefits"
      sx={{
        py: { xs: 4, sm: 6, md: 9 },
        bgcolor: "background.soft",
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
          Why electric
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "1rem", sm: "1.0625rem" },
            maxWidth: 720,
            mb: 3.5,
            color: "text.secondary",
          }}
        >
          Electric lawn and snow equipment runs without gasoline, so it produces
          no exhaust where you use it, around your home and your neighbors.
        </Typography>
        <Box
          sx={{
            display: "grid",
            gap: 2.5,
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          }}
        >
          {ITEMS.map((item) => (
            <Card key={item.title} sx={{ height: "100%" }}>
              <CardContent
                sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}
              >
                <Typography variant="h3" sx={{
                  color: "text.primary"
                }}>
                  {item.title}
                </Typography>
                <Typography sx={{
                  color: "text.secondary"
                }}>{item.body}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
