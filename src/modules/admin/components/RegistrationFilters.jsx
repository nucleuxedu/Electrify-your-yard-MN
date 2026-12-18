import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { getSelectSlotProps } from "@/shared/lib/select-menu";
import { STATUS_OPTIONS } from "@/modules/admin/constants";

export default function RegistrationFilters({
  filters,
  onChange,
  onReset,
}) {
  const selectSlots = { select: getSelectSlotProps() };

  function setField(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: {
          xs: "1fr",
          md: "1.4fr 0.9fr 0.9fr 0.9fr auto",
        },
        alignItems: "end",
      }}
    >
      <TextField
        label="Search"
        placeholder="Name, email, phone, address"
        value={filters.search}
        onChange={(e) => setField("search", e.target.value)}
      />
      <TextField
        select
        label="Status"
        value={filters.status}
        onChange={(e) => setField("status", e.target.value)}
        slotProps={selectSlots}
      >
        {STATUS_OPTIONS.map(([value, label]) => (
          <MenuItem key={value} value={value}>
            {label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="From date"
        type="date"
        value={filters.from}
        onChange={(e) => setField("from", e.target.value)}
        slotProps={{ inputLabel: { shrink: true } }}
      />
      <TextField
        label="To date"
        type="date"
        value={filters.to}
        onChange={(e) => setField("to", e.target.value)}
        slotProps={{ inputLabel: { shrink: true } }}
      />
      <Stack direction="row" spacing={1}>
        <Button variant="outlined" onClick={onReset} sx={{ minWidth: 96 }}>
          Reset
        </Button>
      </Stack>
    </Box>
  );
}
