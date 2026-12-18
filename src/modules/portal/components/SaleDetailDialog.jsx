import { useEffect, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  Divider,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { money } from "@/shared/lib/format";
import { fetchSaleDetail } from "@/modules/portal/api/sales";
import { usePortal } from "@/modules/portal/context/PortalContext";
import { isDemoToken } from "@/modules/portal/demo";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(
  /\/$/,
  ""
);

function statusLabel(status) {
  if (status === "purchased") return "Purchased";
  if (status === "approved") return "Needs invoice";
  if (status === "cancelled") return "Cancelled";
  return status || "—";
}

function formatWhen(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString();
}

function Meta({ label, value }) {
  return (
    <Box>
      <Typography variant="body2" sx={{ color: "text.muted", mb: 0.25 }}>
        {label}
      </Typography>
      <Typography sx={{ color: "text.primary", fontWeight: 600 }}>
        {value}
      </Typography>
    </Box>
  );
}

function MoneyRow({ label, value, emphasize }) {
  return (
    <Stack
      direction="row"
      sx={{ justifyContent: "space-between", gap: 2, alignItems: "baseline" }}
    >
      <Typography sx={{ color: emphasize ? "text.primary" : "text.secondary" }}>
        {label}
      </Typography>
      <Typography
        sx={{
          fontWeight: emphasize ? 700 : 600,
          color: emphasize ? "primary.main" : "text.primary",
        }}
      >
        {money(value)}
      </Typography>
    </Stack>
  );
}

export default function SaleDetailDialog({ open, saleId, onClose }) {
  const { token } = usePortal();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [invoiceBusy, setInvoiceBusy] = useState(false);

  useEffect(() => {
    if (!open || !saleId || !token) return undefined;

    let live = true;
    setLoading(true);
    setError("");
    setDetail(null);

    fetchSaleDetail(saleId, token)
      .then((data) => {
        if (live) setDetail(data);
      })
      .catch((err) => {
        if (live) setError(err.message || "Could not load this sale.");
      })
      .finally(() => {
        if (live) setLoading(false);
      });

    return () => {
      live = false;
    };
  }, [open, saleId, token]);

  async function openInvoice() {
    if (!detail?.invoice_url || !token) return;
    if (isDemoToken(token)) {
      setError("Invoice preview is not available in demo mode.");
      return;
    }
    setInvoiceBusy(true);
    try {
      const response = await fetch(`${API_BASE}${detail.invoice_url}`, {
        headers: { Authorization: `Token ${token}` },
      });
      if (!response.ok) {
        throw new Error("Could not open the invoice.");
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener,noreferrer");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (err) {
      setError(err.message || "Could not open the invoice.");
    } finally {
      setInvoiceBusy(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen
      slotProps={{
        paper: {
          sx: { bgcolor: "background.soft",scrollbarWidth: "none" },
          scrollbar: {
            sx: {
              "&::-webkit-scrollbar": {
                display: "none",
              },
            },
          },
        },
      }}
    >
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "background.navy",
          color: "common.white",
        }}
      >
        <Toolbar sx={{ gap: 1 }}>
          <Typography sx={{ flex: 1, fontWeight: 700,color: "common.white" }}>
            Sale detail
          </Typography>
          <IconButton
            edge="end"
            color="inherit"
            onClick={onClose}
            aria-label="Close"
          >
            <CloseIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          flex: 1,
          overflow: "auto",
          px: { xs: 2, sm: 3 },
          py: { xs: 2.5, sm: 3.5 },
          maxWidth: 720,
          width: "100%",
          mx: "auto",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        }}
      >
        {loading && (
          <Stack
            sx={{
              alignItems: "center",
              justifyContent: "center",
              minHeight: "50vh",
              gap: 1.5,
            }}
          >
            <CircularProgress size={40} sx={{ color: "text.primary" }} />
            <Typography sx={{ color: "text.muted" }}>
              Loading sale…
            </Typography>
          </Stack>
        )}

        {!loading && error && !detail && (
          <Stack spacing={2} sx={{ py: 4 }}>
            <Typography sx={{ color: "error.main" }}>{error}</Typography>
            <Button onClick={onClose} variant="outlined">
              Close
            </Button>
          </Stack>
        )}

        {!loading && detail && (
          <Stack spacing={2.5}>
            <Stack spacing={0.5}>
              <Typography
                variant="h1"
                sx={{
                  color: "text.primary",
                  fontSize: { xs: "1.75rem", sm: "2rem" },
                }}
              >
                {detail.customer_name}
              </Typography>
              <Typography sx={{ color: "text.muted" }}>
                Coupon {detail.code} · {statusLabel(detail.status)}
              </Typography>
            </Stack>

            {error && (
              <Typography sx={{ color: "error.main" }}>{error}</Typography>
            )}

            <Box
              sx={{
                bgcolor: "background.paper",
                borderRadius: 1.5,
                border: 1,
                borderColor: "divider",
                p: { xs: 2, sm: 2.5 },
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gap: 2,
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                }}
              >
                <Meta label="Created" value={formatWhen(detail.created_at)} />
                <Meta
                  label="Purchased"
                  value={formatWhen(detail.purchased_at)}
                />
                <Meta label="Status" value={statusLabel(detail.status)} />
                <Meta
                  label="Grant applied"
                  value={
                    detail.grant_percent_applied != null
                      ? `${Number(detail.grant_percent_applied)}%`
                      : "—"
                  }
                />
              </Box>
            </Box>

            <Box
              sx={{
                bgcolor: "background.paper",
                borderRadius: 1.5,
                border: 1,
                borderColor: "divider",
                p: { xs: 2, sm: 2.5 },
              }}
            >
              <Typography
                sx={{ fontWeight: 700, color: "text.primary", mb: 1.5 }}
              >
                Equipment
              </Typography>
              <Stack spacing={1.5} divider={<Divider />}>
                {(detail.items || []).map((item) => (
                  <Box key={item.id || item.serial_number || item.description}>
                    <Typography sx={{ fontWeight: 600, color: "text.primary" }}>
                      {item.description}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.muted" }}>
                      {[
                        item.category_label,
                        item.serial_number
                          ? `Serial ${item.serial_number}`
                          : null,
                        item.items_counted
                          ? `Counted ${item.items_counted}`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </Typography>
                    <Typography sx={{ mt: 0.5, fontWeight: 600 }}>
                      {money(item.price)}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>

            <Box
              sx={{
                bgcolor: "background.paper",
                borderRadius: 1.5,
                border: 1,
                borderColor: "divider",
                p: { xs: 2, sm: 2.5 },
              }}
            >
              <Typography
                sx={{ fontWeight: 700, color: "text.primary", mb: 1.5 }}
              >
                Totals
              </Typography>
              <Stack spacing={1}>
                <MoneyRow label="Subtotal" value={detail.subtotal} />
                <MoneyRow label="Sales tax" value={detail.sales_tax} />
                <MoneyRow label="Customer share" value={detail.customer_share} />
                <MoneyRow
                  label="Grant share"
                  value={detail.grant_share}
                  emphasize
                />
              </Stack>
            </Box>

            <Box
              sx={{
                bgcolor: "background.paper",
                borderRadius: 1.5,
                border: 1,
                borderColor: "divider",
                p: { xs: 2, sm: 2.5 },
              }}
            >
              <Typography
                sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}
              >
                Invoice
              </Typography>
              <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
                {detail.has_invoice
                  ? "An invoice is on file for this sale."
                  : "No invoice uploaded yet."}
              </Typography>
              {detail.has_invoice && detail.invoice_url && (
                <Button
                  variant="outlined"
                  onClick={openInvoice}
                  disabled={invoiceBusy}
                >
                  {invoiceBusy ? "Opening…" : "View invoice"}
                </Button>
              )}
            </Box>

            <Button onClick={onClose} variant="contained" size="large">
              Close
            </Button>
          </Stack>
        )}
      </Box>
    </Dialog>
  );
}
