import { Box, Card, CardContent, Skeleton, Typography } from "@mui/material";

const CARDS = [
  {
    key: "needs_review",
    label: "Needs review",
    color: "#E0735A",
    soft: "rgba(224, 115, 90, 0.12)",
  },
  {
    key: "eligible",
    label: "Eligible",
    color: "#1565C0",
    soft: "rgba(21, 101, 192, 0.1)",
  },
  {
    key: "not_eligible",
    label: "Not eligible",
    color: "#616161",
    soft: "rgba(97, 97, 97, 0.12)",
  },
];

export default function RegistrationStats({ stats, loading }) {
  const total =
    (stats?.needs_review || 0) +
    (stats?.eligible || 0) +
    (stats?.not_eligible || 0);

  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(3, 1fr)",
        },
      }}
    >
      {CARDS.map((card) => (
        <Card
          key={card.key}
          sx={{
            border: 1,
            borderColor: "divider",
            bgcolor: "#fff",
          }}
        >
          <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "text.muted",
              }}
            >
              {card.label}
            </Typography>
            {loading ? (
              <Skeleton
                variant="rounded"
                width={72}
                height={42}
                sx={{ mt: 1.5 }}
              />
            ) : (
              <Typography
                sx={{
                  mt: 1.25,
                  fontFamily: '"Anton", Impact, sans-serif',
                  fontSize: { xs: "2.4rem", sm: "2.75rem" },
                  lineHeight: 0.95,
                  color: card.color,
                }}
              >
                {stats?.[card.key] ?? 0}
              </Typography>
            )}
            <Box
              sx={{
                mt: 1.5,
                height: 6,
                borderRadius: 999,
                bgcolor: card.soft,
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  width: loading
                    ? "35%"
                    : `${Math.min(
                        100,
                        ((stats?.[card.key] || 0) / Math.max(total, 1)) * 100
                      )}%`,
                  height: "100%",
                  bgcolor: card.color,
                }}
              />
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
