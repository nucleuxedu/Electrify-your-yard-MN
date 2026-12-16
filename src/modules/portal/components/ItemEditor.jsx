import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { CATEGORIES } from "@/modules/portal/constants";
import { getSelectSlotProps } from "@/shared/lib/select-menu";

export default function ItemEditor({
  item,
  index,
  brands,
  models,
  onChange,
  onRemove,
  canRemove,
}) {
  const set = (patch) => onChange({ ...item, ...patch });
  const other = item.brand === "other";
  const brandModels = models.filter((m) => String(m.brand_id) === item.brand);
  const otherModel = other || item.model === "other";
  const id = (name) => `item-${item.key}-${name}`;
  const selectSlots = { select: getSelectSlotProps() };

  return (
    <Box
      component="fieldset"
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 1.25,
        p: { xs: 1.5, sm: 2 },
        m: 0,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minWidth: 0,
      }}
    >
      <Typography
        component="legend"
        sx={{
          fontWeight: 600,
          px: 0.75,
        }}
      >
        Item {index + 1}
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ width: "100%" }}
      >
        <TextField
          select
          label="Brand"
          id={id("brand")}
          value={item.brand}
          onChange={(e) =>
            set({
              brand: e.target.value,
              model: "",
              other_brand: "",
              other_model: "",
            })
          }
          required
          slotProps={selectSlots}
          sx={{ minWidth: 0 }}
        >
          <MenuItem value="">Choose a brand</MenuItem>
          {brands.map((b) => (
            <MenuItem key={b.id} value={b.id}>
              {b.name}
            </MenuItem>
          ))}
          <MenuItem value="other">Other brand</MenuItem>
        </TextField>

        {!other && (
          <TextField
            select
            label="Model"
            id={id("model")}
            value={item.model}
            onChange={(e) => set({ model: e.target.value })}
            disabled={!item.brand}
            required
            slotProps={selectSlots}
            sx={{ minWidth: 0 }}
          >
            <MenuItem value="">Choose a model</MenuItem>
            {brandModels.map((m) => (
              <MenuItem key={m.id} value={m.id}>
                {m.model_number ? `${m.model_number}: ${m.name}` : m.name}
              </MenuItem>
            ))}
            <MenuItem value="other">Other model</MenuItem>
          </TextField>
        )}
      </Stack>

      {otherModel && (
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ width: "100%" }}
        >
          {other && (
            <TextField
              label="Brand name"
              id={id("ob")}
              value={item.other_brand}
              onChange={(e) => set({ other_brand: e.target.value })}
              required
              sx={{ minWidth: 0 }}
            />
          )}
          <TextField
            label="Model name or number"
            id={id("om")}
            value={item.other_model}
            onChange={(e) => set({ other_model: e.target.value })}
            required
            sx={{ minWidth: 0 }}
          />
          <TextField
            select
            label="Type of equipment"
            id={id("cat")}
            value={item.category}
            onChange={(e) => set({ category: e.target.value })}
            required
            slotProps={selectSlots}
            sx={{ minWidth: 0 }}
          >
            <MenuItem value="">Choose a type</MenuItem>
            {CATEGORIES.map(([value, label]) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      )}

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ width: "100%" }}
      >
        <TextField
          label="Serial number"
          id={id("sn")}
          value={item.serial_number}
          onChange={(e) => set({ serial_number: e.target.value })}
          sx={{ minWidth: 0 }}
        />
        <TextField
          label="Price before tax ($)"
          id={id("price")}
          type="number"
          slotProps={{
            htmlInput: { min: "0.01", step: "0.01", inputMode: "decimal" },
          }}
          value={item.price}
          onChange={(e) => set({ price: e.target.value })}
          required
          sx={{ minWidth: 0 }}
        />
      </Stack>

      {canRemove && (
        <Button
          type="button"
          onClick={onRemove}
          sx={{ alignSelf: "flex-start", textDecoration: "underline" }}
        >
          Remove this item
        </Button>
      )}
    </Box>
  );
}
