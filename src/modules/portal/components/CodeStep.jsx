import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { api } from "@/shared/api/client";
import { SUPPORT_PHONE } from "@/modules/portal/constants";
import { DEMO_COUPON, isDemoToken } from "@/modules/portal/demo";
import { usePortal } from "@/modules/portal/context/PortalContext";

export default function CodeStep() {
  const { token, setCoupon } = usePortal();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (isDemoToken(token)) {
        setCoupon({
          ...DEMO_COUPON,
          code: code.trim().toUpperCase() || DEMO_COUPON.code,
        });
        return;
      }
      setCoupon(
        await api("retailer/coupons/lookup/", {
          method: "POST",
          token,
          json: { code },
        })
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardContent
        component="form"
        onSubmit={submit}
        sx={{
          p: { xs: 2.5, sm: 3 },
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            color: "text.primary",
            fontSize: "1.25rem"
          }}>
          1. Enter the coupon code
        </Typography>
        <Typography sx={{
          color: "text.muted"
        }}>
          Type the code from the customer&apos;s coupon letter.
          {isDemoToken(token) && (
            <>
              {" "}
              Demo code: <strong>{DEMO_COUPON.code}</strong>
            </>
          )}
        </Typography>
        <TextField
          label="Coupon code"
          id="code"
          autoComplete="off"
          slotProps={{
            htmlInput: {
              autoCapitalize: "characters",
              spellCheck: "false",
              style: {
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontWeight: 600,
                fontSize: "1.375rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              },
            },
          }}
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          required
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={busy || !code.trim()}
          sx={{ alignSelf: "flex-start" }}
        >
          {busy ? "Checking…" : "Check code"}
        </Button>
        <Typography variant="body2">
          If the portal is not working, call FRBCA at {SUPPORT_PHONE} before
          completing the sale.
        </Typography>
      </CardContent>
    </Card>
  );
}
