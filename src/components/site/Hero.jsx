import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { money } from "@/lib/portal-api";

export default function Hero({ program }) {
  const percent = Number(program.grant_percent);
  const example = 400;
  const grant = (example * percent) / 100;

  return (
    <Box
      component="section"
      id="top"
      sx={{ bgcolor: "background.tint", py: { xs: 4, sm: 6, md: 9 } }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 3, md: 6 }}
          sx={{ alignItems: { xs: "stretch", md: "center" } }}
        >
          <Stack spacing={2} sx={{ flex: "999 1 460px", minWidth: 0 }}>
            <Typography
              variant="overline"
              color="primary"
              sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
            >
              For Minnesota households in Environmental Justice areas
            </Typography>
            <Typography
              variant="h1"
              sx={{
                color: "text.primary",
                fontSize: {
                  xs: "clamp(1.75rem, 8vw, 2.25rem)",
                  sm: "clamp(2.25rem, 5.2vw, 3.5rem)",
                },
              }}
            >
              {percent}% off electric lawn and snow equipment
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "1rem", sm: "1.1875rem" },
                maxWidth: 540,
                color: "text.secondary",
              }}
            >
              If your home is in a qualifying neighborhood, the program pays{" "}
              {percent}% of the price of a new electric mower, snow blower,
              trimmer or leaf blower. You pay the rest at the store.
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              useFlexGap
              sx={{ pt: 1 }}
            >
              <Button
                component="a"
                href="#register"
                variant="contained"
                size="large"
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                Register your household
              </Button>
              <Button
                component="a"
                href="#how"
                variant="outlined"
                size="large"
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                See how it works
              </Button>
            </Stack>
          </Stack>

          <Card
            sx={{ flex: "1 1 340px", minWidth: 0, width: "100%" }}
            aria-label="Example of the discount"
          >
            <CardContent
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                display: "flex",
                flexDirection: "column",
                gap: 2,
                "&:last-child": { pb: { xs: 2.5, sm: 3.5 } },
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Example: a {money(example)} electric mower
              </Typography>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 1,
                  pb: 1.75,
                  borderBottom: 1,
                  borderColor: "divider",
                }}
              >
                <Typography sx={{ color: "text.secondary", fontSize: { xs: "0.95rem", sm: "1rem" } }}>
                  The program pays
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Space Grotesk", "Inter", sans-serif',
                    fontWeight: 700,
                    fontSize: { xs: "1.75rem", sm: "2.125rem" },
                    color: "primary.main",
                    flexShrink: 0,
                  }}
                >
                  {money(grant)}
                </Typography>
              </Stack>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 1,
                }}
              >
                <Typography sx={{ color: "text.secondary", fontSize: { xs: "0.95rem", sm: "1rem" } }}>
                  You pay at the store
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Space Grotesk", "Inter", sans-serif',
                    fontWeight: 700,
                    fontSize: { xs: "1.75rem", sm: "2.125rem" },
                    color: "text.primary",
                    flexShrink: 0,
                  }}
                >
                  {money(example - grant)}
                </Typography>
              </Stack>
              <Typography variant="body2">
                Up to {program.max_items_per_address} pieces of equipment per
                home address. Prices vary by store and model.
              </Typography>
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </Box>
  );
}
