import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import StatusChip from "@/modules/admin/components/StatusChip";
import {
  formatAddress,
  formatDate,
  formatEquipment,
  formatLanguage,
  formatPhone,
  fullName,
} from "@/modules/admin/lib/format";

export default function ReviewDialog({
  open,
  row,
  onClose,
  onApprove,
  onReject,
}) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  if (!row) return null;

  async function act(handler) {
    setBusy(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 350));
      handler(row.id, note.trim());
      setNote("");
      onClose();
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontFamily: '"Anton", Impact, sans-serif' }}>
        Review registration
      </DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2}>
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}
          >
            <Box>
              <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
                {fullName(row)}
              </Typography>
              <Typography variant="body2">
                Submitted {formatDate(row.submitted_at)}
              </Typography>
            </Box>
            <StatusChip status={row.status} />
          </Stack>

          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              Address
            </Typography>
            <Typography>{formatAddress(row)}</Typography>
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
              <Typography>{formatPhone(row.phone)}</Typography>
            </Box>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Email
              </Typography>
              <Typography>{row.email || "—"}</Typography>
            </Box>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Language
              </Typography>
              <Typography>{formatLanguage(row.preferred_language)}</Typography>
            </Box>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Home
              </Typography>
              <Typography sx={{ textTransform: "capitalize" }}>
                {row.home_type}
              </Typography>
            </Box>
          </Box>

          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              Equipment interest
            </Typography>
            <Typography>{formatEquipment(row.interested_equipment)}</Typography>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <Button
              component="a"
              href={row.id_document}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
            >
              View uploaded ID
            </Button>
            <Button
              component="a"
              href={row.proof_of_address}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
            >
              View proof of address
            </Button>
          </Stack>

          <TextField
            label="Review note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            multiline
            minRows={2}
            placeholder="Optional note for the decision"
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, gap: 1, flexWrap: "wrap" }}>
        <Button onClick={onClose} disabled={busy}>
          Close
        </Button>
        {row.status !== "rejected" && (
          <Button
            color="error"
            variant="outlined"
            disabled={busy}
            onClick={() => act(onReject)}
          >
            {busy ? "Saving…" : "Reject"}
          </Button>
        )}
        {row.status !== "approved" && (
          <Button
            variant="contained"
            disabled={busy}
            onClick={() => act(onApprove)}
          >
            {busy ? "Saving…" : "Approve"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
