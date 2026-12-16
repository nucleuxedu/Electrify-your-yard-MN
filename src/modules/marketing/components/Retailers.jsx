import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Link as MuiLink,
  Typography,
} from "@mui/material";
import useLoaded from "@/shared/hooks/useLoaded";
import {
  PORTAL_PATH,
  PORTAL_REGISTER_PATH,
  SITE_RETAILERS,
} from "@/modules/marketing/data/constants";

export default function Retailers() {
  const retailers = useLoaded("public/retailers/", SITE_RETAILERS);
  const storeList = retailers.data?.length ? retailers.data : SITE_RETAILERS;

  return (
    <Box
      component="section"
      id="retailers"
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
          Participating retailers
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "1rem", sm: "1.0625rem" },
            maxWidth: 720,
            mb: 3.5,
            color: "text.secondary",
          }}
        >
          Coupon codes are accepted only at these stores, and purchases are made
          in person. Online purchases do not qualify.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gap: 2.5,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "repeat(3, 1fr)",
            },
          }}
        >
          {storeList.map((store) => (
            <Card key={store.id} component="article" sx={{ height: "100%" }}>
              <CardContent
                sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}
              >
                <Typography
                  variant="h3"
                  sx={{
                    color: "text.primary",
                  }}
                >
                  {store.name}
                </Typography>
                <Typography
                  sx={{
                    color: "text.secondary",
                  }}
                >
                  {store.address_line1}
                  <br />
                  {store.city}, {store.state} {store.zip_code}
                </Typography>
                {store.hours && (
                  <Typography variant="body2">{store.hours}</Typography>
                )}
                {store.phone && (
                  <Typography variant="body2">{store.phone}</Typography>
                )}
                {store.website && (
                  <MuiLink
                    href={store.website}
                    target="_blank"
                    rel="noreferrer"
                    variant="body2"
                  >
                    Store website
                  </MuiLink>
                )}
              </CardContent>
            </Card>
          ))}

          <Card
            component="article"
            sx={{
              height: "100%",
              bgcolor: "secondary.main",
              borderColor: "secondary.main",
            }}
          >
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.25,
                alignItems: "flex-start",
              }}
            >
              <Typography variant="h3" sx={{
                color: "#fff"
              }}>
                Are you a retailer?
              </Typography>
              <Typography sx={{ color: "#d5ded8" }}>
                Participating stores log in to check a coupon code and record a
                sale.
              </Typography>
              <Button
                component={Link}
                href={PORTAL_PATH}
                variant="contained"
                sx={{
                  mt: 1,
                  bgcolor: "#fff",
                  color: "text.primary",
                  "&:hover": { bgcolor: "background.tint" },
                }}
              >
                Retailer login
              </Button>
              <MuiLink
                component={Link}
                href={PORTAL_REGISTER_PATH}
                sx={{ color: "#d5ded8", mt: 0.5 }}
              >
                Register your store
              </MuiLink>
            </CardContent>
          </Card>
        </Box>

        {!retailers.loading && storeList.length === 0 && (
          <Box
            sx={{
              mt: 3,
              p: 2.5,
              border: "1px dashed #9db0a4",
              borderRadius: 2,
              color: "text.muted",
            }}
          >
            Participating stores will be listed here as they enroll.
          </Box>
        )}
      </Container>
    </Box>
  );
}
