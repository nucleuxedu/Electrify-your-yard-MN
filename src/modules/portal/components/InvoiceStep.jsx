import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import { api } from "@/shared/api/client";
import { money } from "@/shared/lib/format";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import { isDemoToken } from "@/modules/portal/demo";
import { usePortal } from "@/modules/portal/context/PortalContext";

export default function InvoiceStep() {
  const { token, sale, setSale, resetSale } = usePortal();
  const { showSnackbar } = useSnackbar();
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const form = new FormData();
    form.append("invoice", file);
    try {
      if (isDemoToken(token)) {
        setSale({ ...sale, status: "purchased" });
        return;
      }
      setSale(
        await api(`retailer/sales/${sale.id}/complete/`, {
          method: "POST",
          token,
          form,
        })
      );
    } catch (err) {
      const fileError = err.fields && err.fields.invoice;
      showSnackbar(fileError ? [].concat(fileError).join(" ") : err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardContent
        component="form"
        onSubmit={submit}
        sx={{ p: 3, display: "flex", flexDirection: "column", gap: 2 }}
      >
        <Typography
          sx={{
            fontFamily: '"Space Grotesk", "Inter", sans-serif',
            fontWeight: 700,
            fontSize: "1.375rem",
            color: "primary.main",
          }}
        >
          Sale approved
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <Box
            sx={{
              flex: 1,
              bgcolor: "background.soft",
              borderRadius: 1.25,
              p: 2,
            }}
          >
            <Typography sx={{
              color: "text.muted"
            }}>Customer pays you 25% Excluding tax</Typography>
            <Typography
              sx={{
                fontFamily: '"Space Grotesk", "Inter", sans-serif',
                fontWeight: 700,
                fontSize: "2.25rem",
                color: "text.primary",
              }}
            >
              {money(sale.customer_share)}
            </Typography>
          </Box>
          <Box
            sx={{
              flex: 1,
              bgcolor: "background.soft",
              borderRadius: 1.25,
              p: 2,
            }}
          >
            <Typography sx={{
              color: "text.muted"
            }}>Grant pays you 75% Excluding tax</Typography>
            <Typography
              sx={{
                fontFamily: '"Space Grotesk", "Inter", sans-serif',
                fontWeight: 700,
                fontSize: "2.25rem",
                color: "primary.main",
              }}
            >
              {money(sale.grant_share)}
            </Typography>
          </Box>
        </Stack>

        <Typography variant="body2">
          {sale.customer_name} · coupon {sale.code} · subtotal{" "}
          {money(sale.subtotal)}, tax {money(sale.sales_tax)}
        </Typography>
        <Typography sx={{
          color: "text.secondary"
        }}>
          Take the customer&apos;s payment, write the coupon code on the receipt,
          and mark it &quot;Grant-funded purchase: returns and exchanges through
          FRBCA.&quot;
        </Typography>

        <Typography
          variant="h2"
          sx={{
            color: "text.primary",
            fontSize: "1.25rem"
          }}>
          4. Upload the invoice
        </Typography>
        <Box>
          <Typography
            component="label"
            htmlFor="invoice"
            variant="body2"
            sx={{
              fontWeight: 600,
              color: "text.primary",
              display: "block",
              mb: 0.75
            }}>
            Itemised invoice or receipt (PDF or photo, up to 10 MB)
          </Typography>
          <Box
            component="input"
            id="invoice"
            type="file"
            accept="application/pdf,image/jpeg,image/png,image/heic,image/webp"
            onChange={(e) => setFile(e.target.files[0] || null)}
            required
            sx={{ width: "100%" }}
          />
        </Box>

        <Stack direction="row" spacing={1.5} useFlexGap sx={{
          flexWrap: "wrap"
        }}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={busy || !file}
          >
            {busy ? "Uploading…" : "Upload and mark purchased"}
          </Button>
          <Button
            type="button"
            variant="outlined"
            size="large"
            onClick={resetSale}
          >
            Upload later
          </Button>
        </Stack>
        <Typography variant="body2">
          A sale is not complete, and is not paid, until its invoice is uploaded.
        </Typography>
      </CardContent>
    </Card>
  );
}
