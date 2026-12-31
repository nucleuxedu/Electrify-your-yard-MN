import { useEffect, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { money } from "@/shared/lib/format";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import {
  deleteSaleItem,
  fetchSaleDetail,
  updateSaleItem,
} from "@/modules/portal/api/sales";
import SaleItemEditor from "@/modules/portal/components/SaleItemEditor";
import { usePortal } from "@/modules/portal/context/PortalContext";
import { isDemoToken } from "@/modules/portal/demo";
import { apiFile } from "@/shared/api/client";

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

export default function SaleDetailDialog({ open, saleId, onClose, onChanged }) {
  const { token, brands, brandsLoading } = usePortal();
  const { showSnackbar } = useSnackbar();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [invoiceBusy, setInvoiceBusy] = useState(false);
  // The item stays set while the confirmation fades out.
  const [itemToDelete, setItemToDelete] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open || !saleId || !token) return undefined;

    let live = true;
    setLoading(true);
    setError("");
    setDetail(null);
    setConfirmOpen(false);
    setEditingId(null);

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
      const blob = await apiFile(detail.invoice_url, { token });
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener,noreferrer");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (err) {
      setError(err.message || "Could not open the invoice.");
    } finally {
      setInvoiceBusy(false);
    }
  }

  function askToDelete(item) {
    setItemToDelete(item);
    setConfirmOpen(true);
  }

  async function confirmDelete() {
    if (!itemToDelete || deleting) return;
    const itemId = itemToDelete.id;
    setDeleting(true);
    setError("");
    try {
      let reply;
      try {
        reply = await deleteSaleItem(saleId, itemId, token);
      } catch (err) {
        const generic =
          err.status >= 400 &&
          err.status < 500 &&
          err.status !== 429 &&
          Object.keys(err.fields || {}).length === 0;
        showSnackbar(
          generic || !err.message ? "Could not delete this item." : err.message
        );
        return;
      }

      showSnackbar(
        (typeof reply?.message === "string" && reply.message) ||
          (typeof reply?.detail === "string" && reply.detail) ||
          "Item deleted.",
        "success"
      );
      onChanged?.();

      // The server recalculates the totals, so load the sale again.
      try {
        setDetail(await fetchSaleDetail(saleId, token));
      } catch (err) {
        if (err.status === 404) {
          onClose();
        } else {
          setDetail((prev) => ({
            ...prev,
            items: prev.items.filter((item) => item.id !== itemId),
          }));
          setError(
            "The item was deleted, but the totals could not be updated. Close and reopen this sale to see them."
          );
        }
      }
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
    }
  }

  async function saveItem(payload, demoLabels) {
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      let reply;
      try {
        reply = await updateSaleItem(saleId, payload, token, demoLabels);
      } catch (err) {
        const itemErrors = err.fields && err.fields.items;
        showSnackbar(
          itemErrors
            ? "Check the item: choose or enter a brand and model, and enter a price."
            : err.message || "Could not update this item."
        );
        return;
      }

      showSnackbar(
        (typeof reply?.message === "string" && reply.message) ||
          (typeof reply?.detail === "string" && reply.detail) ||
          "Item updated.",
        "success"
      );
      setEditingId(null);
      onChanged?.();

      try {
        setDetail(await fetchSaleDetail(saleId, token));
      } catch {
        setError(
          "The item was saved, but the sale could not be reloaded. Close and reopen this sale to see the new totals."
        );
      }
    } finally {
      setSaving(false);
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
              {(detail.items || []).length === 0 && (
                <Typography sx={{ color: "text.muted" }}>
                  No items left in this sale.
                </Typography>
              )}
              <Stack spacing={1.5} divider={<Divider />}>
                {(detail.items || []).map((item) =>
                  editingId === item.id ? (
                    <SaleItemEditor
                      key={item.id}
                      item={item}
                      brands={brands}
                      brandsLoading={brandsLoading}
                      busy={saving}
                      onCancel={() => setEditingId(null)}
                      onSave={saveItem}
                    />
                  ) : (
                  <Stack
                    key={item.id || item.serial_number || item.description}
                    direction={{ xs: "column", sm: "row" }}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: { xs: "stretch", sm: "flex-start" },
                      gap: 1.5,
                    }}
                  >
                    <Box sx={{ minWidth: 0, overflowWrap: "anywhere" }}>
                      <Typography
                        sx={{ fontWeight: 600, color: "text.primary" }}
                      >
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
                    {item.id != null && (
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ flexShrink: 0, alignSelf: { xs: "flex-start", sm: "auto" } }}
                      >
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<EditOutlinedIcon />}
                          onClick={() => setEditingId(item.id)}
                          disabled={deleting || saving || editingId != null}
                          aria-label={`Edit ${item.description || "item"}`}
                          sx={{ minHeight: 36, px: 1.75 }}
                        >
                          Edit
                        </Button>
                        <Button
                          color="error"
                          variant="outlined"
                          size="small"
                          startIcon={<DeleteOutlinedIcon />}
                          onClick={() => askToDelete(item)}
                          disabled={deleting || saving || editingId != null}
                          aria-label={`Delete ${item.description || "item"}`}
                          sx={{ minHeight: 36, px: 1.75 }}
                        >
                          Delete
                        </Button>
                      </Stack>
                    )}
                  </Stack>
                  )
                )}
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

      <Dialog
        open={confirmOpen}
        onClose={deleting ? undefined : () => setConfirmOpen(false)}
        fullWidth
        maxWidth="xs"
        aria-labelledby="delete-item-title"
      >
        <DialogTitle
          id="delete-item-title"
          sx={{ fontFamily: '"Anton", Impact, sans-serif' }}
        >
          Delete this item?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "text.secondary" }}>
            <strong>{itemToDelete?.description || "This item"}</strong> will be
            removed from this sale. This cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => setConfirmOpen(false)} disabled={deleting}>
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={confirmDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting…" : "Delete item"}
          </Button>
        </DialogActions>
      </Dialog>
    </Dialog>
  );
}
