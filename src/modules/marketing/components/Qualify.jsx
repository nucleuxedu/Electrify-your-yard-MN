import { useState } from "react";
import { Box, Slider } from "@mui/material";
import {
  BatteryCharging,
  Home,
  KeyRound,
  MapPin,
} from "lucide-react";
import PillButton from "@/modules/marketing/components/PillButton";
import FadeUp from "@/modules/marketing/components/FadeUp";

const EJ_MAP_URL =
  "https://www.pca.state.mn.us/air/minnesota-environmental-justice-areas";

const cardLift = {
  position: "relative",
  overflow: "hidden",
  height: "100%",
  transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.6s",
  "&:hover": {
    transform: "translateY(-6px)",
    boxShadow: "0 30px 60px -30px rgba(11, 29, 51, 0.4)",
  },
};

function grantAmount(price) {
  return Math.min(Math.round(price * 0.75), 750);
}

function formatMoney(n) {
  return `$${n.toLocaleString("en-US")}`;
}

export default function Qualify() {
  const [price, setPrice] = useState(600);
  const grant = grantAmount(price);
  const youPay = price - grant;
  const grantWidth = `${(grant / price) * 100}%`;

  return (
    <Box
      component="section"
      id="qualify"
      sx={{
        position: "relative",
        color: "#0F2A4A",
        pt: { xs: 4, md: 6 },
        pb: { xs: 10, md: 16 },
      }}
    >
      <Box sx={{ maxWidth: 1360, mx: "auto", px: { xs: 2.5, sm: 4, md: 6 } }}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 3,
            mb: { xs: 5, md: 8 },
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
                fontWeight: 700,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#2E7D32",
              }}
            >
              <Box sx={{ width: 32, height: 2, bgcolor: "currentColor" }} />
              Who qualifies
            </Box>
            <Box
              component="h2"
              sx={{
                m: "24px 0 0",
                fontFamily: '"Anton", Impact, sans-serif',
                textTransform: "uppercase",
                lineHeight: 0.92,
                fontSize: { xs: "2.8rem", sm: "3.8rem", md: "5rem", lg: "5.6rem" },
              }}
            >
              <Box component="span" sx={{ display: "block" }}>
                Made for your
              </Box>
              <Box component="span" sx={{ display: "block", color: "#2E7D32" }}>
                neighborhood.
              </Box>
            </Box>
          </Box>
          <Box sx={{ maxWidth: 380, color: "#3D4F63", fontSize: 16, lineHeight: 1.6 }}>
            No income documents are needed. If your home sits in an Environmental Justice Area,
            you can sign up.
          </Box>
          </FadeUp>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(12, 1fr)" },
            gap: { xs: 2, md: 3 },
          }}
        >
          {/* EJ area card */}
          <Box sx={{ gridColumn: { md: "span 7" }, gridRow: { md: "span 2" } }}>
            <Box
              sx={{
                ...cardLift,
                bgcolor: "#fff",
                border: "1px solid rgba(15, 42, 74, 0.08)",
                display: "flex",
                flexDirection: "column",
                p: { xs: 3.5, md: 4.5 },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box>
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 1,
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#2E7D32",
                      mb: 2,
                    }}
                  >
                    <MapPin size={16} strokeWidth={2} />
                    01 · Where you live
                  </Box>
                  <Box
                    component="h3"
                    sx={{
                      m: 0,
                      fontFamily: '"Anton", Impact, sans-serif',
                      textTransform: "uppercase",
                      lineHeight: 0.98,
                      fontSize: { xs: 32, md: 40 },
                    }}
                  >
                    You live in an{" "}
                    <Box component="span" sx={{ color: "#2E7D32" }}>
                      Environmental Justice Area
                    </Box>
                  </Box>
                </Box>
                <Box
                  component="img"
                  src="/images/ej-badge.png"
                  alt="Environmental justice community badge"
                  sx={{
                    width: { xs: 70, md: 96 },
                    height: { xs: 70, md: 96 },
                    borderRadius: "50%",
                    flexShrink: 0,
                    mixBlendMode: "multiply",
                  }}
                />
              </Box>
              <Box
                sx={{
                  mt: 2,
                  color: "#3D4F63",
                  fontSize: 16,
                  lineHeight: 1.6,
                  maxWidth: 520,
                }}
              >
                Anywhere in Minnesota. Eligible neighborhoods are found across the state — in
                cities, small towns and tribal communities, with priority for the Twin Cities
                seven-county metro area.
              </Box>
              <Box
                component="img"
                src="/images/mn-illustration.png"
                alt="Minnesota family with electric yard equipment"
                sx={{
                  width: "100%",
                  mt: "auto",
                  pt: 3,
                  objectFit: "contain",
                  transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
                  "&:hover": { transform: "scale(1.03)" },
                }}
              />
              <Box sx={{ mt: 2 }}>
                <PillButton
                  variant="outline"
                  href={EJ_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check your address
                </PillButton>
              </Box>
            </Box>
          </Box>

          {/* Residential */}
          <Box sx={{ gridColumn: { md: "span 5" } }}>
            <Box
              sx={{
                ...cardLift,
                bgcolor: "#EBF3EA",
                p: { xs: 3.5, md: 4.5 },
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  bgcolor: "#2E7D32",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  mb: 3,
                }}
              >
                <Home size={26} strokeWidth={2} />
              </Box>
              <Box
                component="h3"
                sx={{
                  m: 0,
                  fontFamily: '"Anton", Impact, sans-serif',
                  textTransform: "uppercase",
                  lineHeight: 0.98,
                  fontSize: { xs: 32, md: 40 },
                }}
              >
                For your home,
                <br />
                not a business
              </Box>
              <Box sx={{ mt: 1.5, color: "#3D4F63", fontSize: 15.5 }}>
                The equipment must be for residential use.
              </Box>
            </Box>
          </Box>

          {/* Renters */}
          <Box sx={{ gridColumn: { md: "span 5" } }}>
            <Box
              sx={{
                ...cardLift,
                bgcolor: "#0F2A4A",
                color: "#fff",
                p: { xs: 3.5, md: 4.5 },
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  bgcolor: "#8BC34A",
                  color: "#0B1D33",
                  display: "grid",
                  placeItems: "center",
                  mb: 3,
                }}
              >
                <KeyRound size={26} strokeWidth={2} />
              </Box>
              <Box
                component="h3"
                sx={{
                  m: 0,
                  fontFamily: '"Anton", Impact, sans-serif',
                  textTransform: "uppercase",
                  lineHeight: 0.98,
                  fontSize: { xs: 32, md: 40 },
                }}
              >
                Renters{" "}
                <Box component="span" sx={{ color: "#8BC34A" }}>
                  &amp;
                </Box>{" "}
                homeowners
              </Box>
              <Box sx={{ mt: 1.5, color: "rgba(255,255,255,0.8)", fontSize: 15.5 }}>
                Both can apply — you don&apos;t need to own your home.
              </Box>
            </Box>
          </Box>

          {/* 2 pieces */}
          <Box sx={{ gridColumn: { md: "span 4" } }}>
            <Box
              sx={{
                ...cardLift,
                bgcolor: "#8BC34A",
                color: "#0B1D33",
                p: { xs: 3.5, md: 4.5 },
              }}
            >
              <Box
                sx={{
                  fontFamily: '"Anton", Impact, sans-serif',
                  lineHeight: 0.8,
                  fontSize: { xs: 130, md: 170 },
                }}
              >
                2
              </Box>
              <Box
                component="h3"
                sx={{
                  m: "16px 0 0",
                  fontFamily: '"Anton", Impact, sans-serif',
                  textTransform: "uppercase",
                  lineHeight: 0.98,
                  fontSize: { xs: 28, md: 32 },
                }}
              >
                pieces per home address
              </Box>
              <Box sx={{ mt: 1.5, fontSize: 14.5, lineHeight: 1.55 }}>
                The limit is per address, not per person. All households at the same address
                share it — including every unit in a duplex or apartment building.
              </Box>
            </Box>
          </Box>

          {/* Calculator */}
          <Box sx={{ gridColumn: { md: "span 8" } }}>
            <Box
              sx={{
                ...cardLift,
                bgcolor: "#fff",
                border: "1px solid rgba(15, 42, 74, 0.08)",
                p: { xs: 3.5, md: 4.5 },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box>
                  <Box sx={{ fontSize: 13, fontWeight: 700, color: "#2E7D32" }}>
                    What you get
                  </Box>
                  <Box
                    component="h3"
                    sx={{
                      m: "8px 0 0",
                      fontFamily: '"Anton", Impact, sans-serif',
                      textTransform: "uppercase",
                      lineHeight: 0.98,
                      fontSize: { xs: 32, md: 40 },
                    }}
                  >
                    The grant pays 75%.{" "}
                    <Box component="span" sx={{ color: "#2E7D32" }}>
                      You pay 25%.
                    </Box>
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#0F2A4A",
                    bgcolor: "#EBF3EA",
                    px: 1.5,
                    py: 0.8,
                    borderRadius: 9999,
                    height: "fit-content",
                  }}
                >
                  <BatteryCharging size={16} stroke="#2E7D32" strokeWidth={2} />
                  Battery &amp; charger included
                </Box>
              </Box>

              <Box
                sx={{
                  mt: 4,
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 14,
                  color: "#3D4F63",
                }}
              >
                <span>Equipment price</span>
                <Box component="b" sx={{ color: "#0F2A4A", fontSize: 16 }}>
                  {formatMoney(price)}
                </Box>
              </Box>

              <Slider
                aria-label="Equipment price"
                value={price}
                min={100}
                max={1500}
                step={25}
                onChange={(_, v) => setPrice(v)}
                sx={{
                  color: "#2E7D32",
                  height: 8,
                  py: 1.5,
                  "& .MuiSlider-thumb": {
                    width: 26,
                    height: 26,
                    bgcolor: "#8BC34A",
                    border: "4px solid #1B5E20",
                    "&:hover, &.Mui-focusVisible": {
                      boxShadow: "0 0 0 10px rgba(139, 195, 74, 0.25)",
                    },
                  },
                  "& .MuiSlider-rail": {
                    bgcolor: "#EBF3EA",
                    opacity: 1,
                  },
                }}
              />

              <Box
                sx={{
                  mt: 2,
                  height: 64,
                  display: "flex",
                  overflow: "hidden",
                  borderRadius: 4,
                }}
              >
                <Box
                  sx={{
                    bgcolor: "#1B5E20",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    pl: 2,
                    whiteSpace: "nowrap",
                    width: grantWidth,
                    minWidth: 0,
                    transition: "width 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <Box
                    sx={{ fontFamily: '"Anton", Impact, sans-serif', fontSize: 26 }}
                  >
                    {formatMoney(grant)}
                  </Box>
                  <Box
                    sx={{
                      fontSize: 12,
                      ml: 1,
                      display: { xs: "none", sm: "block" },
                    }}
                  >
                    grant
                  </Box>
                </Box>
                <Box
                  sx={{
                    flex: "1 1 0%",
                    bgcolor: "#8BC34A",
                    color: "#0B1D33",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    pr: 2,
                    gap: 1,
                    minWidth: 90,
                  }}
                >
                  <Box sx={{ fontSize: 12 }}>you pay</Box>
                  <Box sx={{ fontFamily: '"Anton", Impact, sans-serif', fontSize: 26 }}>
                    {formatMoney(youPay)}
                  </Box>
                </Box>
              </Box>

              <Box
                sx={{
                  mt: 2.5,
                  fontSize: 14,
                  color: "#3D4F63",
                  lineHeight: 1.55,
                }}
              >
                Estimate before sales tax, using the flyer&apos;s &quot;up to $750&quot; amount.
                Up to two pieces of electric lawn or snow equipment per address; the battery
                and charger must be part of the same purchase.
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}