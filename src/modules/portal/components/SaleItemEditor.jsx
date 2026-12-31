import { useState } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import ItemEditor from "@/modules/portal/components/ItemEditor";
import { CATEGORIES, isOtherEquipment } from "@/modules/portal/constants";
import { brandName, saleItemPayload } from "@/modules/portal/lib/sale-item";
import { usePortal } from "@/modules/portal/context/PortalContext";

function categoryLabel(value) {
  return CATEGORIES.find(([key]) => key === value)?.[1] || "";
}

export default function SaleItemEditor({
  item,
  brands,
  brandsLoading,
  busy,
  onCancel,
  onSave,
}) {
  const [draft, setDraft] = useState({
    key: `edit-${item.id}`,
    id: item.id,
    brand: "",
    model: "",
    category: item.category || "",
    other_brand: item.other_brand || "",
    other_model: item.other_model || "",
    model_number: item.model_number || "",
    serial_number: item.serial_number || "",
    price: item.price || "",
  });
  const [changeEquipment, setChangeEquipment] = useState(false);
  const { models } = usePortal();

  function submit(event) {
    event.preventDefault();
    const payload = changeEquipment
      ? saleItemPayload(draft, brands)
      : {
          id: item.id,
          price: draft.price,
          serial_number: draft.serial_number,
        };
    // Used only by the demo login, which has no server to rebuild the label.
    let description = item.description;
    let label = item.category_label;
    if (changeEquipment) {
      if (isOtherEquipment(draft)) {
        description = `${brandName(draft, brands)} ${draft.other_model.trim()}`;
        label = categoryLabel(draft.category);
      } else {
        const model = models.find((m) => String(m.id) === String(draft.model));
        description = model
          ? model.model_number
            ? `${model.model_number}: ${model.name}`
            : model.name
          : description;
      }
    }
    onSave(payload, { description, category_label: label });
  }

  return (
    <Box
      component="form"
      onSubmit={submit}
      sx={{
        border: 1,
        borderColor: "primary.main",
        borderRadius: 1.25,
        p: { xs: 1.5, sm: 2 },
        bgcolor: "background.soft",
      }}
    >
      <Typography sx={{ fontWeight: 700, color: "text.primary", mb: 0.5 }}>
        Edit item
      </Typography>
      <Typography variant="body2" sx={{ color: "text.muted", mb: 1.5 }}>
        {item.description}
      </Typography>

      {changeEquipment ? (
        <ItemEditor
          item={draft}
          index={0}
          brands={brands}
          brandsLoading={brandsLoading}
          onChange={setDraft}
          canRemove={false}
        />
      ) : (
        <ItemEditor
          item={draft}
          index={0}
          brands={brands}
          brandsLoading={brandsLoading}
          onChange={setDraft}
          canRemove={false}
          detailsOnly
        />
      )}

      {!changeEquipment && (
        <Button
          type="button"
          onClick={() => setChangeEquipment(true)}
          sx={{ mt: 1, textDecoration: "underline", alignSelf: "flex-start" }}
        >
          Change brand or model
        </Button>
      )}

      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        sx={{ flexWrap: "wrap", mt: 2 }}
      >
        <Button type="submit" variant="contained" disabled={busy}>
          {busy ? "Saving…" : "Save item"}
        </Button>
        <Button type="button" variant="outlined" onClick={onCancel} disabled={busy}>
          Cancel
        </Button>
      </Stack>
    </Box>
  );
}
