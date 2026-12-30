import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { api } from "@/shared/api/client";
import { isOtherEquipment, newItem, OTHER } from "@/modules/portal/constants";
import { isDemoToken } from "@/modules/portal/demo";
import { usePortal } from "@/modules/portal/context/PortalContext";
import ItemEditor from "@/modules/portal/components/ItemEditor";
import { useSnackbar } from "@/shared/components/SnackbarAlert";

// One line of the payment breakdown. Long labels wrap on narrow screens, and
// the "=" stays on the same line as the amount.
function BreakdownRow({ label, amount, amountSx, total = false }) {
  return (
    <Typography
      sx={{
        color: total ? "text.primary" : "text.secondary",
        fontWeight: total ? 700 : 400,
        fontSize: { xs: "0.9375rem", sm: "1rem" },
        overflowWrap: "break-word",
      }}
    >
      {label}{" "}
      <Box component="span" sx={{ whiteSpace: "nowrap" }}>
        ={" "}
        <Box
          component="span"
          sx={{ color: "text.primary", fontWeight: 600, ...amountSx }}
        >
          ${amount.toFixed(2)}
        </Box>
      </Box>
    </Typography>
  );
}

export default function SaleStep() {
  const {
    token,
    coupon,
    brands,
    brandsLoading,
    models,
    setSale,
    resetSale,
  } = usePortal();
  const { showSnackbar } = useSnackbar();
  const [idMatch, setIdMatch] = useState(false);
  const [items, setItems] = useState([newItem()]);
  const [salesTax, setSalesTax] = useState("");
  const [busy, setBusy] = useState(false);

  const noItemsLeft = coupon.items_remaining < 1;
  // Calculate payment breakdown before submitting the sale.
const subtotal = items.reduce(
  (sum, item) => sum + Number(item.price || 0),
  0
);

const tax = Number(salesTax || 0);

// Round amounts to 2 decimal places.
const grantShare = Math.round((subtotal * 0.75 + Number.EPSILON) * 100) / 100;

const customerEquipmentShare =
  Math.round((subtotal * 0.25 + Number.EPSILON) * 100) / 100;

const customerTotal =
  Math.round((customerEquipmentShare + tax + Number.EPSILON) * 100) / 100;

  function brandName(item) {
    if (item.brand === OTHER) return item.other_brand.trim();
    return brands.find((b) => String(b.id) === String(item.brand))?.name || "";
  }

  function toPayload(item) {
    const line = { price: item.price, serial_number: item.serial_number };
    if (!isOtherEquipment(item)) {
      return { ...line, equipment_model: Number(item.model) };
    }
    const modelNumber = item.model_number.trim();
    return {
      ...line,
      category: item.category,
      // A listed brand with an unlisted model is sent by name.
      other_brand: brandName(item),
      other_model: item.other_model.trim(),
      ...(modelNumber && { model_number: modelNumber }),
    };
  }

  function describeItem(item) {
    if (isOtherEquipment(item)) {
      return `${brandName(item)} ${item.other_model.trim()}`;
    }
    const model = models.find((m) => String(m.id) === String(item.model));
    if (!model) return "Equipment";
    return model.model_number
      ? `${model.model_number}: ${model.name}`
      : model.name;
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      if (isDemoToken(token)) {
        const subtotal = items.reduce(
          (sum, item) => sum + Number(item.price || 0),
          0
        );
        const tax = Number(salesTax || 0);
        const grantShare = Math.min(subtotal * 0.75, subtotal);
        setSale({
          id: Date.now(),
          status: "approved",
          customer_name: `${coupon.first_name} ${coupon.last_name}`,
          code: coupon.code,
          subtotal: subtotal.toFixed(2),
          sales_tax: tax.toFixed(2),
          grant_share: grantShare.toFixed(2),
          customer_share: (subtotal - grantShare + tax).toFixed(2),
          items: items.map((item) => ({ description: describeItem(item) })),
        });
        return;
      }
      const sale = await api("retailer/sales/", {
        method: "POST",
        token,
        json: {
          code: coupon.code,
          id_match_confirmed: idMatch,
          sales_tax: salesTax || "0",
          items: items.map(toPayload),
        },
      });
      setSale(sale);
    } catch (err) {
      const itemErrors = err.fields && err.fields.items;
      showSnackbar(
        itemErrors
          ? "Check each item: choose or enter a brand and model, and enter a price."
          : err.message
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardContent
        component="form"
        onSubmit={submit}
        sx={{
          p: { xs: 2, sm: 3 },
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            color: "text.primary",
            fontSize: "1.25rem"
          }}>
          2. Check the customer&apos;s ID
        </Typography>

        <Box
          sx={{
            bgcolor: "background.soft",
            border: 1,
            borderColor: "divider",
            borderRadius: 1.25,
            p: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily: '"Space Grotesk", "Inter", sans-serif',
              fontWeight: 700,
              fontSize: "1.375rem",
              color: "text.primary",
            }}
          >
            {coupon.first_name} {coupon.last_name}
          </Typography>
          <Typography
            sx={{
              color: "text.secondary",
              fontSize: "1.0625rem"
            }}>
            {coupon.address_line1} {coupon.address_line2}
            <br />
            {coupon.city}, {coupon.state} {coupon.zip_code}
          </Typography>
          <Typography variant="body2" sx={{
            mt: 0.5
          }}>
            Coupon {coupon.code} · {coupon.items_remaining} item(s) remaining at
            this address
          </Typography>
        </Box>

        {coupon.identity_preverified ? (
          <Alert severity="info">
            FRBCA has already verified this customer&apos;s identity. Do not turn
            them away if they have no government ID. Ask their name and address
            and check that they match the details above.
          </Alert>
        ) : (
          <FormControlLabel
            control={
              <Checkbox
                checked={idMatch}
                onChange={(e) => setIdMatch(e.target.checked)}
                color="primary"
              />
            }
            label="I have seen the customer's ID, and the name and address match the details above."
          />
        )}

        {noItemsLeft ? (
          <Alert severity="error">
            This address has used all of its items. This coupon cannot be used
            for another purchase.
          </Alert>
        ) : (
          <>
            <Typography
              variant="h2"
              sx={{
                color: "text.primary",
                fontSize: "1.25rem"
              }}>
              3. Enter the equipment
            </Typography>
            {items.map((item, index) => (
              <ItemEditor
                key={item.key}
                item={item}
                index={index}
                brands={brands}
                brandsLoading={brandsLoading}
                canRemove={items.length > 1}
                onChange={(next) =>
                  setItems(items.map((i) => (i.key === item.key ? next : i)))
                }
                onRemove={() =>
                  setItems(items.filter((i) => i.key !== item.key))
                }
              />
            ))}
            <Button
              type="button"
              onClick={() => setItems([...items, newItem()])}
              sx={{ alignSelf: "flex-start", textDecoration: "underline" }}
            >
              + Add another item
            </Button>
            <TextField
              label="Sales tax on this sale ($)"
              id="tax"
              type="number"
              slotProps={{
                htmlInput: { min: "0", step: "0.01", inputMode: "decimal" },
              }}
              value={salesTax}
              onChange={(e) => setSalesTax(e.target.value)}
              placeholder="0.00"
              sx={{ maxWidth: 260 }}
            />
            <Card
              variant="outlined"
              sx={{
                p: { xs: 1.5, sm: 2 },
                width: "100%",
                minWidth: 0,
                bgcolor: "background.soft",
                borderRadius: 2,
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  mb: { xs: 1.5, sm: 2 },
                  fontWeight: 700,
                  fontSize: { xs: "1.125rem", sm: "1.25rem" },
                }}
              >
                Payment breakdown
              </Typography>

              <Stack spacing={{ xs: 1.25, sm: 1.5 }}>
                <BreakdownRow label="Equipment subtotal" amount={subtotal} />
                <BreakdownRow
                  label="Grant pays you (75%)"
                  amount={grantShare}
                  amountSx={{ fontWeight: 700, color: "success.main" }}
                />
                <BreakdownRow
                  label="Customer pays you (25%, excluding tax)"
                  amount={customerEquipmentShare}
                  amountSx={{ fontWeight: 700 }}
                />
                <BreakdownRow label="Sales tax paid by customer" amount={tax} />

                <Box
                  sx={{
                    borderTop: 1,
                    borderColor: "divider",
                    pt: { xs: 1.25, sm: 1.5 },
                  }}
                >
                  <BreakdownRow
                    label="Total customer pays you"
                    amount={customerTotal}
                    total
                    amountSx={{
                      fontWeight: 700,
                      fontSize: { xs: "1.0625rem", sm: "1.2rem" },
                    }}
                  />
                </Box>
              </Stack>
            </Card>
          </>
        )}

        <Stack direction="row" spacing={1.5} useFlexGap sx={{
          flexWrap: "wrap"
        }}>
          {!noItemsLeft && (
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={busy || (!idMatch && !coupon.identity_preverified)}
            >
              {busy ? "Checking…" : "Approve sale"}
            </Button>
          )}
          <Button
            type="button"
            variant="outlined"
            size="large"
            onClick={resetSale}
          >
            Start over
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
