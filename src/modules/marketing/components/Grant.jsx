import { Box } from "@mui/material";
import { Download } from "lucide-react";
import { motion } from "motion/react";
import SectionLabel from "@/modules/marketing/components/SectionLabel";
import FadeUp, { EASE } from "@/modules/marketing/components/FadeUp";

const MotionBox = motion.create(Box);

const TIMELINE = [
  {
    when: "July 2025",
    text: "$1 million from the legislative environmental fund is allocated to a pilot program.",
  },
  {
    when: "MPCA",
    text: "The Minnesota Pollution Control Agency selects FRBCA to manage the grant.",
  },
  {
    when: "June 30, 2027",
    text: "One-time appropriation — funds are available until this date.",
  },
];

export default function Grant() {
  return (
    <Box
      component="section"
      id="grant"
      sx={{
        position: "relative",
        color: "#0F2A4A",
        py: { xs: 10, md: 16 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1360,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 6 },
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.25fr 1fr" },
            gap: { xs: 8, md: 10 },
          }}
        >
          <Box>
            <FadeUp>
              <SectionLabel>Announcing</SectionLabel>
              <Box
                component="h2"
                sx={{
                  m: "24px 0 0",
                  fontFamily: '"Anton", Impact, sans-serif',
                  textTransform: "uppercase",
                  lineHeight: 0.92,
                  letterSpacing: "0.005em",
                  fontWeight: 400,
                  color: "#0F2A4A",
                  fontSize: {
                    xs: "2.8rem",
                    sm: "3.8rem",
                    md: "5rem",
                    lg: "5.6rem",
                  },
                }}
              >
                <Box component="span" sx={{ display: "block" }}>
                  Minnesota&apos;s
                </Box>
                <Box component="span" sx={{ display: "block", color: "#2E7D32" }}>
                  Electric Landscaping
                </Box>
                <Box component="span" sx={{ display: "block" }}>
                  Grant Program
                </Box>
              </Box>
            </FadeUp>

            <FadeUp delay={0.15}>
              <Box
                sx={{
                  mt: 5,
                  lineHeight: 1.7,
                  color: "#3D4F63",
                  maxWidth: 640,
                  fontSize: { xs: 16, md: 18 },
                  "& p": { m: "0 0 20px" },
                }}
              >
                <p>
                  Back in July 2025, $1 million from the legislative environmental fund was
                  allocated to establish a pilot program providing financial assistance to
                  eligible applicants for the purchase of landscaping and snow removal equipment
                  powered exclusively by electricity.
                </p>
                <p>
                  It is part of Minnesota&apos;s ongoing efforts to reduce air pollution and
                  enhance environmental quality — particularly in communities disproportionately
                  affected by environmental hazards.
                </p>
              </Box>
            </FadeUp>

            <Box sx={{ mt: 5, borderTop: "1px solid rgba(15, 42, 74, 0.14)" }}>
              {TIMELINE.map((row, i) => (
                <FadeUp key={row.when} delay={i * 0.1}>
                  <Box
                    sx={{
                      display: "grid",
                      py: 2.5,
                      borderBottom: "1px solid rgba(15, 42, 74, 0.14)",
                      transition:
                        "padding-left 0.5s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.4s",
                      gridTemplateColumns: { xs: "1fr", sm: "180px 1fr" },
                      gap: { xs: 0.5, sm: 3 },
                      "&:hover": {
                        pl: 2,
                        bgcolor: "#EBF3EA",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        fontFamily: '"Anton", Impact, sans-serif',
                        fontSize: 24,
                        color: "#2E7D32",
                        textTransform: "uppercase",
                      }}
                    >
                      {row.when}
                    </Box>
                    <Box sx={{ fontSize: 16, color: "#0F2A4A", alignSelf: "center" }}>
                      {row.text}
                    </Box>
                  </Box>
                </FadeUp>
              ))}
            </Box>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <FadeUp delay={0.1}>
            <Box
              sx={{
                bgcolor: "#1B5E20",
                color: "#fff",
                position: "relative",
                overflow: "hidden",
                p: { xs: 4, md: 5 },
              }}
            >
              <Box
                sx={{
                  fontSize: 12,
                  letterSpacing: "0.22em",
                  fontWeight: 700,
                  color: "#8BC34A",
                }}
              >
                LEGISLATIVE ENVIRONMENTAL FUND
              </Box>
              <MotionBox
                component="span"
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1, ease: EASE, delay: 0.15 }}
                sx={{
                  display: "block",
                  fontFamily: '"Anton", Impact, sans-serif',
                  lineHeight: 1,
                  mt: 1.5,
                  fontSize: { xs: 56, md: 84 },
                }}
              >
                $1,000,000
              </MotionBox>
              <Box sx={{ mt: 1.5, color: "rgba(255,255,255,0.85)", fontSize: 15 }}>
                for residents of Environmental Justice areas across Minnesota.
              </Box>
              <Box
                sx={{
                  position: "absolute",
                  right: -40,
                  bottom: -40,
                  width: 160,
                  height: 160,
                  borderRadius: "50%",
                  border: "22px solid #8BC34A",
                  opacity: 0.35,
                }}
              />
            </Box>
            </FadeUp>

            <FadeUp delay={0.2}>
            <Box
              component="a"
              href="/images/flyer.png"
              download
              target="_blank"
              rel="noreferrer"
              sx={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: 3,
                alignItems: "center",
                p: 2,
                bgcolor: "#fff",
                border: "1px solid rgba(15, 42, 74, 0.1)",
                transition:
                  "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 24px 50px -24px rgba(11, 29, 51, 0.35)",
                  "& img": {
                    transform: "rotate(0deg) scale(1.04)",
                  },
                },
              }}
            >
              <Box
                component="img"
                src="/images/flyer.png"
                alt="Electric Landscaping Grant flyer"
                sx={{
                  width: 120,
                  height: 155,
                  objectFit: "cover",
                  transform: "rotate(-5deg)",
                  transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                  boxShadow: "0 10px 24px -10px rgba(0,0,0,0.4)",
                }}
              />
              <Box>
                <Box
                  sx={{
                    fontFamily: '"Kaushan Script", cursive',
                    fontSize: 24,
                    color: "#2E7D32",
                  }}
                >
                  Share the word
                </Box>
                <Box sx={{ fontWeight: 700, fontSize: 18, mt: 0.5 }}>
                  Open the printable flyer
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mt: 1,
                    fontSize: 14,
                    color: "#3D4F63",
                  }}
                >
                  <Download size={16} strokeWidth={2} />
                  PNG · post it at church or work
                </Box>
              </Box>
            </Box>
            </FadeUp>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}