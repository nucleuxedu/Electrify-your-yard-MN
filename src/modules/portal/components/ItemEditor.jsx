import { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  CATEGORIES,
  isOtherEquipment,
  OTHER,
} from "@/modules/portal/constants";
import { getSelectSlotProps } from "@/shared/lib/select-menu";
import { usePortal } from "@/modules/portal/context/PortalContext";

function modelLabel(model) {
  if (model.model_number) return `${model.model_number}: ${model.name}`;
  return model.name;
}

const fieldSx = {
  flex: { xs: "0 0 auto", sm: "1 1 0" },
  minWidth: 0,
  width: "100%",
};

export default function ItemEditor({
  item,
  index,
  brands,
  brandsLoading = false,
  onChange,
  onRemove,
  canRemove,
  // Past-sale edits can keep the current equipment and change only price and serial.
  detailsOnly = false,
}) {
  const { loadModelsForBrand, modelsByBrand } = usePortal();
  const [modelsLoading, setModelsLoading] = useState(false);
  const [modelsError, setModelsError] = useState("");
  const set = (patch) => onChange({ ...item, ...patch });
  const otherBrand = item.brand === OTHER;
  const brandModels = modelsByBrand[String(item.brand)] || [];
  const id = (name) => `item-${item.key}-${name}`;
  const selectSlots = { select: getSelectSlotProps() };
  const brandHelper = brandsLoading ? "Loading brands…" : undefined;
  const modelHelper = modelsError
    ? modelsError
    : modelsLoading
      ? "Loading models…"
      : undefined;

  useEffect(() => {
    if (detailsOnly || !item.brand || item.brand === OTHER) {
      setModelsLoading(false);
      setModelsError("");
      return undefined;
    }

    let live = true;
    setModelsLoading(true);
    setModelsError("");

    loadModelsForBrand(item.brand)
      .catch((err) => {
        if (live) setModelsError(err.message || "Could not load models.");
      })
      .finally(() => {
        if (live) setModelsLoading(false);
      });

    return () => {
      live = false;
    };
  }, [detailsOnly, item.brand, loadModelsForBrand]);

  return (
    <Box
      component="fieldset"
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 1.25,
        p: { xs: 1.5, sm: 2 },
        m: 0,
        minWidth: 0,
        width: "100%",
      }}
    >
      {!detailsOnly && (
        <Typography
          component="legend"
          sx={{
            fontWeight: 600,
            px: 0.75,
          }}
        >
          Item {index + 1}
        </Typography>
      )}

      <Stack spacing={2} sx={{ width: "100%" }}>
        {!detailsOnly && (
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            width: "100%",
            alignItems: { xs: "stretch", sm: "flex-start" },
          }}
        >
          <TextField
            select
            fullWidth
            label="Brand"
            id={id("brand")}
            value={item.brand}
            onChange={(e) =>
              set({
                brand: e.target.value,
                model: "",
                other_brand: "",
                other_model: "",
                model_number: "",
                category: "",
              })
            }
            required={!detailsOnly}
            disabled={brandsLoading}
            helperText={brandHelper}
            slotProps={selectSlots}
            sx={fieldSx}
          >
            <MenuItem value="">
              {brandsLoading ? "Loading brands…" : "Choose a brand"}
            </MenuItem>
            {brands.map((b) => (
              <MenuItem key={b.id} value={String(b.id)}>
                {b.name}
              </MenuItem>
            ))}
            <MenuItem value={OTHER}>Other brand</MenuItem>
          </TextField>

          {otherBrand ? (
            <TextField
              fullWidth
              label="Brand name"
              id={id("other-brand")}
              value={item.other_brand}
              onChange={(e) => set({ other_brand: e.target.value })}
              required
              sx={fieldSx}
            />
          ) : (
          <Box
            sx={{
              ...fieldSx,
              width: "100%",
              position: { xs: "static", md: "relative" },
            }}
          >
            <TextField
              select
              fullWidth
              label="Model"
              id={id("model")}
              value={item.model}
              onChange={(e) => set({ model: e.target.value })}
              disabled={!item.brand || modelsLoading}
              required
              helperText={modelHelper}
              error={Boolean(modelsError)}
              slotProps={selectSlots}
            >
              <MenuItem value="">
                {modelsLoading ? "Loading models…" : "Choose a model"}
              </MenuItem>
              {brandModels.map((m) => (
                <MenuItem key={m.id} value={String(m.id)}>
                  {modelLabel(m)}
                </MenuItem>
              ))}
              <MenuItem value={OTHER}>Other model</MenuItem>
            </TextField>
            {modelsLoading && (
              <CircularProgress
                size={18}
                sx={{
                  position: "absolute",
                  right: 40,
                  top: 18,
                  color: "text.secondary",
                  pointerEvents: "none",
                }}
              />
            )}
          </Box>
          )}
        </Stack>
        )}

        {!detailsOnly && isOtherEquipment(item) && (
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              width: "100%",
              alignItems: { xs: "stretch", sm: "flex-start" },
            }}
          >
            <TextField
              fullWidth
              label="Model name"
              id={id("other-model")}
              value={item.other_model}
              onChange={(e) => set({ other_model: e.target.value })}
              required
              sx={fieldSx}
            />
            <TextField
              fullWidth
              label="Model number"
              id={id("model-number")}
              value={item.model_number}
              onChange={(e) => set({ model_number: e.target.value })}
              sx={fieldSx}
            />
            <TextField
              select
              fullWidth
              label="Type of equipment"
              id={id("category")}
              value={item.category}
              onChange={(e) => set({ category: e.target.value })}
              required
              slotProps={selectSlots}
              sx={fieldSx}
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
          sx={{
            width: "100%",
            alignItems: { xs: "stretch", sm: "flex-start" },
          }}
        >
          <TextField
            fullWidth
            label="Serial number"
            id={id("sn")}
            value={item.serial_number}
            onChange={(e) => set({ serial_number: e.target.value })}
            sx={fieldSx}
          />
          <TextField
            fullWidth
            label="Price before tax ($)"
            id={id("price")}
            type="number"
            slotProps={{
              htmlInput: { min: "0.01", step: "0.01", inputMode: "decimal" },
            }}
            value={item.price}
            onChange={(e) => set({ price: e.target.value })}
            required
            sx={fieldSx}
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
      </Stack>
    </Box>
  );
}
