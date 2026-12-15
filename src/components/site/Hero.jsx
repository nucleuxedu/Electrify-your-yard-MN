import { useId } from "react";
import { Box } from "@mui/material";
import { HandCoins, Zap } from "lucide-react";
import PillButton from "@/components/site/PillButton";

const STATS = [
  { value: "$1M", label: "state fund for the pilot" },
  { value: "75%", label: "of the price paid by the grant" },
  { value: "06.30.27", label: "last day funds are available" },
];

export default function Hero() {
  const circleId = useId().replace(/:/g, "");

  return (
    <Box
      component="section"
      id="top"
      className="grain"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "#F6F9F1",
        pt: { xs: 14, md: 17 },
        pb: { xs: 8, md: 12 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          right: "-10%",
          top: "-20%",
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: "radial-gradient(circle, #EBF3EA 0%, transparent 65%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          maxWidth: 1360,
          mx: "auto",
          position: "relative",
          zIndex: 2,
          display: "grid",
          alignItems: "center",
          px: { xs: 2.5, sm: 4, md: 6 },
          gridTemplateColumns: { xs: "1fr", md: "1.15fr 1fr" },
          gap: { xs: 7, md: 6 },
        }}
      >
        <Box>
          <Box
            sx={{
              fontFamily: '"Kaushan Script", cursive',
              color: "#0F2A4A",
              transform: "rotate(-4deg)",
              transformOrigin: "left center",
              mb: 1,
              ml: 0.5,
              fontSize: { xs: 30, md: 44 },
            }}
          >
            Sign up for the
          </Box>

          <Box
            component="h1"
            sx={{
              m: 0,
              fontFamily: '"Anton", Impact, sans-serif',
              textTransform: "uppercase",
              lineHeight: 0.92,
              letterSpacing: "0.005em",
              fontWeight: 400,
              fontSize: {
                xs: "3.4rem",
                sm: "5.2rem",
                md: "clamp(4.4rem, 7.6vw, 8.4rem)",
              },
            }}
          >
            <Box component="span" sx={{ display: "block", color: "#4E8A21" }}>
              Electric
            </Box>
            <Box component="span" sx={{ display: "block", color: "#1B5E20" }}>
              Landscaping
            </Box>
            <Box component="span" sx={{ display: "block", color: "#0F2A4A" }}>
              Grant.
            </Box>
          </Box>

          <Box sx={{ mt: 2.5, height: 10, width: { xs: 220, md: 340 } }}>
            <Box
              component="svg"
              viewBox="0 0 340 10"
              width="100%"
              height="10"
              preserveAspectRatio="none"
            >
              <path
                d="M2 7 C 90 1, 220 1, 338 5"
                stroke="#7CB342"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 2.5,
              alignItems: "flex-start",
              mt: 4,
              maxWidth: 560,
            }}
          >
            <Box
              sx={{
                flexShrink: 0,
                width: 64,
                height: 64,
                borderRadius: "50%",
                bgcolor: "#2E7D32",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                boxShadow: "0 0 0 6px #EBF3EA",
              }}
            >
              <HandCoins size={30} strokeWidth={2} />
            </Box>
            <Box
              sx={{
                lineHeight: 1.55,
                color: "#0F2A4A",
                fontSize: { xs: 16, md: 19 },
              }}
            >
              Get a new electric lawnmower or snowblower for{" "}
              <Box component="b" sx={{ color: "#2E7D32" }}>
                75% off
              </Box>{" "}
              with grant money —{" "}
              <Box
                component="span"
                sx={{
                  bgcolor: "#8BC34A",
                  color: "#0B1D33",
                  px: 1,
                  borderRadius: 2,
                  fontWeight: 700,
                }}
              >
                up to $750
              </Box>{" "}
              for Minnesota residents buying electric or battery-powered lawn and snow equipment.
            </Box>
          </Box>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 4.5 }}>
            <PillButton href="#signup" variant="primary">
              Sign up for updates
            </PillButton>
            <PillButton href="#how" variant="outline">
              How it works
            </PillButton>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              borderTop: "1px solid rgba(15, 42, 74, 0.15)",
              maxWidth: 600,
              mt: { xs: 6, md: 8 },
            }}
          >
            {STATS.map((stat, i) => (
              <Box
                key={stat.value}
                sx={{
                  pt: 2,
                  pr: 1.5,
                  pl: i === 0 ? 0 : 1.5,
                  borderLeft: i === 0 ? "none" : "1px solid rgba(15, 42, 74, 0.15)",
                }}
              >
                <Box
                  sx={{
                    fontFamily: '"Anton", Impact, sans-serif',
                    color: "#0F2A4A",
                    fontSize: { xs: 24, md: 34 },
                  }}
                >
                  {stat.value}
                </Box>
                <Box sx={{ fontSize: 12.5, color: "#3D4F63", lineHeight: 1.35, mt: 0.5 }}>
                  {stat.label}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            position: "relative",
            perspective: "1400px",
            height: { xs: 430, sm: 540, md: "min(76vh, 700px)" },
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              transformStyle: "preserve-3d",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                left: 0,
                top: 0,
                width: "64%",
                height: "100%",
                overflow: "hidden",
                bgcolor: "#0B1D33",
                clipPath: "polygon(0% 0%, 100% 0%, 84% 100%, 0% 100%)",
              }}
            >
              <Box
                component="img"
                src="/images/winter-street.jpg"
                alt="Winter street scene in Minnesota"
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(transparent 55%, rgba(11, 29, 51, 0.75))",
                }}
              />
            </Box>

            <Box
              sx={{
                position: "absolute",
                right: 0,
                top: "3%",
                width: "47%",
                height: "47%",
                transform: "translateZ(60px)",
                overflow: "hidden",
                boxShadow: "0 30px 60px -30px rgba(11, 29, 51, 0.5)",
                clipPath: "polygon(16% 0%, 100% 0%, 100% 100%, 0% 100%)",
                "&:hover img": { transform: "scale(1.08)" },
              }}
            >
              <Box
                component="img"
                src="/images/leaf-blower.jpg"
                alt="Battery leaf blower on autumn leaves"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </Box>

            <Box
              sx={{
                position: "absolute",
                right: 0,
                bottom: 0,
                width: "47%",
                height: "48%",
                transform: "translateZ(90px)",
                overflow: "hidden",
                boxShadow: "0 30px 60px -30px rgba(11, 29, 51, 0.5)",
                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 18% 100%)",
                "&:hover img": { transform: "scale(1.08)" },
              }}
            >
              <Box
                component="img"
                src="/images/snowblower.jpg"
                alt="Electric snowblower clearing a Minnesota driveway"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </Box>

            <Box
              sx={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                mixBlendMode: "soft-light",
                transform: "translateZ(100px)",
                background:
                  "radial-gradient(380px at 3% 56%, rgba(255,255,255,0.28), transparent 62%)",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                transform: "translateZ(140px)",
                zIndex: 5,
                left: { xs: "-3%", md: "-9%" },
                top: { xs: "4%", md: "7%" },
                width: { xs: 112, md: 150 },
                height: { xs: 112, md: 150 },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  bgcolor: "#8BC34A",
                  boxShadow: "0 20px 40px -12px rgba(27, 94, 32, 0.55)",
                }}
              />
              <Box
                component="svg"
                className="spin"
                viewBox="0 0 200 200"
                sx={{ position: "absolute", inset: 0 }}
              >
                <defs>
                  <path
                    id={circleId}
                    d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
                  />
                </defs>
                <text
                  fill="#0B1D33"
                  style={{
                    fontFamily: '"Anton", Impact, sans-serif',
                    fontSize: 19,
                    letterSpacing: "2.2px",
                  }}
                >
                  <textPath
                    href={`#${circleId}`}
                    textLength="462"
                    lengthAdjust="spacing"
                  >
                    75% OFF • UP TO $750 • GO ELECTRIC •{" "}
                  </textPath>
                </text>
              </Box>
              <Box
                sx={{
                  position: "absolute",
                  inset: "32%",
                  borderRadius: "50%",
                  bgcolor: "#0B1D33",
                  color: "#8BC34A",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Zap size={24} fill="#8BC34A" strokeWidth={2} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}