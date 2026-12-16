import { useRef } from "react";
import { Box } from "@mui/material";
import {
  ClipboardList,
  MapPinCheck,
  ShoppingBag,
  Ticket,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { STEPS } from "@/modules/marketing/data/constants";
import FadeUp from "@/modules/marketing/components/FadeUp";

const ICONS = [ClipboardList, MapPinCheck, Ticket, ShoppingBag];
const sectionPad = { xs: 2.5, sm: 4, md: 6 };
const MotionBox = motion.create(Box);

export default function HowItWorks() {
  const stepsRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ["start 0.75", "end 0.4"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Box
      component="section"
      id="how"
      sx={{
        py: { xs: 8, md: 12 },
        scrollMarginTop: { xs: 10, md: 12 },
        bgcolor: "#F6F9F1",
      }}
    >
      <Box
        sx={{
          maxWidth: 1360,
          mx: "auto",
          px: sectionPad,
          display: "grid",
          gap: { xs: 5, md: 10 },
          gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.3fr" },
        }}
      >
        <FadeUp>
          <Box
            sx={{
              alignSelf: "start",
              position: { md: "sticky" },
              top: { md: 120 },
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.5,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#2E7D32",
              }}
            >
              <Box sx={{ width: 32, height: 2, bgcolor: "currentColor" }} />
              How it works
            </Box>
            <Box
              component="h2"
              sx={{
                fontFamily: '"Anton", Impact, sans-serif',
                textTransform: "uppercase",
                lineHeight: 0.92,
                fontWeight: 400,
                color: "#0F2A4A",
                mt: 2,
                mb: 0,
                fontSize: { xs: "2.5rem", sm: "3.2rem", md: "4.5rem" },
              }}
            >
              Four steps{" "}
              <Box component="span" sx={{ color: "#2E7D32", display: "block" }}>
                to a quieter
              </Box>
              yard.
            </Box>
            <Box
              sx={{
                mt: 4,
                p: 3,
                bgcolor: "#EBF3EA",
                borderLeft: "4px solid #7CB342",
                color: "#0F2A4A",
                fontSize: 15.5,
                lineHeight: 1.6,
                maxWidth: 440,
              }}
            >
              FRBCA checks each application, issues vouchers, works with participating
              retail stores, and makes sure every grant dollar goes to an eligible
              resident for approved equipment.
            </Box>
          </Box>
        </FadeUp>

        <Box
          ref={stepsRef}
          sx={{ position: "relative", pl: { xs: 2.5, md: 5 } }}
        >
          <Box
            sx={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: 3,
              bgcolor: "#EBF3EA",
            }}
          />
          <MotionBox
            style={{ scaleY }}
            sx={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: 3,
              bgcolor: "#7CB342",
              transformOrigin: "top",
            }}
          />
          {STEPS.map(([title, body], index) => {
            const Icon = ICONS[index];
            const num = String(index + 1).padStart(2, "0");
            return (
              <FadeUp key={title} delay={index * 0.08} y={36}>
                <Box
                  className="step-row"
                  data-testid={`how-step-${index + 1}`}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "64px 1fr", md: "110px 1fr" },
                    gap: { xs: 2, md: 4 },
                    py: { xs: 4, md: 5 },
                    borderBottom: "1px solid rgba(15, 42, 74, 0.12)",
                    "&:hover .num": {
                      color: "#2E7D32",
                      transform: "translateX(6px)",
                    },
                    "&:hover .ico": {
                      bgcolor: "#8BC34A",
                      color: "#0B1D33",
                      transform: "rotate(-10deg)",
                    },
                  }}
                >
                  <Box
                    className="num"
                    sx={{
                      fontFamily: '"Anton", Impact, sans-serif',
                      lineHeight: 0.85,
                      color: "transparent",
                      WebkitTextStroke: "1.5px #0F2A4A",
                      fontSize: { xs: 52, md: 88 },
                      transition:
                        "color 0.5s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {num}
                  </Box>
                  <Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Box
                        className="ico"
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: "50%",
                          bgcolor: "#EBF3EA",
                          color: "#2E7D32",
                          display: "grid",
                          placeItems: "center",
                          transition:
                            "background-color 0.4s, color 0.4s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      >
                        <Icon size={22} strokeWidth={2} />
                      </Box>
                      <Box
                        component="h3"
                        sx={{
                          fontFamily: '"Anton", Impact, sans-serif',
                          textTransform: "uppercase",
                          fontWeight: 400,
                          m: 0,
                          lineHeight: 1,
                          fontSize: { xs: 28, md: 38 },
                          color: "#0F2A4A",
                        }}
                      >
                        {title}
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        mt: 2,
                        color: "#3D4F63",
                        lineHeight: 1.65,
                        maxWidth: 560,
                        fontSize: { xs: 15.5, md: 17 },
                      }}
                    >
                      {body}
                    </Box>
                  </Box>
                </Box>
              </FadeUp>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
