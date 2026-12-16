import { Box } from "@mui/material";
import {
  Camera,
  Church,
  ClipboardPen,
  GraduationCap,
  IdCard,
} from "lucide-react";
import FadeUp from "@/modules/marketing/components/FadeUp";

const PARTNER_ROWS = [
  {
    Icon: GraduationCap,
    title: "Trains community ambassadors",
    body: "who share the language, culture and life experience of the residents they serve.",
  },
  {
    Icon: Church,
    title: "Hosts application help sessions",
    body: "at churches and community organizations — often alongside food distributions or community meals people already attend.",
  },
  {
    Icon: ClipboardPen,
    title: "Fills out the application with you",
    body: "one on one, in about 15 minutes, with no screen or email needed.",
  },
  {
    Icon: IdCard,
    title: "Confirms your identity in person",
    body: "if you don’t have a government ID.",
  },
  {
    Icon: Camera,
    title: "Follows up after your purchase",
    body: "by home visit or photo, so the program can show the equipment is in use.",
  },
];

const TAGS = [
  "Direct services",
  "Substance & violence prevention",
  "Emergency food & shelter support",
];

export default function Partners() {
  return (
    <Box
      component="section"
      id="partners"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "#F6F9F1",
        scrollMarginTop: { xs: 10, md: 12 },
      }}
    >
      <Box sx={{ maxWidth: 1360, mx: "auto", px: { xs: 2.5, sm: 4, md: 6 } }}>
        <Box
          sx={{
            display: "grid",
            alignItems: "center",
            gap: { xs: 6, md: 10 },
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          }}
        >
          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              clipPath: "polygon(0 0, 100% 6%, 100% 100%, 0 94%)",
              height: { xs: 320, md: 520 },
              "& img": {
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
              },
              "&:hover img": { transform: "scale(1.06)" },
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/stpaul-aerial.jpg"
              alt="Aerial view of Saint Paul, Minnesota"
              loading="lazy"
            />
            <Box
              sx={{
                position: "absolute",
                left: 20,
                bottom: 40,
                bgcolor: "#fff",
                p: 1.2,
                display: "flex",
                gap: 1.2,
                alignItems: "center",
                boxShadow: "rgba(0,0,0,0.5) 0px 20px 40px -20px",
              }}
            >
              <Box
                component="img"
                src="/images/logo-frbca.png"
                alt="Frogtown/Rondo Black Church Alliance logo"
                sx={{ width: 56, height: 70, objectFit: "contain" }}
              />
              <Box
                sx={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: "#0F2A4A",
                  lineHeight: 1.3,
                  pr: 1,
                }}
              >
                Frogtown &amp; Rondo
                <br />
                Saint Paul, MN
              </Box>
            </Box>
          </Box>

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
              About FRBCA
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
                fontSize: { xs: "2.6rem", md: "4.2rem" },
              }}
            >
              Trust that turns{" "}
              <Box component="span" sx={{ color: "#2E7D32", display: "block" }}>
                into real help.
              </Box>
            </Box>
            <Box sx={{ mt: 3, color: "#3D4F63", fontSize: 16.5, lineHeight: 1.7 }}>
              The Frogtown/Rondo Black Church Alliance brings together 12 congregations in
              St. Paul&rsquo;s Frogtown and Rondo neighborhoods. Since 2015, FRBCA has turned
              the trust that churches hold in their communities into practical help for
              residents. The MPCA selected FRBCA to manage this grant and collaborate with
              environmental justice communities to allocate funds.
            </Box>
            <Box sx={{ display: "flex", gap: 4, mt: 4 }}>
              {[
                ["12", "congregations"],
                ["2015", "serving since"],
              ].map(([n, label]) => (
                <Box key={label}>
                  <Box
                    sx={{
                      fontFamily: '"Anton", Impact, sans-serif',
                      fontSize: 56,
                      lineHeight: 1,
                      color: "#0F2A4A",
                    }}
                  >
                    {n}
                  </Box>
                  <Box sx={{ fontSize: 13, color: "#3D4F63" }}>{label}</Box>
                </Box>
              ))}
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
              {TAGS.map((tag) => (
                <Box
                  key={tag}
                  sx={{
                    px: 1.6,
                    py: 0.8,
                    borderRadius: 9999,
                    border: "1px solid #2E7D32",
                    color: "#1B5E20",
                    fontSize: 13.5,
                    fontWeight: 600,
                    transition: "background-color 0.3s, color 0.3s",
                    "&:hover": { bgcolor: "#2E7D32", color: "#fff" },
                  }}
                >
                  {tag}
                </Box>
              ))}
            </Box>
          </Box>
          </FadeUp>
        </Box>

        <Box
          sx={{
            mt: { xs: 10, md: 16 },
            display: "grid",
            gap: { xs: 6, md: 10 },
            gridTemplateColumns: { xs: "1fr", md: "1fr 1.15fr" },
          }}
        >
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                component="img"
                src="/images/logo-ama.png"
                alt="Asian Media Access logo"
                sx={{ width: 52, height: 72, objectFit: "contain", mixBlendMode: "multiply" }}
              />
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
                Our partners · MCCA
              </Box>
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
                fontSize: { xs: "2.6rem", md: "4.2rem" },
              }}
            >
              Someone you{" "}
              <Box component="span" sx={{ color: "#2E7D32", display: "block" }}>
                already trust.
              </Box>
            </Box>
            <Box sx={{ mt: 3, color: "#3D4F63", fontSize: 16.5, lineHeight: 1.7 }}>
              Many families in these neighborhoods speak a language other than English,
              don&rsquo;t use computers, or may not trust public programs. A flyer can tell
              people the program exists — but it takes someone they already trust to bring
              them through the door. That is the role of the Multi Cultural Community
              Alliance, a network of community-based organizations coordinated by Asian Media
              Access.
            </Box>
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 8% 100%)",
                mt: 4,
                height: { xs: 240, md: 300 },
                "& img": {
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
                },
                "&:hover img": { transform: "scale(1.06)" },
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/community.jpg"
                alt="Community ambassador helping a resident with a paper application"
                loading="lazy"
              />
            </Box>
          </Box>

          <Box sx={{ borderTop: "1px solid rgba(15, 42, 74, 0.14)" }}>
            {PARTNER_ROWS.map(({ Icon, title, body }) => (
              <Box
                key={title}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "56px 1fr",
                  gap: 2.5,
                  py: 3.5,
                  borderBottom: "1px solid rgba(15, 42, 74, 0.14)",
                  transition: "padding-left 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                  "&:hover": {
                    pl: 1.5,
                    "& .ri": {
                      bgcolor: "#1B5E20",
                      color: "#8BC34A",
                    },
                  },
                }}
              >
                <Box
                  className="ri"
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    bgcolor: "#EBF3EA",
                    color: "#2E7D32",
                    display: "grid",
                    placeItems: "center",
                    transition: "background-color 0.4s, color 0.4s",
                  }}
                >
                  <Icon size={24} strokeWidth={2} />
                </Box>
                <Box>
                  <Box
                    sx={{
                      fontFamily: '"Anton", Impact, sans-serif',
                      textTransform: "uppercase",
                      lineHeight: 1.05,
                      fontSize: { xs: 24, md: 28 },
                      color: "#0F2A4A",
                    }}
                  >
                    {title}
                  </Box>
                  <Box sx={{ color: "#3D4F63", mt: 0.8, fontSize: 15.5, lineHeight: 1.55 }}>
                    {body}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}