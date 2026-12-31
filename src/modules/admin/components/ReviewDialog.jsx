import { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { getSelectSlotProps } from "@/shared/lib/select-menu";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import StatusChip from "@/modules/admin/components/StatusChip";
import {
  IDENTITY_METHODS,
  isDuplicateAddress,
  registrationStatusLabel,
} from "@/modules/admin/constants";
import {
  approveHousehold,
  fetchHouseholdDetail,
  rejectHousehold,
  verifyHousehold,
} from "@/modules/admin/api/households";
import { useAdmin } from "@/modules/admin/context/AdminContext";
import {
  formatAddress,
  formatDate,
  formatEquipment,
  formatLanguage,
  formatPhone,
  fullName,
} from "@/modules/admin/lib/format";

export default function ReviewDialog({ open, row, onClose, onUpdated }) {
  const { token } = useAdmin();
  const { showSnackbar } = useSnackbar();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [identityMethod, setIdentityMethod] = useState("government_id");
  const [busy, setBusy] = useState(false);
  const selectSlots = { select: getSelectSlotProps() };

  useEffect(() => {
    if (!open || !row?.id || !token) return undefined;
    let live = true;
    setLoading(true);
    setError("");
    setDetail(null);
    setNote("");
    fetchHouseholdDetail(token, row.id)
      .then((data) => {
        if (live) setDetail(data);
      })
      .catch((err) => {
        if (live) setError(err.message || "Could not load this registration.");
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [open, row?.id, token]);

  const current = detail || row;
  if (!row) return null;

  const duplicate = isDuplicateAddress(current);
  const canVerify =
    !duplicate &&
    (current?.status === "needs_review" || current?.status === "eligible");
  const canApprove = !duplicate && current?.status === "verified";
  const canReject =
    !duplicate &&
    current?.status &&
    !["rejected", "approved", "not_eligible"].includes(current.status);

  async function run(action) {
    setBusy(true);
    try {
      const reply = await action();
      showSnackbar(reply?.message || "Registration updated.", "success");
      onUpdated?.();
      onClose();
    } catch (err) {
      showSnackbar(err.message || "Could not update this registration.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onClose={busy ? undefined : onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontFamily: '"Anton", Impact, sans-serif' }}>
        Registration detail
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
        {!loading && current && !error && (
          <Stack spacing={2}>
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}
            >
              <Box>
                <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
                  {fullName(current)}
                </Typography>
                <Typography variant="body2">
                  Submitted {formatDate(current.created_at || current.submitted_at)}
                </Typography>
              </Box>
              <StatusChip
                status={duplicate ? "duplicate" : current.status}
                label={registrationStatusLabel(current)}
              />
            </Stack>

            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Address
              </Typography>
              <Typography>{formatAddress(current)}</Typography>
            </Box>

            <Box
              sx={{
                display: "grid",
                gap: 1.5,
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              }}
            >
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Phone
                </Typography>
                <Typography>{formatPhone(current.phone)}</Typography>
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Email
                </Typography>
                <Typography>{current.email || "—"}</Typography>
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Language
                </Typography>
                <Typography>
                  {formatLanguage(current.preferred_language)}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Home
                </Typography>
                <Typography>
                  {current.home_type_label || current.home_type || "—"}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Contact
                </Typography>
                <Typography>
                  {current.contact_method_label || current.contact_method || "—"}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Source
                </Typography>
                <Typography>{current.source_label || current.source || "—"}</Typography>
              </Box>
            </Box>

            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Equipment interest
              </Typography>
              <Typography>
                {formatEquipment(current.interested_equipment)}
              </Typography>
            </Box>

            {current.proof_of_address_url && (
              <Button
                component="a"
                href={current.proof_of_address_url}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
              >
                View proof of address
              </Button>
            )}

            {canVerify && (
              <TextField
                select
                label="Identity method"
                value={identityMethod}
                onChange={(event) => setIdentityMethod(event.target.value)}
                slotProps={selectSlots}
              >
                {IDENTITY_METHODS.map(([value, label]) => (
                  <MenuItem key={value} value={value}>
                    {label}
                  </MenuItem>
                ))}
              </TextField>
            )}

            {current.status==="needs_review" && <TextField
              label="Note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              multiline
              minRows={2}
              placeholder="Optional note for approve or reject"
            />}
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, gap: 1, flexWrap: "wrap" }}>
        <Button onClick={onClose} disabled={busy}>
          Close
        </Button>
        {canReject && (
          <Button
            color="error"
            variant="outlined"
            disabled={busy || loading}
            onClick={() =>
              run(() => rejectHousehold(token, current.id, note.trim()))
            }
          >
            {busy ? "Saving…" : "Reject"}
          </Button>
        )}
        {canVerify && (
          <Button
            variant="contained"
            disabled={busy || loading}
            onClick={() =>
              run(() => verifyHousehold(token, current.id, identityMethod))
            }
          >
            {busy ? "Saving…" : "Verify"}
          </Button>
        )}
        {canApprove && (
          <Button
            variant="contained"
            disabled={busy || loading}
            onClick={() =>
              run(() => approveHousehold(token, current.id, note.trim()))
            }
          >
            {busy ? "Saving…" : "Approve"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
