import { Box } from "@mui/material";
import { Car, Volume2, Wind, Wrench } from "lucide-react";
import { motion } from "motion/react";
import FadeUp, { EASE } from "@/modules/marketing/components/FadeUp";

const MotionBox = motion.create(Box);
const MotionSpan = motion.create("span");

const cardSx = {
  border: "1px solid rgba(255,255,255,0.14)",
  bgcolor: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(16px)",
  p: { xs: 3.5, md: 4.5 },
  height: "100%",
  transition: "border-color 0.5s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
  "&:hover": {
    borderColor: "#8BC34A",
    transform: "translateY(-6px)",
  },
};

function DbBar({ left, width, color, delay = 0.2 }) {
  return (
    <Box
      sx={{
        position: "relative",
        height: 14,
        bgcolor: "rgba(255,255,255,0.08)",
        borderRadius: 9999,
      }}
    >
      <MotionBox
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, ease: EASE, delay }}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left,
          width,
          background: color,
          borderRadius: 999,
          transformOrigin: "left center",
        }}
      />
    </Box>
  );
}

export default function Benefits() {
  return (
    <Box
      component="section"
      id="why"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "#0B1D33",
        color: "#fff",
        py: { xs: 10, md: 16 },
        scrollMarginTop: { xs: 10, md: 12 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: "-15% 0",
          backgroundImage: 'url("/images/lawn-mower-stock.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.16,
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(#0B1D33 0%, rgba(11,29,51,0.7) 40%, #0B1D33 100%)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "relative",
          maxWidth: 1360,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 6 },
        }}
      >
        <FadeUp>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1.5,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#8BC34A",
            }}
          >
            <Box sx={{ width: 32, height: 2, bgcolor: "currentColor" }} />
            Why electric
          </Box>
          <Box
            component="h2"
            sx={{
              fontFamily: '"Anton", Impact, sans-serif',
              textTransform: "uppercase",
              lineHeight: 0.92,
              fontWeight: 400,
              mt: 2,
              mb: 0,
              fontSize: {
                xs: "2.8rem",
                sm: "3.8rem",
                md: "5rem",
                lg: "5.6rem",
              },
            }}
          >
            Breathe easier.{" "}
            <Box component="span" sx={{ color: "#8BC34A", display: "block" }}>
              Hear the birds.
            </Box>
          </Box>
        </FadeUp>

        <Box
          sx={{
            mt: { xs: 6, md: 9 },
            display: "grid",
            gap: { xs: 2, md: 3 },
            gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr 1fr" },
          }}
        >
          <FadeUp delay={0}>
            <Box data-testid="why-cleaner-air" sx={cardSx}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  fontWeight: 700,
                  color: "#8BC34A",
                  textTransform: "uppercase",
                }}
              >
                <Wind size={16} /> Cleaner air
              </Box>
              <Box sx={{ display: "flex", alignItems: "baseline", gap: 2, mt: 2 }}>
                <Box
                  sx={{
                    fontFamily: '"Anton", Impact, sans-serif',
                    lineHeight: 0.85,
                    color: "#8BC34A",
                    fontSize: { xs: 110, md: 150 },
                  }}
                >
                  11
                </Box>
                <Box
                  sx={{
                    fontFamily: '"Anton", Impact, sans-serif',
                    textTransform: "uppercase",
                    lineHeight: 1,
                    fontSize: { xs: 26, md: 32 },
                  }}
                >
                  cars&rsquo; worth
                  <br />
                  of pollution
                </Box>
              </Box>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
                {Array.from({ length: 11 }).map((_, i) => (
                  <MotionSpan
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      ease: EASE,
                      delay: 0.15 + i * 0.05,
                    }}
                    style={{ display: "inline-flex" }}
                  >
                    <Car size={22} stroke="rgba(255,255,255,0.75)" />
                  </MotionSpan>
                ))}
              </Box>
              <Box
                sx={{
                  mt: 2,
                  color: "rgba(255,255,255,0.8)",
                  fontSize: 15.5,
                  lineHeight: 1.6,
                }}
              >
                Running a new gas push mower for an hour creates as much air pollution as
                11 cars driven for the same time, according to the U.S. EPA. Electric
                equipment has no exhaust around your home.
              </Box>
            </Box>
          </FadeUp>

          <FadeUp delay={0.1}>
            <Box data-testid="why-quieter" sx={cardSx}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  fontWeight: 700,
                  color: "#8BC34A",
                  textTransform: "uppercase",
                }}
              >
                <Volume2 size={16} /> Quieter
              </Box>
              <Box
                component="h3"
                sx={{
                  fontFamily: '"Anton", Impact, sans-serif',
                  textTransform: "uppercase",
                  lineHeight: 1,
                  mt: 2.5,
                  mb: 0,
                  fontSize: { xs: 34, md: 44 },
                }}
              >
                Up to 44 dB softer
              </Box>
              <Box sx={{ mt: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: "rgba(255,255,255,0.85)",
                    mb: 0.75,
                  }}
                >
                  <span>Gas mower</span>
                  <b>85–100 dB</b>
                </Box>
                <DbBar
                  left="64.28571428571429%"
                  width="21.428571428571427%"
                  color="#E0735A"
                  delay={0.15}
                />
              </Box>
              <Box sx={{ mt: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: "rgba(255,255,255,0.85)",
                    mb: 0.75,
                  }}
                >
                  <span>Electric mower</span>
                  <b>56–85 dB</b>
                </Box>
                <DbBar
                  left="22.857142857142858%"
                  width="41.42857142857143%"
                  color="#8BC34A"
                  delay={0.28}
                />
              </Box>
              <Box
                sx={{
                  mt: 2,
                  color: "rgba(255,255,255,0.8)",
                  fontSize: 15.5,
                  lineHeight: 1.6,
                }}
              >
                Gas mowers usually run at 85 to 100 decibels, while electric mowers range
                from 56 to 85, depending on the model.
              </Box>
            </Box>
          </FadeUp>

          <FadeUp delay={0.2}>
            <Box data-testid="why-less-upkeep" sx={cardSx}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  fontWeight: 700,
                  color: "#8BC34A",
                  textTransform: "uppercase",
                }}
              >
                <Wrench size={16} /> Less upkeep
              </Box>
              <Box
                component="h3"
                sx={{
                  fontFamily: '"Anton", Impact, sans-serif',
                  textTransform: "uppercase",
                  lineHeight: 1,
                  mt: 2.5,
                  mb: 0,
                  fontSize: { xs: 34, md: 44 },
                }}
              >
                No gas cans.
                <br />
                No oil changes.
              </Box>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 1.5,
                  mt: 3,
                }}
              >
                {[
                  ["0", "Gas to buy"],
                  ["0", "Oil to change"],
                ].map(([n, label], i) => (
                  <MotionBox
                    key={label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.1 }}
                    sx={{ border: "1px dashed rgba(255,255,255,0.3)", p: 2 }}
                  >
                    <Box
                      sx={{
                        fontFamily: '"Anton", Impact, sans-serif',
                        fontSize: 48,
                        lineHeight: 1,
                        color: "#8BC34A",
                      }}
                    >
                      {n}
                    </Box>
                    <Box
                      sx={{
                        fontSize: 13,
                        color: "rgba(255,255,255,0.8)",
                        mt: 0.5,
                      }}
                    >
                      {label}
                    </Box>
                  </MotionBox>
                ))}
              </Box>
              <Box
                sx={{
                  mt: 2,
                  color: "rgba(255,255,255,0.8)",
                  fontSize: 15.5,
                  lineHeight: 1.6,
                }}
              >
                The MPCA notes that electric equipment generally needs less maintenance than
                gas-powered equipment.
              </Box>
            </Box>
          </FadeUp>
        </Box>
      </Box>
    </Box>
  );
}
