import { Box } from "@mui/material";

const ITEMS = [
  "Cleaner air",
  "Quieter streets",
  "No gas, no oil",
  "75% covered",
  "Renters welcome",
  "Ends June 30, 2027",
];

function LeafIcon() {
  return (
    <Box
      component="svg"
      width={34}
      height={34}
      viewBox="0 0 48 48"
      aria-hidden
      sx={{ flexShrink: 0 }}
    >
      <path
        d="M40 8C22 8 8 16 8 30c0 6 4 10 10 10 14 0 22-12 22-32z"
        fill="#7CB342"
      />
      <path
        d="M12 38 C 20 28, 28 20, 36 13"
        stroke="#1B5E20"
        strokeWidth="2.5"
        fill="none"
      />
    </Box>
  );
}

function MarqueeRow({ ariaHidden = false }) {
  return (
    <Box sx={{ display: "flex" }} aria-hidden={ariaHidden || undefined}>
      {ITEMS.map((text, i) => {
        const filled = i % 2 === 0;
        return (
          <Box
            key={`${text}-${ariaHidden ? "dup" : "a"}`}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 3, md: 6 },
              pr: { xs: 3, md: 6 },
            }}
          >
            <Box
              component="span"
              sx={{
                fontFamily: '"Anton", Impact, sans-serif',
                textTransform: "uppercase",
                whiteSpace: "nowrap",
                lineHeight: 1,
                fontSize: { xs: 44, md: 88 },
                ...(filled
                  ? { color: "#1B5E20", WebkitTextStroke: 0 }
                  : {
                      color: "transparent",
                      WebkitTextStroke: "1.5px #0F2A4A",
                    }),
              }}
            >
              {text}
            </Box>
            <LeafIcon />
          </Box>
        );
      })}
    </Box>
  );
}

export default function Marquee() {
  return (
    <Box
      sx={{
        bgcolor: "#EBF3EA",
        overflow: "hidden",
        borderTop: "1px solid rgba(27, 94, 32, 0.15)",
        borderBottom: "1px solid rgba(27, 94, 32, 0.15)",
        py: { xs: 3, md: 4.5 },
      }}
    >
      <Box className="marquee-track">
        <MarqueeRow />
        <MarqueeRow ariaHidden />
      </Box>
    </Box>
  );
}