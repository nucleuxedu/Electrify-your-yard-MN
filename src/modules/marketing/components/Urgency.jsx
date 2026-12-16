import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import PillButton from "@/modules/marketing/components/PillButton";
import FadeUp from "@/modules/marketing/components/FadeUp";

const DEADLINE = new Date("2027-06-30T23:59:59");

function useCountdown(target) {
  const [parts, setParts] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function tick() {
      const diff = Math.max(0, target.getTime() - Date.now());
      setParts({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  return parts;
}

function CountCell({ value, label, accent }) {
  return (
    <Box
      sx={{
        borderLeft: label === "days" ? "none" : "1px solid rgba(255,255,255,0.2)",
        py: { xs: 3, md: 4 },
        px: { xs: 1, md: 2.5 },
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          fontFamily: '"Anton", Impact, sans-serif',
          fontSize: { xs: 40, sm: 64, md: 92 },
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
          color: accent ? "#8BC34A" : "#fff",
        }}
      >
        {value}
      </Box>
      <Box
        sx={{
          mt: 1,
          fontSize: 12,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.75)",
        }}
      >
        {label}
      </Box>
    </Box>
  );
}

export default function Urgency() {
  const { days, hours, minutes, seconds } = useCountdown(DEADLINE);

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "#0B1D33",
        color: "#fff",
        py: { xs: 9, md: 12 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.18,
          backgroundImage: "radial-gradient(rgba(139,195,74,0.7) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "relative",
          maxWidth: 1360,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 6 },
          display: "grid",
          alignItems: "center",
          gap: { xs: 5, md: 8 },
          gridTemplateColumns: { xs: "1fr", md: "1fr 1.3fr" },
        }}
      >
        <FadeUp>
        <Box>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1.5,
              fontSize: 12,
              letterSpacing: "0.24em",
              fontWeight: 700,
              color: "#8BC34A",
            }}
          >
            <Box sx={{ position: "relative", width: 10, height: 10 }}>
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  bgcolor: "#8BC34A",
                }}
              />
              <Box
                className="pulse-dot"
                sx={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  bgcolor: "#8BC34A",
                }}
              />
            </Box>
            ACT FAST
          </Box>
          <Box
            component="h2"
            sx={{
              fontFamily: '"Anton", Impact, sans-serif',
              textTransform: "uppercase",
              fontWeight: 400,
              lineHeight: 0.95,
              mt: 2.5,
              mb: 0,
              fontSize: { xs: 46, md: 72 },
            }}
          >
            First come,{" "}
            <Box
              component="span"
              sx={{
                fontFamily: '"Kaushan Script", cursive',
                color: "#8BC34A",
                textTransform: "none",
                fontSize: "0.92em",
              }}
            >
              first served.
            </Box>
          </Box>
          <Box
            sx={{
              mt: 2.5,
              color: "rgba(255,255,255,0.82)",
              fontSize: 17,
              maxWidth: 440,
              lineHeight: 1.6,
            }}
          >
            The offer ends June 30, 2027. Apply early — before the funds run out.
          </Box>
          <Box sx={{ mt: 4 }}>
            <PillButton variant="lime" href="#signup">
              Get on the list
            </PillButton>
          </Box>
        </Box>
        </FadeUp>
        <FadeUp delay={0.15}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            borderBottom: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <CountCell value={days} label="days" accent />
          <CountCell value={hours} label="hours" />
          <CountCell value={minutes} label="minutes" />
          <CountCell value={seconds} label="seconds" />
        </Box>
        </FadeUp>
      </Box>
    </Box>
  );
}