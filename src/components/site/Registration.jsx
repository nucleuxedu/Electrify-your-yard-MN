import { useState } from "react";
import {
  Box,
  MenuItem,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import {
  CalendarClock,
  Home,
  IdCard,
  Mail,
} from "lucide-react";
import PillButton from "@/components/site/PillButton";
import FadeUp from "@/components/site/FadeUp";
import { getSelectSlotProps } from "@/lib/select-menu";
import { LANGUAGES } from "@/lib/site-constants";

const REACH_OPTIONS = [
  ["phone", "Phone call"],
  ["text", "Text message"],
  ["email", "Email"],
];

const EQUIPMENT_OPTIONS = [
  "Lawn mower",
  "String trimmer",
  "Hedge trimmer",
  "Leaf blower",
  "Snowblower",
  "Other",
];

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "32px",
    bgcolor: "#fff",
  },
};

export default function Registration() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    street: "",
    city: "",
    zip: "",
    language: "en",
    reach: "phone",
    rent_own: "rent",
    equipment: [],
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function onEquipment(_, next) {
    if (!next) return;
    const list = Array.isArray(next) ? next : [next];
    if (list.length <= 2) setForm({ ...form, equipment: list });
  }

  function submit(e) {
    e.preventDefault();
    if (!form.phone.trim() && !form.email.trim()) return;
    setSubmitted(true);
  }

  return (
    <Box
      component="section"
      id="signup"
      className="grain"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "#1B5E20",
        color: "#fff",
        py: { xs: 10, md: 16 },
        scrollMarginTop: { xs: 10, md: 12 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.12,
          backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(#000, transparent 60%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1360,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 6 },
          display: "grid",
          gap: { xs: 6, md: 8 },
          gridTemplateColumns: { xs: "1fr", md: "0.95fr 1.1fr" },
        }}
      >
        <FadeUp>
        <Box>
          <Box
            sx={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              border: "3px solid #fff",
              display: "grid",
              placeItems: "center",
              color: "#fff",
            }}
          >
            <Mail size={42} strokeWidth={1.6} />
          </Box>
          <Box
            component="h2"
            sx={{
              fontFamily: '"Anton", Impact, sans-serif',
              textTransform: "uppercase",
              lineHeight: 0.92,
              fontWeight: 400,
              mt: 4,
              mb: 0,
              fontSize: { xs: "2.8rem", sm: "4rem", md: "5.2rem" },
            }}
          >
            Sign up to receive{" "}
            <Box component="span" sx={{ color: "#8BC34A", display: "block" }}>
              more info!
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mt: 4,
              fontSize: { xs: 17, md: 20 },
            }}
          >
            <Box
              sx={{
                width: 56,
                height: 56,
                flexShrink: 0,
                borderRadius: "50%",
                bgcolor: "rgba(255,255,255,0.12)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <CalendarClock size={26} />
            </Box>
            <span>
              We will open the application soon.{" "}
              <Box
                component="b"
                sx={{
                  color: "#8BC34A",
                  fontFamily: '"Kaushan Script", cursive',
                  fontWeight: 400,
                  fontSize: "1.2em",
                }}
              >
                Stay tuned!
              </Box>
            </span>
          </Box>
          <Box
            sx={{
              mt: 5,
              p: 3,
              border: "1px solid rgba(255,255,255,0.25)",
              bgcolor: "rgba(11, 29, 51, 0.25)",
            }}
          >
            <Box
              sx={{
                fontSize: 12,
                letterSpacing: "0.2em",
                fontWeight: 700,
                color: "#8BC34A",
              }}
            >
              HAVE THESE READY WHEN YOU APPLY
            </Box>
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", mt: 2, fontSize: 15.5 }}>
              <IdCard size={20} color="#8BC34A" />
              Your ID (no government ID? MCCA can confirm in person)
            </Box>
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", mt: 2, fontSize: 15.5 }}>
              <Home size={20} color="#8BC34A" />
              A proof of address
            </Box>
            <Box sx={{ mt: 2.5, fontSize: 14.5, color: "rgba(255,255,255,0.82)" }}>
              Prefer paper? Pick up a form at a partner church or organization.
            </Box>
          </Box>
        </Box>
        </FadeUp>

        <FadeUp delay={0.12}>
        <Box
          component="form"
          onSubmit={submit}
          sx={{
            bgcolor: "#EBF3EA",
            color: "#0F2A4A",
            p: { xs: 3, md: 5 },
            boxShadow: "rgba(0,0,0,0.5) 0px 40px 80px -40px",
          }}
        >
          {submitted ? (
            <Box sx={{ py: 4 }}>
              <Box
                sx={{
                  fontFamily: '"Anton", Impact, sans-serif',
                  textTransform: "uppercase",
                  fontSize: 32,
                  lineHeight: 1.1,
                }}
              >
                You&rsquo;re on the list!
              </Box>
              <Box sx={{ mt: 2, color: "#3D4F63", fontSize: 16, lineHeight: 1.6 }}>
                Thanks for your interest. We&rsquo;ll reach out when applications open.
              </Box>
            </Box>
          ) : (
            <>
              <Box
                sx={{
                  fontFamily: '"Anton", Impact, sans-serif',
                  textTransform: "uppercase",
                  fontSize: { xs: 30, md: 36 },
                  lineHeight: 1,
                }}
              >
                Interest form
              </Box>
              <Box sx={{ mt: 1, color: "#3D4F63", fontSize: 15 }}>
                Takes about 2 minutes. A phone number or email is required.
              </Box>
              <Box
                sx={{
                  mt: 3,
                  display: "grid",
                  gap: 2,
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                }}
              >
                <TextField
                  label="Full name"
                  name="full_name"
                  required
                  value={form.full_name}
                  onChange={onChange}
                  sx={{ ...fieldSx, gridColumn: { sm: "span 2" } }}
                />
                <TextField
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={onChange}
                  sx={fieldSx}
                />
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  sx={fieldSx}
                />
                <TextField
                  label="Street address"
                  name="street"
                  required
                  value={form.street}
                  onChange={onChange}
                  sx={{ ...fieldSx, gridColumn: { sm: "span 2" } }}
                />
                <TextField
                  label="City"
                  name="city"
                  required
                  value={form.city}
                  onChange={onChange}
                  sx={fieldSx}
                />
                <TextField
                  label="ZIP code"
                  name="zip"
                  required
                  value={form.zip}
                  onChange={onChange}
                  slotProps={{ htmlInput: { maxLength: 5, inputMode: "numeric" } }}
                  sx={fieldSx}
                />
                <TextField
                  select
                  label="Preferred language"
                  name="language"
                  value={form.language}
                  onChange={onChange}
                  slotProps={{ select: getSelectSlotProps() }}
                  sx={fieldSx}
                >
                  {LANGUAGES.map(([value, label]) => (
                    <MenuItem key={value} value={value}>
                      {label}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  select
                  label="Best way to reach you"
                  name="reach"
                  value={form.reach}
                  onChange={onChange}
                  slotProps={{ select: getSelectSlotProps() }}
                  sx={fieldSx}
                >
                  {REACH_OPTIONS.map(([value, label]) => (
                    <MenuItem key={value} value={value}>
                      {label}
                    </MenuItem>
                  ))}
                </TextField>
              </Box>

              <Box sx={{ mt: 3, fontWeight: 700, fontSize: 14 }}>My home</Box>
              <ToggleButtonGroup
                exclusive
                value={form.rent_own}
                onChange={(_, v) => v && setForm({ ...form, rent_own: v })}
                sx={{ mt: 1 }}
              >
                <ToggleButton value="rent">Rent my home</ToggleButton>
                <ToggleButton value="own">Own my home</ToggleButton>
              </ToggleButtonGroup>

              <Box sx={{ mt: 3, fontWeight: 700, fontSize: 14 }}>
                Equipment I&rsquo;m interested in{" "}
                <Box component="span" sx={{ fontWeight: 500, color: "#3D4F63" }}>
                  (up to 2)
                </Box>
              </Box>
              <ToggleButtonGroup
                value={form.equipment}
                onChange={onEquipment}
                sx={{ mt: 1 }}
              >
                {EQUIPMENT_OPTIONS.map((label) => (
                  <ToggleButton key={label} value={label}>
                    {label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>

              <Box sx={{ mt: 4 }}>
                <PillButton type="submit" variant="primary">
                  Count me in
                </PillButton>
              </Box>
            </>
          )}
        </Box>
        </FadeUp>
      </Box>
    </Box>
  );
}