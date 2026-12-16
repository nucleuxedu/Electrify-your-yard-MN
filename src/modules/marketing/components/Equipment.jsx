import { useRef } from "react";
import { Box, IconButton } from "@mui/material";
import { ArrowLeft, ArrowRight, Ban } from "lucide-react";
import FadeUp from "@/modules/marketing/components/FadeUp";

const PRODUCTS = [
  {
    title: "Lawn mower",
    desc: "Push or self-propelled, battery or corded.",
    photo: "/images/Lawn-mowers.jpg",
    icon: "/images/icon-mower.png",
    season: "Summer",
  },
  {
    title: "String trimmer",
    desc: "Edges, fence lines and tight corners.",
    photo: "/images/string-trimmer.jpg",
    icon: "/images/icon-trimmer.png",
    season: "Summer",
  },
  {
    title: "Hedge trimmer",
    desc: "Shape shrubs and hedges without fumes.",
    photo: "/images/hedge-trimmer.jpg",
    icon: "/images/icon-hedge.png",
    season: "Spring – Fall",
  },
  {
    title: "Leaf blower",
    desc: "Clear leaves from walks and driveways.",
    photo: "/images/Leaf-blowers.jpg",
    icon: "/images/icon-blower.png",
    season: "Fall",
  },
  {
    title: "Snowblower",
    desc: "Clear the driveway on a battery charge.",
    photo: "/images/Snow-blowers.jpg",
    icon: "/images/icon-snow.png",
    season: "Winter",
  },
];

const scrollBtnSx = {
  width: 56,
  height: 56,
  border: "1.5px solid #0F2A4A",
  color: "#0F2A4A",
  transition: "background-color 0.4s, color 0.4s",
  "&:hover": {
    bgcolor: "#0F2A4A",
    color: "#8BC34A",
  },
};

function ProductCard({ product }) {
  return (
    <Box
      sx={{
        scrollSnapAlign: "start",
        flex: "0 0 auto",
        width: { xs: "82vw", sm: 380, md: 400 },
        bgcolor: "#fff",
        border: "1px solid rgba(15, 42, 74, 0.08)",
        transition:
          "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.6s",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "rgba(11, 29, 51, 0.4) 0px 30px 60px -30px",
          "& .photo": { transform: "scale(1.07)" },
          "& .icon": { transform: "rotate(-8deg) scale(1.06)" },
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          aspectRatio: "4 / 3.4",
          overflow: "hidden",
          clipPath: "polygon(0 0, 100% 0, 100% 88%, 0 100%)",
        }}
      >
        <Box
          component="img"
          className="photo"
          src={product.photo}
          alt={product.title}
          loading="lazy"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: 14,
            left: 14,
            bgcolor: "rgba(11, 29, 51, 0.8)",
            color: "#fff",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.14em",
            px: 1.4,
            py: 0.6,
            textTransform: "uppercase",
            backdropFilter: "blur(12px)",
          }}
        >
          {product.season}
        </Box>
      </Box>
      <Box sx={{ px: 3, pb: 3, pt: 1, display: "flex", gap: 2, alignItems: "center" }}>
        <Box
          component="img"
          className="icon"
          src={product.icon}
          alt=""
          sx={{
            width: 84,
            height: 84,
            mt: -5,
            bgcolor: "#fff",
            borderRadius: "50%",
            p: 0.5,
            boxShadow: "rgba(11, 29, 51, 0.4) 0px 10px 24px -12px",
            transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        <Box>
          <Box
            sx={{
              fontFamily: '"Anton", Impact, sans-serif',
              fontSize: 30,
              textTransform: "uppercase",
              lineHeight: 1,
              color: "#0F2A4A",
            }}
          >
            {product.title}
          </Box>
          <Box sx={{ fontSize: 14.5, color: "#3D4F63", mt: 0.6 }}>{product.desc}</Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function Equipment() {
  const trackRef = useRef(null);

  function scrollByDir(dir) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  }

  return (
    <Box
      component="section"
      id="equipment"
      sx={{
        position: "relative",
        bgcolor: "#EBF3EA",
        color: "#0F2A4A",
        py: { xs: 10, md: 16 },
        overflow: "hidden",
        scrollMarginTop: { xs: 10, md: 12 },
      }}
    >
      <Box sx={{ maxWidth: 1360, mx: "auto", px: { xs: 2.5, sm: 4, md: 6 } }}>
        <FadeUp>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 3,
          }}
        >
          <Box sx={{ maxWidth: 760 }}>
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
              Eligible equipment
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
                fontSize: { xs: "2.5rem", sm: "3.2rem", md: "4.2rem" },
              }}
            >
              Plug in.{" "}
              <Box component="span" sx={{ color: "#2E7D32", display: "block" }}>
                Power the seasons.
              </Box>
            </Box>
            <Box sx={{ mt: 3, color: "#3D4F63", fontSize: 16.5, lineHeight: 1.65 }}>
              Any lawn or snow equipment powered only by electricity or battery qualifies,
              with its battery and charger. The categories below are examples — other
              brands and models qualify too.
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton aria-label="Previous equipment" onClick={() => scrollByDir(-1)} sx={scrollBtnSx}>
              <ArrowLeft size={20} />
            </IconButton>
            <IconButton aria-label="Next equipment" onClick={() => scrollByDir(1)} sx={scrollBtnSx}>
              <ArrowRight size={20} />
            </IconButton>
          </Box>
        </Box>
        </FadeUp>
      </Box>

      <Box
        ref={trackRef}
        className="no-scrollbar"
        sx={{
          display: "flex",
          gap: 3,
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          pb: 3,
          pt: 1,
          mt: { xs: 5, md: 7 },
          mx: { xs: -2.5, sm: -4, md: -6 },
          px: { xs: 2.5, sm: 4, md: 6 },
          scrollPaddingLeft: { xs: 20, sm: 32, md: 48 },
        }}
      >
        {PRODUCTS.map((p) => (
          <ProductCard key={p.title} product={p} />
        ))}
        <Box
          sx={{
            scrollSnapAlign: "start",
            flex: "0 0 auto",
            width: { xs: "82vw", sm: 340 },
            bgcolor: "#0F2A4A",
            color: "#fff",
            p: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              border: "2px solid #8BC34A",
              color: "#8BC34A",
              display: "grid",
              placeItems: "center",
            }}
          >
            <Ban size={28} />
          </Box>
          <Box sx={{ mt: 4 }}>
            <Box
              sx={{
                fontFamily: '"Anton", Impact, sans-serif',
                fontSize: 40,
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              Gas &amp; hybrid{" "}
              <Box
                component="span"
                sx={{ fontFamily: '"Kaushan Script", cursive', color: "#8BC34A", fontSize: "0.85em" }}
              >
                don&rsquo;t qualify
              </Box>
            </Box>
            <Box sx={{ mt: 1.5, color: "rgba(255,255,255,0.8)", fontSize: 15 }}>
              Only equipment powered exclusively by electricity or battery is eligible.
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}