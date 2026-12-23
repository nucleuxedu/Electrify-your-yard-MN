import { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Dialog,
  Divider,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { money } from "@/shared/lib/format";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import StatusChip from "@/modules/admin/components/StatusChip";
import {
  equipmentLabel,
  formatDateTime,
  formatPhone,
} from "@/modules/admin/lib/format";

function Meta({ label, value }) {
  return (
    <Box>
      <Typography variant="body2" sx={{ color: "text.muted", mb: 0.25 }}>
        {label}
      </Typography>
      <Typography sx={{ color: "text.primary", fontWeight: 600 }}>
        {value || "—"}
      </Typography>
    </Box>
  );
}

function invoiceFileName(url, sale) {
  try {
    const path = new URL(url).pathname;
    const name = decodeURIComponent(path.split("/").pop() || "");
    if (name) return name;
  } catch {
    // Use a fallback name when the URL cannot be parsed.
  }
  const code = sale?.coupon_code || sale?.id || "sale";
  return `invoice-${code}.pdf`;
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

export default function RetailerSaleDetailDialog({
  open,
  sale,
  retailerName,
  onClose,
}) {
  const { showSnackbar } = useSnackbar();
  const [downloading, setDownloading] = useState(false);
  const household = sale?.household || {};

  async function downloadInvoice() {
    if (!sale?.invoice_available || !sale.invoice_download_url) {
      showSnackbar("Invoice is not available for this sale.");
      return;
    }
    setDownloading(true);
    try {
      const response = await fetch(sale.invoice_download_url);
      if (!response.ok) {
        throw new Error("Could not download the invoice.");
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = invoiceFileName(sale.invoice_download_url, sale);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    } catch (err) {
      showSnackbar(err.message || "Could not download the invoice.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen
      slotProps={{
        paper: {
          sx: { bgcolor: "background.soft", scrollbarWidth: "none" },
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
          <Typography sx={{ flex: 1, fontWeight: 700, color: "common.white" }}>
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
        {sale && (
          <Stack spacing={2.5}>
            <Stack spacing={0.5}>
              <Typography
                variant="h1"
                sx={{
                  color: "text.primary",
                  fontSize: { xs: "1.75rem", sm: "2rem" },
                }}
              >
                {household.full_name || "Sale"}
              </Typography>
              <Typography sx={{ color: "text.muted" }}>
                {retailerName || "Retailer"} · Coupon {sale.coupon_code || "—"}
              </Typography>
            </Stack>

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
                <Meta label="Created" value={formatDateTime(sale.created_at)} />
                <Meta
                  label="Purchased"
                  value={formatDateTime(sale.purchased_at)}
                />
                <Box>
                  <Typography variant="body2" sx={{ color: "text.muted", mb: 0.5 }}>
                    Sale status
                  </Typography>
                  <StatusChip status={sale.status} />
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: "text.muted", mb: 0.5 }}>
                    Coupon status
                  </Typography>
                  <StatusChip status={sale.coupon_status} />
                </Box>
                <Meta
                  label="Grant applied"
                  value={
                    sale.grant_percent_applied != null
                      ? `${Number(sale.grant_percent_applied)}%`
                      : "—"
                  }
                />
                <Meta
                  label="ID match confirmed"
                  value={sale.id_match_confirmed ? "Yes" : "No"}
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
                Household
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gap: 2,
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                }}
              >
                <Meta label="Name" value={household.full_name} />
                <Meta label="Phone" value={formatPhone(household.phone)} />
                <Meta label="Email" value={household.email} />
                <Meta label="Address" value={household.one_line_address} />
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
              {(sale.items || []).length === 0 ? (
                <Typography sx={{ color: "text.muted" }}>
                  No equipment recorded for this sale.
                </Typography>
              ) : (
                <Stack spacing={1.5} divider={<Divider />}>
                  {sale.items.map((item) => (
                    <Box key={item.id || item.serial_number || item.equipment_name}>
                      <Typography sx={{ fontWeight: 600, color: "text.primary" }}>
                        {item.equipment_name ||
                          [item.other_brand, item.other_model]
                            .filter(Boolean)
                            .join(" ") ||
                          "Equipment"}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.muted" }}>
                        {[
                          equipmentLabel(item.category),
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
              )}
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
                <MoneyRow label="Subtotal" value={sale.subtotal} />
                <MoneyRow label="Sales tax" value={sale.sales_tax} />
                <MoneyRow label="Customer share" value={sale.customer_share} />
                <MoneyRow
                  label="Grant share"
                  value={sale.grant_share}
                  emphasize
                />
                <MoneyRow label="Total" value={sale.total} />
              </Stack>
            </Box>

            {sale.void_reason && (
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
                  Cancel reason
                </Typography>
                <Typography>{sale.void_reason}</Typography>
              </Box>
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
              <Typography
                sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}
              >
                Invoice
              </Typography>
              <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
                {sale.invoice_available
                  ? "An invoice is on file for this sale."
                  : "No invoice uploaded yet."}
              </Typography>
              {sale.invoice_available && (
                <Button
                  variant="outlined"
                  onClick={downloadInvoice}
                  disabled={downloading}
                >
                  {downloading ? "Downloading…" : "Download invoice"}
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
