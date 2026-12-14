import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Typography,
} from "@mui/material";
import useLoaded from "@/hooks/useLoaded";
import { SITE_BRANDS, SITE_MODELS } from "@/lib/site-equipment";

export default function Equipment() {
  const brands = useLoaded("public/brands/", SITE_BRANDS);
  const models = useLoaded("public/models/", SITE_MODELS);

  const brandList = brands.data?.length ? brands.data : SITE_BRANDS;
  const modelList = models.data?.length ? models.data : SITE_MODELS;

  const groups = [];
  for (const model of modelList) {
    let group = groups.find((g) => g.category === model.category);
    if (!group) {
      group = {
        category: model.category,
        label: model.category_label || model.category,
        models: [],
      };
      groups.push(group);
    }
    group.models.push(model);
  }

  return (
    <Box
      component="section"
      id="equipment"
      sx={{
        py: { xs: 4, sm: 6, md: 9 },
        scrollMarginTop: { xs: 8, md: 9 },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Typography variant="h2" sx={{ color: "text.primary", mb: 2 }}>
          Eligible equipment
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "1rem", sm: "1.0625rem" },
            maxWidth: 720,
            mb: 3.5,
            color: "text.secondary",
          }}
        >
          Any lawn or snow equipment powered only by electricity or battery
          qualifies, with its battery and charger. Gas and hybrid equipment do
          not. The brands and models below are examples, not recommendations, and
          other brands qualify too.
        </Typography>

        {brandList.length > 0 && (
          <>
            <Typography
              variant="h3"
              sx={{ color: "text.primary", mt: 4.5, mb: 2 }}
            >
              Brands our retailers carry
            </Typography>
            <Box
              component="ul"
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1.5,
                listStyle: "none",
                m: 0,
                p: 0,
              }}
            >
              {brandList.map((brand) => (
                <Box
                  component="li"
                  key={brand.id}
                  sx={{
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 999,
                    px: 2.25,
                    py: 1,
                    fontWeight: 600,
                    bgcolor: "background.paper",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {brand.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={brand.logo} alt={brand.name} height={28} />
                  ) : (
                    <span>{brand.name}</span>
                  )}
                </Box>
              ))}
            </Box>
          </>
        )}

        {groups.map((group) => (
          <Box key={group.category}>
            <Typography
              variant="h3"
              sx={{ color: "text.primary", mt: 4.5, mb: 2 }}
            >
              {group.label}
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
              {group.models.map((model) => (
                <Card key={model.id} component="article" sx={{ height: "100%" }}>
                  <CardContent
                    sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}
                  >
                    {model.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <Box
                        component="img"
                        src={model.photo}
                        alt={`${model.brand} ${model.name}`}
                        sx={{
                          width: "100%",
                          aspectRatio: "4 / 3",
                          objectFit: "cover",
                          borderRadius: 1.25,
                          bgcolor: "background.soft",
                        }}
                      />
                    ) : (
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: "100%",
                          aspectRatio: "4 / 3",
                          borderRadius: 1.25,
                          bgcolor: "background.soft",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "text.muted",
                          fontSize: "0.875rem",
                        }}
                      >
                        Photo coming soon
                      </Box>
                    )}
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {model.brand}
                    </Typography>
                    <Typography variant="h4" sx={{ color: "text.primary" }}>
                      {model.name}
                    </Typography>
                    {model.model_number && (
                      <Typography variant="body2">
                        Model {model.model_number}
                      </Typography>
                    )}
                    {model.description && (
                      <Typography sx={{ color: "text.secondary" }}>
                        {model.description}
                      </Typography>
                    )}
                    {model.is_kit && (
                      <Chip
                        label="Battery and charger included"
                        size="small"
                        sx={{
                          alignSelf: "flex-start",
                          bgcolor: "background.tint",
                          color: "primary.dark",
                          fontWeight: 600,
                        }}
                      />
                    )}
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        ))}
      </Container>
    </Box>
  );
}
