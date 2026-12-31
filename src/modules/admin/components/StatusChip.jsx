import { Chip } from "@mui/material";
import {
  COUPON_STATUS_LABELS,
  SALE_STATUS_LABELS,
  STATUS_LABELS,
} from "@/modules/admin/constants";

const styles = {
  submitted: {
    bgcolor: "rgba(15, 42, 74, 0.08)",
    color: "#0F2A4A",
  },
  needs_review: {
    bgcolor: "rgba(224, 115, 90, 0.14)",
    color: "#9A3F28",
  },
  pending: {
    bgcolor: "rgba(224, 115, 90, 0.14)",
    color: "#9A3F28",
  },
  eligible: {
    bgcolor: "rgba(21, 101, 192, 0.1)",
    color: "#0D47A1",
  },
  verified: {
    bgcolor: "rgba(2, 119, 189, 0.1)",
    color: "#01579B",
  },
  approved: {
    bgcolor: "rgba(46, 125, 50, 0.12)",
    color: "#1B5E20",
  },
  rejected: {
    bgcolor: "rgba(211, 47, 47, 0.1)",
    color: "#B71C1C",
  },
  not_eligible: {
    bgcolor: "rgba(97, 97, 97, 0.12)",
    color: "#424242",
  },
  duplicate: {
    bgcolor: "rgba(183, 110, 0, 0.14)",
    color: "#8A4B00",
  },
  active: {
    bgcolor: "rgba(46, 125, 50, 0.12)",
    color: "#1B5E20",
  },
  used_up: {
    bgcolor: "rgba(15, 42, 74, 0.08)",
    color: "#0F2A4A",
  },
  void: {
    bgcolor: "rgba(211, 47, 47, 0.1)",
    color: "#B71C1C",
  },
  purchased: {
    bgcolor: "rgba(46, 125, 50, 0.12)",
    color: "#1B5E20",
  },
};

export default function StatusChip({ status, label }) {
  return (
    <Chip
      size="small"
      label={
        label ||
        STATUS_LABELS[status] ||
        COUPON_STATUS_LABELS[status] ||
        SALE_STATUS_LABELS[status] ||
        status
      }
      sx={{
        fontWeight: 700,
        borderRadius: 999,
        ...styles[status],
      }}
    />
  );
}
