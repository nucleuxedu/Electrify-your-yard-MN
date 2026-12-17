import { useState } from "react";
import {
  Box,
  MenuItem,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { Home, IdCard, Mail } from "lucide-react";
import PillButton from "@/modules/marketing/components/PillButton";
import FadeUp from "@/modules/marketing/components/FadeUp";
import { submitRegistration } from "@/modules/marketing/api/registration";
import { getSelectSlotProps } from "@/shared/lib/select-menu";
import { LANGUAGES } from "@/modules/marketing/data/constants";
import { useSnackbar } from "@/shared/components/SnackbarAlert";

const REACH_OPTIONS = [
  ["phone", "Phone call"],
  ["text", "Text message"],
  ["email", "Email"],
];

const EQUIPMENT_OPTIONS = [
  ["mower", "Lawn mower"],
  ["string_trimmer", "String trimmer"],
  ["hedge_trimmer", "Hedge trimmer"],
  ["leaf_blower", "Leaf blower"],
  ["snow_blower", "Snowblower"],
  ["other", "Other"],
];

const EMPTY = {
  first_name: "",
  last_name: "",
  address_line1: "",
  address_line2: "",
  city: "",
  state: "MN",
  zip_code: "",
  phone: "",
  email: "",
  preferred_language: "en",
  home_type: "rent",
  interested_equipment: [],
  contact_method: "phone",
  website: "",
};

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "32px",
    bgcolor: "#fff",
  },
};

function fieldText(fields, key) {
  const value = fields?.[key];
  if (!value) return "";
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === "string" ? item : [].concat(item).join(" ")))
      .join(" ");
  }
  return String(value);
}

function digits(value) {
  return value.replace(/\D/g, "");
}

function toPayload(form) {
  return {
    first_name: form.first_name.trim(),
    last_name: form.last_name.trim(),
    address_line1: form.address_line1.trim(),
    address_line2: form.address_line2.trim(),
    city: form.city.trim(),
    state: form.state.trim() || "MN",
    zip_code: form.zip_code.trim(),
    phone: digits(form.phone),
    email: form.email.trim(),
    preferred_language: form.preferred_language,
    home_type: form.home_type,
    interested_equipment: form.interested_equipment,
    contact_method: form.contact_method,
    website: form.website.trim(),
  };
}

export default function Registration() {
  const { showSnackbar } = useSnackbar();
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fields, setFields] = useState({});
  const [form, setForm] = useState(EMPTY);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function fieldProps(name) {
    return {
      name,
      value: form[name],
      onChange,
      error: Boolean(fields[name]),
      helperText: fieldText(fields, name),
    };
  }

  function onEquipment(_, next) {
    if (!next) return;
    const list = Array.isArray(next) ? next : [next];
    if (list.length <= 2) setForm({ ...form, interested_equipment: list });
  }

  async function submit(e) {
    e.preventDefault();
    setFields({});

    const payload = toPayload(form);
    if (!payload.phone && !payload.email) {
      showSnackbar("A phone number or email is required.");
      return;
    }
    if (
      (payload.contact_method === "phone" || payload.contact_method === "text") &&
      !payload.phone
    ) {
      showSnackbar("Enter a phone number so we can reach you that way.");
      return;
    }
    if (payload.contact_method === "email" && !payload.email) {
      showSnackbar("Enter an email so we can reach you that way.");
      return;
    }

    setBusy(true);
    try {
      await submitRegistration(payload);
      setSubmitted(true);
      setForm(EMPTY);
    } catch (err) {
      const nextFields = err.fields || {};
      setFields(nextFields);
      if (err.status === 400 && !nextFields.detail) {
        showSnackbar("Please check the highlighted fields.");
      } else {
        showSnackbar(err.message);
      }
    } finally {
      setBusy(false);
    }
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
            Register for{" "}
            <Box component="span" sx={{ color: "#8BC34A", display: "block" }}>
              updates!
            </Box>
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
                Registration form
              </Box>
              <Box sx={{ mt: 1, color: "#3D4F63", fontSize: 15 }}>
                Takes about 2 minutes. A phone number or email is required.
              </Box>
              <Box
                component="input"
                name="website"
                value={form.website}
                onChange={onChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  left: "-10000px",
                  width: 1,
                  height: 1,
                  opacity: 0,
                }}
              />
              <Box
                sx={{
                  mt: 3,
                  display: "grid",
                  gap: 2,
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                }}
              >
                <TextField
                  label="First name"
                  required
                  autoComplete="given-name"
                  sx={fieldSx}
                  {...fieldProps("first_name")}
                />
                <TextField
                  label="Last name"
                  required
                  autoComplete="family-name"
                  sx={fieldSx}
                  {...fieldProps("last_name")}
                />
                <TextField
                  label="Phone"
                  type="tel"
                  autoComplete="tel"
                  sx={fieldSx}
                  {...fieldProps("phone")}
                />
                <TextField
                  label="Email"
                  type="email"
                  autoComplete="email"
                  sx={fieldSx}
                  {...fieldProps("email")}
                />
                <TextField
                  label="Street address"
                  required
                  autoComplete="address-line1"
                  sx={{ ...fieldSx, gridColumn: { sm: "span 2" } }}
                  {...fieldProps("address_line1")}
                />
                <TextField
                  label="Apartment or unit"
                  autoComplete="address-line2"
                  sx={{ ...fieldSx, gridColumn: { sm: "span 2" } }}
                  {...fieldProps("address_line2")}
                />
                <Box
                  sx={{
                    display: "grid",
                    gap: 2,
                    gridTemplateColumns: { xs: "1fr", sm: "1.4fr 0.6fr 0.8fr" },
                    gridColumn: { sm: "span 2" },
                  }}
                >
                  <TextField
                    label="City"
                    required
                    autoComplete="address-level2"
                    sx={fieldSx}
                    {...fieldProps("city")}
                  />
                  <TextField
                    label="State"
                    required
                    autoComplete="address-level1"
                    slotProps={{ htmlInput: { maxLength: 2 } }}
                    sx={fieldSx}
                    {...fieldProps("state")}
                  />
                  <TextField
                    label="ZIP code"
                    required
                    autoComplete="postal-code"
                    slotProps={{ htmlInput: { maxLength: 5, inputMode: "numeric" } }}
                    sx={fieldSx}
                    {...fieldProps("zip_code")}
                  />
                </Box>
                <TextField
                  select
                  label="Preferred language"
                  slotProps={{ select: getSelectSlotProps() }}
                  sx={fieldSx}
                  {...fieldProps("preferred_language")}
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
                  slotProps={{ select: getSelectSlotProps() }}
                  sx={fieldSx}
                  {...fieldProps("contact_method")}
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
                value={form.home_type}
                onChange={(_, v) => v && setForm({ ...form, home_type: v })}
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
                value={form.interested_equipment}
                onChange={onEquipment}
                sx={{ mt: 1 }}
              >
                {EQUIPMENT_OPTIONS.map(([value, label]) => (
                  <ToggleButton key={value} value={value}>
                    {label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
              {fieldText(fields, "interested_equipment") && (
                <Box sx={{ mt: 1, color: "error.main", fontSize: 13 }}>
                  {fieldText(fields, "interested_equipment")}
                </Box>
              )}
              {fieldText(fields, "home_type") && (
                <Box sx={{ mt: 1, color: "error.main", fontSize: 13 }}>
                  {fieldText(fields, "home_type")}
                </Box>
              )}

              <Box sx={{ mt: 4 }}>
                <PillButton type="submit" variant="primary" disabled={busy}>
                  {busy ? "Registering…" : "Register"}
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
