import { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { getSelectSlotProps } from "@/shared/lib/select-menu";
import { money } from "@/shared/lib/format";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import StatusChip from "@/modules/admin/components/StatusChip";
import { DELIVERY_OPTIONS } from "@/modules/admin/constants";
import {
  cancelCoupon,
  deliverCoupon,
  fetchCouponDetail,
} from "@/modules/admin/api/coupons";
import { useAdmin } from "@/modules/admin/context/AdminContext";
import { formatDate, formatPhone } from "@/modules/admin/lib/format";

export default function CouponDetailDialog({ open, couponId, onClose, onUpdated }) {
  const { token } = useAdmin();
  const { showSnackbar } = useSnackbar();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reason, setReason] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("office");
  const [deliveryLocation, setDeliveryLocation] = useState(
    "Electrify Your Yard MN Office"
  );
  const selectSlots = { select: getSelectSlotProps() };

  useEffect(() => {
    if (!open || !couponId || !token) return undefined;
    let live = true;
    setLoading(true);
    setError("");
    setDetail(null);
    setReason("");
    fetchCouponDetail(token, couponId)
      .then((data) => {
        if (live) setDetail(data);
      })
      .catch((err) => {
        if (live) setError(err.message || "Could not load this coupon.");
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [open, couponId, token]);

  async function run(action) {
    setBusy(true);
    try {
      const reply = await action();
      showSnackbar(reply?.message || "Coupon updated.", "success");
      onUpdated?.();
      onClose();
    } catch (err) {
      showSnackbar(err.message || "Could not update this coupon.");
    } finally {
      setBusy(false);
    }
  }

  const canDeliver = detail?.status === "active" && !detail?.delivered_at;
  const canCancel = detail?.status === "active";

  return (
    <Dialog open={open} onClose={busy ? undefined : onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontFamily: '"Anton", Impact, sans-serif' }}>
        Coupon detail
      </DialogTitle>
      <DialogContent dividers>
        {loading && (
          <Stack sx={{ alignItems: "center", py: 6 }}>
            <CircularProgress />
          </Stack>
        )}
        {!loading && error && (
          <Typography sx={{ color: "error.main" }}>{error}</Typography>
        )}
        {!loading && detail && (
          <Stack spacing={2}>
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}
            >
              <Box>
                <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
                  {detail.code}
                </Typography>
                <Typography variant="body2">
                  Issued {formatDate(detail.issued_at)}
                  {detail.issued_by_name ? ` by ${detail.issued_by_name}` : ""}
                </Typography>
              </Box>
              <StatusChip status={detail.status} label={detail.status_label} />
            </Stack>

            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Household
              </Typography>
              <Typography>{detail.household_name || "—"}</Typography>
              <Typography variant="body2">
                {detail.household_address || "—"}
              </Typography>
              <Typography variant="body2">
                {formatPhone(detail.household_phone)}
                {detail.household_email ? ` · ${detail.household_email}` : ""}
              </Typography>
            </Box>

            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Delivery
              </Typography>
              <Typography>
                {detail.delivery_method_label ||
                  detail.delivery_method ||
                  "Not recorded yet"}
              </Typography>
              {detail.delivery_location && (
                <Typography variant="body2">{detail.delivery_location}</Typography>
              )}
              {detail.delivered_at && (
                <Typography variant="body2">
                  Delivered {formatDate(detail.delivered_at)}
                  {detail.delivered_by_name
                    ? ` by ${detail.delivered_by_name}`
                    : ""}
                </Typography>
              )}
            </Box>

            {detail.void_reason && (
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Cancel reason
                </Typography>
                <Typography>{detail.void_reason}</Typography>
              </Box>
            )}

            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>
                Sales
              </Typography>
              {(detail.sales || []).length === 0 ? (
                <Typography sx={{ color: "text.muted" }}>
                  No sales recorded for this coupon.
                </Typography>
              ) : (
                <Stack spacing={1.25} divider={<Divider />}>
                  {detail.sales.map((sale) => (
                    <Box key={sale.id}>
                      <Typography sx={{ fontWeight: 600 }}>
                        {sale.retailer_name || "Retailer"} · {sale.status}
                      </Typography>
                      <Typography variant="body2">
                        Subtotal {money(sale.subtotal)} · grant{" "}
                        {money(sale.grant_share)} · customer{" "}
                        {money(sale.customer_share)}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              )}
            </Box>

            {canDeliver && (
              <Stack spacing={1.5}>
                <TextField
                  select
                  label="Delivery method"
                  value={deliveryMethod}
                  onChange={(event) => setDeliveryMethod(event.target.value)}
                  slotProps={selectSlots}
                >
                  {DELIVERY_OPTIONS.map(([value, label]) => (
                    <MenuItem key={value} value={value}>
                      {label}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  label="Delivery location"
                  value={deliveryLocation}
                  onChange={(event) => setDeliveryLocation(event.target.value)}
                />
              </Stack>
            )}

            {canCancel && (
              <TextField
                label="Cancel reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                multiline
                minRows={2}
                placeholder="Coupon issued to the wrong household."
              />
            )}
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, gap: 1, flexWrap: "wrap" }}>
        <Button onClick={onClose} disabled={busy}>
          Close
        </Button>
        {canCancel && (
          <Button
            color="error"
            variant="outlined"
            disabled={busy || !reason.trim()}
            onClick={() =>
              run(() => cancelCoupon(token, detail.id, reason.trim()))
            }
          >
            {busy ? "Saving…" : "Cancel coupon"}
          </Button>
        )}
        {canDeliver && (
          <Button
            variant="contained"
            disabled={busy || !deliveryLocation.trim()}
            onClick={() =>
              run(() =>
                deliverCoupon(token, detail.id, {
                  delivery_method: deliveryMethod,
                  delivery_location: deliveryLocation.trim(),
                })
              )
            }
          >
            {busy ? "Saving…" : "Record delivery"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
