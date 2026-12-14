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
      sx={{ bgcolor: "background.tint", py: { xs: 6, md: 9 } }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={6}
          sx={{
            alignItems: "center"
          }}
        >
          <Stack spacing={2.5} sx={{ flex: "999 1 460px", minWidth: 0 }}>
            <Typography variant="overline" color="primary">
              For Minnesota households in Environmental Justice areas
            </Typography>
            <Typography variant="h1" sx={{
              color: "text.primary"
            }}>
              {percent}% off electric lawn and snow equipment
            </Typography>
            <Typography
              sx={{ fontSize: "1.1875rem", maxWidth: 540, color: "text.secondary" }}
            >
              If your home is in a qualifying neighborhood, the program pays{" "}
              {percent}% of the price of a new electric mower, snow blower,
              trimmer or leaf blower. You pay the rest at the store.
            </Typography>
            <Stack
              direction="row"
              spacing={1.5}
              useFlexGap
              sx={{
                flexWrap: "wrap",
                pt: 1
              }}>
              <Button
                component="a"
                href="#register"
                variant="contained"
                size="large"
              >
                Register your household
              </Button>
              <Button
                component="a"
                href="#how"
                variant="outlined"
                size="large"
              >
                See how it works
              </Button>
            </Stack>
          </Stack>

          <Card
            sx={{ flex: "1 1 340px", minWidth: 0, width: "100%" }}
            aria-label="Example of the discount"
          >
            <CardContent sx={{ p: 3.5, display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography variant="body2" sx={{
                fontWeight: 600
              }}>
                Example: a {money(example)} electric mower
              </Typography>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  pb: 1.75,
                  borderBottom: 1,
                  borderColor: "divider"
                }}>
                <Typography sx={{
                  color: "text.secondary"
                }}>The program pays</Typography>
                <Typography
                  sx={{
                    fontFamily: '"Space Grotesk", "Inter", sans-serif',
                    fontWeight: 700,
                    fontSize: "2.125rem",
                    color: "primary.main",
                  }}
                >
                  {money(grant)}
                </Typography>
              </Stack>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "baseline"
                }}>
                <Typography sx={{
                  color: "text.secondary"
                }}>You pay at the store</Typography>
                <Typography
                  sx={{
                    fontFamily: '"Space Grotesk", "Inter", sans-serif',
                    fontWeight: 700,
                    fontSize: "2.125rem",
                    color: "text.primary",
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
