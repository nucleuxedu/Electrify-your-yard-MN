import { Chip } from "@mui/material";
import { STATUS_LABELS } from "@/modules/admin/constants";

const styles = {
  pending: {
    bgcolor: "rgba(224, 115, 90, 0.14)",
    color: "#9A3F28",
  },
  approved: {
    bgcolor: "rgba(46, 125, 50, 0.12)",
    color: "#1B5E20",
  },
  rejected: {
    bgcolor: "rgba(211, 47, 47, 0.1)",
    color: "#B71C1C",
  },
};

export default function StatusChip({ status }) {
  return (
    <Chip
      size="small"
      label={STATUS_LABELS[status] || status}
      sx={{
        fontWeight: 700,
        borderRadius: 999,
        ...styles[status],
      }}
    />
  );
}
