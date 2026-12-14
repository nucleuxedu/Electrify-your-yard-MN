import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { api } from "@/lib/portal-api";
import { LANGUAGES, PHONE } from "@/lib/site-constants";

const EMPTY_FORM = {
  first_name: "",
  last_name: "",
  address_line1: "",
  address_line2: "",
  city: "",
  zip_code: "",
  phone: "",
  email: "",
  preferred_language: "en",
  website: "",
};

export default function Registration() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);

  const onChange = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setErrors({});
    setMessage("");
    const body = new FormData();
    Object.entries({ ...form, state: "MN" }).forEach(([key, value]) =>
      body.append(key, value)
    );
    if (file) body.append("proof_of_address", file);
    try {
      const reply = await api("public/registrations/", {
        method: "POST",
        form: body,
      });
      setDone(reply.detail);
      setForm(EMPTY_FORM);
      setFile(null);
    } catch (error) {
      setErrors(error.fields || {});
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  const fieldError = (name) =>
    errors[name] ? [].concat(errors[name]).join(" ") : "";

  return (
    <Box
      component="section"
      id="register"
      sx={{
        py: { xs: 6, md: 9 },
        bgcolor: "primary.main",
        scrollMarginTop: 9,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={6}
          sx={{ alignItems: "flex-start" }}
        >
          <Stack spacing={2} sx={{ flex: "1 1 300px", minWidth: 0 }}>
            <Typography variant="h2" color="#fff">
              Register your household
            </Typography>
            <Typography sx={{ color: "#e3f0e8", fontSize: "1.0625rem" }}>
              One registration per home address. Businesses are not eligible.
            </Typography>
            <Typography sx={{ color: "#e3f0e8", fontSize: "1.0625rem" }}>
              No government ID? A letter from a faith leader or a partner
              organization can be used instead. Call us and we will help.
            </Typography>
            <Typography sx={{ color: "#e3f0e8", fontSize: "1.0625rem" }}>
              Prefer paper or phone? Call {PHONE}.
            </Typography>
          </Stack>

          <Card sx={{ flex: "999 1 460px", minWidth: 0, width: "100%" }}>
            <CardContent sx={{ p: { xs: 2.75, md: 4 } }}>
              {done ? (
                <Stack spacing={2} role="status">
                  <Typography variant="h3" color="text.primary">
                    Thank you
                  </Typography>
                  <Typography color="text.secondary">{done}</Typography>
                  <Button
                    variant="outlined"
                    onClick={() => setDone("")}
                    sx={{ alignSelf: "flex-start" }}
                  >
                    Register another household
                  </Button>
                </Stack>
              ) : (
                <Box
                  component="form"
                  onSubmit={submit}
                  noValidate
                  sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}
                >
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <TextField
                      label="First name"
                      name="first_name"
                      autoComplete="given-name"
                      required
                      value={form.first_name}
                      onChange={onChange}
                      error={Boolean(errors.first_name)}
                      helperText={fieldError("first_name")}
                    />
                    <TextField
                      label="Last name"
                      name="last_name"
                      autoComplete="family-name"
                      required
                      value={form.last_name}
                      onChange={onChange}
                      error={Boolean(errors.last_name)}
                      helperText={fieldError("last_name")}
                    />
                  </Stack>
                  <TextField
                    label="Home street address"
                    name="address_line1"
                    autoComplete="address-line1"
                    required
                    value={form.address_line1}
                    onChange={onChange}
                    error={Boolean(errors.address_line1)}
                    helperText={fieldError("address_line1")}
                  />
                  <TextField
                    label="Apartment or unit (if any)"
                    name="address_line2"
                    autoComplete="address-line2"
                    value={form.address_line2}
                    onChange={onChange}
                    error={Boolean(errors.address_line2)}
                    helperText={fieldError("address_line2")}
                  />
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <TextField
                      label="City"
                      name="city"
                      autoComplete="address-level2"
                      required
                      value={form.city}
                      onChange={onChange}
                      error={Boolean(errors.city)}
                      helperText={fieldError("city")}
                    />
                    <TextField
                      label="ZIP code"
                      name="zip_code"
                      autoComplete="postal-code"
                      slotProps={{
                        htmlInput: { maxLength: 5, inputMode: "numeric" },
                      }}
                      required
                      value={form.zip_code}
                      onChange={onChange}
                      error={Boolean(errors.zip_code)}
                      helperText={fieldError("zip_code")}
                    />
                  </Stack>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <TextField
                      label="Phone (optional)"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={onChange}
                      error={Boolean(errors.phone)}
                      helperText={fieldError("phone")}
                    />
                    <TextField
                      label="Email (optional)"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={onChange}
                      error={Boolean(errors.email)}
                      helperText={fieldError("email")}
                    />
                  </Stack>
                  <TextField
                    select
                    label="Preferred language"
                    name="preferred_language"
                    value={form.preferred_language}
                    onChange={onChange}
                  >
                    {LANGUAGES.map(([value, label]) => (
                      <MenuItem key={value} value={value}>
                        {label}
                      </MenuItem>
                    ))}
                  </TextField>
                  <Box>
                    <Typography
                      component="label"
                      htmlFor="field-proof"
                      variant="body2"
                      color="text.primary"
                      sx={{ fontWeight: 600, display: "block", mb: 0.75 }}
                    >
                      Proof of address (utility bill, lease, state ID or bank
                      statement)
                    </Typography>
                    <Box
                      component="input"
                      id="field-proof"
                      type="file"
                      accept="application/pdf,image/jpeg,image/png,image/heic,image/webp"
                      onChange={(event) =>
                        setFile(event.target.files[0] || null)
                      }
                      sx={{ width: "100%" }}
                    />
                    <Typography variant="body2" sx={{ mt: 0.75 }}>
                      Optional now. A PDF or a photo, up to 10 MB. You can also
                      show it to us in person.
                    </Typography>
                    {errors.proof_of_address && (
                      <Typography
                        color="error"
                        variant="body2"
                        sx={{ mt: 0.5 }}
                      >
                        {[].concat(errors.proof_of_address).join(" ")}
                      </Typography>
                    )}
                  </Box>
                  <Box
                    className="hp"
                    aria-hidden="true"
                    sx={{
                      position: "absolute",
                      left: -9999,
                      width: 1,
                      height: 1,
                      overflow: "hidden",
                    }}
                  >
                    <label htmlFor="field-website">Leave this field empty</label>
                    <input
                      id="field-website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={onChange}
                    />
                  </Box>
                  {message && <Alert severity="error">{message}</Alert>}
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={busy}
                    sx={{ alignSelf: "flex-start" }}
                  >
                    {busy ? "Sending…" : "Submit registration"}
                  </Button>
                  <Typography variant="body2">
                    We use your information only to check eligibility and issue
                    your coupon code. [PRIVACY NOTICE WORDING]
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </Box>
  );
}
