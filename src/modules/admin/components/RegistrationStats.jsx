import { Box, Card, CardContent, Skeleton, Typography } from "@mui/material";

const CARDS = [
  {
    key: "pending",
    label: "Pending review",
    color: "#E0735A",
    soft: "rgba(224, 115, 90, 0.12)",
  },
  {
    key: "approved",
    label: "Approved",
    color: "#1B5E20",
    soft: "rgba(27, 94, 32, 0.1)",
  },
  {
    key: "rejected",
    label: "Rejected",
    color: "#B71C1C",
    soft: "rgba(183, 28, 28, 0.08)",
  },
];

export default function RegistrationStats({ stats, loading }) {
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
                {stats[card.key]}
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
                        ((stats[card.key] || 0) / Math.max(stats.total, 1)) *
                          100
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
